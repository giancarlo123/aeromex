/*! For license information please see embross-device-manager.js.LICENSE.txt */
!function(e, t) {
    if ("object" == typeof exports && "object" == typeof module)
        module.exports = t();
    else if ("function" == typeof define && define.amd)
        define([], t);
    else {
        var n = t();
        for (var i in n)
            ("object" == typeof exports ? exports : e)[i] = n[i];
    }
}(self, (function() {
    return function() {
        var t = {
            9669: function(e, t, n) {
                e.exports = n(1609)
            },
            5448: function(e, t, n) {
                ////"use strict";
                var i = n(4867)
                  , s = n(6026)
                  , r = n(4372)
                  , a = n(5327)
                  , o = n(4097)
                  , c = n(4109)
                  , u = n(7985)
                  , l = n(7874)
                  , h = n(2648)
                  , d = n(644)
                  , g = n(205);
                e.exports = function(e) {
                    return new Promise((function(t, n) {
                        var f, p = e.data, v = e.headers, y = e.responseType;
                        function E() {
                            e.cancelToken && e.cancelToken.unsubscribe(f),
                            e.signal && e.signal.removeEventListener("abort", f)
                        }
                        i.isFormData(p) && i.isStandardBrowserEnv() && delete v["Content-Type"];
                        var T = new XMLHttpRequest;
                        if (e.auth) {
                            var m = e.auth.username || ""
                              , A = e.auth.password ? unescape(encodeURIComponent(e.auth.password)) : "";
                            v.Authorization = "Basic " + btoa(m + ":" + A)
                        }
                        var L = o(e.baseURL, e.url);
                        function R() {
                            if (T) {
                                var i = "getAllResponseHeaders"in T ? c(T.getAllResponseHeaders()) : null
                                  , r = {
                                    data: y && "text" !== y && "json" !== y ? T.response : T.responseText,
                                    status: T.status,
                                    statusText: T.statusText,
                                    headers: i,
                                    config: e,
                                    request: T
                                };
                                s((function(e) {
                                    t(e),
                                    E()
                                }
                                ), (function(e) {
                                    n(e),
                                    E()
                                }
                                ), r),
                                T = null
                            }
                        }
                        if (T.open(e.method.toUpperCase(), a(L, e.params, e.paramsSerializer), !0),
                        T.timeout = e.timeout,
                        "onloadend"in T ? T.onloadend = R : T.onreadystatechange = function() {
                            T && 4 === T.readyState && (0 !== T.status || T.responseURL && 0 === T.responseURL.indexOf("file:")) && setTimeout(R)
                        }
                        ,
                        T.onabort = function() {
                            T && (n(new h("Request aborted",h.ECONNABORTED,e,T)),
                            T = null)
                        }
                        ,
                        T.onerror = function() {
                            n(new h("Network Error",h.ERR_NETWORK,e,T,T)),
                            T = null
                        }
                        ,
                        T.ontimeout = function() {
                            var t = e.timeout ? "timeout of " + e.timeout + "ms exceeded" : "timeout exceeded"
                              , i = e.transitional || l;
                            e.timeoutErrorMessage && (t = e.timeoutErrorMessage),
                            n(new h(t,i.clarifyTimeoutError ? h.ETIMEDOUT : h.ECONNABORTED,e,T)),
                            T = null
                        }
                        ,
                        i.isStandardBrowserEnv()) {
                            var O = (e.withCredentials || u(L)) && e.xsrfCookieName ? r.read(e.xsrfCookieName) : void 0;
                            O && (v[e.xsrfHeaderName] = O)
                        }
                        "setRequestHeader"in T && i.forEach(v, (function(e, t) {
                            void 0 === p && "content-type" === t.toLowerCase() ? delete v[t] : T.setRequestHeader(t, e)
                        }
                        )),
                        i.isUndefined(e.withCredentials) || (T.withCredentials = !!e.withCredentials),
                        y && "json" !== y && (T.responseType = e.responseType),
                        "function" == typeof e.onDownloadProgress && T.addEventListener("progress", e.onDownloadProgress),
                        "function" == typeof e.onUploadProgress && T.upload && T.upload.addEventListener("progress", e.onUploadProgress),
                        (e.cancelToken || e.signal) && (f = function(e) {
                            T && (n(!e || e && e.type ? new d : e),
                            T.abort(),
                            T = null)
                        }
                        ,
                        e.cancelToken && e.cancelToken.subscribe(f),
                        e.signal && (e.signal.aborted ? f() : e.signal.addEventListener("abort", f))),
                        p || (p = null);
                        var b = g(L);
                        b && -1 === ["http", "https", "file"].indexOf(b) ? n(new h("Unsupported protocol " + b + ":",h.ERR_BAD_REQUEST,e)) : T.send(p)
                    }
                    ))
                }
            },
            1609: function(e, t, n) {
                ////"use strict";
                var i = n(4867)
                  , s = n(1849)
                  , r = n(321)
                  , a = n(7185)
                  , o = function e(t) {
                    var n = new r(t)
                      , o = s(r.prototype.request, n);
                    return i.extend(o, r.prototype, n),
                    i.extend(o, n),
                    o.create = function(n) {
                        return e(a(t, n))
                    }
                    ,
                    o
                }(n(5546));
                o.Axios = r,
                o.CanceledError = n(644),
                o.CancelToken = n(4972),
                o.isCancel = n(6502),
                o.VERSION = n(7288).version,
                o.toFormData = n(7675),
                o.AxiosError = n(2648),
                o.Cancel = o.CanceledError,
                o.all = function(e) {
                    return Promise.all(e)
                }
                ,
                o.spread = n(8713),
                o.isAxiosError = n(6268),
                e.exports = o,
                e.exports.default = o
            },
            4972: function(e, t, n) {
                //"use strict";
                var i = n(644);
                function s(e) {
                    if ("function" != typeof e)
                        throw new TypeError("executor must be a function.");
                    var t;
                    this.promise = new Promise((function(e) {
                        t = e
                    }
                    ));
                    var n = this;
                    this.promise.then((function(e) {
                        if (n._listeners) {
                            var t, i = n._listeners.length;
                            for (t = 0; t < i; t++)
                                n._listeners[t](e);
                            n._listeners = null
                        }
                    }
                    )),
                    this.promise.then = function(e) {
                        var t, i = new Promise((function(e) {
                            n.subscribe(e),
                            t = e
                        }
                        )).then(e);
                        return i.cancel = function() {
                            n.unsubscribe(t)
                        }
                        ,
                        i
                    }
                    ,
                    e((function(e) {
                        n.reason || (n.reason = new i(e),
                        t(n.reason))
                    }
                    ))
                }
                s.prototype.throwIfRequested = function() {
                    if (this.reason)
                        throw this.reason
                }
                ,
                s.prototype.subscribe = function(e) {
                    this.reason ? e(this.reason) : this._listeners ? this._listeners.push(e) : this._listeners = [e]
                }
                ,
                s.prototype.unsubscribe = function(e) {
                    if (this._listeners) {
                        var t = this._listeners.indexOf(e);
                        -1 !== t && this._listeners.splice(t, 1)
                    }
                }
                ,
                s.source = function() {
                    var e;
                    return {
                        token: new s((function(t) {
                            e = t
                        }
                        )),
                        cancel: e
                    }
                }
                ,
                e.exports = s
            },
            644: function(e, t, n) {
                //"use strict";
                var i = n(2648);
                function s(e) {
                    i.call(this, null == e ? "canceled" : e, i.ERR_CANCELED),
                    this.name = "CanceledError"
                }
                n(4867).inherits(s, i, {
                    __CANCEL__: !0
                }),
                e.exports = s
            },
            6502: function(e) {
                //"use strict";
                e.exports = function(e) {
                    return !(!e || !e.__CANCEL__)
                }
            },
            321: function(e, t, n) {
                //"use strict";
                var i = n(4867)
                  , s = n(5327)
                  , r = n(782)
                  , a = n(3572)
                  , o = n(7185)
                  , c = n(4097)
                  , u = n(4875)
                  , l = u.validators;
                function h(e) {
                    this.defaults = e,
                    this.interceptors = {
                        request: new r,
                        response: new r
                    }
                }
                h.prototype.request = function(e, t) {
                    "string" == typeof e ? (t = t || {}).url = e : t = e || {},
                    (t = o(this.defaults, t)).method ? t.method = t.method.toLowerCase() : this.defaults.method ? t.method = this.defaults.method.toLowerCase() : t.method = "get";
                    var n = t.transitional;
                    void 0 !== n && u.assertOptions(n, {
                        silentJSONParsing: l.transitional(l.boolean),
                        forcedJSONParsing: l.transitional(l.boolean),
                        clarifyTimeoutError: l.transitional(l.boolean)
                    }, !1);
                    var i = []
                      , s = !0;
                    this.interceptors.request.forEach((function(e) {
                        "function" == typeof e.runWhen && !1 === e.runWhen(t) || (s = s && e.synchronous,
                        i.unshift(e.fulfilled, e.rejected))
                    }
                    ));
                    var r, c = [];
                    if (this.interceptors.response.forEach((function(e) {
                        c.push(e.fulfilled, e.rejected)
                    }
                    )),
                    !s) {
                        var h = [a, void 0];
                        for (Array.prototype.unshift.apply(h, i),
                        h = h.concat(c),
                        r = Promise.resolve(t); h.length; )
                            r = r.then(h.shift(), h.shift());
                        return r
                    }
                    for (var d = t; i.length; ) {
                        var g = i.shift()
                          , f = i.shift();
                        try {
                            d = g(d)
                        } catch (e) {
                            f(e);
                            break
                        }
                    }
                    try {
                        r = a(d)
                    } catch (e) {
                        return Promise.reject(e)
                    }
                    for (; c.length; )
                        r = r.then(c.shift(), c.shift());
                    return r
                }
                ,
                h.prototype.getUri = function(e) {
                    e = o(this.defaults, e);
                    var t = c(e.baseURL, e.url);
                    return s(t, e.params, e.paramsSerializer)
                }
                ,
                i.forEach(["delete", "get", "head", "options"], (function(e) {
                    h.prototype[e] = function(t, n) {
                        return this.request(o(n || {}, {
                            method: e,
                            url: t,
                            data: (n || {}).data
                        }))
                    }
                }
                )),
                i.forEach(["post", "put", "patch"], (function(e) {
                    function t(t) {
                        return function(n, i, s) {
                            return this.request(o(s || {}, {
                                method: e,
                                headers: t ? {
                                    "Content-Type": "multipart/form-data"
                                } : {},
                                url: n,
                                data: i
                            }))
                        }
                    }
                    h.prototype[e] = t(),
                    h.prototype[e + "Form"] = t(!0)
                }
                )),
                e.exports = h
            },
            2648: function(e, t, n) {
                //"use strict";
                var i = n(4867);
                function s(e, t, n, i, s) {
                    Error.call(this),
                    this.message = e,
                    this.name = "AxiosError",
                    t && (this.code = t),
                    n && (this.config = n),
                    i && (this.request = i),
                    s && (this.response = s)
                }
                i.inherits(s, Error, {
                    toJSON: function() {
                        return {
                            message: this.message,
                            name: this.name,
                            description: this.description,
                            number: this.number,
                            fileName: this.fileName,
                            lineNumber: this.lineNumber,
                            columnNumber: this.columnNumber,
                            stack: this.stack,
                            config: this.config,
                            code: this.code,
                            status: this.response && this.response.status ? this.response.status : null
                        }
                    }
                });
                var r = s.prototype
                  , a = {};
                ["ERR_BAD_OPTION_VALUE", "ERR_BAD_OPTION", "ECONNABORTED", "ETIMEDOUT", "ERR_NETWORK", "ERR_FR_TOO_MANY_REDIRECTS", "ERR_DEPRECATED", "ERR_BAD_RESPONSE", "ERR_BAD_REQUEST", "ERR_CANCELED"].forEach((function(e) {
                    a[e] = {
                        value: e
                    }
                }
                )),
                Object.defineProperties(s, a),
                Object.defineProperty(r, "isAxiosError", {
                    value: !0
                }),
                s.from = function(e, t, n, a, o, c) {
                    var u = Object.create(r);
                    return i.toFlatObject(e, u, (function(e) {
                        return e !== Error.prototype
                    }
                    )),
                    s.call(u, e.message, t, n, a, o),
                    u.name = e.name,
                    c && Object.assign(u, c),
                    u
                }
                ,
                e.exports = s
            },
            782: function(e, t, n) {
                //"use strict";
                var i = n(4867);
                function s() {
                    this.handlers = []
                }
                s.prototype.use = function(e, t, n) {
                    return this.handlers.push({
                        fulfilled: e,
                        rejected: t,
                        synchronous: !!n && n.synchronous,
                        runWhen: n ? n.runWhen : null
                    }),
                    this.handlers.length - 1
                }
                ,
                s.prototype.eject = function(e) {
                    this.handlers[e] && (this.handlers[e] = null)
                }
                ,
                s.prototype.forEach = function(e) {
                    i.forEach(this.handlers, (function(t) {
                        null !== t && e(t)
                    }
                    ))
                }
                ,
                e.exports = s
            },
            4097: function(e, t, n) {
                //"use strict";
                var i = n(1793)
                  , s = n(7303);
                e.exports = function(e, t) {
                    return e && !i(t) ? s(e, t) : t
                }
            },
            3572: function(e, t, n) {
                //"use strict";
                var i = n(4867)
                  , s = n(8527)
                  , r = n(6502)
                  , a = n(5546)
                  , o = n(644);
                function c(e) {
                    if (e.cancelToken && e.cancelToken.throwIfRequested(),
                    e.signal && e.signal.aborted)
                        throw new o
                }
                e.exports = function(e) {
                    return c(e),
                    e.headers = e.headers || {},
                    e.data = s.call(e, e.data, e.headers, e.transformRequest),
                    e.headers = i.merge(e.headers.common || {}, e.headers[e.method] || {}, e.headers),
                    i.forEach(["delete", "get", "head", "post", "put", "patch", "common"], (function(t) {
                        delete e.headers[t]
                    }
                    )),
                    (e.adapter || a.adapter)(e).then((function(t) {
                        return c(e),
                        t.data = s.call(e, t.data, t.headers, e.transformResponse),
                        t
                    }
                    ), (function(t) {
                        return r(t) || (c(e),
                        t && t.response && (t.response.data = s.call(e, t.response.data, t.response.headers, e.transformResponse))),
                        Promise.reject(t)
                    }
                    ))
                }
            },
            7185: function(e, t, n) {
                //"use strict";
                var i = n(4867);
                e.exports = function(e, t) {
                    t = t || {};
                    var n = {};
                    function s(e, t) {
                        return i.isPlainObject(e) && i.isPlainObject(t) ? i.merge(e, t) : i.isPlainObject(t) ? i.merge({}, t) : i.isArray(t) ? t.slice() : t
                    }
                    function r(n) {
                        return i.isUndefined(t[n]) ? i.isUndefined(e[n]) ? void 0 : s(void 0, e[n]) : s(e[n], t[n])
                    }
                    function a(e) {
                        if (!i.isUndefined(t[e]))
                            return s(void 0, t[e])
                    }
                    function o(n) {
                        return i.isUndefined(t[n]) ? i.isUndefined(e[n]) ? void 0 : s(void 0, e[n]) : s(void 0, t[n])
                    }
                    function c(n) {
                        return n in t ? s(e[n], t[n]) : n in e ? s(void 0, e[n]) : void 0
                    }
                    var u = {
                        url: a,
                        method: a,
                        data: a,
                        baseURL: o,
                        transformRequest: o,
                        transformResponse: o,
                        paramsSerializer: o,
                        timeout: o,
                        timeoutMessage: o,
                        withCredentials: o,
                        adapter: o,
                        responseType: o,
                        xsrfCookieName: o,
                        xsrfHeaderName: o,
                        onUploadProgress: o,
                        onDownloadProgress: o,
                        decompress: o,
                        maxContentLength: o,
                        maxBodyLength: o,
                        beforeRedirect: o,
                        transport: o,
                        httpAgent: o,
                        httpsAgent: o,
                        cancelToken: o,
                        socketPath: o,
                        responseEncoding: o,
                        validateStatus: c
                    };
                    return i.forEach(Object.keys(e).concat(Object.keys(t)), (function(e) {
                        var t = u[e] || r
                          , s = t(e);
                        i.isUndefined(s) && t !== c || (n[e] = s)
                    }
                    )),
                    n
                }
            },
            6026: function(e, t, n) {
                //"use strict";
                var i = n(2648);
                e.exports = function(e, t, n) {
                    var s = n.config.validateStatus;
                    n.status && s && !s(n.status) ? t(new i("Request failed with status code " + n.status,[i.ERR_BAD_REQUEST, i.ERR_BAD_RESPONSE][Math.floor(n.status / 100) - 4],n.config,n.request,n)) : e(n)
                }
            },
            8527: function(e, t, n) {
                //"use strict";
                var i = n(4867)
                  , s = n(5546);
                e.exports = function(e, t, n) {
                    var r = this || s;
                    return i.forEach(n, (function(n) {
                        e = n.call(r, e, t)
                    }
                    )),
                    e
                }
            },
            5546: function(e, t, n) {
                //"use strict";
                var i = n(4867)
                  , s = n(6016)
                  , r = n(2648)
                  , a = n(7874)
                  , o = n(7675)
                  , c = {
                    "Content-Type": "application/x-www-form-urlencoded"
                };
                function u(e, t) {
                    !i.isUndefined(e) && i.isUndefined(e["Content-Type"]) && (e["Content-Type"] = t)
                }
                var l, h = {
                    transitional: a,
                    adapter: (("undefined" != typeof XMLHttpRequest || "undefined" != typeof process && "[object process]" === Object.prototype.toString.call(process)) && (l = n(5448)),
                    l),
                    transformRequest: [function(e, t) {
                        if (s(t, "Accept"),
                        s(t, "Content-Type"),
                        i.isFormData(e) || i.isArrayBuffer(e) || i.isBuffer(e) || i.isStream(e) || i.isFile(e) || i.isBlob(e))
                            return e;
                        if (i.isArrayBufferView(e))
                            return e.buffer;
                        if (i.isURLSearchParams(e))
                            return u(t, "application/x-www-form-urlencoded;charset=utf-8"),
                            e.toString();
                        var n, r = i.isObject(e), a = t && t["Content-Type"];
                        if ((n = i.isFileList(e)) || r && "multipart/form-data" === a) {
                            var c = this.env && this.env.FormData;
                            return o(n ? {
                                "files[]": e
                            } : e, c && new c)
                        }
                        return r || "application/json" === a ? (u(t, "application/json"),
                        function(e, t, n) {
                            if (i.isString(e))
                                try {
                                    return (0,
                                    JSON.parse)(e),
                                    i.trim(e)
                                } catch (e) {
                                    if ("SyntaxError" !== e.name)
                                        throw e
                                }
                            return (0,
                            JSON.stringify)(e)
                        }(e)) : e
                    }
                    ],
                    transformResponse: [function(e) {
                        var t = this.transitional || h.transitional
                          , n = t && t.silentJSONParsing
                          , s = t && t.forcedJSONParsing
                          , a = !n && "json" === this.responseType;
                        if (a || s && i.isString(e) && e.length)
                            try {
                                return JSON.parse(e)
                            } catch (e) {
                                if (a) {
                                    if ("SyntaxError" === e.name)
                                        throw r.from(e, r.ERR_BAD_RESPONSE, this, null, this.response);
                                    throw e
                                }
                            }
                        return e
                    }
                    ],
                    timeout: 0,
                    xsrfCookieName: "XSRF-TOKEN",
                    xsrfHeaderName: "X-XSRF-TOKEN",
                    maxContentLength: -1,
                    maxBodyLength: -1,
                    env: {
                        FormData: n(1623)
                    },
                    validateStatus: function(e) {
                        return e >= 200 && e < 300
                    },
                    headers: {
                        common: {
                            Accept: "application/json, text/plain, */*"
                        }
                    }
                };
                i.forEach(["delete", "get", "head"], (function(e) {
                    h.headers[e] = {}
                }
                )),
                i.forEach(["post", "put", "patch"], (function(e) {
                    h.headers[e] = i.merge(c)
                }
                )),
                e.exports = h
            },
            7874: function(e) {
                //"use strict";
                e.exports = {
                    silentJSONParsing: !0,
                    forcedJSONParsing: !0,
                    clarifyTimeoutError: !1
                }
            },
            7288: function(e) {
                e.exports = {
                    version: "0.27.2"
                }
            },
            1849: function(e) {
                //"use strict";
                e.exports = function(e, t) {
                    return function() {
                        for (var n = new Array(arguments.length), i = 0; i < n.length; i++)
                            n[i] = arguments[i];
                        return e.apply(t, n)
                    }
                }
            },
            5327: function(e, t, n) {
                //"use strict";
                var i = n(4867);
                function s(e) {
                    return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+").replace(/%5B/gi, "[").replace(/%5D/gi, "]")
                }
                e.exports = function(e, t, n) {
                    if (!t)
                        return e;
                    var r;
                    if (n)
                        r = n(t);
                    else if (i.isURLSearchParams(t))
                        r = t.toString();
                    else {
                        var a = [];
                        i.forEach(t, (function(e, t) {
                            null != e && (i.isArray(e) ? t += "[]" : e = [e],
                            i.forEach(e, (function(e) {
                                i.isDate(e) ? e = e.toISOString() : i.isObject(e) && (e = JSON.stringify(e)),
                                a.push(s(t) + "=" + s(e))
                            }
                            )))
                        }
                        )),
                        r = a.join("&")
                    }
                    if (r) {
                        var o = e.indexOf("#");
                        -1 !== o && (e = e.slice(0, o)),
                        e += (-1 === e.indexOf("?") ? "?" : "&") + r
                    }
                    return e
                }
            },
            7303: function(e) {
                //"use strict";
                e.exports = function(e, t) {
                    return t ? e.replace(/\/+$/, "") + "/" + t.replace(/^\/+/, "") : e
                }
            },
            4372: function(e, t, n) {
                //"use strict";
                var i = n(4867);
                e.exports = i.isStandardBrowserEnv() ? {
                    write: function(e, t, n, s, r, a) {
                        var o = [];
                        o.push(e + "=" + encodeURIComponent(t)),
                        i.isNumber(n) && o.push("expires=" + new Date(n).toGMTString()),
                        i.isString(s) && o.push("path=" + s),
                        i.isString(r) && o.push("domain=" + r),
                        !0 === a && o.push("secure"),
                        document.cookie = o.join("; ")
                    },
                    read: function(e) {
                        var t = document.cookie.match(new RegExp("(^|;\\s*)(" + e + ")=([^;]*)"));
                        return t ? decodeURIComponent(t[3]) : null
                    },
                    remove: function(e) {
                        this.write(e, "", Date.now() - 864e5)
                    }
                } : {
                    write: function() {},
                    read: function() {
                        return null
                    },
                    remove: function() {}
                }
            },
            1793: function(e) {
                //"use strict";
                e.exports = function(e) {
                    return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e)
                }
            },
            6268: function(e, t, n) {
                //"use strict";
                var i = n(4867);
                e.exports = function(e) {
                    return i.isObject(e) && !0 === e.isAxiosError
                }
            },
            7985: function(e, t, n) {
                //"use strict";
                var i = n(4867);
                e.exports = i.isStandardBrowserEnv() ? function() {
                    var e, t = /(msie|trident)/i.test(navigator.userAgent), n = document.createElement("a");
                    function s(e) {
                        var i = e;
                        return t && (n.setAttribute("href", i),
                        i = n.href),
                        n.setAttribute("href", i),
                        {
                            href: n.href,
                            protocol: n.protocol ? n.protocol.replace(/:$/, "") : "",
                            host: n.host,
                            search: n.search ? n.search.replace(/^\?/, "") : "",
                            hash: n.hash ? n.hash.replace(/^#/, "") : "",
                            hostname: n.hostname,
                            port: n.port,
                            pathname: "/" === n.pathname.charAt(0) ? n.pathname : "/" + n.pathname
                        }
                    }
                    return e = s(window.location.href),
                    function(t) {
                        var n = i.isString(t) ? s(t) : t;
                        return n.protocol === e.protocol && n.host === e.host
                    }
                }() : function() {
                    return !0
                }
            },
            6016: function(e, t, n) {
                //"use strict";
                var i = n(4867);
                e.exports = function(e, t) {
                    i.forEach(e, (function(n, i) {
                        i !== t && i.toUpperCase() === t.toUpperCase() && (e[t] = n,
                        delete e[i])
                    }
                    ))
                }
            },
            1623: function(e) {
                e.exports = null
            },
            4109: function(e, t, n) {
                //"use strict";
                var i = n(4867)
                  , s = ["age", "authorization", "content-length", "content-type", "etag", "expires", "from", "host", "if-modified-since", "if-unmodified-since", "last-modified", "location", "max-forwards", "proxy-authorization", "referer", "retry-after", "user-agent"];
                e.exports = function(e) {
                    var t, n, r, a = {};
                    return e ? (i.forEach(e.split("\n"), (function(e) {
                        if (r = e.indexOf(":"),
                        t = i.trim(e.substr(0, r)).toLowerCase(),
                        n = i.trim(e.substr(r + 1)),
                        t) {
                            if (a[t] && s.indexOf(t) >= 0)
                                return;
                            a[t] = "set-cookie" === t ? (a[t] ? a[t] : []).concat([n]) : a[t] ? a[t] + ", " + n : n
                        }
                    }
                    )),
                    a) : a
                }
            },
            205: function(e) {
                //"use strict";
                e.exports = function(e) {
                    var t = /^([-+\w]{1,25})(:?\/\/|:)/.exec(e);
                    return t && t[1] || ""
                }
            },
            8713: function(e) {
                //"use strict";
                e.exports = function(e) {
                    return function(t) {
                        return e.apply(null, t)
                    }
                }
            },
            7675: function(e, t, n) {
                //"use strict";
                var i = n(4867);
                e.exports = function(e, t) {
                    t = t || new FormData;
                    var n = [];
                    function s(e) {
                        return null === e ? "" : i.isDate(e) ? e.toISOString() : i.isArrayBuffer(e) || i.isTypedArray(e) ? "function" == typeof Blob ? new Blob([e]) : Buffer.from(e) : e
                    }
                    return function e(r, a) {
                        if (i.isPlainObject(r) || i.isArray(r)) {
                            if (-1 !== n.indexOf(r))
                                throw Error("Circular reference detected in " + a);
                            n.push(r),
                            i.forEach(r, (function(n, r) {
                                if (!i.isUndefined(n)) {
                                    var o, c = a ? a + "." + r : r;
                                    if (n && !a && "object" == typeof n)
                                        if (i.endsWith(r, "{}"))
                                            n = JSON.stringify(n);
                                        else if (i.endsWith(r, "[]") && (o = i.toArray(n)))
                                            return void o.forEach((function(e) {
                                                !i.isUndefined(e) && t.append(c, s(e))
                                            }
                                            ));
                                    e(n, c)
                                }
                            }
                            )),
                            n.pop()
                        } else
                            t.append(a, s(r))
                    }(e),
                    t
                }
            },
            4875: function(e, t, n) {
                //"use strict";
                var i = n(7288).version
                  , s = n(2648)
                  , r = {};
                ["object", "boolean", "number", "function", "string", "symbol"].forEach((function(e, t) {
                    r[e] = function(n) {
                        return typeof n === e || "a" + (t < 1 ? "n " : " ") + e
                    }
                }
                ));
                var a = {};
                r.transitional = function(e, t, n) {
                    function r(e, t) {
                        return "[Axios v" + i + "] Transitional option '" + e + "'" + t + (n ? ". " + n : "")
                    }
                    return function(n, i, o) {
                        if (!1 === e)
                            throw new s(r(i, " has been removed" + (t ? " in " + t : "")),s.ERR_DEPRECATED);
                        return t && !a[i] && (a[i] = !0,
                        console.warn(r(i, " has been deprecated since v" + t + " and will be removed in the near future"))),
                        !e || e(n, i, o)
                    }
                }
                ,
                e.exports = {
                    assertOptions: function(e, t, n) {
                        if ("object" != typeof e)
                            throw new s("options must be an object",s.ERR_BAD_OPTION_VALUE);
                        for (var i = Object.keys(e), r = i.length; r-- > 0; ) {
                            var a = i[r]
                              , o = t[a];
                            if (o) {
                                var c = e[a]
                                  , u = void 0 === c || o(c, a, e);
                                if (!0 !== u)
                                    throw new s("option " + a + " must be " + u,s.ERR_BAD_OPTION_VALUE)
                            } else if (!0 !== n)
                                throw new s("Unknown option " + a,s.ERR_BAD_OPTION)
                        }
                    },
                    validators: r
                }
            },
            4867: function(e, t, n) {
                //"use strict";
                var i, s = n(1849), r = Object.prototype.toString, a = (i = Object.create(null),
                function(e) {
                    var t = r.call(e);
                    return i[t] || (i[t] = t.slice(8, -1).toLowerCase())
                }
                );
                function o(e) {
                    return e = e.toLowerCase(),
                    function(t) {
                        return a(t) === e
                    }
                }
                function c(e) {
                    return Array.isArray(e)
                }
                function u(e) {
                    return void 0 === e
                }
                var l = o("ArrayBuffer");
                function h(e) {
                    return null !== e && "object" == typeof e
                }
                function d(e) {
                    if ("object" !== a(e))
                        return !1;
                    var t = Object.getPrototypeOf(e);
                    return null === t || t === Object.prototype
                }
                var g = o("Date")
                  , f = o("File")
                  , p = o("Blob")
                  , v = o("FileList");
                function y(e) {
                    return "[object Function]" === r.call(e)
                }
                var E = o("URLSearchParams");
                function T(e, t) {
                    if (null != e)
                        if ("object" != typeof e && (e = [e]),
                        c(e))
                            for (var n = 0, i = e.length; n < i; n++)
                                t.call(null, e[n], n, e);
                        else
                            for (var s in e)
                                Object.prototype.hasOwnProperty.call(e, s) && t.call(null, e[s], s, e)
                }
                var m, A = (m = "undefined" != typeof Uint8Array && Object.getPrototypeOf(Uint8Array),
                function(e) {
                    return m && e instanceof m
                }
                );
                e.exports = {
                    isArray: c,
                    isArrayBuffer: l,
                    isBuffer: function(e) {
                        return null !== e && !u(e) && null !== e.constructor && !u(e.constructor) && "function" == typeof e.constructor.isBuffer && e.constructor.isBuffer(e)
                    },
                    isFormData: function(e) {
                        var t = "[object FormData]";
                        return e && ("function" == typeof FormData && e instanceof FormData || r.call(e) === t || y(e.toString) && e.toString() === t)
                    },
                    isArrayBufferView: function(e) {
                        return "undefined" != typeof ArrayBuffer && ArrayBuffer.isView ? ArrayBuffer.isView(e) : e && e.buffer && l(e.buffer)
                    },
                    isString: function(e) {
                        return "string" == typeof e
                    },
                    isNumber: function(e) {
                        return "number" == typeof e
                    },
                    isObject: h,
                    isPlainObject: d,
                    isUndefined: u,
                    isDate: g,
                    isFile: f,
                    isBlob: p,
                    isFunction: y,
                    isStream: function(e) {
                        return h(e) && y(e.pipe)
                    },
                    isURLSearchParams: E,
                    isStandardBrowserEnv: function() {
                        return ("undefined" == typeof navigator || "ReactNative" !== navigator.product && "NativeScript" !== navigator.product && "NS" !== navigator.product) && "undefined" != typeof window && "undefined" != typeof document
                    },
                    forEach: T,
                    merge: function e() {
                        var t = {};
                        function n(n, i) {
                            d(t[i]) && d(n) ? t[i] = e(t[i], n) : d(n) ? t[i] = e({}, n) : c(n) ? t[i] = n.slice() : t[i] = n
                        }
                        for (var i = 0, s = arguments.length; i < s; i++)
                            T(arguments[i], n);
                        return t
                    },
                    extend: function(e, t, n) {
                        return T(t, (function(t, i) {
                            e[i] = n && "function" == typeof t ? s(t, n) : t
                        }
                        )),
                        e
                    },
                    trim: function(e) {
                        return e.trim ? e.trim() : e.replace(/^\s+|\s+$/g, "")
                    },
                    stripBOM: function(e) {
                        return 65279 === e.charCodeAt(0) && (e = e.slice(1)),
                        e
                    },
                    inherits: function(e, t, n, i) {
                        e.prototype = Object.create(t.prototype, i),
                        e.prototype.constructor = e,
                        n && Object.assign(e.prototype, n)
                    },
                    toFlatObject: function(e, t, n) {
                        var i, s, r, a = {};
                        t = t || {};
                        do {
                            for (s = (i = Object.getOwnPropertyNames(e)).length; s-- > 0; )
                                a[r = i[s]] || (t[r] = e[r],
                                a[r] = !0);
                            e = Object.getPrototypeOf(e)
                        } while (e && (!n || n(e, t)) && e !== Object.prototype);
                        return t
                    },
                    kindOf: a,
                    kindOfTest: o,
                    endsWith: function(e, t, n) {
                        e = String(e),
                        (void 0 === n || n > e.length) && (n = e.length),
                        n -= t.length;
                        var i = e.indexOf(t, n);
                        return -1 !== i && i === n
                    },
                    toArray: function(e) {
                        if (!e)
                            return null;
                        var t = e.length;
                        if (u(t))
                            return null;
                        for (var n = new Array(t); t-- > 0; )
                            n[t] = e[t];
                        return n
                    },
                    isTypedArray: A,
                    isFileList: v
                }
            },
            9662: function(e, t, n) {
                var i = n(614)
                  , s = n(6330)
                  , r = TypeError;
                e.exports = function(e) {
                    if (i(e))
                        return e;
                    throw r(s(e) + " is not a function")
                }
            },
            9483: function(e, t, n) {
                var i = n(4411)
                  , s = n(6330)
                  , r = TypeError;
                e.exports = function(e) {
                    if (i(e))
                        return e;
                    throw r(s(e) + " is not a constructor")
                }
            },
            6077: function(e, t, n) {
                var i = n(614)
                  , s = String
                  , r = TypeError;
                e.exports = function(e) {
                    if ("object" == typeof e || i(e))
                        return e;
                    throw r("Can't set " + s(e) + " as a prototype")
                }
            },
            1223: function(e, t, n) {
                var i = n(5112)
                  , s = n(30)
                  , r = n(3070).f
                  , a = i("unscopables")
                  , o = Array.prototype;
                null == o[a] && r(o, a, {
                    configurable: !0,
                    value: s(null)
                }),
                e.exports = function(e) {
                    o[a][e] = !0
                }
            },
            1530: function(e, t, n) {
                //"use strict";
                var i = n(8710).charAt;
                e.exports = function(e, t, n) {
                    return t + (n ? i(e, t).length : 1)
                }
            },
            5787: function(e, t, n) {
                var i = n(7976)
                  , s = TypeError;
                e.exports = function(e, t) {
                    if (i(t, e))
                        return e;
                    throw s("Incorrect invocation")
                }
            },
            9670: function(e, t, n) {
                var i = n(111)
                  , s = String
                  , r = TypeError;
                e.exports = function(e) {
                    if (i(e))
                        return e;
                    throw r(s(e) + " is not an object")
                }
            },
            7556: function(e, t, n) {
                var i = n(7293);
                e.exports = i((function() {
                    if ("function" == typeof ArrayBuffer) {
                        var e = new ArrayBuffer(8);
                        Object.isExtensible(e) && Object.defineProperty(e, "a", {
                            value: 8
                        })
                    }
                }
                ))
            },
            8533: function(e, t, n) {
                //"use strict";
                var i = n(2092).forEach
                  , s = n(9341)("forEach");
                e.exports = s ? [].forEach : function(e) {
                    return i(this, e, arguments.length > 1 ? arguments[1] : void 0)
                }
            },
            8457: function(e, t, n) {
                //"use strict";
                var i = n(9974)
                  , s = n(6916)
                  , r = n(7908)
                  , a = n(3411)
                  , o = n(7659)
                  , c = n(4411)
                  , u = n(6244)
                  , l = n(6135)
                  , h = n(4121)
                  , d = n(1246)
                  , g = Array;
                e.exports = function(e) {
                    var t = r(e)
                      , n = c(this)
                      , f = arguments.length
                      , p = f > 1 ? arguments[1] : void 0
                      , v = void 0 !== p;
                    v && (p = i(p, f > 2 ? arguments[2] : void 0));
                    var y, E, T, m, A, L, R = d(t), O = 0;
                    if (!R || this === g && o(R))
                        for (y = u(t),
                        E = n ? new this(y) : g(y); y > O; O++)
                            L = v ? p(t[O], O) : t[O],
                            l(E, O, L);
                    else
                        for (A = (m = h(t, R)).next,
                        E = n ? new this : []; !(T = s(A, m)).done; O++)
                            L = v ? a(m, p, [T.value, O], !0) : T.value,
                            l(E, O, L);
                    return E.length = O,
                    E
                }
            },
            1318: function(e, t, n) {
                var i = n(5656)
                  , s = n(1400)
                  , r = n(6244)
                  , a = function(e) {
                    return function(t, n, a) {
                        var o, c = i(t), u = r(c), l = s(a, u);
                        if (e && n != n) {
                            for (; u > l; )
                                if ((o = c[l++]) != o)
                                    return !0
                        } else
                            for (; u > l; l++)
                                if ((e || l in c) && c[l] === n)
                                    return e || l || 0;
                        return !e && -1
                    }
                };
                e.exports = {
                    includes: a(!0),
                    indexOf: a(!1)
                }
            },
            2092: function(e, t, n) {
                var i = n(9974)
                  , s = n(1702)
                  , r = n(8361)
                  , a = n(7908)
                  , o = n(6244)
                  , c = n(5417)
                  , u = s([].push)
                  , l = function(e) {
                    var t = 1 == e
                      , n = 2 == e
                      , s = 3 == e
                      , l = 4 == e
                      , h = 6 == e
                      , d = 7 == e
                      , g = 5 == e || h;
                    return function(f, p, v, y) {
                        for (var E, T, m = a(f), A = r(m), L = i(p, v), R = o(A), O = 0, b = y || c, S = t ? b(f, R) : n || d ? b(f, 0) : void 0; R > O; O++)
                            if ((g || O in A) && (T = L(E = A[O], O, m),
                            e))
                                if (t)
                                    S[O] = T;
                                else if (T)
                                    switch (e) {
                                    case 3:
                                        return !0;
                                    case 5:
                                        return E;
                                    case 6:
                                        return O;
                                    case 2:
                                        u(S, E)
                                    }
                                else
                                    switch (e) {
                                    case 4:
                                        return !1;
                                    case 7:
                                        u(S, E)
                                    }
                        return h ? -1 : s || l ? l : S
                    }
                };
                e.exports = {
                    forEach: l(0),
                    map: l(1),
                    filter: l(2),
                    some: l(3),
                    every: l(4),
                    find: l(5),
                    findIndex: l(6),
                    filterReject: l(7)
                }
            },
            1194: function(e, t, n) {
                var i = n(7293)
                  , s = n(5112)
                  , r = n(7392)
                  , a = s("species");
                e.exports = function(e) {
                    return r >= 51 || !i((function() {
                        var t = [];
                        return (t.constructor = {})[a] = function() {
                            return {
                                foo: 1
                            }
                        }
                        ,
                        1 !== t[e](Boolean).foo
                    }
                    ))
                }
            },
            9341: function(e, t, n) {
                //"use strict";
                var i = n(7293);
                e.exports = function(e, t) {
                    var n = [][e];
                    return !!n && i((function() {
                        n.call(null, t || function() {
                            return 1
                        }
                        , 1)
                    }
                    ))
                }
            },
            1589: function(e, t, n) {
                var i = n(1400)
                  , s = n(6244)
                  , r = n(6135)
                  , a = Array
                  , o = Math.max;
                e.exports = function(e, t, n) {
                    for (var c = s(e), u = i(t, c), l = i(void 0 === n ? c : n, c), h = a(o(l - u, 0)), d = 0; u < l; u++,
                    d++)
                        r(h, d, e[u]);
                    return h.length = d,
                    h
                }
            },
            206: function(e, t, n) {
                var i = n(1702);
                e.exports = i([].slice)
            },
            7475: function(e, t, n) {
                var i = n(3157)
                  , s = n(4411)
                  , r = n(111)
                  , a = n(5112)("species")
                  , o = Array;
                e.exports = function(e) {
                    var t;
                    return i(e) && (t = e.constructor,
                    (s(t) && (t === o || i(t.prototype)) || r(t) && null === (t = t[a])) && (t = void 0)),
                    void 0 === t ? o : t
                }
            },
            5417: function(e, t, n) {
                var i = n(7475);
                e.exports = function(e, t) {
                    return new (i(e))(0 === t ? 0 : t)
                }
            },
            3411: function(e, t, n) {
                var i = n(9670)
                  , s = n(9212);
                e.exports = function(e, t, n, r) {
                    try {
                        return r ? t(i(n)[0], n[1]) : t(n)
                    } catch (t) {
                        s(e, "throw", t)
                    }
                }
            },
            7072: function(e, t, n) {
                var i = n(5112)("iterator")
                  , s = !1;
                try {
                    var r = 0
                      , a = {
                        next: function() {
                            return {
                                done: !!r++
                            }
                        },
                        return: function() {
                            s = !0
                        }
                    };
                    a[i] = function() {
                        return this
                    }
                    ,
                    Array.from(a, (function() {
                        throw 2
                    }
                    ))
                } catch (e) {}
                e.exports = function(e, t) {
                    if (!t && !s)
                        return !1;
                    var n = !1;
                    try {
                        var r = {};
                        r[i] = function() {
                            return {
                                next: function() {
                                    return {
                                        done: n = !0
                                    }
                                }
                            }
                        }
                        ,
                        e(r)
                    } catch (e) {}
                    return n
                }
            },
            4326: function(e, t, n) {
                var i = n(1702)
                  , s = i({}.toString)
                  , r = i("".slice);
                e.exports = function(e) {
                    return r(s(e), 8, -1)
                }
            },
            648: function(e, t, n) {
                var i = n(1694)
                  , s = n(614)
                  , r = n(4326)
                  , a = n(5112)("toStringTag")
                  , o = Object
                  , c = "Arguments" == r(function() {
                    return arguments
                }());
                e.exports = i ? r : function(e) {
                    var t, n, i;
                    return void 0 === e ? "Undefined" : null === e ? "Null" : "string" == typeof (n = function(e, t) {
                        try {
                            return e[t]
                        } catch (e) {}
                    }(t = o(e), a)) ? n : c ? r(t) : "Object" == (i = r(t)) && s(t.callee) ? "Arguments" : i
                }
            },
            5631: function(e, t, n) {
                //"use strict";
                var i = n(3070).f
                  , s = n(30)
                  , r = n(9190)
                  , a = n(9974)
                  , o = n(5787)
                  , c = n(8554)
                  , u = n(408)
                  , l = n(1656)
                  , h = n(6340)
                  , d = n(9781)
                  , g = n(2423).fastKey
                  , f = n(9909)
                  , p = f.set
                  , v = f.getterFor;
                e.exports = {
                    getConstructor: function(e, t, n, l) {
                        var h = e((function(e, i) {
                            o(e, f),
                            p(e, {
                                type: t,
                                index: s(null),
                                first: void 0,
                                last: void 0,
                                size: 0
                            }),
                            d || (e.size = 0),
                            c(i) || u(i, e[l], {
                                that: e,
                                AS_ENTRIES: n
                            })
                        }
                        ))
                          , f = h.prototype
                          , y = v(t)
                          , E = function(e, t, n) {
                            var i, s, r = y(e), a = T(e, t);
                            return a ? a.value = n : (r.last = a = {
                                index: s = g(t, !0),
                                key: t,
                                value: n,
                                previous: i = r.last,
                                next: void 0,
                                removed: !1
                            },
                            r.first || (r.first = a),
                            i && (i.next = a),
                            d ? r.size++ : e.size++,
                            "F" !== s && (r.index[s] = a)),
                            e
                        }
                          , T = function(e, t) {
                            var n, i = y(e), s = g(t);
                            if ("F" !== s)
                                return i.index[s];
                            for (n = i.first; n; n = n.next)
                                if (n.key == t)
                                    return n
                        };
                        return r(f, {
                            clear: function() {
                                for (var e = y(this), t = e.index, n = e.first; n; )
                                    n.removed = !0,
                                    n.previous && (n.previous = n.previous.next = void 0),
                                    delete t[n.index],
                                    n = n.next;
                                e.first = e.last = void 0,
                                d ? e.size = 0 : this.size = 0
                            },
                            delete: function(e) {
                                var t = this
                                  , n = y(t)
                                  , i = T(t, e);
                                if (i) {
                                    var s = i.next
                                      , r = i.previous;
                                    delete n.index[i.index],
                                    i.removed = !0,
                                    r && (r.next = s),
                                    s && (s.previous = r),
                                    n.first == i && (n.first = s),
                                    n.last == i && (n.last = r),
                                    d ? n.size-- : t.size--
                                }
                                return !!i
                            },
                            forEach: function(e) {
                                for (var t, n = y(this), i = a(e, arguments.length > 1 ? arguments[1] : void 0); t = t ? t.next : n.first; )
                                    for (i(t.value, t.key, this); t && t.removed; )
                                        t = t.previous
                            },
                            has: function(e) {
                                return !!T(this, e)
                            }
                        }),
                        r(f, n ? {
                            get: function(e) {
                                var t = T(this, e);
                                return t && t.value
                            },
                            set: function(e, t) {
                                return E(this, 0 === e ? 0 : e, t)
                            }
                        } : {
                            add: function(e) {
                                return E(this, e = 0 === e ? 0 : e, e)
                            }
                        }),
                        d && i(f, "size", {
                            get: function() {
                                return y(this).size
                            }
                        }),
                        h
                    },
                    setStrong: function(e, t, n) {
                        var i = t + " Iterator"
                          , s = v(t)
                          , r = v(i);
                        l(e, t, (function(e, t) {
                            p(this, {
                                type: i,
                                target: e,
                                state: s(e),
                                kind: t,
                                last: void 0
                            })
                        }
                        ), (function() {
                            for (var e = r(this), t = e.kind, n = e.last; n && n.removed; )
                                n = n.previous;
                            return e.target && (e.last = n = n ? n.next : e.state.first) ? "keys" == t ? {
                                value: n.key,
                                done: !1
                            } : "values" == t ? {
                                value: n.value,
                                done: !1
                            } : {
                                value: [n.key, n.value],
                                done: !1
                            } : (e.target = void 0,
                            {
                                value: void 0,
                                done: !0
                            })
                        }
                        ), n ? "entries" : "values", !n, !0),
                        h(t)
                    }
                }
            },
            7710: function(e, t, n) {
                //"use strict";
                var i = n(2109)
                  , s = n(7854)
                  , r = n(1702)
                  , a = n(4705)
                  , o = n(8052)
                  , c = n(2423)
                  , u = n(408)
                  , l = n(5787)
                  , h = n(614)
                  , d = n(8554)
                  , g = n(111)
                  , f = n(7293)
                  , p = n(7072)
                  , v = n(8003)
                  , y = n(9587);
                e.exports = function(e, t, n) {
                    var E = -1 !== e.indexOf("Map")
                      , T = -1 !== e.indexOf("Weak")
                      , m = E ? "set" : "add"
                      , A = s[e]
                      , L = A && A.prototype
                      , R = A
                      , O = {}
                      , b = function(e) {
                        var t = r(L[e]);
                        o(L, e, "add" == e ? function(e) {
                            return t(this, 0 === e ? 0 : e),
                            this
                        }
                        : "delete" == e ? function(e) {
                            return !(T && !g(e)) && t(this, 0 === e ? 0 : e)
                        }
                        : "get" == e ? function(e) {
                            return T && !g(e) ? void 0 : t(this, 0 === e ? 0 : e)
                        }
                        : "has" == e ? function(e) {
                            return !(T && !g(e)) && t(this, 0 === e ? 0 : e)
                        }
                        : function(e, n) {
                            return t(this, 0 === e ? 0 : e, n),
                            this
                        }
                        )
                    };
                    if (a(e, !h(A) || !(T || L.forEach && !f((function() {
                        (new A).entries().next()
                    }
                    )))))
                        R = n.getConstructor(t, e, E, m),
                        c.enable();
                    else if (a(e, !0)) {
                        var S = new R
                          , _ = S[m](T ? {} : -0, 1) != S
                          , k = f((function() {
                            S.has(1)
                        }
                        ))
                          , I = p((function(e) {
                            new A(e)
                        }
                        ))
                          , C = !T && f((function() {
                            for (var e = new A, t = 5; t--; )
                                e[m](t, t);
                            return !e.has(-0)
                        }
                        ));
                        I || ((R = t((function(e, t) {
                            l(e, L);
                            var n = y(new A, e, R);
                            return d(t) || u(t, n[m], {
                                that: n,
                                AS_ENTRIES: E
                            }),
                            n
                        }
                        ))).prototype = L,
                        L.constructor = R),
                        (k || C) && (b("delete"),
                        b("has"),
                        E && b("get")),
                        (C || _) && b(m),
                        T && L.clear && delete L.clear
                    }
                    return O[e] = R,
                    i({
                        global: !0,
                        constructor: !0,
                        forced: R != A
                    }, O),
                    v(R, e),
                    T || n.setStrong(R, e, E),
                    R
                }
            },
            9920: function(e, t, n) {
                var i = n(2597)
                  , s = n(3887)
                  , r = n(1236)
                  , a = n(3070);
                e.exports = function(e, t, n) {
                    for (var o = s(t), c = a.f, u = r.f, l = 0; l < o.length; l++) {
                        var h = o[l];
                        i(e, h) || n && i(n, h) || c(e, h, u(t, h))
                    }
                }
            },
            4964: function(e, t, n) {
                var i = n(5112)("match");
                e.exports = function(e) {
                    var t = /./;
                    try {
                        "/./"[e](t)
                    } catch (n) {
                        try {
                            return t[i] = !1,
                            "/./"[e](t)
                        } catch (e) {}
                    }
                    return !1
                }
            },
            8544: function(e, t, n) {
                var i = n(7293);
                e.exports = !i((function() {
                    function e() {}
                    return e.prototype.constructor = null,
                    Object.getPrototypeOf(new e) !== e.prototype
                }
                ))
            },
            8880: function(e, t, n) {
                var i = n(9781)
                  , s = n(3070)
                  , r = n(9114);
                e.exports = i ? function(e, t, n) {
                    return s.f(e, t, r(1, n))
                }
                : function(e, t, n) {
                    return e[t] = n,
                    e
                }
            },
            9114: function(e) {
                e.exports = function(e, t) {
                    return {
                        enumerable: !(1 & e),
                        configurable: !(2 & e),
                        writable: !(4 & e),
                        value: t
                    }
                }
            },
            6135: function(e, t, n) {
                //"use strict";
                var i = n(4948)
                  , s = n(3070)
                  , r = n(9114);
                e.exports = function(e, t, n) {
                    var a = i(t);
                    a in e ? s.f(e, a, r(0, n)) : e[a] = n
                }
            },
            8052: function(e, t, n) {
                var i = n(614)
                  , s = n(3070)
                  , r = n(6339)
                  , a = n(3072);
                e.exports = function(e, t, n, o) {
                    o || (o = {});
                    var c = o.enumerable
                      , u = void 0 !== o.name ? o.name : t;
                    if (i(n) && r(n, u, o),
                    o.global)
                        c ? e[t] = n : a(t, n);
                    else {
                        try {
                            o.unsafe ? e[t] && (c = !0) : delete e[t]
                        } catch (e) {}
                        c ? e[t] = n : s.f(e, t, {
                            value: n,
                            enumerable: !1,
                            configurable: !o.nonConfigurable,
                            writable: !o.nonWritable
                        })
                    }
                    return e
                }
            },
            9190: function(e, t, n) {
                var i = n(8052);
                e.exports = function(e, t, n) {
                    for (var s in t)
                        i(e, s, t[s], n);
                    return e
                }
            },
            3072: function(e, t, n) {
                var i = n(7854)
                  , s = Object.defineProperty;
                e.exports = function(e, t) {
                    try {
                        s(i, e, {
                            value: t,
                            configurable: !0,
                            writable: !0
                        })
                    } catch (n) {
                        i[e] = t
                    }
                    return t
                }
            },
            9781: function(e, t, n) {
                var i = n(7293);
                e.exports = !i((function() {
                    return 7 != Object.defineProperty({}, 1, {
                        get: function() {
                            return 7
                        }
                    })[1]
                }
                ))
            },
            317: function(e, t, n) {
                var i = n(7854)
                  , s = n(111)
                  , r = i.document
                  , a = s(r) && s(r.createElement);
                e.exports = function(e) {
                    return a ? r.createElement(e) : {}
                }
            },
            7207: function(e) {
                var t = TypeError;
                e.exports = function(e) {
                    if (e > 9007199254740991)
                        throw t("Maximum allowed index exceeded");
                    return e
                }
            },
            8324: function(e) {
                e.exports = {
                    CSSRuleList: 0,
                    CSSStyleDeclaration: 0,
                    CSSValueList: 0,
                    ClientRectList: 0,
                    DOMRectList: 0,
                    DOMStringList: 0,
                    DOMTokenList: 1,
                    DataTransferItemList: 0,
                    FileList: 0,
                    HTMLAllCollection: 0,
                    HTMLCollection: 0,
                    HTMLFormElement: 0,
                    HTMLSelectElement: 0,
                    MediaList: 0,
                    MimeTypeArray: 0,
                    NamedNodeMap: 0,
                    NodeList: 1,
                    PaintRequestList: 0,
                    Plugin: 0,
                    PluginArray: 0,
                    SVGLengthList: 0,
                    SVGNumberList: 0,
                    SVGPathSegList: 0,
                    SVGPointList: 0,
                    SVGStringList: 0,
                    SVGTransformList: 0,
                    SourceBufferList: 0,
                    StyleSheetList: 0,
                    TextTrackCueList: 0,
                    TextTrackList: 0,
                    TouchList: 0
                }
            },
            8509: function(e, t, n) {
                var i = n(317)("span").classList
                  , s = i && i.constructor && i.constructor.prototype;
                e.exports = s === Object.prototype ? void 0 : s
            },
            7871: function(e, t, n) {
                var i = n(3823)
                  , s = n(5268);
                e.exports = !i && !s && "object" == typeof window && "object" == typeof document
            },
            3823: function(e) {
                e.exports = "object" == typeof Deno && Deno && "object" == typeof Deno.version
            },
            1528: function(e, t, n) {
                var i = n(8113)
                  , s = n(7854);
                e.exports = /ipad|iphone|ipod/i.test(i) && void 0 !== s.Pebble
            },
            6833: function(e, t, n) {
                var i = n(8113);
                e.exports = /(?:ipad|iphone|ipod).*applewebkit/i.test(i)
            },
            5268: function(e, t, n) {
                var i = n(4326)
                  , s = n(7854);
                e.exports = "process" == i(s.process)
            },
            1036: function(e, t, n) {
                var i = n(8113);
                e.exports = /web0s(?!.*chrome)/i.test(i)
            },
            8113: function(e, t, n) {
                var i = n(5005);
                e.exports = i("navigator", "userAgent") || ""
            },
            7392: function(e, t, n) {
                var i, s, r = n(7854), a = n(8113), o = r.process, c = r.Deno, u = o && o.versions || c && c.version, l = u && u.v8;
                l && (s = (i = l.split("."))[0] > 0 && i[0] < 4 ? 1 : +(i[0] + i[1])),
                !s && a && (!(i = a.match(/Edge\/(\d+)/)) || i[1] >= 74) && (i = a.match(/Chrome\/(\d+)/)) && (s = +i[1]),
                e.exports = s
            },
            748: function(e) {
                e.exports = ["constructor", "hasOwnProperty", "isPrototypeOf", "propertyIsEnumerable", "toLocaleString", "toString", "valueOf"]
            },
            2109: function(e, t, n) {
                var i = n(7854)
                  , s = n(1236).f
                  , r = n(8880)
                  , a = n(8052)
                  , o = n(3072)
                  , c = n(9920)
                  , u = n(4705);
                e.exports = function(e, t) {
                    var n, l, h, d, g, f = e.target, p = e.global, v = e.stat;
                    if (n = p ? i : v ? i[f] || o(f, {}) : (i[f] || {}).prototype)
                        for (l in t) {
                            if (d = t[l],
                            h = e.dontCallGetSet ? (g = s(n, l)) && g.value : n[l],
                            !u(p ? l : f + (v ? "." : "#") + l, e.forced) && void 0 !== h) {
                                if (typeof d == typeof h)
                                    continue;
                                c(d, h)
                            }
                            (e.sham || h && h.sham) && r(d, "sham", !0),
                            a(n, l, d, e)
                        }
                }
            },
            7293: function(e) {
                e.exports = function(e) {
                    try {
                        return !!e()
                    } catch (e) {
                        return !0
                    }
                }
            },
            7007: function(e, t, n) {
                //"use strict";
                n(4916);
                var i = n(1702)
                  , s = n(8052)
                  , r = n(2261)
                  , a = n(7293)
                  , o = n(5112)
                  , c = n(8880)
                  , u = o("species")
                  , l = RegExp.prototype;
                e.exports = function(e, t, n, h) {
                    var d = o(e)
                      , g = !a((function() {
                        var t = {};
                        return t[d] = function() {
                            return 7
                        }
                        ,
                        7 != ""[e](t)
                    }
                    ))
                      , f = g && !a((function() {
                        var t = !1
                          , n = /a/;
                        return "split" === e && ((n = {}).constructor = {},
                        n.constructor[u] = function() {
                            return n
                        }
                        ,
                        n.flags = "",
                        n[d] = /./[d]),
                        n.exec = function() {
                            return t = !0,
                            null
                        }
                        ,
                        n[d](""),
                        !t
                    }
                    ));
                    if (!g || !f || n) {
                        var p = i(/./[d])
                          , v = t(d, ""[e], (function(e, t, n, s, a) {
                            var o = i(e)
                              , c = t.exec;
                            return c === r || c === l.exec ? g && !a ? {
                                done: !0,
                                value: p(t, n, s)
                            } : {
                                done: !0,
                                value: o(n, t, s)
                            } : {
                                done: !1
                            }
                        }
                        ));
                        s(String.prototype, e, v[0]),
                        s(l, d, v[1])
                    }
                    h && c(l[d], "sham", !0)
                }
            },
            6677: function(e, t, n) {
                var i = n(7293);
                e.exports = !i((function() {
                    return Object.isExtensible(Object.preventExtensions({}))
                }
                ))
            },
            2104: function(e, t, n) {
                var i = n(4374)
                  , s = Function.prototype
                  , r = s.apply
                  , a = s.call;
                e.exports = "object" == typeof Reflect && Reflect.apply || (i ? a.bind(r) : function() {
                    return a.apply(r, arguments)
                }
                )
            },
            9974: function(e, t, n) {
                var i = n(1702)
                  , s = n(9662)
                  , r = n(4374)
                  , a = i(i.bind);
                e.exports = function(e, t) {
                    return s(e),
                    void 0 === t ? e : r ? a(e, t) : function() {
                        return e.apply(t, arguments)
                    }
                }
            },
            4374: function(e, t, n) {
                var i = n(7293);
                e.exports = !i((function() {
                    var e = function() {}
                    .bind();
                    return "function" != typeof e || e.hasOwnProperty("prototype")
                }
                ))
            },
            7065: function(e, t, n) {
                //"use strict";
                var i = n(1702)
                  , s = n(9662)
                  , r = n(111)
                  , a = n(2597)
                  , o = n(206)
                  , c = n(4374)
                  , u = Function
                  , l = i([].concat)
                  , h = i([].join)
                  , d = {}
                  , g = function(e, t, n) {
                    if (!a(d, t)) {
                        for (var i = [], s = 0; s < t; s++)
                            i[s] = "a[" + s + "]";
                        d[t] = u("C,a", "return new C(" + h(i, ",") + ")")
                    }
                    return d[t](e, n)
                };
                e.exports = c ? u.bind : function(e) {
                    var t = s(this)
                      , n = t.prototype
                      , i = o(arguments, 1)
                      , a = function() {
                        var n = l(i, o(arguments));
                        return this instanceof a ? g(t, n.length, n) : t.apply(e, n)
                    };
                    return r(n) && (a.prototype = n),
                    a
                }
            },
            6916: function(e, t, n) {
                var i = n(4374)
                  , s = Function.prototype.call;
                e.exports = i ? s.bind(s) : function() {
                    return s.apply(s, arguments)
                }
            },
            6530: function(e, t, n) {
                var i = n(9781)
                  , s = n(2597)
                  , r = Function.prototype
                  , a = i && Object.getOwnPropertyDescriptor
                  , o = s(r, "name")
                  , c = o && "something" === function() {}
                .name
                  , u = o && (!i || i && a(r, "name").configurable);
                e.exports = {
                    EXISTS: o,
                    PROPER: c,
                    CONFIGURABLE: u
                }
            },
            1702: function(e, t, n) {
                var i = n(4374)
                  , s = Function.prototype
                  , r = s.bind
                  , a = s.call
                  , o = i && r.bind(a, a);
                e.exports = i ? function(e) {
                    return e && o(e)
                }
                : function(e) {
                    return e && function() {
                        return a.apply(e, arguments)
                    }
                }
            },
            5005: function(e, t, n) {
                var i = n(7854)
                  , s = n(614)
                  , r = function(e) {
                    return s(e) ? e : void 0
                };
                e.exports = function(e, t) {
                    return arguments.length < 2 ? r(i[e]) : i[e] && i[e][t]
                }
            },
            1246: function(e, t, n) {
                var i = n(648)
                  , s = n(8173)
                  , r = n(8554)
                  , a = n(7497)
                  , o = n(5112)("iterator");
                e.exports = function(e) {
                    if (!r(e))
                        return s(e, o) || s(e, "@@iterator") || a[i(e)]
                }
            },
            4121: function(e, t, n) {
                var i = n(6916)
                  , s = n(9662)
                  , r = n(9670)
                  , a = n(6330)
                  , o = n(1246)
                  , c = TypeError;
                e.exports = function(e, t) {
                    var n = arguments.length < 2 ? o(e) : t;
                    if (s(n))
                        return r(i(n, e));
                    throw c(a(e) + " is not iterable")
                }
            },
            8173: function(e, t, n) {
                var i = n(9662)
                  , s = n(8554);
                e.exports = function(e, t) {
                    var n = e[t];
                    return s(n) ? void 0 : i(n)
                }
            },
            647: function(e, t, n) {
                var i = n(1702)
                  , s = n(7908)
                  , r = Math.floor
                  , a = i("".charAt)
                  , o = i("".replace)
                  , c = i("".slice)
                  , u = /\$([$&'`]|\d{1,2}|<[^>]*>)/g
                  , l = /\$([$&'`]|\d{1,2})/g;
                e.exports = function(e, t, n, i, h, d) {
                    var g = n + e.length
                      , f = i.length
                      , p = l;
                    return void 0 !== h && (h = s(h),
                    p = u),
                    o(d, p, (function(s, o) {
                        var u;
                        switch (a(o, 0)) {
                        case "$":
                            return "$";
                        case "&":
                            return e;
                        case "`":
                            return c(t, 0, n);
                        case "'":
                            return c(t, g);
                        case "<":
                            u = h[c(o, 1, -1)];
                            break;
                        default:
                            var l = +o;
                            if (0 === l)
                                return s;
                            if (l > f) {
                                var d = r(l / 10);
                                return 0 === d ? s : d <= f ? void 0 === i[d - 1] ? a(o, 1) : i[d - 1] + a(o, 1) : s
                            }
                            u = i[l - 1]
                        }
                        return void 0 === u ? "" : u
                    }
                    ))
                }
            },
            7854: function(e, t, n) {
                var i = function(e) {
                    return e && e.Math == Math && e
                };
                e.exports = i("object" == typeof globalThis && globalThis) || i("object" == typeof window && window) || i("object" == typeof self && self) || i("object" == typeof n.g && n.g) || function() {
                    return this
                }() || Function("return this")()
            },
            2597: function(e, t, n) {
                var i = n(1702)
                  , s = n(7908)
                  , r = i({}.hasOwnProperty);
                e.exports = Object.hasOwn || function(e, t) {
                    return r(s(e), t)
                }
            },
            3501: function(e) {
                e.exports = {}
            },
            842: function(e, t, n) {
                var i = n(7854);
                e.exports = function(e, t) {
                    var n = i.console;
                    n && n.error && (1 == arguments.length ? n.error(e) : n.error(e, t))
                }
            },
            490: function(e, t, n) {
                var i = n(5005);
                e.exports = i("document", "documentElement")
            },
            4664: function(e, t, n) {
                var i = n(9781)
                  , s = n(7293)
                  , r = n(317);
                e.exports = !i && !s((function() {
                    return 7 != Object.defineProperty(r("div"), "a", {
                        get: function() {
                            return 7
                        }
                    }).a
                }
                ))
            },
            8361: function(e, t, n) {
                var i = n(1702)
                  , s = n(7293)
                  , r = n(4326)
                  , a = Object
                  , o = i("".split);
                e.exports = s((function() {
                    return !a("z").propertyIsEnumerable(0)
                }
                )) ? function(e) {
                    return "String" == r(e) ? o(e, "") : a(e)
                }
                : a
            },
            9587: function(e, t, n) {
                var i = n(614)
                  , s = n(111)
                  , r = n(7674);
                e.exports = function(e, t, n) {
                    var a, o;
                    return r && i(a = t.constructor) && a !== n && s(o = a.prototype) && o !== n.prototype && r(e, o),
                    e
                }
            },
            2788: function(e, t, n) {
                var i = n(1702)
                  , s = n(614)
                  , r = n(5465)
                  , a = i(Function.toString);
                s(r.inspectSource) || (r.inspectSource = function(e) {
                    return a(e)
                }
                ),
                e.exports = r.inspectSource
            },
            2423: function(e, t, n) {
                var i = n(2109)
                  , s = n(1702)
                  , r = n(3501)
                  , a = n(111)
                  , o = n(2597)
                  , c = n(3070).f
                  , u = n(8006)
                  , l = n(1156)
                  , h = n(2050)
                  , d = n(9711)
                  , g = n(6677)
                  , f = !1
                  , p = d("meta")
                  , v = 0
                  , y = function(e) {
                    c(e, p, {
                        value: {
                            objectID: "O" + v++,
                            weakData: {}
                        }
                    })
                }
                  , E = e.exports = {
                    enable: function() {
                        E.enable = function() {}
                        ,
                        f = !0;
                        var e = u.f
                          , t = s([].splice)
                          , n = {};
                        n[p] = 1,
                        e(n).length && (u.f = function(n) {
                            for (var i = e(n), s = 0, r = i.length; s < r; s++)
                                if (i[s] === p) {
                                    t(i, s, 1);
                                    break
                                }
                            return i
                        }
                        ,
                        i({
                            target: "Object",
                            stat: !0,
                            forced: !0
                        }, {
                            getOwnPropertyNames: l.f
                        }))
                    },
                    fastKey: function(e, t) {
                        if (!a(e))
                            return "symbol" == typeof e ? e : ("string" == typeof e ? "S" : "P") + e;
                        if (!o(e, p)) {
                            if (!h(e))
                                return "F";
                            if (!t)
                                return "E";
                            y(e)
                        }
                        return e[p].objectID
                    },
                    getWeakData: function(e, t) {
                        if (!o(e, p)) {
                            if (!h(e))
                                return !0;
                            if (!t)
                                return !1;
                            y(e)
                        }
                        return e[p].weakData
                    },
                    onFreeze: function(e) {
                        return g && f && h(e) && !o(e, p) && y(e),
                        e
                    }
                };
                r[p] = !0
            },
            9909: function(e, t, n) {
                var i, s, r, a = n(4811), o = n(7854), c = n(1702), u = n(111), l = n(8880), h = n(2597), d = n(5465), g = n(6200), f = n(3501), p = "Object already initialized", v = o.TypeError, y = o.WeakMap;
                if (a || d.state) {
                    var E = d.state || (d.state = new y)
                      , T = c(E.get)
                      , m = c(E.has)
                      , A = c(E.set);
                    i = function(e, t) {
                        if (m(E, e))
                            throw v(p);
                        return t.facade = e,
                        A(E, e, t),
                        t
                    }
                    ,
                    s = function(e) {
                        return T(E, e) || {}
                    }
                    ,
                    r = function(e) {
                        return m(E, e)
                    }
                } else {
                    var L = g("state");
                    f[L] = !0,
                    i = function(e, t) {
                        if (h(e, L))
                            throw v(p);
                        return t.facade = e,
                        l(e, L, t),
                        t
                    }
                    ,
                    s = function(e) {
                        return h(e, L) ? e[L] : {}
                    }
                    ,
                    r = function(e) {
                        return h(e, L)
                    }
                }
                e.exports = {
                    set: i,
                    get: s,
                    has: r,
                    enforce: function(e) {
                        return r(e) ? s(e) : i(e, {})
                    },
                    getterFor: function(e) {
                        return function(t) {
                            var n;
                            if (!u(t) || (n = s(t)).type !== e)
                                throw v("Incompatible receiver, " + e + " required");
                            return n
                        }
                    }
                }
            },
            7659: function(e, t, n) {
                var i = n(5112)
                  , s = n(7497)
                  , r = i("iterator")
                  , a = Array.prototype;
                e.exports = function(e) {
                    return void 0 !== e && (s.Array === e || a[r] === e)
                }
            },
            3157: function(e, t, n) {
                var i = n(4326);
                e.exports = Array.isArray || function(e) {
                    return "Array" == i(e)
                }
            },
            614: function(e) {
                e.exports = function(e) {
                    return "function" == typeof e
                }
            },
            4411: function(e, t, n) {
                var i = n(1702)
                  , s = n(7293)
                  , r = n(614)
                  , a = n(648)
                  , o = n(5005)
                  , c = n(2788)
                  , u = function() {}
                  , l = []
                  , h = o("Reflect", "construct")
                  , d = /^\s*(?:class|function)\b/
                  , g = i(d.exec)
                  , f = !d.exec(u)
                  , p = function(e) {
                    if (!r(e))
                        return !1;
                    try {
                        return h(u, l, e),
                        !0
                    } catch (e) {
                        return !1
                    }
                }
                  , v = function(e) {
                    if (!r(e))
                        return !1;
                    switch (a(e)) {
                    case "AsyncFunction":
                    case "GeneratorFunction":
                    case "AsyncGeneratorFunction":
                        return !1
                    }
                    try {
                        return f || !!g(d, c(e))
                    } catch (e) {
                        return !0
                    }
                };
                v.sham = !0,
                e.exports = !h || s((function() {
                    var e;
                    return p(p.call) || !p(Object) || !p((function() {
                        e = !0
                    }
                    )) || e
                }
                )) ? v : p
            },
            4705: function(e, t, n) {
                var i = n(7293)
                  , s = n(614)
                  , r = /#|\.prototype\./
                  , a = function(e, t) {
                    var n = c[o(e)];
                    return n == l || n != u && (s(t) ? i(t) : !!t)
                }
                  , o = a.normalize = function(e) {
                    return String(e).replace(r, ".").toLowerCase()
                }
                  , c = a.data = {}
                  , u = a.NATIVE = "N"
                  , l = a.POLYFILL = "P";
                e.exports = a
            },
            8554: function(e) {
                e.exports = function(e) {
                    return null == e
                }
            },
            111: function(e, t, n) {
                var i = n(614)
                  , s = "object" == typeof document && document.all
                  , r = void 0 === s && void 0 !== s;
                e.exports = r ? function(e) {
                    return "object" == typeof e ? null !== e : i(e) || e === s
                }
                : function(e) {
                    return "object" == typeof e ? null !== e : i(e)
                }
            },
            1913: function(e) {
                e.exports = !1
            },
            7850: function(e, t, n) {
                var i = n(111)
                  , s = n(4326)
                  , r = n(5112)("match");
                e.exports = function(e) {
                    var t;
                    return i(e) && (void 0 !== (t = e[r]) ? !!t : "RegExp" == s(e))
                }
            },
            2190: function(e, t, n) {
                var i = n(5005)
                  , s = n(614)
                  , r = n(7976)
                  , a = n(3307)
                  , o = Object;
                e.exports = a ? function(e) {
                    return "symbol" == typeof e
                }
                : function(e) {
                    var t = i("Symbol");
                    return s(t) && r(t.prototype, o(e))
                }
            },
            408: function(e, t, n) {
                var i = n(9974)
                  , s = n(6916)
                  , r = n(9670)
                  , a = n(6330)
                  , o = n(7659)
                  , c = n(6244)
                  , u = n(7976)
                  , l = n(4121)
                  , h = n(1246)
                  , d = n(9212)
                  , g = TypeError
                  , f = function(e, t) {
                    this.stopped = e,
                    this.result = t
                }
                  , p = f.prototype;
                e.exports = function(e, t, n) {
                    var v, y, E, T, m, A, L, R = n && n.that, O = !(!n || !n.AS_ENTRIES), b = !(!n || !n.IS_RECORD), S = !(!n || !n.IS_ITERATOR), _ = !(!n || !n.INTERRUPTED), k = i(t, R), I = function(e) {
                        return v && d(v, "normal", e),
                        new f(!0,e)
                    }, C = function(e) {
                        return O ? (r(e),
                        _ ? k(e[0], e[1], I) : k(e[0], e[1])) : _ ? k(e, I) : k(e)
                    };
                    if (b)
                        v = e.iterator;
                    else if (S)
                        v = e;
                    else {
                        if (!(y = h(e)))
                            throw g(a(e) + " is not iterable");
                        if (o(y)) {
                            for (E = 0,
                            T = c(e); T > E; E++)
                                if ((m = C(e[E])) && u(p, m))
                                    return m;
                            return new f(!1)
                        }
                        v = l(e, y)
                    }
                    for (A = b ? e.next : v.next; !(L = s(A, v)).done; ) {
                        try {
                            m = C(L.value)
                        } catch (e) {
                            d(v, "throw", e)
                        }
                        if ("object" == typeof m && m && u(p, m))
                            return m
                    }
                    return new f(!1)
                }
            },
            9212: function(e, t, n) {
                var i = n(6916)
                  , s = n(9670)
                  , r = n(8173);
                e.exports = function(e, t, n) {
                    var a, o;
                    s(e);
                    try {
                        if (!(a = r(e, "return"))) {
                            if ("throw" === t)
                                throw n;
                            return n
                        }
                        a = i(a, e)
                    } catch (e) {
                        o = !0,
                        a = e
                    }
                    if ("throw" === t)
                        throw n;
                    if (o)
                        throw a;
                    return s(a),
                    n
                }
            },
            3061: function(e, t, n) {
                //"use strict";
                var i = n(3383).IteratorPrototype
                  , s = n(30)
                  , r = n(9114)
                  , a = n(8003)
                  , o = n(7497)
                  , c = function() {
                    return this
                };
                e.exports = function(e, t, n, u) {
                    var l = t + " Iterator";
                    return e.prototype = s(i, {
                        next: r(+!u, n)
                    }),
                    a(e, l, !1, !0),
                    o[l] = c,
                    e
                }
            },
            1656: function(e, t, n) {
                //"use strict";
                var i = n(2109)
                  , s = n(6916)
                  , r = n(1913)
                  , a = n(6530)
                  , o = n(614)
                  , c = n(3061)
                  , u = n(9518)
                  , l = n(7674)
                  , h = n(8003)
                  , d = n(8880)
                  , g = n(8052)
                  , f = n(5112)
                  , p = n(7497)
                  , v = n(3383)
                  , y = a.PROPER
                  , E = a.CONFIGURABLE
                  , T = v.IteratorPrototype
                  , m = v.BUGGY_SAFARI_ITERATORS
                  , A = f("iterator")
                  , L = "keys"
                  , R = "values"
                  , O = "entries"
                  , b = function() {
                    return this
                };
                e.exports = function(e, t, n, a, f, v, S) {
                    c(n, t, a);
                    var _, k, I, C = function(e) {
                        if (e === f && D)
                            return D;
                        if (!m && e in G)
                            return G[e];
                        switch (e) {
                        case L:
                        case R:
                        case O:
                            return function() {
                                return new n(this,e)
                            }
                        }
                        return function() {
                            return new n(this)
                        }
                    }, x = t + " Iterator", M = !1, G = e.prototype, P = G[A] || G["@@iterator"] || f && G[f], D = !m && P || C(f), w = "Array" == t && G.entries || P;
                    if (w && (_ = u(w.call(new e))) !== Object.prototype && _.next && (r || u(_) === T || (l ? l(_, T) : o(_[A]) || g(_, A, b)),
                    h(_, x, !0, !0),
                    r && (p[x] = b)),
                    y && f == R && P && P.name !== R && (!r && E ? d(G, "name", R) : (M = !0,
                    D = function() {
                        return s(P, this)
                    }
                    )),
                    f)
                        if (k = {
                            values: C(R),
                            keys: v ? D : C(L),
                            entries: C(O)
                        },
                        S)
                            for (I in k)
                                (m || M || !(I in G)) && g(G, I, k[I]);
                        else
                            i({
                                target: t,
                                proto: !0,
                                forced: m || M
                            }, k);
                    return r && !S || G[A] === D || g(G, A, D, {
                        name: f
                    }),
                    p[t] = D,
                    k
                }
            },
            3383: function(e, t, n) {
                //"use strict";
                var i, s, r, a = n(7293), o = n(614), c = n(111), u = n(30), l = n(9518), h = n(8052), d = n(5112), g = n(1913), f = d("iterator"), p = !1;
                [].keys && ("next"in (r = [].keys()) ? (s = l(l(r))) !== Object.prototype && (i = s) : p = !0),
                !c(i) || a((function() {
                    var e = {};
                    return i[f].call(e) !== e
                }
                )) ? i = {} : g && (i = u(i)),
                o(i[f]) || h(i, f, (function() {
                    return this
                }
                )),
                e.exports = {
                    IteratorPrototype: i,
                    BUGGY_SAFARI_ITERATORS: p
                }
            },
            7497: function(e) {
                e.exports = {}
            },
            6244: function(e, t, n) {
                var i = n(7466);
                e.exports = function(e) {
                    return i(e.length)
                }
            },
            6339: function(e, t, n) {
                var i = n(7293)
                  , s = n(614)
                  , r = n(2597)
                  , a = n(9781)
                  , o = n(6530).CONFIGURABLE
                  , c = n(2788)
                  , u = n(9909)
                  , l = u.enforce
                  , h = u.get
                  , d = Object.defineProperty
                  , g = a && !i((function() {
                    return 8 !== d((function() {}
                    ), "length", {
                        value: 8
                    }).length
                }
                ))
                  , f = String(String).split("String")
                  , p = e.exports = function(e, t, n) {
                    "Symbol(" === String(t).slice(0, 7) && (t = "[" + String(t).replace(/^Symbol\(([^)]*)\)/, "$1") + "]"),
                    n && n.getter && (t = "get " + t),
                    n && n.setter && (t = "set " + t),
                    (!r(e, "name") || o && e.name !== t) && (a ? d(e, "name", {
                        value: t,
                        configurable: !0
                    }) : e.name = t),
                    g && n && r(n, "arity") && e.length !== n.arity && d(e, "length", {
                        value: n.arity
                    });
                    try {
                        n && r(n, "constructor") && n.constructor ? a && d(e, "prototype", {
                            writable: !1
                        }) : e.prototype && (e.prototype = void 0)
                    } catch (e) {}
                    var i = l(e);
                    return r(i, "source") || (i.source = f.join("string" == typeof t ? t : "")),
                    e
                }
                ;
                Function.prototype.toString = p((function() {
                    return s(this) && h(this).source || c(this)
                }
                ), "toString")
            },
            4758: function(e) {
                var t = Math.ceil
                  , n = Math.floor;
                e.exports = Math.trunc || function(e) {
                    var i = +e;
                    return (i > 0 ? n : t)(i)
                }
            },
            5948: function(e, t, n) {
                var i, s, r, a, o, c, u, l, h = n(7854), d = n(9974), g = n(1236).f, f = n(261).set, p = n(6833), v = n(1528), y = n(1036), E = n(5268), T = h.MutationObserver || h.WebKitMutationObserver, m = h.document, A = h.process, L = h.Promise, R = g(h, "queueMicrotask"), O = R && R.value;
                O || (i = function() {
                    var e, t;
                    for (E && (e = A.domain) && e.exit(); s; ) {
                        t = s.fn,
                        s = s.next;
                        try {
                            t()
                        } catch (e) {
                            throw s ? a() : r = void 0,
                            e
                        }
                    }
                    r = void 0,
                    e && e.enter()
                }
                ,
                p || E || y || !T || !m ? !v && L && L.resolve ? ((u = L.resolve(void 0)).constructor = L,
                l = d(u.then, u),
                a = function() {
                    l(i)
                }
                ) : E ? a = function() {
                    A.nextTick(i)
                }
                : (f = d(f, h),
                a = function() {
                    f(i)
                }
                ) : (o = !0,
                c = m.createTextNode(""),
                new T(i).observe(c, {
                    characterData: !0
                }),
                a = function() {
                    c.data = o = !o
                }
                )),
                e.exports = O || function(e) {
                    var t = {
                        fn: e,
                        next: void 0
                    };
                    r && (r.next = t),
                    s || (s = t,
                    a()),
                    r = t
                }
            },
            8523: function(e, t, n) {
                //"use strict";
                var i = n(9662)
                  , s = TypeError
                  , r = function(e) {
                    var t, n;
                    this.promise = new e((function(e, i) {
                        if (void 0 !== t || void 0 !== n)
                            throw s("Bad Promise constructor");
                        t = e,
                        n = i
                    }
                    )),
                    this.resolve = i(t),
                    this.reject = i(n)
                };
                e.exports.f = function(e) {
                    return new r(e)
                }
            },
            3929: function(e, t, n) {
                var i = n(7850)
                  , s = TypeError;
                e.exports = function(e) {
                    if (i(e))
                        throw s("The method doesn't accept regular expressions");
                    return e
                }
            },
            1574: function(e, t, n) {
                //"use strict";
                var i = n(9781)
                  , s = n(1702)
                  , r = n(6916)
                  , a = n(7293)
                  , o = n(1956)
                  , c = n(5181)
                  , u = n(5296)
                  , l = n(7908)
                  , h = n(8361)
                  , d = Object.assign
                  , g = Object.defineProperty
                  , f = s([].concat);
                e.exports = !d || a((function() {
                    if (i && 1 !== d({
                        b: 1
                    }, d(g({}, "a", {
                        enumerable: !0,
                        get: function() {
                            g(this, "b", {
                                value: 3,
                                enumerable: !1
                            })
                        }
                    }), {
                        b: 2
                    })).b)
                        return !0;
                    var e = {}
                      , t = {}
                      , n = Symbol()
                      , s = "abcdefghijklmnopqrst";
                    return e[n] = 7,
                    s.split("").forEach((function(e) {
                        t[e] = e
                    }
                    )),
                    7 != d({}, e)[n] || o(d({}, t)).join("") != s
                }
                )) ? function(e, t) {
                    for (var n = l(e), s = arguments.length, a = 1, d = c.f, g = u.f; s > a; )
                        for (var p, v = h(arguments[a++]), y = d ? f(o(v), d(v)) : o(v), E = y.length, T = 0; E > T; )
                            p = y[T++],
                            i && !r(g, v, p) || (n[p] = v[p]);
                    return n
                }
                : d
            },
            30: function(e, t, n) {
                var i, s = n(9670), r = n(6048), a = n(748), o = n(3501), c = n(490), u = n(317), l = n(6200)("IE_PROTO"), h = function() {}, d = function(e) {
                    return "<script>" + e + "<\/script>"
                }, g = function(e) {
                    e.write(d("")),
                    e.close();
                    var t = e.parentWindow.Object;
                    return e = null,
                    t
                }, f = function() {
                    try {
                        i = new ActiveXObject("htmlfile")
                    } catch (e) {}
                    var e, t;
                    f = "undefined" != typeof document ? document.domain && i ? g(i) : ((t = u("iframe")).style.display = "none",
                    c.appendChild(t),
                    t.src = String("javascript:"),
                    (e = t.contentWindow.document).open(),
                    e.write(d("document.F=Object")),
                    e.close(),
                    e.F) : g(i);
                    for (var n = a.length; n--; )
                        delete f.prototype[a[n]];
                    return f()
                };
                o[l] = !0,
                e.exports = Object.create || function(e, t) {
                    var n;
                    return null !== e ? (h.prototype = s(e),
                    n = new h,
                    h.prototype = null,
                    n[l] = e) : n = f(),
                    void 0 === t ? n : r.f(n, t)
                }
            },
            6048: function(e, t, n) {
                var i = n(9781)
                  , s = n(3353)
                  , r = n(3070)
                  , a = n(9670)
                  , o = n(5656)
                  , c = n(1956);
                t.f = i && !s ? Object.defineProperties : function(e, t) {
                    a(e);
                    for (var n, i = o(t), s = c(t), u = s.length, l = 0; u > l; )
                        r.f(e, n = s[l++], i[n]);
                    return e
                }
            },
            3070: function(e, t, n) {
                var i = n(9781)
                  , s = n(4664)
                  , r = n(3353)
                  , a = n(9670)
                  , o = n(4948)
                  , c = TypeError
                  , u = Object.defineProperty
                  , l = Object.getOwnPropertyDescriptor;
                t.f = i ? r ? function(e, t, n) {
                    if (a(e),
                    t = o(t),
                    a(n),
                    "function" == typeof e && "prototype" === t && "value"in n && "writable"in n && !n.writable) {
                        var i = l(e, t);
                        i && i.writable && (e[t] = n.value,
                        n = {
                            configurable: "configurable"in n ? n.configurable : i.configurable,
                            enumerable: "enumerable"in n ? n.enumerable : i.enumerable,
                            writable: !1
                        })
                    }
                    return u(e, t, n)
                }
                : u : function(e, t, n) {
                    if (a(e),
                    t = o(t),
                    a(n),
                    s)
                        try {
                            return u(e, t, n)
                        } catch (e) {}
                    if ("get"in n || "set"in n)
                        throw c("Accessors not supported");
                    return "value"in n && (e[t] = n.value),
                    e
                }
            },
            1236: function(e, t, n) {
                var i = n(9781)
                  , s = n(6916)
                  , r = n(5296)
                  , a = n(9114)
                  , o = n(5656)
                  , c = n(4948)
                  , u = n(2597)
                  , l = n(4664)
                  , h = Object.getOwnPropertyDescriptor;
                t.f = i ? h : function(e, t) {
                    if (e = o(e),
                    t = c(t),
                    l)
                        try {
                            return h(e, t)
                        } catch (e) {}
                    if (u(e, t))
                        return a(!s(r.f, e, t), e[t])
                }
            },
            1156: function(e, t, n) {
                var i = n(4326)
                  , s = n(5656)
                  , r = n(8006).f
                  , a = n(1589)
                  , o = "object" == typeof window && window && Object.getOwnPropertyNames ? Object.getOwnPropertyNames(window) : [];
                e.exports.f = function(e) {
                    return o && "Window" == i(e) ? function(e) {
                        try {
                            return r(e)
                        } catch (e) {
                            return a(o)
                        }
                    }(e) : r(s(e))
                }
            },
            8006: function(e, t, n) {
                var i = n(6324)
                  , s = n(748).concat("length", "prototype");
                t.f = Object.getOwnPropertyNames || function(e) {
                    return i(e, s)
                }
            },
            5181: function(e, t) {
                t.f = Object.getOwnPropertySymbols
            },
            9518: function(e, t, n) {
                var i = n(2597)
                  , s = n(614)
                  , r = n(7908)
                  , a = n(6200)
                  , o = n(8544)
                  , c = a("IE_PROTO")
                  , u = Object
                  , l = u.prototype;
                e.exports = o ? u.getPrototypeOf : function(e) {
                    var t = r(e);
                    if (i(t, c))
                        return t[c];
                    var n = t.constructor;
                    return s(n) && t instanceof n ? n.prototype : t instanceof u ? l : null
                }
            },
            2050: function(e, t, n) {
                var i = n(7293)
                  , s = n(111)
                  , r = n(4326)
                  , a = n(7556)
                  , o = Object.isExtensible
                  , c = i((function() {
                    o(1)
                }
                ));
                e.exports = c || a ? function(e) {
                    return !!s(e) && (!a || "ArrayBuffer" != r(e)) && (!o || o(e))
                }
                : o
            },
            7976: function(e, t, n) {
                var i = n(1702);
                e.exports = i({}.isPrototypeOf)
            },
            6324: function(e, t, n) {
                var i = n(1702)
                  , s = n(2597)
                  , r = n(5656)
                  , a = n(1318).indexOf
                  , o = n(3501)
                  , c = i([].push);
                e.exports = function(e, t) {
                    var n, i = r(e), u = 0, l = [];
                    for (n in i)
                        !s(o, n) && s(i, n) && c(l, n);
                    for (; t.length > u; )
                        s(i, n = t[u++]) && (~a(l, n) || c(l, n));
                    return l
                }
            },
            1956: function(e, t, n) {
                var i = n(6324)
                  , s = n(748);
                e.exports = Object.keys || function(e) {
                    return i(e, s)
                }
            },
            5296: function(e, t) {
                //"use strict";
                var n = {}.propertyIsEnumerable
                  , i = Object.getOwnPropertyDescriptor
                  , s = i && !n.call({
                    1: 2
                }, 1);
                t.f = s ? function(e) {
                    var t = i(this, e);
                    return !!t && t.enumerable
                }
                : n
            },
            7674: function(e, t, n) {
                var i = n(1702)
                  , s = n(9670)
                  , r = n(6077);
                e.exports = Object.setPrototypeOf || ("__proto__"in {} ? function() {
                    var e, t = !1, n = {};
                    try {
                        (e = i(Object.getOwnPropertyDescriptor(Object.prototype, "__proto__").set))(n, []),
                        t = n instanceof Array
                    } catch (e) {}
                    return function(n, i) {
                        return s(n),
                        r(i),
                        t ? e(n, i) : n.__proto__ = i,
                        n
                    }
                }() : void 0)
            },
            288: function(e, t, n) {
                //"use strict";
                var i = n(1694)
                  , s = n(648);
                e.exports = i ? {}.toString : function() {
                    return "[object " + s(this) + "]"
                }
            },
            2140: function(e, t, n) {
                var i = n(6916)
                  , s = n(614)
                  , r = n(111)
                  , a = TypeError;
                e.exports = function(e, t) {
                    var n, o;
                    if ("string" === t && s(n = e.toString) && !r(o = i(n, e)))
                        return o;
                    if (s(n = e.valueOf) && !r(o = i(n, e)))
                        return o;
                    if ("string" !== t && s(n = e.toString) && !r(o = i(n, e)))
                        return o;
                    throw a("Can't convert object to primitive value")
                }
            },
            3887: function(e, t, n) {
                var i = n(5005)
                  , s = n(1702)
                  , r = n(8006)
                  , a = n(5181)
                  , o = n(9670)
                  , c = s([].concat);
                e.exports = i("Reflect", "ownKeys") || function(e) {
                    var t = r.f(o(e))
                      , n = a.f;
                    return n ? c(t, n(e)) : t
                }
            },
            857: function(e, t, n) {
                var i = n(7854);
                e.exports = i
            },
            2534: function(e) {
                e.exports = function(e) {
                    try {
                        return {
                            error: !1,
                            value: e()
                        }
                    } catch (e) {
                        return {
                            error: !0,
                            value: e
                        }
                    }
                }
            },
            3702: function(e, t, n) {
                var i = n(7854)
                  , s = n(2492)
                  , r = n(614)
                  , a = n(4705)
                  , o = n(2788)
                  , c = n(5112)
                  , u = n(7871)
                  , l = n(3823)
                  , h = n(1913)
                  , d = n(7392)
                  , g = s && s.prototype
                  , f = c("species")
                  , p = !1
                  , v = r(i.PromiseRejectionEvent)
                  , y = a("Promise", (function() {
                    var e = o(s)
                      , t = e !== String(s);
                    if (!t && 66 === d)
                        return !0;
                    if (h && (!g.catch || !g.finally))
                        return !0;
                    if (!d || d < 51 || !/native code/.test(e)) {
                        var n = new s((function(e) {
                            e(1)
                        }
                        ))
                          , i = function(e) {
                            e((function() {}
                            ), (function() {}
                            ))
                        };
                        if ((n.constructor = {})[f] = i,
                        !(p = n.then((function() {}
                        ))instanceof i))
                            return !0
                    }
                    return !t && (u || l) && !v
                }
                ));
                e.exports = {
                    CONSTRUCTOR: y,
                    REJECTION_EVENT: v,
                    SUBCLASSING: p
                }
            },
            2492: function(e, t, n) {
                var i = n(7854);
                e.exports = i.Promise
            },
            9478: function(e, t, n) {
                var i = n(9670)
                  , s = n(111)
                  , r = n(8523);
                e.exports = function(e, t) {
                    if (i(e),
                    s(t) && t.constructor === e)
                        return t;
                    var n = r.f(e);
                    return (0,
                    n.resolve)(t),
                    n.promise
                }
            },
            612: function(e, t, n) {
                var i = n(2492)
                  , s = n(7072)
                  , r = n(3702).CONSTRUCTOR;
                e.exports = r || !s((function(e) {
                    i.all(e).then(void 0, (function() {}
                    ))
                }
                ))
            },
            8572: function(e) {
                var t = function() {
                    this.head = null,
                    this.tail = null
                };
                t.prototype = {
                    add: function(e) {
                        var t = {
                            item: e,
                            next: null
                        };
                        this.head ? this.tail.next = t : this.head = t,
                        this.tail = t
                    },
                    get: function() {
                        var e = this.head;
                        if (e)
                            return this.head = e.next,
                            this.tail === e && (this.tail = null),
                            e.item
                    }
                },
                e.exports = t
            },
            7651: function(e, t, n) {
                var i = n(6916)
                  , s = n(9670)
                  , r = n(614)
                  , a = n(4326)
                  , o = n(2261)
                  , c = TypeError;
                e.exports = function(e, t) {
                    var n = e.exec;
                    if (r(n)) {
                        var u = i(n, e, t);
                        return null !== u && s(u),
                        u
                    }
                    if ("RegExp" === a(e))
                        return i(o, e, t);
                    throw c("RegExp#exec called on incompatible receiver")
                }
            },
            2261: function(e, t, n) {
                //"use strict";
                var i, s, r = n(6916), a = n(1702), o = n(1340), c = n(7066), u = n(2999), l = n(2309), h = n(30), d = n(9909).get, g = n(9441), f = n(7168), p = l("native-string-replace", String.prototype.replace), v = RegExp.prototype.exec, y = v, E = a("".charAt), T = a("".indexOf), m = a("".replace), A = a("".slice), L = (s = /b*/g,
                r(v, i = /a/, "a"),
                r(v, s, "a"),
                0 !== i.lastIndex || 0 !== s.lastIndex), R = u.BROKEN_CARET, O = void 0 !== /()??/.exec("")[1];
                (L || O || R || g || f) && (y = function(e) {
                    var t, n, i, s, a, u, l, g = this, f = d(g), b = o(e), S = f.raw;
                    if (S)
                        return S.lastIndex = g.lastIndex,
                        t = r(y, S, b),
                        g.lastIndex = S.lastIndex,
                        t;
                    var _ = f.groups
                      , k = R && g.sticky
                      , I = r(c, g)
                      , C = g.source
                      , x = 0
                      , M = b;
                    if (k && (I = m(I, "y", ""),
                    -1 === T(I, "g") && (I += "g"),
                    M = A(b, g.lastIndex),
                    g.lastIndex > 0 && (!g.multiline || g.multiline && "\n" !== E(b, g.lastIndex - 1)) && (C = "(?: " + C + ")",
                    M = " " + M,
                    x++),
                    n = new RegExp("^(?:" + C + ")",I)),
                    O && (n = new RegExp("^" + C + "$(?!\\s)",I)),
                    L && (i = g.lastIndex),
                    s = r(v, k ? n : g, M),
                    k ? s ? (s.input = A(s.input, x),
                    s[0] = A(s[0], x),
                    s.index = g.lastIndex,
                    g.lastIndex += s[0].length) : g.lastIndex = 0 : L && s && (g.lastIndex = g.global ? s.index + s[0].length : i),
                    O && s && s.length > 1 && r(p, s[0], n, (function() {
                        for (a = 1; a < arguments.length - 2; a++)
                            void 0 === arguments[a] && (s[a] = void 0)
                    }
                    )),
                    s && _)
                        for (s.groups = u = h(null),
                        a = 0; a < _.length; a++)
                            u[(l = _[a])[0]] = s[l[1]];
                    return s
                }
                ),
                e.exports = y
            },
            7066: function(e, t, n) {
                //"use strict";
                var i = n(9670);
                e.exports = function() {
                    var e = i(this)
                      , t = "";
                    return e.hasIndices && (t += "d"),
                    e.global && (t += "g"),
                    e.ignoreCase && (t += "i"),
                    e.multiline && (t += "m"),
                    e.dotAll && (t += "s"),
                    e.unicode && (t += "u"),
                    e.unicodeSets && (t += "v"),
                    e.sticky && (t += "y"),
                    t
                }
            },
            2999: function(e, t, n) {
                var i = n(7293)
                  , s = n(7854).RegExp
                  , r = i((function() {
                    var e = s("a", "y");
                    return e.lastIndex = 2,
                    null != e.exec("abcd")
                }
                ))
                  , a = r || i((function() {
                    return !s("a", "y").sticky
                }
                ))
                  , o = r || i((function() {
                    var e = s("^r", "gy");
                    return e.lastIndex = 2,
                    null != e.exec("str")
                }
                ));
                e.exports = {
                    BROKEN_CARET: o,
                    MISSED_STICKY: a,
                    UNSUPPORTED_Y: r
                }
            },
            9441: function(e, t, n) {
                var i = n(7293)
                  , s = n(7854).RegExp;
                e.exports = i((function() {
                    var e = s(".", "s");
                    return !(e.dotAll && e.exec("\n") && "s" === e.flags)
                }
                ))
            },
            7168: function(e, t, n) {
                var i = n(7293)
                  , s = n(7854).RegExp;
                e.exports = i((function() {
                    var e = s("(?<a>b)", "g");
                    return "b" !== e.exec("b").groups.a || "bc" !== "b".replace(e, "$<a>c")
                }
                ))
            },
            4488: function(e, t, n) {
                var i = n(8554)
                  , s = TypeError;
                e.exports = function(e) {
                    if (i(e))
                        throw s("Can't call method on " + e);
                    return e
                }
            },
            6340: function(e, t, n) {
                //"use strict";
                var i = n(5005)
                  , s = n(3070)
                  , r = n(5112)
                  , a = n(9781)
                  , o = r("species");
                e.exports = function(e) {
                    var t = i(e)
                      , n = s.f;
                    a && t && !t[o] && n(t, o, {
                        configurable: !0,
                        get: function() {
                            return this
                        }
                    })
                }
            },
            8003: function(e, t, n) {
                var i = n(3070).f
                  , s = n(2597)
                  , r = n(5112)("toStringTag");
                e.exports = function(e, t, n) {
                    e && !n && (e = e.prototype),
                    e && !s(e, r) && i(e, r, {
                        configurable: !0,
                        value: t
                    })
                }
            },
            6200: function(e, t, n) {
                var i = n(2309)
                  , s = n(9711)
                  , r = i("keys");
                e.exports = function(e) {
                    return r[e] || (r[e] = s(e))
                }
            },
            5465: function(e, t, n) {
                var i = n(7854)
                  , s = n(3072)
                  , r = "__core-js_shared__"
                  , a = i[r] || s(r, {});
                e.exports = a
            },
            2309: function(e, t, n) {
                var i = n(1913)
                  , s = n(5465);
                (e.exports = function(e, t) {
                    return s[e] || (s[e] = void 0 !== t ? t : {})
                }
                )("versions", []).push({
                    version: "3.25.0",
                    mode: i ? "pure" : "global",
                    copyright: "© 2014-2022 Denis Pushkarev (zloirock.ru)",
                    license: "https://github.com/zloirock/core-js/blob/v3.25.0/LICENSE",
                    source: "https://github.com/zloirock/core-js"
                })
            },
            6707: function(e, t, n) {
                var i = n(9670)
                  , s = n(9483)
                  , r = n(8554)
                  , a = n(5112)("species");
                e.exports = function(e, t) {
                    var n, o = i(e).constructor;
                    return void 0 === o || r(n = i(o)[a]) ? t : s(n)
                }
            },
            8710: function(e, t, n) {
                var i = n(1702)
                  , s = n(9303)
                  , r = n(1340)
                  , a = n(4488)
                  , o = i("".charAt)
                  , c = i("".charCodeAt)
                  , u = i("".slice)
                  , l = function(e) {
                    return function(t, n) {
                        var i, l, h = r(a(t)), d = s(n), g = h.length;
                        return d < 0 || d >= g ? e ? "" : void 0 : (i = c(h, d)) < 55296 || i > 56319 || d + 1 === g || (l = c(h, d + 1)) < 56320 || l > 57343 ? e ? o(h, d) : i : e ? u(h, d, d + 2) : l - 56320 + (i - 55296 << 10) + 65536
                    }
                };
                e.exports = {
                    codeAt: l(!1),
                    charAt: l(!0)
                }
            },
            6091: function(e, t, n) {
                var i = n(6530).PROPER
                  , s = n(7293)
                  , r = n(1361);
                e.exports = function(e) {
                    return s((function() {
                        return !!r[e]() || "​᠎" !== "​᠎"[e]() || i && r[e].name !== e
                    }
                    ))
                }
            },
            3111: function(e, t, n) {
                var i = n(1702)
                  , s = n(4488)
                  , r = n(1340)
                  , a = n(1361)
                  , o = i("".replace)
                  , c = "[" + a + "]"
                  , u = RegExp("^" + c + c + "*")
                  , l = RegExp(c + c + "*$")
                  , h = function(e) {
                    return function(t) {
                        var n = r(s(t));
                        return 1 & e && (n = o(n, u, "")),
                        2 & e && (n = o(n, l, "")),
                        n
                    }
                };
                e.exports = {
                    start: h(1),
                    end: h(2),
                    trim: h(3)
                }
            },
            6293: function(e, t, n) {
                var i = n(7392)
                  , s = n(7293);
                e.exports = !!Object.getOwnPropertySymbols && !s((function() {
                    var e = Symbol();
                    return !String(e) || !(Object(e)instanceof Symbol) || !Symbol.sham && i && i < 41
                }
                ))
            },
            6532: function(e, t, n) {
                var i = n(6916)
                  , s = n(5005)
                  , r = n(5112)
                  , a = n(8052);
                e.exports = function() {
                    var e = s("Symbol")
                      , t = e && e.prototype
                      , n = t && t.valueOf
                      , o = r("toPrimitive");
                    t && !t[o] && a(t, o, (function(e) {
                        return i(n, this)
                    }
                    ), {
                        arity: 1
                    })
                }
            },
            2015: function(e, t, n) {
                var i = n(6293);
                e.exports = i && !!Symbol.for && !!Symbol.keyFor
            },
            261: function(e, t, n) {
                var i, s, r, a, o = n(7854), c = n(2104), u = n(9974), l = n(614), h = n(2597), d = n(7293), g = n(490), f = n(206), p = n(317), v = n(8053), y = n(6833), E = n(5268), T = o.setImmediate, m = o.clearImmediate, A = o.process, L = o.Dispatch, R = o.Function, O = o.MessageChannel, b = o.String, S = 0, _ = {};
                try {
                    i = o.location
                } catch (e) {}
                var k = function(e) {
                    if (h(_, e)) {
                        var t = _[e];
                        delete _[e],
                        t()
                    }
                }
                  , I = function(e) {
                    return function() {
                        k(e)
                    }
                }
                  , C = function(e) {
                    k(e.data)
                }
                  , x = function(e) {
                    o.postMessage(b(e), i.protocol + "//" + i.host)
                };
                T && m || (T = function(e) {
                    v(arguments.length, 1);
                    var t = l(e) ? e : R(e)
                      , n = f(arguments, 1);
                    return _[++S] = function() {
                        c(t, void 0, n)
                    }
                    ,
                    s(S),
                    S
                }
                ,
                m = function(e) {
                    delete _[e]
                }
                ,
                E ? s = function(e) {
                    A.nextTick(I(e))
                }
                : L && L.now ? s = function(e) {
                    L.now(I(e))
                }
                : O && !y ? (a = (r = new O).port2,
                r.port1.onmessage = C,
                s = u(a.postMessage, a)) : o.addEventListener && l(o.postMessage) && !o.importScripts && i && "file:" !== i.protocol && !d(x) ? (s = x,
                o.addEventListener("message", C, !1)) : s = "onreadystatechange"in p("script") ? function(e) {
                    g.appendChild(p("script")).onreadystatechange = function() {
                        g.removeChild(this),
                        k(e)
                    }
                }
                : function(e) {
                    setTimeout(I(e), 0)
                }
                ),
                e.exports = {
                    set: T,
                    clear: m
                }
            },
            1400: function(e, t, n) {
                var i = n(9303)
                  , s = Math.max
                  , r = Math.min;
                e.exports = function(e, t) {
                    var n = i(e);
                    return n < 0 ? s(n + t, 0) : r(n, t)
                }
            },
            5656: function(e, t, n) {
                var i = n(8361)
                  , s = n(4488);
                e.exports = function(e) {
                    return i(s(e))
                }
            },
            9303: function(e, t, n) {
                var i = n(4758);
                e.exports = function(e) {
                    var t = +e;
                    return t != t || 0 === t ? 0 : i(t)
                }
            },
            7466: function(e, t, n) {
                var i = n(9303)
                  , s = Math.min;
                e.exports = function(e) {
                    return e > 0 ? s(i(e), 9007199254740991) : 0
                }
            },
            7908: function(e, t, n) {
                var i = n(4488)
                  , s = Object;
                e.exports = function(e) {
                    return s(i(e))
                }
            },
            7593: function(e, t, n) {
                var i = n(6916)
                  , s = n(111)
                  , r = n(2190)
                  , a = n(8173)
                  , o = n(2140)
                  , c = n(5112)
                  , u = TypeError
                  , l = c("toPrimitive");
                e.exports = function(e, t) {
                    if (!s(e) || r(e))
                        return e;
                    var n, c = a(e, l);
                    if (c) {
                        if (void 0 === t && (t = "default"),
                        n = i(c, e, t),
                        !s(n) || r(n))
                            return n;
                        throw u("Can't convert object to primitive value")
                    }
                    return void 0 === t && (t = "number"),
                    o(e, t)
                }
            },
            4948: function(e, t, n) {
                var i = n(7593)
                  , s = n(2190);
                e.exports = function(e) {
                    var t = i(e, "string");
                    return s(t) ? t : t + ""
                }
            },
            1694: function(e, t, n) {
                var i = {};
                i[n(5112)("toStringTag")] = "z",
                e.exports = "[object z]" === String(i)
            },
            1340: function(e, t, n) {
                var i = n(648)
                  , s = String;
                e.exports = function(e) {
                    if ("Symbol" === i(e))
                        throw TypeError("Cannot convert a Symbol value to a string");
                    return s(e)
                }
            },
            6330: function(e) {
                var t = String;
                e.exports = function(e) {
                    try {
                        return t(e)
                    } catch (e) {
                        return "Object"
                    }
                }
            },
            9711: function(e, t, n) {
                var i = n(1702)
                  , s = 0
                  , r = Math.random()
                  , a = i(1..toString);
                e.exports = function(e) {
                    return "Symbol(" + (void 0 === e ? "" : e) + ")_" + a(++s + r, 36)
                }
            },
            3307: function(e, t, n) {
                var i = n(6293);
                e.exports = i && !Symbol.sham && "symbol" == typeof Symbol.iterator
            },
            3353: function(e, t, n) {
                var i = n(9781)
                  , s = n(7293);
                e.exports = i && s((function() {
                    return 42 != Object.defineProperty((function() {}
                    ), "prototype", {
                        value: 42,
                        writable: !1
                    }).prototype
                }
                ))
            },
            8053: function(e) {
                var t = TypeError;
                e.exports = function(e, n) {
                    if (e < n)
                        throw t("Not enough arguments");
                    return e
                }
            },
            4811: function(e, t, n) {
                var i = n(7854)
                  , s = n(614)
                  , r = i.WeakMap;
                e.exports = s(r) && /native code/.test(String(r))
            },
            6800: function(e, t, n) {
                var i = n(857)
                  , s = n(2597)
                  , r = n(6061)
                  , a = n(3070).f;
                e.exports = function(e) {
                    var t = i.Symbol || (i.Symbol = {});
                    s(t, e) || a(t, e, {
                        value: r.f(e)
                    })
                }
            },
            6061: function(e, t, n) {
                var i = n(5112);
                t.f = i
            },
            5112: function(e, t, n) {
                var i = n(7854)
                  , s = n(2309)
                  , r = n(2597)
                  , a = n(9711)
                  , o = n(6293)
                  , c = n(3307)
                  , u = s("wks")
                  , l = i.Symbol
                  , h = l && l.for
                  , d = c ? l : l && l.withoutSetter || a;
                e.exports = function(e) {
                    if (!r(u, e) || !o && "string" != typeof u[e]) {
                        var t = "Symbol." + e;
                        o && r(l, e) ? u[e] = l[e] : u[e] = c && h ? h(t) : d(t)
                    }
                    return u[e]
                }
            },
            1361: function(e) {
                e.exports = "\t\n\v\f\r\u2028\u2029\ufeff"
            },
            2222: function(e, t, n) {
                //"use strict";
                var i = n(2109)
                  , s = n(7293)
                  , r = n(3157)
                  , a = n(111)
                  , o = n(7908)
                  , c = n(6244)
                  , u = n(7207)
                  , l = n(6135)
                  , h = n(5417)
                  , d = n(1194)
                  , g = n(5112)
                  , f = n(7392)
                  , p = g("isConcatSpreadable")
                  , v = f >= 51 || !s((function() {
                    var e = [];
                    return e[p] = !1,
                    e.concat()[0] !== e
                }
                ))
                  , y = d("concat")
                  , E = function(e) {
                    if (!a(e))
                        return !1;
                    var t = e[p];
                    return void 0 !== t ? !!t : r(e)
                };
                i({
                    target: "Array",
                    proto: !0,
                    arity: 1,
                    forced: !v || !y
                }, {
                    concat: function(e) {
                        var t, n, i, s, r, a = o(this), d = h(a, 0), g = 0;
                        for (t = -1,
                        i = arguments.length; t < i; t++)
                            if (E(r = -1 === t ? a : arguments[t]))
                                for (s = c(r),
                                u(g + s),
                                n = 0; n < s; n++,
                                g++)
                                    n in r && l(d, g, r[n]);
                            else
                                u(g + 1),
                                l(d, g++, r);
                        return d.length = g,
                        d
                    }
                })
            },
            7327: function(e, t, n) {
                //"use strict";
                var i = n(2109)
                  , s = n(2092).filter;
                i({
                    target: "Array",
                    proto: !0,
                    forced: !n(1194)("filter")
                }, {
                    filter: function(e) {
                        return s(this, e, arguments.length > 1 ? arguments[1] : void 0)
                    }
                })
            },
            4553: function(e, t, n) {
                //"use strict";
                var i = n(2109)
                  , s = n(2092).findIndex
                  , r = n(1223)
                  , a = "findIndex"
                  , o = !0;
                a in [] && Array(1).findIndex((function() {
                    o = !1
                }
                )),
                i({
                    target: "Array",
                    proto: !0,
                    forced: o
                }, {
                    findIndex: function(e) {
                        return s(this, e, arguments.length > 1 ? arguments[1] : void 0)
                    }
                }),
                r(a)
            },
            9826: function(e, t, n) {
                //"use strict";
                var i = n(2109)
                  , s = n(2092).find
                  , r = n(1223)
                  , a = "find"
                  , o = !0;
                a in [] && Array(1).find((function() {
                    o = !1
                }
                )),
                i({
                    target: "Array",
                    proto: !0,
                    forced: o
                }, {
                    find: function(e) {
                        return s(this, e, arguments.length > 1 ? arguments[1] : void 0)
                    }
                }),
                r(a)
            },
            1038: function(e, t, n) {
                var i = n(2109)
                  , s = n(8457);
                i({
                    target: "Array",
                    stat: !0,
                    forced: !n(7072)((function(e) {
                        Array.from(e)
                    }
                    ))
                }, {
                    from: s
                })
            },
            6699: function(e, t, n) {
                //"use strict";
                var i = n(2109)
                  , s = n(1318).includes
                  , r = n(7293)
                  , a = n(1223);
                i({
                    target: "Array",
                    proto: !0,
                    forced: r((function() {
                        return !Array(1).includes()
                    }
                    ))
                }, {
                    includes: function(e) {
                        return s(this, e, arguments.length > 1 ? arguments[1] : void 0)
                    }
                }),
                a("includes")
            },
            2772: function(e, t, n) {
                //"use strict";
                var i = n(2109)
                  , s = n(1702)
                  , r = n(1318).indexOf
                  , a = n(9341)
                  , o = s([].indexOf)
                  , c = !!o && 1 / o([1], 1, -0) < 0
                  , u = a("indexOf");
                i({
                    target: "Array",
                    proto: !0,
                    forced: c || !u
                }, {
                    indexOf: function(e) {
                        var t = arguments.length > 1 ? arguments[1] : void 0;
                        return c ? o(this, e, t) || 0 : r(this, e, t)
                    }
                })
            },
            6992: function(e, t, n) {
                //"use strict";
                var i = n(5656)
                  , s = n(1223)
                  , r = n(7497)
                  , a = n(9909)
                  , o = n(3070).f
                  , c = n(1656)
                  , u = n(1913)
                  , l = n(9781)
                  , h = "Array Iterator"
                  , d = a.set
                  , g = a.getterFor(h);
                e.exports = c(Array, "Array", (function(e, t) {
                    d(this, {
                        type: h,
                        target: i(e),
                        index: 0,
                        kind: t
                    })
                }
                ), (function() {
                    var e = g(this)
                      , t = e.target
                      , n = e.kind
                      , i = e.index++;
                    return !t || i >= t.length ? (e.target = void 0,
                    {
                        value: void 0,
                        done: !0
                    }) : "keys" == n ? {
                        value: i,
                        done: !1
                    } : "values" == n ? {
                        value: t[i],
                        done: !1
                    } : {
                        value: [i, t[i]],
                        done: !1
                    }
                }
                ), "values");
                var f = r.Arguments = r.Array;
                if (s("keys"),
                s("values"),
                s("entries"),
                !u && l && "values" !== f.name)
                    try {
                        o(f, "name", {
                            value: "values"
                        })
                    } catch (e) {}
            },
            1249: function(e, t, n) {
                //"use strict";
                var i = n(2109)
                  , s = n(2092).map;
                i({
                    target: "Array",
                    proto: !0,
                    forced: !n(1194)("map")
                }, {
                    map: function(e) {
                        return s(this, e, arguments.length > 1 ? arguments[1] : void 0)
                    }
                })
            },
            7042: function(e, t, n) {
                //"use strict";
                var i = n(2109)
                  , s = n(3157)
                  , r = n(4411)
                  , a = n(111)
                  , o = n(1400)
                  , c = n(6244)
                  , u = n(5656)
                  , l = n(6135)
                  , h = n(5112)
                  , d = n(1194)
                  , g = n(206)
                  , f = d("slice")
                  , p = h("species")
                  , v = Array
                  , y = Math.max;
                i({
                    target: "Array",
                    proto: !0,
                    forced: !f
                }, {
                    slice: function(e, t) {
                        var n, i, h, d = u(this), f = c(d), E = o(e, f), T = o(void 0 === t ? f : t, f);
                        if (s(d) && (n = d.constructor,
                        (r(n) && (n === v || s(n.prototype)) || a(n) && null === (n = n[p])) && (n = void 0),
                        n === v || void 0 === n))
                            return g(d, E, T);
                        for (i = new (void 0 === n ? v : n)(y(T - E, 0)),
                        h = 0; E < T; E++,
                        h++)
                            E in d && l(i, h, d[E]);
                        return i.length = h,
                        i
                    }
                })
            },
            8862: function(e, t, n) {
                var i = n(2109)
                  , s = n(5005)
                  , r = n(2104)
                  , a = n(6916)
                  , o = n(1702)
                  , c = n(7293)
                  , u = n(3157)
                  , l = n(614)
                  , h = n(111)
                  , d = n(2190)
                  , g = n(206)
                  , f = n(6293)
                  , p = s("JSON", "stringify")
                  , v = o(/./.exec)
                  , y = o("".charAt)
                  , E = o("".charCodeAt)
                  , T = o("".replace)
                  , m = o(1..toString)
                  , A = /[\uD800-\uDFFF]/g
                  , L = /^[\uD800-\uDBFF]$/
                  , R = /^[\uDC00-\uDFFF]$/
                  , O = !f || c((function() {
                    var e = s("Symbol")();
                    return "[null]" != p([e]) || "{}" != p({
                        a: e
                    }) || "{}" != p(Object(e))
                }
                ))
                  , b = c((function() {
                    return '"\\udf06\\ud834"' !== p("\udf06\ud834") || '"\\udead"' !== p("\udead")
                }
                ))
                  , S = function(e, t) {
                    var n = g(arguments)
                      , i = t;
                    if ((h(t) || void 0 !== e) && !d(e))
                        return u(t) || (t = function(e, t) {
                            if (l(i) && (t = a(i, this, e, t)),
                            !d(t))
                                return t
                        }
                        ),
                        n[1] = t,
                        r(p, null, n)
                }
                  , _ = function(e, t, n) {
                    var i = y(n, t - 1)
                      , s = y(n, t + 1);
                    return v(L, e) && !v(R, s) || v(R, e) && !v(L, i) ? "\\u" + m(E(e, 0), 16) : e
                };
                p && i({
                    target: "JSON",
                    stat: !0,
                    arity: 3,
                    forced: O || b
                }, {
                    stringify: function(e, t, n) {
                        var i = g(arguments)
                          , s = r(O ? S : p, null, i);
                        return b && "string" == typeof s ? T(s, A, _) : s
                    }
                })
            },
            9098: function(e, t, n) {
                //"use strict";
                n(7710)("Map", (function(e) {
                    return function() {
                        return e(this, arguments.length ? arguments[0] : void 0)
                    }
                }
                ), n(5631))
            },
            1532: function(e, t, n) {
                n(9098)
            },
            9601: function(e, t, n) {
                var i = n(2109)
                  , s = n(1574);
                i({
                    target: "Object",
                    stat: !0,
                    arity: 2,
                    forced: Object.assign !== s
                }, {
                    assign: s
                })
            },
            6210: function(e, t, n) {
                var i = n(2109)
                  , s = n(7293)
                  , r = n(1156).f;
                i({
                    target: "Object",
                    stat: !0,
                    forced: s((function() {
                        return !Object.getOwnPropertyNames(1)
                    }
                    ))
                }, {
                    getOwnPropertyNames: r
                })
            },
            9660: function(e, t, n) {
                var i = n(2109)
                  , s = n(6293)
                  , r = n(7293)
                  , a = n(5181)
                  , o = n(7908);
                i({
                    target: "Object",
                    stat: !0,
                    forced: !s || r((function() {
                        a.f(1)
                    }
                    ))
                }, {
                    getOwnPropertySymbols: function(e) {
                        var t = a.f;
                        return t ? t(o(e)) : []
                    }
                })
            },
            7941: function(e, t, n) {
                var i = n(2109)
                  , s = n(7908)
                  , r = n(1956);
                i({
                    target: "Object",
                    stat: !0,
                    forced: n(7293)((function() {
                        r(1)
                    }
                    ))
                }, {
                    keys: function(e) {
                        return r(s(e))
                    }
                })
            },
            1539: function(e, t, n) {
                var i = n(1694)
                  , s = n(8052)
                  , r = n(288);
                i || s(Object.prototype, "toString", r, {
                    unsafe: !0
                })
            },
            821: function(e, t, n) {
                //"use strict";
                var i = n(2109)
                  , s = n(6916)
                  , r = n(9662)
                  , a = n(8523)
                  , o = n(2534)
                  , c = n(408);
                i({
                    target: "Promise",
                    stat: !0,
                    forced: n(612)
                }, {
                    all: function(e) {
                        var t = this
                          , n = a.f(t)
                          , i = n.resolve
                          , u = n.reject
                          , l = o((function() {
                            var n = r(t.resolve)
                              , a = []
                              , o = 0
                              , l = 1;
                            c(e, (function(e) {
                                var r = o++
                                  , c = !1;
                                l++,
                                s(n, t, e).then((function(e) {
                                    c || (c = !0,
                                    a[r] = e,
                                    --l || i(a))
                                }
                                ), u)
                            }
                            )),
                            --l || i(a)
                        }
                        ));
                        return l.error && u(l.value),
                        n.promise
                    }
                })
            },
            4164: function(e, t, n) {
                //"use strict";
                var i = n(2109)
                  , s = n(1913)
                  , r = n(3702).CONSTRUCTOR
                  , a = n(2492)
                  , o = n(5005)
                  , c = n(614)
                  , u = n(8052)
                  , l = a && a.prototype;
                if (i({
                    target: "Promise",
                    proto: !0,
                    forced: r,
                    real: !0
                }, {
                    catch: function(e) {
                        return this.then(void 0, e)
                    }
                }),
                !s && c(a)) {
                    var h = o("Promise").prototype.catch;
                    l.catch !== h && u(l, "catch", h, {
                        unsafe: !0
                    })
                }
            },
            3401: function(e, t, n) {
                //"use strict";
                var i, s, r, a = n(2109), o = n(1913), c = n(5268), u = n(7854), l = n(6916), h = n(8052), d = n(7674), g = n(8003), f = n(6340), p = n(9662), v = n(614), y = n(111), E = n(5787), T = n(6707), m = n(261).set, A = n(5948), L = n(842), R = n(2534), O = n(8572), b = n(9909), S = n(2492), _ = n(3702), k = n(8523), I = "Promise", C = _.CONSTRUCTOR, x = _.REJECTION_EVENT, M = _.SUBCLASSING, G = b.getterFor(I), P = b.set, D = S && S.prototype, w = S, N = D, B = u.TypeError, F = u.document, X = u.process, U = k.f, H = U, K = !!(F && F.createEvent && u.dispatchEvent), q = "unhandledrejection", j = function(e) {
                    var t;
                    return !(!y(e) || !v(t = e.then)) && t
                }, V = function(e, t) {
                    var n, i, s, r = t.value, a = 1 == t.state, o = a ? e.ok : e.fail, c = e.resolve, u = e.reject, h = e.domain;
                    try {
                        o ? (a || (2 === t.rejection && Q(t),
                        t.rejection = 1),
                        !0 === o ? n = r : (h && h.enter(),
                        n = o(r),
                        h && (h.exit(),
                        s = !0)),
                        n === e.promise ? u(B("Promise-chain cycle")) : (i = j(n)) ? l(i, n, c, u) : c(n)) : u(r)
                    } catch (e) {
                        h && !s && h.exit(),
                        u(e)
                    }
                }, W = function(e, t) {
                    e.notified || (e.notified = !0,
                    A((function() {
                        for (var n, i = e.reactions; n = i.get(); )
                            V(n, e);
                        e.notified = !1,
                        t && !e.rejection && z(e)
                    }
                    )))
                }, Y = function(e, t, n) {
                    var i, s;
                    K ? ((i = F.createEvent("Event")).promise = t,
                    i.reason = n,
                    i.initEvent(e, !1, !0),
                    u.dispatchEvent(i)) : i = {
                        promise: t,
                        reason: n
                    },
                    !x && (s = u["on" + e]) ? s(i) : e === q && L("Unhandled promise rejection", n)
                }, z = function(e) {
                    l(m, u, (function() {
                        var t, n = e.facade, i = e.value;
                        if (J(e) && (t = R((function() {
                            c ? X.emit("unhandledRejection", i, n) : Y(q, n, i)
                        }
                        )),
                        e.rejection = c || J(e) ? 2 : 1,
                        t.error))
                            throw t.value
                    }
                    ))
                }, J = function(e) {
                    return 1 !== e.rejection && !e.parent
                }, Q = function(e) {
                    l(m, u, (function() {
                        var t = e.facade;
                        c ? X.emit("rejectionHandled", t) : Y("rejectionhandled", t, e.value)
                    }
                    ))
                }, Z = function(e, t, n) {
                    return function(i) {
                        e(t, i, n)
                    }
                }, $ = function(e, t, n) {
                    e.done || (e.done = !0,
                    n && (e = n),
                    e.value = t,
                    e.state = 2,
                    W(e, !0))
                }, ee = function(e, t, n) {
                    if (!e.done) {
                        e.done = !0,
                        n && (e = n);
                        try {
                            if (e.facade === t)
                                throw B("Promise can't be resolved itself");
                            var i = j(t);
                            i ? A((function() {
                                var n = {
                                    done: !1
                                };
                                try {
                                    l(i, t, Z(ee, n, e), Z($, n, e))
                                } catch (t) {
                                    $(n, t, e)
                                }
                            }
                            )) : (e.value = t,
                            e.state = 1,
                            W(e, !1))
                        } catch (t) {
                            $({
                                done: !1
                            }, t, e)
                        }
                    }
                };
                if (C && (N = (w = function(e) {
                    E(this, N),
                    p(e),
                    l(i, this);
                    var t = G(this);
                    try {
                        e(Z(ee, t), Z($, t))
                    } catch (e) {
                        $(t, e)
                    }
                }
                ).prototype,
                (i = function(e) {
                    P(this, {
                        type: I,
                        done: !1,
                        notified: !1,
                        parent: !1,
                        reactions: new O,
                        rejection: !1,
                        state: 0,
                        value: void 0
                    })
                }
                ).prototype = h(N, "then", (function(e, t) {
                    var n = G(this)
                      , i = U(T(this, w));
                    return n.parent = !0,
                    i.ok = !v(e) || e,
                    i.fail = v(t) && t,
                    i.domain = c ? X.domain : void 0,
                    0 == n.state ? n.reactions.add(i) : A((function() {
                        V(i, n)
                    }
                    )),
                    i.promise
                }
                )),
                s = function() {
                    var e = new i
                      , t = G(e);
                    this.promise = e,
                    this.resolve = Z(ee, t),
                    this.reject = Z($, t)
                }
                ,
                k.f = U = function(e) {
                    return e === w || void 0 === e ? new s(e) : H(e)
                }
                ,
                !o && v(S) && D !== Object.prototype)) {
                    r = D.then,
                    M || h(D, "then", (function(e, t) {
                        var n = this;
                        return new w((function(e, t) {
                            l(r, n, e, t)
                        }
                        )).then(e, t)
                    }
                    ), {
                        unsafe: !0
                    });
                    try {
                        delete D.constructor
                    } catch (e) {}
                    d && d(D, N)
                }
                a({
                    global: !0,
                    constructor: !0,
                    wrap: !0,
                    forced: C
                }, {
                    Promise: w
                }),
                g(w, I, !1, !0),
                f(I)
            },
            8674: function(e, t, n) {
                n(3401),
                n(821),
                n(4164),
                n(6027),
                n(683),
                n(6294)
            },
            6027: function(e, t, n) {
                //"use strict";
                var i = n(2109)
                  , s = n(6916)
                  , r = n(9662)
                  , a = n(8523)
                  , o = n(2534)
                  , c = n(408);
                i({
                    target: "Promise",
                    stat: !0,
                    forced: n(612)
                }, {
                    race: function(e) {
                        var t = this
                          , n = a.f(t)
                          , i = n.reject
                          , u = o((function() {
                            var a = r(t.resolve);
                            c(e, (function(e) {
                                s(a, t, e).then(n.resolve, i)
                            }
                            ))
                        }
                        ));
                        return u.error && i(u.value),
                        n.promise
                    }
                })
            },
            683: function(e, t, n) {
                //"use strict";
                var i = n(2109)
                  , s = n(6916)
                  , r = n(8523);
                i({
                    target: "Promise",
                    stat: !0,
                    forced: n(3702).CONSTRUCTOR
                }, {
                    reject: function(e) {
                        var t = r.f(this);
                        return s(t.reject, void 0, e),
                        t.promise
                    }
                })
            },
            6294: function(e, t, n) {
                //"use strict";
                var i = n(2109)
                  , s = n(5005)
                  , r = n(1913)
                  , a = n(2492)
                  , o = n(3702).CONSTRUCTOR
                  , c = n(9478)
                  , u = s("Promise")
                  , l = r && !o;
                i({
                    target: "Promise",
                    stat: !0,
                    forced: r || o
                }, {
                    resolve: function(e) {
                        return c(l && this === u ? a : this, e)
                    }
                })
            },
            2419: function(e, t, n) {
                var i = n(2109)
                  , s = n(5005)
                  , r = n(2104)
                  , a = n(7065)
                  , o = n(9483)
                  , c = n(9670)
                  , u = n(111)
                  , l = n(30)
                  , h = n(7293)
                  , d = s("Reflect", "construct")
                  , g = Object.prototype
                  , f = [].push
                  , p = h((function() {
                    function e() {}
                    return !(d((function() {}
                    ), [], e)instanceof e)
                }
                ))
                  , v = !h((function() {
                    d((function() {}
                    ))
                }
                ))
                  , y = p || v;
                i({
                    target: "Reflect",
                    stat: !0,
                    forced: y,
                    sham: y
                }, {
                    construct: function(e, t) {
                        o(e),
                        c(t);
                        var n = arguments.length < 3 ? e : o(arguments[2]);
                        if (v && !p)
                            return d(e, t, n);
                        if (e == n) {
                            switch (t.length) {
                            case 0:
                                return new e;
                            case 1:
                                return new e(t[0]);
                            case 2:
                                return new e(t[0],t[1]);
                            case 3:
                                return new e(t[0],t[1],t[2]);
                            case 4:
                                return new e(t[0],t[1],t[2],t[3])
                            }
                            var i = [null];
                            return r(f, i, t),
                            new (r(a, e, i))
                        }
                        var s = n.prototype
                          , h = l(u(s) ? s : g)
                          , y = r(e, h, t);
                        return u(y) ? y : h
                    }
                })
            },
            4916: function(e, t, n) {
                //"use strict";
                var i = n(2109)
                  , s = n(2261);
                i({
                    target: "RegExp",
                    proto: !0,
                    forced: /./.exec !== s
                }, {
                    exec: s
                })
            },
            2023: function(e, t, n) {
                //"use strict";
                var i = n(2109)
                  , s = n(1702)
                  , r = n(3929)
                  , a = n(4488)
                  , o = n(1340)
                  , c = n(4964)
                  , u = s("".indexOf);
                i({
                    target: "String",
                    proto: !0,
                    forced: !c("includes")
                }, {
                    includes: function(e) {
                        return !!~u(o(a(this)), o(r(e)), arguments.length > 1 ? arguments[1] : void 0)
                    }
                })
            },
            8783: function(e, t, n) {
                //"use strict";
                var i = n(8710).charAt
                  , s = n(1340)
                  , r = n(9909)
                  , a = n(1656)
                  , o = "String Iterator"
                  , c = r.set
                  , u = r.getterFor(o);
                a(String, "String", (function(e) {
                    c(this, {
                        type: o,
                        string: s(e),
                        index: 0
                    })
                }
                ), (function() {
                    var e, t = u(this), n = t.string, s = t.index;
                    return s >= n.length ? {
                        value: void 0,
                        done: !0
                    } : (e = i(n, s),
                    t.index += e.length,
                    {
                        value: e,
                        done: !1
                    })
                }
                ))
            },
            5306: function(e, t, n) {
                //"use strict";
                var i = n(2104)
                  , s = n(6916)
                  , r = n(1702)
                  , a = n(7007)
                  , o = n(7293)
                  , c = n(9670)
                  , u = n(614)
                  , l = n(8554)
                  , h = n(9303)
                  , d = n(7466)
                  , g = n(1340)
                  , f = n(4488)
                  , p = n(1530)
                  , v = n(8173)
                  , y = n(647)
                  , E = n(7651)
                  , T = n(5112)("replace")
                  , m = Math.max
                  , A = Math.min
                  , L = r([].concat)
                  , R = r([].push)
                  , O = r("".indexOf)
                  , b = r("".slice)
                  , S = "$0" === "a".replace(/./, "$0")
                  , _ = !!/./[T] && "" === /./[T]("a", "$0");
                a("replace", (function(e, t, n) {
                    var r = _ ? "$" : "$0";
                    return [function(e, n) {
                        var i = f(this)
                          , r = l(e) ? void 0 : v(e, T);
                        return r ? s(r, e, i, n) : s(t, g(i), e, n)
                    }
                    , function(e, s) {
                        var a = c(this)
                          , o = g(e);
                        if ("string" == typeof s && -1 === O(s, r) && -1 === O(s, "$<")) {
                            var l = n(t, a, o, s);
                            if (l.done)
                                return l.value
                        }
                        var f = u(s);
                        f || (s = g(s));
                        var v = a.global;
                        if (v) {
                            var T = a.unicode;
                            a.lastIndex = 0
                        }
                        for (var S = []; ; ) {
                            var _ = E(a, o);
                            if (null === _)
                                break;
                            if (R(S, _),
                            !v)
                                break;
                            "" === g(_[0]) && (a.lastIndex = p(o, d(a.lastIndex), T))
                        }
                        for (var k, I = "", C = 0, x = 0; x < S.length; x++) {
                            for (var M = g((_ = S[x])[0]), G = m(A(h(_.index), o.length), 0), P = [], D = 1; D < _.length; D++)
                                R(P, void 0 === (k = _[D]) ? k : String(k));
                            var w = _.groups;
                            if (f) {
                                var N = L([M], P, G, o);
                                void 0 !== w && R(N, w);
                                var B = g(i(s, void 0, N))
                            } else
                                B = y(M, o, G, P, w, s);
                            G >= C && (I += b(o, C, G) + B,
                            C = G + M.length)
                        }
                        return I + b(o, C)
                    }
                    ]
                }
                ), !!o((function() {
                    var e = /./;
                    return e.exec = function() {
                        var e = [];
                        return e.groups = {
                            a: "7"
                        },
                        e
                    }
                    ,
                    "7" !== "".replace(e, "$<a>")
                }
                )) || !S || _)
            },
            3123: function(e, t, n) {
                //"use strict";
                var i = n(2104)
                  , s = n(6916)
                  , r = n(1702)
                  , a = n(7007)
                  , o = n(9670)
                  , c = n(8554)
                  , u = n(7850)
                  , l = n(4488)
                  , h = n(6707)
                  , d = n(1530)
                  , g = n(7466)
                  , f = n(1340)
                  , p = n(8173)
                  , v = n(1589)
                  , y = n(7651)
                  , E = n(2261)
                  , T = n(2999)
                  , m = n(7293)
                  , A = T.UNSUPPORTED_Y
                  , L = 4294967295
                  , R = Math.min
                  , O = [].push
                  , b = r(/./.exec)
                  , S = r(O)
                  , _ = r("".slice)
                  , k = !m((function() {
                    var e = /(?:)/
                      , t = e.exec;
                    e.exec = function() {
                        return t.apply(this, arguments)
                    }
                    ;
                    var n = "ab".split(e);
                    return 2 !== n.length || "a" !== n[0] || "b" !== n[1]
                }
                ));
                a("split", (function(e, t, n) {
                    var r;
                    return r = "c" == "abbc".split(/(b)*/)[1] || 4 != "test".split(/(?:)/, -1).length || 2 != "ab".split(/(?:ab)*/).length || 4 != ".".split(/(.?)(.?)/).length || ".".split(/()()/).length > 1 || "".split(/.?/).length ? function(e, n) {
                        var r = f(l(this))
                          , a = void 0 === n ? L : n >>> 0;
                        if (0 === a)
                            return [];
                        if (void 0 === e)
                            return [r];
                        if (!u(e))
                            return s(t, r, e, a);
                        for (var o, c, h, d = [], g = (e.ignoreCase ? "i" : "") + (e.multiline ? "m" : "") + (e.unicode ? "u" : "") + (e.sticky ? "y" : ""), p = 0, y = new RegExp(e.source,g + "g"); (o = s(E, y, r)) && !((c = y.lastIndex) > p && (S(d, _(r, p, o.index)),
                        o.length > 1 && o.index < r.length && i(O, d, v(o, 1)),
                        h = o[0].length,
                        p = c,
                        d.length >= a)); )
                            y.lastIndex === o.index && y.lastIndex++;
                        return p === r.length ? !h && b(y, "") || S(d, "") : S(d, _(r, p)),
                        d.length > a ? v(d, 0, a) : d
                    }
                    : "0".split(void 0, 0).length ? function(e, n) {
                        return void 0 === e && 0 === n ? [] : s(t, this, e, n)
                    }
                    : t,
                    [function(t, n) {
                        var i = l(this)
                          , a = c(t) ? void 0 : p(t, e);
                        return a ? s(a, t, i, n) : s(r, f(i), t, n)
                    }
                    , function(e, i) {
                        var s = o(this)
                          , a = f(e)
                          , c = n(r, s, a, i, r !== t);
                        if (c.done)
                            return c.value;
                        var u = h(s, RegExp)
                          , l = s.unicode
                          , p = (s.ignoreCase ? "i" : "") + (s.multiline ? "m" : "") + (s.unicode ? "u" : "") + (A ? "g" : "y")
                          , v = new u(A ? "^(?:" + s.source + ")" : s,p)
                          , E = void 0 === i ? L : i >>> 0;
                        if (0 === E)
                            return [];
                        if (0 === a.length)
                            return null === y(v, a) ? [a] : [];
                        for (var T = 0, m = 0, O = []; m < a.length; ) {
                            v.lastIndex = A ? 0 : m;
                            var b, k = y(v, A ? _(a, m) : a);
                            if (null === k || (b = R(g(v.lastIndex + (A ? m : 0)), a.length)) === T)
                                m = d(a, m, l);
                            else {
                                if (S(O, _(a, T, m)),
                                O.length === E)
                                    return O;
                                for (var I = 1; I <= k.length - 1; I++)
                                    if (S(O, k[I]),
                                    O.length === E)
                                        return O;
                                m = T = b
                            }
                        }
                        return S(O, _(a, T)),
                        O
                    }
                    ]
                }
                ), !k, A)
            },
            3210: function(e, t, n) {
                //"use strict";
                var i = n(2109)
                  , s = n(3111).trim;
                i({
                    target: "String",
                    proto: !0,
                    forced: n(6091)("trim")
                }, {
                    trim: function() {
                        return s(this)
                    }
                })
            },
            4032: function(e, t, n) {
                //"use strict";
                var i = n(2109)
                  , s = n(7854)
                  , r = n(6916)
                  , a = n(1702)
                  , o = n(1913)
                  , c = n(9781)
                  , u = n(6293)
                  , l = n(7293)
                  , h = n(2597)
                  , d = n(7976)
                  , g = n(9670)
                  , f = n(5656)
                  , p = n(4948)
                  , v = n(1340)
                  , y = n(9114)
                  , E = n(30)
                  , T = n(1956)
                  , m = n(8006)
                  , A = n(1156)
                  , L = n(5181)
                  , R = n(1236)
                  , O = n(3070)
                  , b = n(6048)
                  , S = n(5296)
                  , _ = n(8052)
                  , k = n(2309)
                  , I = n(6200)
                  , C = n(3501)
                  , x = n(9711)
                  , M = n(5112)
                  , G = n(6061)
                  , P = n(6800)
                  , D = n(6532)
                  , w = n(8003)
                  , N = n(9909)
                  , B = n(2092).forEach
                  , F = I("hidden")
                  , X = "Symbol"
                  , U = N.set
                  , H = N.getterFor(X)
                  , K = Object.prototype
                  , q = s.Symbol
                  , j = q && q.prototype
                  , V = s.TypeError
                  , W = s.QObject
                  , Y = R.f
                  , z = O.f
                  , J = A.f
                  , Q = S.f
                  , Z = a([].push)
                  , $ = k("symbols")
                  , ee = k("op-symbols")
                  , te = k("wks")
                  , ne = !W || !W.prototype || !W.prototype.findChild
                  , ie = c && l((function() {
                    return 7 != E(z({}, "a", {
                        get: function() {
                            return z(this, "a", {
                                value: 7
                            }).a
                        }
                    })).a
                }
                )) ? function(e, t, n) {
                    var i = Y(K, t);
                    i && delete K[t],
                    z(e, t, n),
                    i && e !== K && z(K, t, i)
                }
                : z
                  , se = function(e, t) {
                    var n = $[e] = E(j);
                    return U(n, {
                        type: X,
                        tag: e,
                        description: t
                    }),
                    c || (n.description = t),
                    n
                }
                  , re = function(e, t, n) {
                    e === K && re(ee, t, n),
                    g(e);
                    var i = p(t);
                    return g(n),
                    h($, i) ? (n.enumerable ? (h(e, F) && e[F][i] && (e[F][i] = !1),
                    n = E(n, {
                        enumerable: y(0, !1)
                    })) : (h(e, F) || z(e, F, y(1, {})),
                    e[F][i] = !0),
                    ie(e, i, n)) : z(e, i, n)
                }
                  , ae = function(e, t) {
                    g(e);
                    var n = f(t)
                      , i = T(n).concat(le(n));
                    return B(i, (function(t) {
                        c && !r(oe, n, t) || re(e, t, n[t])
                    }
                    )),
                    e
                }
                  , oe = function(e) {
                    var t = p(e)
                      , n = r(Q, this, t);
                    return !(this === K && h($, t) && !h(ee, t)) && (!(n || !h(this, t) || !h($, t) || h(this, F) && this[F][t]) || n)
                }
                  , ce = function(e, t) {
                    var n = f(e)
                      , i = p(t);
                    if (n !== K || !h($, i) || h(ee, i)) {
                        var s = Y(n, i);
                        return !s || !h($, i) || h(n, F) && n[F][i] || (s.enumerable = !0),
                        s
                    }
                }
                  , ue = function(e) {
                    var t = J(f(e))
                      , n = [];
                    return B(t, (function(e) {
                        h($, e) || h(C, e) || Z(n, e)
                    }
                    )),
                    n
                }
                  , le = function(e) {
                    var t = e === K
                      , n = J(t ? ee : f(e))
                      , i = [];
                    return B(n, (function(e) {
                        !h($, e) || t && !h(K, e) || Z(i, $[e])
                    }
                    )),
                    i
                };
                u || (q = function() {
                    if (d(j, this))
                        throw V("Symbol is not a constructor");
                    var e = arguments.length && void 0 !== arguments[0] ? v(arguments[0]) : void 0
                      , t = x(e)
                      , n = function(e) {
                        this === K && r(n, ee, e),
                        h(this, F) && h(this[F], t) && (this[F][t] = !1),
                        ie(this, t, y(1, e))
                    };
                    return c && ne && ie(K, t, {
                        configurable: !0,
                        set: n
                    }),
                    se(t, e)
                }
                ,
                _(j = q.prototype, "toString", (function() {
                    return H(this).tag
                }
                )),
                _(q, "withoutSetter", (function(e) {
                    return se(x(e), e)
                }
                )),
                S.f = oe,
                O.f = re,
                b.f = ae,
                R.f = ce,
                m.f = A.f = ue,
                L.f = le,
                G.f = function(e) {
                    return se(M(e), e)
                }
                ,
                c && (z(j, "description", {
                    configurable: !0,
                    get: function() {
                        return H(this).description
                    }
                }),
                o || _(K, "propertyIsEnumerable", oe, {
                    unsafe: !0
                }))),
                i({
                    global: !0,
                    constructor: !0,
                    wrap: !0,
                    forced: !u,
                    sham: !u
                }, {
                    Symbol: q
                }),
                B(T(te), (function(e) {
                    P(e)
                }
                )),
                i({
                    target: X,
                    stat: !0,
                    forced: !u
                }, {
                    useSetter: function() {
                        ne = !0
                    },
                    useSimple: function() {
                        ne = !1
                    }
                }),
                i({
                    target: "Object",
                    stat: !0,
                    forced: !u,
                    sham: !c
                }, {
                    create: function(e, t) {
                        return void 0 === t ? E(e) : ae(E(e), t)
                    },
                    defineProperty: re,
                    defineProperties: ae,
                    getOwnPropertyDescriptor: ce
                }),
                i({
                    target: "Object",
                    stat: !0,
                    forced: !u
                }, {
                    getOwnPropertyNames: ue
                }),
                D(),
                w(q, X),
                C[F] = !0
            },
            1817: function(e, t, n) {
                //"use strict";
                var i = n(2109)
                  , s = n(9781)
                  , r = n(7854)
                  , a = n(1702)
                  , o = n(2597)
                  , c = n(614)
                  , u = n(7976)
                  , l = n(1340)
                  , h = n(3070).f
                  , d = n(9920)
                  , g = r.Symbol
                  , f = g && g.prototype;
                if (s && c(g) && (!("description"in f) || void 0 !== g().description)) {
                    var p = {}
                      , v = function() {
                        var e = arguments.length < 1 || void 0 === arguments[0] ? void 0 : l(arguments[0])
                          , t = u(f, this) ? new g(e) : void 0 === e ? g() : g(e);
                        return "" === e && (p[t] = !0),
                        t
                    };
                    d(v, g),
                    v.prototype = f,
                    f.constructor = v;
                    var y = "Symbol(test)" == String(g("test"))
                      , E = a(f.valueOf)
                      , T = a(f.toString)
                      , m = /^Symbol\((.*)\)[^)]+$/
                      , A = a("".replace)
                      , L = a("".slice);
                    h(f, "description", {
                        configurable: !0,
                        get: function() {
                            var e = E(this);
                            if (o(p, e))
                                return "";
                            var t = T(e)
                              , n = y ? L(t, 7, -1) : A(t, m, "$1");
                            return "" === n ? void 0 : n
                        }
                    }),
                    i({
                        global: !0,
                        constructor: !0,
                        forced: !0
                    }, {
                        Symbol: v
                    })
                }
            },
            763: function(e, t, n) {
                var i = n(2109)
                  , s = n(5005)
                  , r = n(2597)
                  , a = n(1340)
                  , o = n(2309)
                  , c = n(2015)
                  , u = o("string-to-symbol-registry")
                  , l = o("symbol-to-string-registry");
                i({
                    target: "Symbol",
                    stat: !0,
                    forced: !c
                }, {
                    for: function(e) {
                        var t = a(e);
                        if (r(u, t))
                            return u[t];
                        var n = s("Symbol")(t);
                        return u[t] = n,
                        l[n] = t,
                        n
                    }
                })
            },
            2165: function(e, t, n) {
                n(6800)("iterator")
            },
            2526: function(e, t, n) {
                n(4032),
                n(763),
                n(6620),
                n(8862),
                n(9660)
            },
            6620: function(e, t, n) {
                var i = n(2109)
                  , s = n(2597)
                  , r = n(2190)
                  , a = n(6330)
                  , o = n(2309)
                  , c = n(2015)
                  , u = o("symbol-to-string-registry");
                i({
                    target: "Symbol",
                    stat: !0,
                    forced: !c
                }, {
                    keyFor: function(e) {
                        if (!r(e))
                            throw TypeError(a(e) + " is not a symbol");
                        if (s(u, e))
                            return u[e]
                    }
                })
            },
            4747: function(e, t, n) {
                var i = n(7854)
                  , s = n(8324)
                  , r = n(8509)
                  , a = n(8533)
                  , o = n(8880)
                  , c = function(e) {
                    if (e && e.forEach !== a)
                        try {
                            o(e, "forEach", a)
                        } catch (t) {
                            e.forEach = a
                        }
                };
                for (var u in s)
                    s[u] && c(i[u] && i[u].prototype);
                c(r)
            },
            3948: function(e, t, n) {
                var i = n(7854)
                  , s = n(8324)
                  , r = n(8509)
                  , a = n(6992)
                  , o = n(8880)
                  , c = n(5112)
                  , u = c("iterator")
                  , l = c("toStringTag")
                  , h = a.values
                  , d = function(e, t) {
                    if (e) {
                        if (e[u] !== h)
                            try {
                                o(e, u, h)
                            } catch (t) {
                                e[u] = h
                            }
                        if (e[l] || o(e, l, t),
                        s[t])
                            for (var n in a)
                                if (e[n] !== a[n])
                                    try {
                                        o(e, n, a[n])
                                    } catch (t) {
                                        e[n] = a[n]
                                    }
                    }
                };
                for (var g in s)
                    d(i[g] && i[g].prototype, g);
                d(r, "DOMTokenList")
            },
            7061: function(e, t, n) {
                var i = n(8698).default;
                function s() {
                    //"use strict";
                    e.exports = s = function() {
                        return t
                    }
                    ,
                    e.exports.__esModule = !0,
                    e.exports.default = e.exports;
                    var t = {}
                      , n = Object.prototype
                      , r = n.hasOwnProperty
                      , a = "function" == typeof Symbol ? Symbol : {}
                      , o = a.iterator || "@@iterator"
                      , c = a.asyncIterator || "@@asyncIterator"
                      , u = a.toStringTag || "@@toStringTag";
                    function l(e, t, n) {
                        return Object.defineProperty(e, t, {
                            value: n,
                            enumerable: !0,
                            configurable: !0,
                            writable: !0
                        }),
                        e[t]
                    }
                    try {
                        l({}, "")
                    } catch (e) {
                        l = function(e, t, n) {
                            return e[t] = n
                        }
                    }
                    function h(e, t, n, i) {
                        var s = t && t.prototype instanceof f ? t : f
                          , r = Object.create(s.prototype)
                          , a = new S(i || []);
                        return r._invoke = function(e, t, n) {
                            var i = "suspendedStart";
                            return function(s, r) {
                                if ("executing" === i)
                                    throw new Error("Generator is already running");
                                if ("completed" === i) {
                                    if ("throw" === s)
                                        throw r;
                                    return {
                                        value: void 0,
                                        done: !0
                                    }
                                }
                                for (n.method = s,
                                n.arg = r; ; ) {
                                    var a = n.delegate;
                                    if (a) {
                                        var o = R(a, n);
                                        if (o) {
                                            if (o === g)
                                                continue;
                                            return o
                                        }
                                    }
                                    if ("next" === n.method)
                                        n.sent = n._sent = n.arg;
                                    else if ("throw" === n.method) {
                                        if ("suspendedStart" === i)
                                            throw i = "completed",
                                            n.arg;
                                        n.dispatchException(n.arg)
                                    } else
                                        "return" === n.method && n.abrupt("return", n.arg);
                                    i = "executing";
                                    var c = d(e, t, n);
                                    if ("normal" === c.type) {
                                        if (i = n.done ? "completed" : "suspendedYield",
                                        c.arg === g)
                                            continue;
                                        return {
                                            value: c.arg,
                                            done: n.done
                                        }
                                    }
                                    "throw" === c.type && (i = "completed",
                                    n.method = "throw",
                                    n.arg = c.arg)
                                }
                            }
                        }(e, n, a),
                        r
                    }
                    function d(e, t, n) {
                        try {
                            return {
                                type: "normal",
                                arg: e.call(t, n)
                            }
                        } catch (e) {
                            return {
                                type: "throw",
                                arg: e
                            }
                        }
                    }
                    t.wrap = h;
                    var g = {};
                    function f() {}
                    function p() {}
                    function v() {}
                    var y = {};
                    l(y, o, (function() {
                        return this
                    }
                    ));
                    var E = Object.getPrototypeOf
                      , T = E && E(E(_([])));
                    T && T !== n && r.call(T, o) && (y = T);
                    var m = v.prototype = f.prototype = Object.create(y);
                    function A(e) {
                        ["next", "throw", "return"].forEach((function(t) {
                            l(e, t, (function(e) {
                                return this._invoke(t, e)
                            }
                            ))
                        }
                        ))
                    }
                    function L(e, t) {
                        function n(s, a, o, c) {
                            var u = d(e[s], e, a);
                            if ("throw" !== u.type) {
                                var l = u.arg
                                  , h = l.value;
                                return h && "object" == i(h) && r.call(h, "__await") ? t.resolve(h.__await).then((function(e) {
                                    n("next", e, o, c)
                                }
                                ), (function(e) {
                                    n("throw", e, o, c)
                                }
                                )) : t.resolve(h).then((function(e) {
                                    l.value = e,
                                    o(l)
                                }
                                ), (function(e) {
                                    return n("throw", e, o, c)
                                }
                                ))
                            }
                            c(u.arg)
                        }
                        var s;
                        this._invoke = function(e, i) {
                            function r() {
                                return new t((function(t, s) {
                                    n(e, i, t, s)
                                }
                                ))
                            }
                            return s = s ? s.then(r, r) : r()
                        }
                    }
                    function R(e, t) {
                        var n = e.iterator[t.method];
                        if (void 0 === n) {
                            if (t.delegate = null,
                            "throw" === t.method) {
                                if (e.iterator.return && (t.method = "return",
                                t.arg = void 0,
                                R(e, t),
                                "throw" === t.method))
                                    return g;
                                t.method = "throw",
                                t.arg = new TypeError("The iterator does not provide a 'throw' method")
                            }
                            return g
                        }
                        var i = d(n, e.iterator, t.arg);
                        if ("throw" === i.type)
                            return t.method = "throw",
                            t.arg = i.arg,
                            t.delegate = null,
                            g;
                        var s = i.arg;
                        return s ? s.done ? (t[e.resultName] = s.value,
                        t.next = e.nextLoc,
                        "return" !== t.method && (t.method = "next",
                        t.arg = void 0),
                        t.delegate = null,
                        g) : s : (t.method = "throw",
                        t.arg = new TypeError("iterator result is not an object"),
                        t.delegate = null,
                        g)
                    }
                    function O(e) {
                        var t = {
                            tryLoc: e[0]
                        };
                        1 in e && (t.catchLoc = e[1]),
                        2 in e && (t.finallyLoc = e[2],
                        t.afterLoc = e[3]),
                        this.tryEntries.push(t)
                    }
                    function b(e) {
                        var t = e.completion || {};
                        t.type = "normal",
                        delete t.arg,
                        e.completion = t
                    }
                    function S(e) {
                        this.tryEntries = [{
                            tryLoc: "root"
                        }],
                        e.forEach(O, this),
                        this.reset(!0)
                    }
                    function _(e) {
                        if (e) {
                            var t = e[o];
                            if (t)
                                return t.call(e);
                            if ("function" == typeof e.next)
                                return e;
                            if (!isNaN(e.length)) {
                                var n = -1
                                  , i = function t() {
                                    for (; ++n < e.length; )
                                        if (r.call(e, n))
                                            return t.value = e[n],
                                            t.done = !1,
                                            t;
                                    return t.value = void 0,
                                    t.done = !0,
                                    t
                                };
                                return i.next = i
                            }
                        }
                        return {
                            next: k
                        }
                    }
                    function k() {
                        return {
                            value: void 0,
                            done: !0
                        }
                    }
                    return p.prototype = v,
                    l(m, "constructor", v),
                    l(v, "constructor", p),
                    p.displayName = l(v, u, "GeneratorFunction"),
                    t.isGeneratorFunction = function(e) {
                        var t = "function" == typeof e && e.constructor;
                        return !!t && (t === p || "GeneratorFunction" === (t.displayName || t.name))
                    }
                    ,
                    t.mark = function(e) {
                        return Object.setPrototypeOf ? Object.setPrototypeOf(e, v) : (e.__proto__ = v,
                        l(e, u, "GeneratorFunction")),
                        e.prototype = Object.create(m),
                        e
                    }
                    ,
                    t.awrap = function(e) {
                        return {
                            __await: e
                        }
                    }
                    ,
                    A(L.prototype),
                    l(L.prototype, c, (function() {
                        return this
                    }
                    )),
                    t.AsyncIterator = L,
                    t.async = function(e, n, i, s, r) {
                        void 0 === r && (r = Promise);
                        var a = new L(h(e, n, i, s),r);
                        return t.isGeneratorFunction(n) ? a : a.next().then((function(e) {
                            return e.done ? e.value : a.next()
                        }
                        ))
                    }
                    ,
                    A(m),
                    l(m, u, "Generator"),
                    l(m, o, (function() {
                        return this
                    }
                    )),
                    l(m, "toString", (function() {
                        return "[object Generator]"
                    }
                    )),
                    t.keys = function(e) {
                        var t = [];
                        for (var n in e)
                            t.push(n);
                        return t.reverse(),
                        function n() {
                            for (; t.length; ) {
                                var i = t.pop();
                                if (i in e)
                                    return n.value = i,
                                    n.done = !1,
                                    n
                            }
                            return n.done = !0,
                            n
                        }
                    }
                    ,
                    t.values = _,
                    S.prototype = {
                        constructor: S,
                        reset: function(e) {
                            if (this.prev = 0,
                            this.next = 0,
                            this.sent = this._sent = void 0,
                            this.done = !1,
                            this.delegate = null,
                            this.method = "next",
                            this.arg = void 0,
                            this.tryEntries.forEach(b),
                            !e)
                                for (var t in this)
                                    "t" === t.charAt(0) && r.call(this, t) && !isNaN(+t.slice(1)) && (this[t] = void 0)
                        },
                        stop: function() {
                            this.done = !0;
                            var e = this.tryEntries[0].completion;
                            if ("throw" === e.type)
                                throw e.arg;
                            return this.rval
                        },
                        dispatchException: function(e) {
                            if (this.done)
                                throw e;
                            var t = this;
                            function n(n, i) {
                                return a.type = "throw",
                                a.arg = e,
                                t.next = n,
                                i && (t.method = "next",
                                t.arg = void 0),
                                !!i
                            }
                            for (var i = this.tryEntries.length - 1; i >= 0; --i) {
                                var s = this.tryEntries[i]
                                  , a = s.completion;
                                if ("root" === s.tryLoc)
                                    return n("end");
                                if (s.tryLoc <= this.prev) {
                                    var o = r.call(s, "catchLoc")
                                      , c = r.call(s, "finallyLoc");
                                    if (o && c) {
                                        if (this.prev < s.catchLoc)
                                            return n(s.catchLoc, !0);
                                        if (this.prev < s.finallyLoc)
                                            return n(s.finallyLoc)
                                    } else if (o) {
                                        if (this.prev < s.catchLoc)
                                            return n(s.catchLoc, !0)
                                    } else {
                                        if (!c)
                                            throw new Error("try statement without catch or finally");
                                        if (this.prev < s.finallyLoc)
                                            return n(s.finallyLoc)
                                    }
                                }
                            }
                        },
                        abrupt: function(e, t) {
                            for (var n = this.tryEntries.length - 1; n >= 0; --n) {
                                var i = this.tryEntries[n];
                                if (i.tryLoc <= this.prev && r.call(i, "finallyLoc") && this.prev < i.finallyLoc) {
                                    var s = i;
                                    break
                                }
                            }
                            s && ("break" === e || "continue" === e) && s.tryLoc <= t && t <= s.finallyLoc && (s = null);
                            var a = s ? s.completion : {};
                            return a.type = e,
                            a.arg = t,
                            s ? (this.method = "next",
                            this.next = s.finallyLoc,
                            g) : this.complete(a)
                        },
                        complete: function(e, t) {
                            if ("throw" === e.type)
                                throw e.arg;
                            return "break" === e.type || "continue" === e.type ? this.next = e.arg : "return" === e.type ? (this.rval = this.arg = e.arg,
                            this.method = "return",
                            this.next = "end") : "normal" === e.type && t && (this.next = t),
                            g
                        },
                        finish: function(e) {
                            for (var t = this.tryEntries.length - 1; t >= 0; --t) {
                                var n = this.tryEntries[t];
                                if (n.finallyLoc === e)
                                    return this.complete(n.completion, n.afterLoc),
                                    b(n),
                                    g
                            }
                        },
                        catch: function(e) {
                            for (var t = this.tryEntries.length - 1; t >= 0; --t) {
                                var n = this.tryEntries[t];
                                if (n.tryLoc === e) {
                                    var i = n.completion;
                                    if ("throw" === i.type) {
                                        var s = i.arg;
                                        b(n)
                                    }
                                    return s
                                }
                            }
                            throw new Error("illegal catch attempt")
                        },
                        delegateYield: function(e, t, n) {
                            return this.delegate = {
                                iterator: _(e),
                                resultName: t,
                                nextLoc: n
                            },
                            "next" === this.method && (this.arg = void 0),
                            g
                        }
                    },
                    t
                }
                e.exports = s,
                e.exports.__esModule = !0,
                e.exports.default = e.exports
            },
            8698: function(e) {
                function t(n) {
                    return e.exports = t = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                        return typeof e
                    }
                    : function(e) {
                        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                    }
                    ,
                    e.exports.__esModule = !0,
                    e.exports.default = e.exports,
                    t(n)
                }
                e.exports = t,
                e.exports.__esModule = !0,
                e.exports.default = e.exports
            },
            4687: function(e, t, n) {
                var i = n(7061)();
                e.exports = i;
                try {
                    regeneratorRuntime = i
                } catch (e) {
                    "object" == typeof globalThis ? globalThis.regeneratorRuntime = i : Function("r", "regeneratorRuntime = r")(i)
                }
            }
        }
          , n = {};
        function i(e) {
            var s = n[e];
            if (void 0 !== s)
                return s.exports;
            var r = n[e] = {
                exports: {}
            };
            return t[e](r, r.exports, i),
            r.exports
        }
        i.n = function(e) {
            var t = e && e.__esModule ? function() {
                return e.default
            }
            : function() {
                return e
            }
            ;
            return i.d(t, {
                a: t
            }),
            t
        }
        ,
        i.d = function(e, t) {
            for (var n in t)
                i.o(t, n) && !i.o(e, n) && Object.defineProperty(e, n, {
                    enumerable: !0,
                    get: t[n]
                })
        }
        ,
        i.g = function() {
            if ("object" == typeof globalThis)
                return globalThis;
            try {
                return this || new Function("return this")()
            } catch (e) {
                if ("object" == typeof window)
                    return window
            }
        }(),
        i.o = function(e, t) {
            return Object.prototype.hasOwnProperty.call(e, t)
        }
        ,
        i.r = function(e) {
            "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, {
                value: "Module"
            }),
            Object.defineProperty(e, "__esModule", {
                value: !0
            })
        }
        ;
        var s = {};
        return function() {
            //"use strict";
            function t(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, i = new Array(t); n < t; n++)
                    i[n] = e[n];
                return i
            }
            function n(e, n) {
                if (e) {
                    if ("string" == typeof e)
                        return t(e, n);
                    var i = Object.prototype.toString.call(e).slice(8, -1);
                    return "Object" === i && e.constructor && (i = e.constructor.name),
                    "Map" === i || "Set" === i ? Array.from(e) : "Arguments" === i || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i) ? t(e, n) : void 0
                }
            }
            function r(e, t) {
                if (!(e instanceof t))
                    throw new TypeError("Cannot call a class as a function")
            }
            function a(e, t) {
                for (var n = 0; n < t.length; n++) {
                    var i = t[n];
                    i.enumerable = i.enumerable || !1,
                    i.configurable = !0,
                    "value"in i && (i.writable = !0),
                    Object.defineProperty(e, i.key, i)
                }
            }
            function o(e, t, n) {
                return t && a(e.prototype, t),
                n && a(e, n),
                Object.defineProperty(e, "prototype", {
                    writable: !1
                }),
                e
            }
            i.r(s),
            i.d(s, {
                ACC_KEY_GROUPS: function() {
                    return Ke
                },
                AccManager: function() {
                    return Ze
                },
                Accessibility: function() {
                    return de
                },
                AppManager: function() {
                    return $
                },
                AppStateEventType: function() {
                    return R
                },
                ApplicationState: function() {
                    return h
                },
                CardReaderEnableType: function() {
                    return d
                },
                DeviceIds: function() {
                    return c
                },
                DeviceManager: function() {
                    return xe
                },
                DeviceStatus: function() {
                    return $e
                },
                EnvInfoEventType: function() {
                    return b
                },
                FaceQualityDecision: function() {
                    return w
                },
                FaceQualityWarning: function() {
                    return N
                },
                FingerPrintScannerErrors: function() {
                    return _
                },
                HostInterfaceEventType: function() {
                    return O
                },
                IrisCameraLanguages: function() {
                    return I
                },
                KeypadSimulator: function() {
                    return dt
                },
                LinkSocket: function() {
                    return ee
                },
                OutOfServiceManager: function() {
                    return ut
                },
                RETURN_PROMISE: function() {
                    return G
                },
                ScreenFlowEventType: function() {
                    return L
                },
                ScreenInteractionEventType: function() {
                    return v
                },
                SessionInfoEventType: function() {
                    return S
                },
                SlapQualityDecision: function() {
                    return B
                },
                TSDManager: function() {
                    return lt
                },
                Timeout: function() {
                    return ht
                },
                TraceLevels: function() {
                    return l
                },
                VBDModeStatus: function() {
                    return C
                },
                deviceIds: function() {
                    return c
                },
                transactionStateEvent: function() {
                    return p
                }
            }),
            i(1249),
            i(2222);
            var c = {
                WEBSOCKET_MANAGER: 100,
                CARD_READER: 0,
                ATB_PRINTER: 1,
                PASSPORT_READER: 2,
                BARCODE_READER: 3,
                BAGTAG_PRINTER: 4,
                APPLICATION_MANAGER: 5,
                SCREEN_MANAGER: 6,
                RECEIPT_PRINTER: 7,
                DISPENSER: 8,
                PIN_PAD: 9,
                LASER_PRINTER: 10,
                UPS: 11,
                IO_CONTROLLER: 12,
                GENERIC: 13,
                PAYMENT: 14,
                BAG_CONVEYOR: 15,
                FACE_CAMERA: 16,
                AEA_BAGDROP: 17,
                FINGERPRINT_SCANNER: 18,
                CUSS_ACCESSIBILITY: 19,
                FACE_TRACKING: 20,
                LED: 21,
                IRIS_CAMERA: 22,
                EGATE: 23,
                VBD_MODE: 24,
                ICCARD_READER: 25,
                BAGGAGE_SCALE: 26,
                LOGGER: 99
            }
              , u = {
                status: 1,
                isOK: 2,
                enable: 3,
                disable: 4,
                available: 5,
                initialize: 6,
                unavailable: 7,
                setState: 8,
                getKioskId: 10,
                getActualCUSSKioskId: 11,
                getSystemManagerKioskId: 12,
                getLocation: 13,
                getAirportCode: 14,
                getCurrentState: 15,
                sendApplicationLog: 20,
                sendApplicationStatusReasonIndicator: 21,
                sendApplicationStatusTransactionIndicator: 22,
                applicationTransfer: 23,
                sendAEA: 30,
                setupAEA: 31,
                read: 40,
                eject: 41,
                isDIP: 42,
                isSwipe: 43,
                isMotorized: 44,
                isMagneticStripe: 45,
                isCardInReader: 46,
                isCardPartiallyInserted: 47,
                capture: 48,
                isCardDispenser: 49,
                areAllBinsEmpty: 50,
                isTicketInHopper: 51,
                isTicketInPrinter: 52,
                isPECTABLoadedInPrinter: 53,
                loadPECTAB: 54,
                loadPECTABArray: 55,
                print: 56,
                printArray: 57,
                offer: 58,
                getBinsStatus: 59,
                isPassportInReader: 60,
                isPassportPartiallyInserted: 61,
                getStatusTTS: 62,
                getStatusKeypad: 63,
                getStatusHeadset: 64,
                blankDisplay: 65,
                showDisplay: 66,
                disableHeadset: 67,
                enableHeadset: 68,
                pause: 69,
                resume: 70,
                play: 71,
                stop: 72,
                resumeTouchScreen: 73,
                suppressTouchScreen: 74,
                isAccessibilitySupported: 75,
                isHeadsetAvailable: 76,
                isHeadsetInserted: 77,
                isKeypadAvailable: 78,
                isTTSAvailable: 79,
                getAvailableLanguages: 80,
                getDeviceHelpLanguages: 81,
                getKeypadEvents: 82,
                getKeypadType: 83,
                getKioskDeviceHelp: 84,
                getScreenDiagonal: 85,
                confirmAccessibleMode: 86,
                completeAccessibleMode: 87,
                disableKeypad: 88,
                enableKeypad: 89,
                disableTTS: 90,
                enableTTS: 91,
                isInAccessibleMode: 92,
                isPendingAccessibleMode: 93,
                setActiveWhenActive: 94,
                getHeadsetDeviceHelp: 95,
                getKeypadDeviceHelp: 96,
                printFileByteStream: 97,
                printFileByteStreamBase64: 97,
                printPhotoStream: 98,
                printPDFStream: 99,
                statusIsOK: 100,
                show: 101,
                hide: 102,
                analyze: 103,
                clearSharedData: 104,
                write: 105,
                reset: 106,
                setup: 107,
                getCompanyCode: 108,
                getAppName: 109,
                toggleView: 110,
                switchView: 111,
                selectCamera: 112,
                setPaxId: 113,
                focusApp: 114,
                getVersion: 115,
                getVendor: 116,
                getStreamingURL: 117,
                setDeviceLanguage: 120,
                getDeviceLanguage: 121,
                irisCameraCapture: 122,
                irisCameraEnroll: 123,
                irisCameraRecognize: 124,
                irisCameraDeleteDB: 125,
                openGate: 130,
                closeGate: 131,
                openGateForPax: 132,
                isGateInManualBoarding: 133,
                queryGateMode: 134,
                enableEmergencyMode: 135,
                disableEmergencyMode: 136,
                startWarningAlarm: 137,
                startStandardAlarm: 138,
                clearAlarm: 139,
                isGateInAlarm: 140,
                isPassengerInLaneAfterBarriersOpen: 141,
                isGateInVandalismState: 142,
                allowPaxToLeaveMantrapThroughEntry: 143,
                setWeightUnit: 160,
                getMaxWeight: 161,
                set: 165,
                getTransactionResult: 166,
                getPaymentState: 167,
                startTransaction: 168,
                cancelTransaction: 169,
                clearTransactionData: 170,
                setDefaultLanguage: 180,
                getDefaultLanguage: 181,
                getConfig: 198,
                sendVersion: 199,
                setLogger: 200,
                log: 201,
                parse: 300,
                click: 301
            }
              , l = {
                LOG_SYSTEM: 0,
                LOG_ALERT: 1,
                LOG_LEVEL2: 2,
                LOG_TRACE: 3,
                LOG_LEVEL4: 4,
                LOG_EXT_TRACE: 5,
                LOG_LEVEL6: 6,
                LOG_SECURE: 7
            }
              , h = {
                INITIALIZE: 1,
                UNAVAILABLE: 2,
                AVAILABLE: 3,
                ACTIVE: 4
            }
              , d = {
                NO_SETUP: 0,
                PAYMENT_ISO: 1,
                DISCRETIONARY_ISO: 2,
                FOID_ISO: 3,
                PAYMENT_JIS2: 4,
                DISCRETIONARY_JIS2: 5,
                FOID_JIS2: 6
            }
              , g = "Promise timeout"
              , f = "Promise unexpected"
              , p = {
                0: "screenInteractionEvent",
                1: "screenFlowEvent",
                2: "deviceInteractionEvent",
                3: "appStateEvent",
                4: "hostInterfaceEvent",
                5: "businessFlowEvent"
            }
              , v = {
                ACTIVE_BUTTON_PRESSED: "ACTIVE_BUTTON_PRESSED",
                BUTTON_ACTIVATED: "BUTTON_ACTIVATED",
                NONINTERACTIVE_AREA_TOUCHED: "NONINTERACTIVE_AREA_TOUCHED",
                INACTIVE_BUTTON_PRESSED: "INACTIVE_BUTTON_PRESSED"
            }
              , y = "OFFLINE"
              , E = "ENABLED"
              , T = "DISABLED"
              , m = "MEDIA_DAMAGED"
              , A = "STATUS_CHANGED"
              , L = {
                LOCAL_TRANSITION: "LOCAL_TRANSITION",
                CONTROL_TRANSITION: "CONTROL_TRANSITION",
                POPUP_START: "POPUP_START",
                POPUP_END: "POPUP_END",
                TIMEOUT: "TIMEOUT"
            }
              , R = {
                TXN_START: "TXN_START",
                TXN_END: "TXN_END",
                PLT_SESSION_TIMEOUT: "PLT_SESSION_TIMEOUT",
                PLT_ACTIVE_STOPPED: "PLT_ACTIVE_STOPPED",
                APP_AVAILABLE: "APP_AVAILABLE",
                APP_UNAVAILABLE: "APP_UNAVAILABLE",
                APP_ACTIVATED: "APP_ACTIVATED",
                APP_DEACTIVATED: "APP_DEACTIVATED"
            }
              , O = {
                REQUEST: "REQUEST",
                RESPONSE: "RESPONSE",
                EXCEPTION: "EXCEPTION"
            }
              , b = {
                OS_INFO: "OS_INFO",
                CUSS_INFO: "CUSS_INFO",
                APP_INFO: "APP_INFO",
                CDS_INFO: "CDS_INFO"
            }
              , S = {
                SESSION_START: "SESSION_START",
                SESSION_END: "SESSION_END",
                CHKIN_SUMMARY: "CHKIN_SUMMARY",
                SBD_SUMMARY: "SBD_SUMMARY"
            }
              , _ = {
                DATA_ERROR_FINGER_DO_NOT_FIT: 31,
                DATA_ERROR_NO_FINGERS_FOUND: 32,
                DATA_ERROR_WRONG_HAND: 33,
                DATA_ERROR_MISSING_FINGERS: 34,
                DATA_ERROR_NOTHING: 35,
                DATA_ERROR_UNIQNESS: 36,
                DATA_ERROR_SEQUENCE: 37,
                DATA_ERROR_QUALITY_CHECK: 38,
                DATA_ERROR_ROLL_WIDTH_RATIO: 39,
                DATA_ERROR_DISPLAY_GENERATION: 40,
                DATA_ERROR_IMAGE_GENERATION: 41,
                DATA_ERROR_API_CORE: 42,
                DATA_ERROR_API_PLUGIN: 43,
                DATA_ERROR_PROCESSING: 44,
                DATA_ERROR_TIMEOUT: 45,
                DATA_ERROR_ERROR_UNKNOWN: 46
            }
              , k = {}
              , I = {
                OTHER: 0,
                ENGLISH: 1,
                KOREAN: 2,
                CHINESE: 3,
                SPANISH: 4,
                ARABIC: 5,
                PORTUGUESE: 6,
                RUSSIAN: 7,
                GERMAN: 8,
                FRENCH: 9,
                TURKISH: 10,
                JAPANESE: 11,
                HINDI: 12
            }
              , C = {
                VBD_MODE_AUTOMATIC: 0,
                VBD_MODE_MANUAL: 1,
                VBD_MODE_ERROR: 2
            }
              , x = "DevMan"
              , M = "KIOSKID"
              , G = !0
              , P = "START"
              , D = "CONFIRM"
              , w = {
                LOWQUALITY_WAREING_MASK_DETECTED: "LOWQUALITY_WAREING_MASK_DETECTED",
                LOWQUALITY_NON_FRONTAL_FACE_ORIENTATION: "LOWQUALITY_NON_FRONTAL_FACE_ORIENTATION",
                LOWQUALITY_OPEN_MOUTH_DETECTED: "LOWQUALITY_OPEN_MOUTH_DETECTED",
                LOWQUALITY_DARK_GLASSES_DETECTED: "LOWQUALITY_DARK_GLASSES_DETECTED",
                LOWQUALITY_CROPPED: "LOWQUALITY_CROPPED"
            }
              , N = {
                NOWARNING: "NOWARNING",
                TOO_SMALL_IMAGE: "TOO_SMALL_IMAGE",
                TOO_LARGE_IMAGE: "TOO_LARGE_IMAGE",
                TOO_FAR_CAPTURE: "TOO_FAR_CAPTURE"
            }
              , B = {
                SLAP_UNDETERMINED_CHECK: 0,
                SLAP_LOW_QUALITY_FINGER: 1,
                SLAP_CHECK_OK: 2
            };
            function F(e, t) {
                return F = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
                    return e.__proto__ = t,
                    e
                }
                ,
                F(e, t)
            }
            function X(e, t) {
                if ("function" != typeof t && null !== t)
                    throw new TypeError("Super expression must either be null or a function");
                e.prototype = Object.create(t && t.prototype, {
                    constructor: {
                        value: e,
                        writable: !0,
                        configurable: !0
                    }
                }),
                Object.defineProperty(e, "prototype", {
                    writable: !1
                }),
                t && F(e, t)
            }
            function U(e) {
                return U = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                }
                : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                }
                ,
                U(e)
            }
            function H(e, t) {
                if (t && ("object" === U(t) || "function" == typeof t))
                    return t;
                if (void 0 !== t)
                    throw new TypeError("Derived constructors may only return object or undefined");
                return function(e) {
                    if (void 0 === e)
                        throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return e
                }(e)
            }
            function K(e) {
                return K = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
                    return e.__proto__ || Object.getPrototypeOf(e)
                }
                ,
                K(e)
            }
            i(2419),
            i(7327),
            i(1539),
            i(8674),
            i(2772),
            i(4916),
            i(3123),
            i(3210);
            var q = function() {
                function e() {
                    r(this, e),
                    this.device = null
                }
                return o(e, [{
                    key: "logMessage",
                    value: function(e, t) {
                        null != this.device ? this.device.logMessage(e, t) : console.log("Log: " + t)
                    }
                }, {
                    key: "setEvent",
                    value: function(e, t) {
                        this.device.DeviceEvent = {
                            key: e,
                            value: t
                        }
                    }
                }, {
                    key: "commandTimeout",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "Listener.commandTimeoutMethod() called for: " + e),
                        this.setEvent("commandTimeout", e)
                    }
                }, {
                    key: "statusResponse",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "Listener.statusResponse() called for: " + e),
                        this.setEvent("statusResponse", e)
                    }
                }, {
                    key: "isOK",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "Listener.isOK() " + this.device.name + " -> " + e),
                        this.device.isDeviceOk = "1" === e,
                        this.setEvent("isOK", this.device.isDeviceOk)
                    }
                }, {
                    key: "statusChange",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "Listener.statusChange() " + this.device.name + " -> " + e);
                        var t = e.split(",").map((function(e) {
                            return e.trim()
                        }
                        ));
                        2 === t.length ? (this.device.deviceStatus = parseInt(t[0], 10),
                        this.device.isDeviceRequired && !this.device.isDeviceOk && "false" === t[1] && (this.logMessage(l.LOG_EXT_TRACE, "Listener.statusChange() device become OK: " + this.device.name),
                        this.device.dm.onReqDeviceOK && this.device.dm.onReqDeviceOK(this.device.deviceId)),
                        this.device.manualModeSwitch && (this.device.deviceStatus === C.VBD_MODE_AUTOMATIC ? this.logMessage(l.LOG_EXT_TRACE, "Listener.statusChange() automatic mode: " + this.device.deviceStatus) : this.logMessage(l.LOG_EXT_TRACE, "Listener.statusChange() manual mode: " + this.device.deviceStatus)),
                        this.device.isDeviceOk = "false" === t[1],
                        e = [this.device.deviceStatus, !this.device.isDeviceOk],
                        this.setEvent("statusChange", e)) : this.logMessage(l.LOG_EXT_TRACE, "Listener.statusChange() incorrect Response! " + e)
                    }
                }, {
                    key: "statusIsOK",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "Listener.statusIsOK() " + this.device.name + " -> " + e),
                        this.logMessage(l.LOG_EXT_TRACE, "Listener.statusIsOK() result " + e),
                        this.device.statusOK = e;
                        var t = e.split(",")
                          , n = !1;
                        if (2 === t.length) {
                            this.device.deviceStatus = parseInt(t[0], 10);
                            var i = "1" === t[1];
                            i !== this.device.isDeviceOk && (n = !0),
                            this.device.isDeviceOk = i
                        } else
                            this.logMessage(l.LOG_EXT_TRACE, "Listener.statusIsOK() incorrect Response! " + e);
                        this.device.prom ? (clearTimeout(this.device.pTimer),
                        this.device.prom[0](e),
                        this.device.prom = null,
                        n && this.setEvent("statusIsOK", e)) : this.setEvent("statusIsOK", e)
                    }
                }, {
                    key: "getKioskDeviceHelp",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "Listener.getKioskDeviceHelp() " + this.device.name),
                        this.setEvent("getKioskDeviceHelp", e)
                    }
                }]),
                e
            }();
            function j(e, t) {
                var n = "";
                for (var i in e)
                    e.hasOwnProperty(i) && e[i] === t && (n = i);
                return n
            }
            function V() {
                var e = new Date;
                return e.getHours() + ":" + e.getMinutes() + ":" + e.getSeconds() + ":" + e.getMilliseconds()
            }
            function W(e) {
                return null != e && e % 1 == 0
            }
            function Y(e, t) {
                return -1 !== e.indexOf(t, e.length - t.length)
            }
            function z(e) {
                return new Promise((function(t) {
                    return setTimeout(t, e)
                }
                ))
            }
            var J = function(e) {
                X(s, e);
                var t, n, i = (t = s,
                n = function() {
                    if ("undefined" == typeof Reflect || !Reflect.construct)
                        return !1;
                    if (Reflect.construct.sham)
                        return !1;
                    if ("function" == typeof Proxy)
                        return !0;
                    try {
                        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}
                        ))),
                        !0
                    } catch (e) {
                        return !1
                    }
                }(),
                function() {
                    var e, i = K(t);
                    if (n) {
                        var s = K(this).constructor;
                        e = Reflect.construct(i, arguments, s)
                    } else
                        e = i.apply(this, arguments);
                    return H(this, e)
                }
                );
                function s() {
                    return r(this, s),
                    i.apply(this, arguments)
                }
                return o(s, [{
                    key: "notificationText",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "notificationText() called " + e),
                        e.indexOf("ACCESSIBLE=TRUE") >= 0 && this.logMessage(l.LOG_EXT_TRACE, "Start in accessible mode."),
                        this.setEvent("notificationText", e)
                    }
                }, {
                    key: "getCurrentState",
                    value: function(e) {
                        var t = parseInt(e, 10);
                        this.logMessage(l.LOG_EXT_TRACE, "getCurrentState() result " + e + " " + j(h, t)),
                        this.setEvent("getCurrentState", t),
                        this.device.currentState = t,
                        this.device.prom && (clearTimeout(this.device.pTimer),
                        this.device.prom[0](e),
                        this.device.prom = null)
                    }
                }, {
                    key: "sysmgrCommand",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "sysmgrCommand() called " + e),
                        this.setEvent("sysmgrCommand", e)
                    }
                }, {
                    key: "notifyActive",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "notifyActive() called " + e),
                        this.device.dm.TSDMan && this.device.dm.TSDMan.addAppStateEvent(R.APP_ACTIVATED),
                        this.device.Active = !0
                    }
                }, {
                    key: "notifyAvailable",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "notifyAvailable() called"),
                        this.device.Active = !1,
                        this.setEvent("notifyAvailable", null)
                    }
                }, {
                    key: "notifyUnavailable",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "notifyUnavailable() called"),
                        this.device.Active = !1,
                        this.setEvent("notifyUnavailable", null)
                    }
                }, {
                    key: "restart",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "restart() called"),
                        this.device.Active = !1,
                        this.setEvent("restart", null)
                    }
                }, {
                    key: "outOfTime",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "outOfTime() called"),
                        this.setEvent("outOfTime", null)
                    }
                }, {
                    key: "almostOutOfTime",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "almostOutOfTime() called"),
                        this.device.dm.TSDMan && this.device.dm.TSDMan.addAppStateEvent(R.PLT_SESSION_TIMEOUT),
                        this.setEvent("almostOutOfTime", null)
                    }
                }, {
                    key: "getKioskId",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "getKioskID() result: " + e),
                        this.device.KioskId = null == e ? "" : e
                    }
                }, {
                    key: "getActualCUSSKioskId",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "getActualCUSSKioskId() result: " + e),
                        this.device.CussKioskId = null == e ? "" : e
                    }
                }, {
                    key: "getSystemManagerKioskId",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "getSystemManagerKioskId() result: " + e),
                        this.device.SmKioskId = null == e ? "" : e
                    }
                }, {
                    key: "getLocation",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "getLocation() result: " + e),
                        this.device.Location = null == e ? "" : e
                    }
                }, {
                    key: "getAirportCode",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "getAirportCode() result: " + e),
                        this.device.AirportCode = null == e ? "" : e
                    }
                }, {
                    key: "socketOpened",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "socketOpened() called: restarting: " + e),
                        e || (this.device.getKioskId(),
                        this.device.getSystemManagerKioskId(),
                        this.device.getActualCUSSKioskId(),
                        this.device.getAirportCode(),
                        this.device.getCurrentState(),
                        this.device.getLocation(),
                        this.device.getCompanyCode(),
                        this.device.getAppName(),
                        this.device.getVendor(),
                        this.device.onSocketOpened && this.device.onSocketOpened(e))
                    }
                }, {
                    key: "accessibleModeStart",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "CUSSAccessibilityListener.accessibleModeStart() called"),
                        this.device.confirmAccessibleMode(),
                        this.setEvent("accessibleMode", !0)
                    }
                }, {
                    key: "accessibleModeEnd",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "CUSSAccessibilityListener.accessibleModeEnd() called"),
                        this.device.completeAccessibleMode(),
                        this.setEvent("accessibleMode", !1)
                    }
                }, {
                    key: "getCompanyCode",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "getCompanyCode() result: " + e),
                        this.device.CompanyCode = null == e ? "" : e
                    }
                }, {
                    key: "getVendor",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "getVendor() result: " + e),
                        this.device.Vendor = null == e ? "" : e
                    }
                }, {
                    key: "getAppName",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "getAppName() result: " + e),
                        this.device.AppName = null == e ? "" : e
                    }
                }, {
                    key: "getConfig",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "getConfig() result: " + e);
                        var t = e.split(",");
                        2 === t.length ? (console.log("getConfig from applicationManagerListener.js: ", JSON.stringify(t)),
                        this.device.Config = {
                            key: t[0],
                            value: t[1]
                        },
                        this.setEvent(t[0], t[1])) : this.logMessage(l.LOG_EXT_TRACE, "getConfig() incorrect Response! " + e)
                    }
                }, {
                    key: "isInAccessibleMode",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "isInAccessibleMode() result: " + e),
                        this.setEvent("isInAccessibleMode", e)
                    }
                }, {
                    key: "isPendingAccessibleMode",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "isPendingAccessibleMode() result: " + e),
                        this.setEvent("isPendingAccessibleMode", e)
                    }
                }]),
                s
            }(q);
            function Q(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, i = new Array(t); n < t; n++)
                    i[n] = e[n];
                return i
            }
            i(7042),
            i(1038),
            i(2526),
            i(1817),
            i(2165),
            i(6992),
            i(1532),
            i(8783),
            i(3948);
            var Z = function() {
                function e(t, n) {
                    var i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "Default Device";
                    r(this, e),
                    this.listener = null,
                    this.defaultListener = null,
                    this.name = i,
                    this.dm = n,
                    this.socket = t,
                    this.deviceId = null,
                    this.onDeviceEvent = null,
                    this.devEventListeners = new Map,
                    this.deviceEvent = null,
                    this.deviceStatus = null,
                    this.isDeviceOk = !1,
                    this.isRequired = !1,
                    this.type = null,
                    this.maxTraceLevelToSend = l.LOG_EXT_TRACE,
                    this.addTimeToTrace = !0,
                    this.statusOK = "",
                    this.prom = null,
                    this.pTimer = null,
                    this.promiseTimeout = 3e3,
                    this.manualModeSwitch = !1
                }
                return o(e, [{
                    key: "DeviceEvent",
                    set: function(e) {
                        this.deviceEvent = e;
                        try {
                            this.dm.tsdDeviceEvent(e.key, this.deviceId, this.name, e.value)
                        } catch (e) {
                            return void this.logMessage(l.LOG_ALERT, "set device tsdDeviceEvent : " + this.deviceId + " error: " + e)
                        }
                        try {
                            this.onDeviceEvent && "function" == typeof this.onDeviceEvent && this.onDeviceEvent(e)
                        } catch (e) {
                            return console.log("set device onDeviceEvent: " + this.deviceId + " error: " + e),
                            void this.logMessage(l.LOG_ALERT, "set device onDeviceEvent: " + this.deviceId + " error: " + e)
                        }
                        if (this.devEventListeners.size > 0)
                            try {
                                var t, i = function(e, t) {
                                    var n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                                    if (!n) {
                                        if (Array.isArray(e) || (n = function(e, t) {
                                            if (e) {
                                                if ("string" == typeof e)
                                                    return Q(e, t);
                                                var n = Object.prototype.toString.call(e).slice(8, -1);
                                                return "Object" === n && e.constructor && (n = e.constructor.name),
                                                "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Q(e, t) : void 0
                                            }
                                        }(e)) || t && e && "number" == typeof e.length) {
                                            n && (e = n);
                                            var i = 0
                                              , s = function() {};
                                            return {
                                                s: s,
                                                n: function() {
                                                    return i >= e.length ? {
                                                        done: !0
                                                    } : {
                                                        done: !1,
                                                        value: e[i++]
                                                    }
                                                },
                                                e: function(e) {
                                                    throw e
                                                },
                                                f: s
                                            }
                                        }
                                        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                                    }
                                    var r, a = !0, o = !1;
                                    return {
                                        s: function() {
                                            n = n.call(e)
                                        },
                                        n: function() {
                                            var e = n.next();
                                            return a = e.done,
                                            e
                                        },
                                        e: function(e) {
                                            o = !0,
                                            r = e
                                        },
                                        f: function() {
                                            try {
                                                a || null == n.return || n.return()
                                            } finally {
                                                if (o)
                                                    throw r
                                            }
                                        }
                                    }
                                }(this.devEventListeners);
                                try {
                                    for (i.s(); !(t = i.n()).done; ) {
                                        var s = (o = t.value,
                                        c = 2,
                                        function(e) {
                                            if (Array.isArray(e))
                                                return e
                                        }(o) || function(e, t) {
                                            var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                                            if (null != n) {
                                                var i, s, r = [], a = !0, o = !1;
                                                try {
                                                    for (n = n.call(e); !(a = (i = n.next()).done) && (r.push(i.value),
                                                    !t || r.length !== t); a = !0)
                                                        ;
                                                } catch (e) {
                                                    o = !0,
                                                    s = e
                                                } finally {
                                                    try {
                                                        a || null == n.return || n.return()
                                                    } finally {
                                                        if (o)
                                                            throw s
                                                    }
                                                }
                                                return r
                                            }
                                        }(o, c) || n(o, c) || function() {
                                            throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                                        }())
                                          , r = s[0]
                                          , a = s[1];
                                        "function" == typeof a && (this.logMessage(l.LOG_EXT_TRACE, "call listener: " + r + " " + e.key),
                                        a(this.deviceId, e))
                                    }
                                } catch (e) {
                                    i.e(e)
                                } finally {
                                    i.f()
                                }
                            } catch (e) {
                                return void this.logMessage(l.LOG_ALERT, "set device devEventListeners: " + this.deviceId + " error: " + e)
                            }
                        var o, c
                    }
                }, {
                    key: "addListener",
                    value: function(e, t) {
                        this.devEventListeners.set(e, t)
                    }
                }, {
                    key: "removeListener",
                    value: function(e) {
                        this.devEventListeners.delete(e)
                    }
                }, {
                    key: "OnDeviceEvent",
                    set: function(e) {
                        this.onDeviceEvent = e
                    }
                }, {
                    key: "IsRequired",
                    set: function(e) {
                        this.isRequired = e
                    }
                }, {
                    key: "setMaxTraceLevel",
                    value: function(e) {
                        this.maxTraceLevelToSend = e
                    }
                }, {
                    key: "setAddTimeToTrace",
                    value: function(e) {
                        this.addTimeToTrace = e
                    }
                }, {
                    key: "setPromiseTimeout",
                    value: function(e) {
                        this.promiseTimeout = e
                    }
                }, {
                    key: "logMessage",
                    value: function(e, t) {
                        this.dm ? this.dm.dmLog(e, t) : console.log(t)
                    }
                }, {
                    key: "setListener",
                    value: function(e) {
                        this.listener = e,
                        e.device = this,
                        this.socket.addListener(this.getListener())
                    }
                }, {
                    key: "getListener",
                    value: function() {
                        return this.listener
                    }
                }, {
                    key: "getName",
                    value: function() {
                        return this.name
                    }
                }, {
                    key: "isOK",
                    value: function() {
                        try {
                            this.socket.sendRequest(this.deviceId, "isOK"),
                            this.logMessage(l.LOG_TRACE, "isOK(): " + this.name)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "isOK() exception: " + e)
                        }
                    }
                }, {
                    key: "status",
                    value: function() {
                        try {
                            this.socket.sendRequest(this.deviceId, "status"),
                            this.logMessage(l.LOG_TRACE, "status(): " + this.name)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "status() exception: " + e)
                        }
                    }
                }, {
                    key: "statusIsOK",
                    value: function(e) {
                        var t = this;
                        try {
                            this.logMessage(l.LOG_TRACE, "statusIsOK(): " + (void 0 === e ? "" : "returnPromise: " + e + " " + this.promiseTimeout));
                            var n = null;
                            if (!0 === e && (n = null == this.prom ? new Promise((function(e, n) {
                                t.prom = [e, n],
                                t.pTimer = setTimeout((function() {
                                    t.prom && (t.prom[1](g),
                                    t.prom = null)
                                }
                                ), t.promiseTimeout)
                            }
                            )) : new Promise((function(e, t) {
                                setTimeout((function() {
                                    t(f)
                                }
                                ), 10)
                            }
                            ))),
                            this.socket.sendRequest(this.deviceId, "statusIsOK"),
                            this.logMessage(l.LOG_TRACE, "statusIsOK(): " + this.name),
                            !0 === e)
                                return n
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "statusIsOK() exception: " + e)
                        }
                        return null
                    }
                }, {
                    key: "enable",
                    value: function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
                        try {
                            this.deviceId === c.CARD_READER ? this.logMessage(l.LOG_TRACE, "enable(): " + this.deviceId + " enableType: " + e) : this.logMessage(l.LOG_TRACE, "enable(): " + this.deviceId),
                            this.dm.tsdDeviceEvent(E, this.deviceId, this.name),
                            -1 === e ? this.socket.sendCommand(this.deviceId, "enable") : this.socket.sendCommand(this.deviceId, "enable", e)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "enable() exception: " + e)
                        }
                    }
                }, {
                    key: "disable",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "disable(): " + this.deviceId),
                            this.dm.tsdDeviceEvent(T, this.deviceId, this.name),
                            this.socket.sendCommand(this.deviceId, "disable")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "disable() exception: " + e)
                        }
                    }
                }, {
                    key: "getKioskDeviceHelp",
                    value: function() {
                        try {
                            this.socket.sendRequest(this.deviceId, "getKioskDeviceHelp"),
                            this.logMessage(l.LOG_TRACE, "getKioskDeviceHelp(): ")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "getKioskDeviceHelp() exception: " + e)
                        }
                    }
                }, {
                    key: "getIsDeviceOk",
                    value: function() {
                        return this.isDeviceOk
                    }
                }, {
                    key: "isDeviceRequired",
                    value: function() {
                        return this.isRequired
                    }
                }, {
                    key: "getLastDeviceStatus",
                    value: function() {
                        return this.deviceStatus
                    }
                }, {
                    key: "setManualModeSwitch",
                    value: function(e) {
                        this.manualModeSwitch = e
                    }
                }]),
                e
            }();
            var $ = function(e) {
                X(s, e);
                var t, n, i = (t = s,
                n = function() {
                    if ("undefined" == typeof Reflect || !Reflect.construct)
                        return !1;
                    if (Reflect.construct.sham)
                        return !1;
                    if ("function" == typeof Proxy)
                        return !0;
                    try {
                        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}
                        ))),
                        !0
                    } catch (e) {
                        return !1
                    }
                }(),
                function() {
                    var e, i = K(t);
                    if (n) {
                        var s = K(this).constructor;
                        e = Reflect.construct(i, arguments, s)
                    } else
                        e = i.apply(this, arguments);
                    return H(this, e)
                }
                );
                function s(e, t) {
                    var n;
                    return r(this, s),
                    (n = i.call(this, e, t)).isActive = !1,
                    n.kioskId = null,
                    n.cussKioskId = null,
                    n.smKioskId = null,
                    n.location = null,
                    n.airportCode = null,
                    n.clientType = "KIOSK",
                    n.appVersion = "",
                    n.locale = "en",
                    n.currentState = null,
                    n.status = null,
                    n.isOK = null,
                    n.name = "Application Manager",
                    n.accessibleMode = !1,
                    n.deviceId = c.APPLICATION_MANAGER,
                    n.listener = null,
                    n.onChange = null,
                    n.onActive = null,
                    n.onSocketOpened = null,
                    n.setListener(new J),
                    n.socket.addListener(n.listener),
                    n.prom = null,
                    n.pTimer = null,
                    n.companyCode = null,
                    n.appName = null,
                    n.resetKioskAlert = !1,
                    n.kioskTypeId = "",
                    n.kioskType = "",
                    n.vendor = null,
                    n.config = [],
                    n.smgrStationInId = "",
                    n
                }
                return o(s, [{
                    key: "OnChange",
                    set: function(e) {
                        this.onChange = e
                    }
                }, {
                    key: "OnActive",
                    set: function(e) {
                        this.onActive = e
                    }
                }, {
                    key: "OnSocketOpened",
                    set: function(e) {
                        this.onSocketOpened = e
                    }
                }, {
                    key: "Active",
                    set: function(e) {
                        this.isActive = e,
                        this.onActive && "function" == typeof this.onActive && this.onActive({
                            key: "isActive",
                            value: e
                        })
                    }
                }, {
                    key: "KioskId",
                    set: function(e) {
                        this.kioskId !== e && (this.kioskId = e,
                        this.onChange && "function" == typeof this.onChange && this.onChange({
                            key: "kioskId",
                            value: e
                        }))
                    }
                }, {
                    key: "CussKioskId",
                    set: function(e) {
                        this.cussKioskId !== e && (this.cussKioskId = e,
                        this.onChange && "function" == typeof this.onChange && this.onChange({
                            key: "cussKioskId",
                            value: e
                        }))
                    }
                }, {
                    key: "SmKioskId",
                    set: function(e) {
                        this.smKioskId !== e && (this.smKioskId = e,
                        this.onChange && "function" == typeof this.onChange && this.onChange({
                            key: "smKioskId",
                            value: e
                        }))
                    }
                }, {
                    key: "AirportCode",
                    set: function(e) {
                        this.airportCode !== e && (this.airportCode = e,
                        this.onChange && "function" == typeof this.onChange && this.onChange({
                            key: "airportCode",
                            value: e
                        }))
                    }
                }, {
                    key: "Location",
                    set: function(e) {
                        this.location !== e && (this.location = e,
                        this.onChange && "function" == typeof this.onChange && this.onChange({
                            key: "location",
                            value: e
                        }))
                    }
                }, {
                    key: "CompanyCode",
                    set: function(e) {
                        this.companyCode !== e && (this.companyCode = e,
                        this.onChange && "function" == typeof this.onChange && this.onChange({
                            key: "companyCode",
                            value: e
                        }))
                    }
                }, {
                    key: "AppName",
                    set: function(e) {
                        this.appName !== e && (this.appName = e,
                        this.onChange && "function" == typeof this.onChange && this.onChange({
                            key: "appName",
                            value: e
                        }))
                    }
                }, {
                    key: "Vendor",
                    set: function(e) {
                        this.vendor !== e && (this.vendor = e,
                        this.onChange && "function" == typeof this.onChange && this.onChange({
                            key: "vendor",
                            value: e
                        }))
                    }
                }, {
                    key: "Config",
                    set: function(e) {
                        var t = e.key
                          , n = e.value;
                        0 === this.config.filter((function(e) {
                            return e.key === t && e.value === n
                        }
                        )).length && (this.config.push({
                            key: t,
                            value: n
                        }),
                        this.onChange && "function" == typeof this.onChange && this.onChange({
                            key: t,
                            value: n
                        }))
                    }
                }, {
                    key: "initialize",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "AppManager.initialize()"),
                            this.socket.sendCommand(c.APPLICATION_MANAGER, "initialize")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "AppManager.initialize() exception: " + e)
                        }
                    }
                }, {
                    key: "available",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "send command available()"),
                            this.socket.sendCommand(c.APPLICATION_MANAGER, "available"),
                            this.dm.TSDMan && this.dm.TSDMan.addAppStateEvent(R.APP_AVAILABLE)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "available() exception: " + e)
                        }
                    }
                }, {
                    key: "unavailable",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "unavailable()"),
                            this.resetKioskAlert && this.kioskAlert("", !1),
                            this.Active = !1,
                            this.socket.sendCommand(c.APPLICATION_MANAGER, "unavailable"),
                            this.dm.TSDMan && this.dm.TSDMan.addAppStateEvent(R.APP_UNAVAILABLE)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "unavailable() exception: " + e)
                        }
                    }
                }, {
                    key: "getKioskId",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "getKioskID(): "),
                            this.socket.sendRequest(c.APPLICATION_MANAGER, "getKioskID")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "getKioskID() exception: " + e)
                        }
                    }
                }, {
                    key: "getSystemManagerKioskId",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "getSystemManagerKioskID(): "),
                            this.socket.sendRequest(c.APPLICATION_MANAGER, "getSystemManagerKioskID")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "getSystemManagerKioskID() exception: " + e)
                        }
                    }
                }, {
                    key: "getLocation",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "getLocation(): "),
                            this.socket.sendRequest(c.APPLICATION_MANAGER, "getLocation")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "getLocation() exception: " + e)
                        }
                    }
                }, {
                    key: "getActualCUSSKioskId",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "getActualCUSSKioskID(): "),
                            this.socket.sendRequest(c.APPLICATION_MANAGER, "getActualCUSSKioskID")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "getActualCUSSKioskID() exception: " + e)
                        }
                    }
                }, {
                    key: "sendApplicationLog",
                    value: function(e, t) {
                        try {
                            this.logMessage(l.LOG_TRACE, "sendApplicationLog(): " + e + ", " + t),
                            this.socket.sendCommand(c.APPLICATION_MANAGER, "sendApplicationLog", e, t)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "sendApplicationLog() exception: " + e)
                        }
                    }
                }, {
                    key: "appLighting",
                    value: function(e, t) {
                        try {
                            this.logMessage(l.LOG_TRACE, "appLighting(): " + e + ", " + t),
                            void 0 === e || "OFF" === e ? this.socket.sendCommand(c.APPLICATION_MANAGER, "sendApplicationLog", 100, "CDS_APPLOG,LIGHTING,OFF") : void 0 === t || "OFF" === t ? this.socket.sendCommand(c.APPLICATION_MANAGER, "sendApplicationLog", 100, "CDS_APPLOG,LIGHTING," + e + ",OFF") : this.socket.sendCommand(c.APPLICATION_MANAGER, "sendApplicationLog", 100, "CDS_APPLOG,LIGHTING," + e + "," + t)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "appLighting() exception: " + e)
                        }
                    }
                }, {
                    key: "kioskAlert",
                    value: function(e, t) {
                        this.logMessage(l.LOG_TRACE, "kioskAlert(): " + e + " on: " + t),
                        t ? this.socket.sendCommand(c.APPLICATION_MANAGER, "sendApplicationLog", 100, "CDS_APPLOG,ALERT," + e) : this.socket.sendCommand(c.APPLICATION_MANAGER, "sendApplicationLog", 100, "CDS_APPLOG,ALERT,NO")
                    }
                }, {
                    key: "getAirportCode",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "getAirportCode(): "),
                            this.socket.sendRequest(c.APPLICATION_MANAGER, "getAirportCode")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "getAirportCode() exception: " + e)
                        }
                    }
                }, {
                    key: "setState",
                    value: function(e) {
                        try {
                            this.logMessage(l.LOG_TRACE, "setState(): " + e),
                            this.socket.sendCommand(c.APPLICATION_MANAGER, "setState", e)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "setState() exception: " + e)
                        }
                    }
                }, {
                    key: "getCurrentState",
                    value: function(e, t) {
                        var n = this;
                        try {
                            this.logMessage(l.LOG_TRACE, "getCurrentState(): " + (void 0 === e ? "" : e + " " + this.promiseTimeout));
                            var i = null;
                            if (!0 === e && (i = null == this.prom ? new Promise((function(e, t) {
                                n.prom = [e, t],
                                n.pTimer = setTimeout((function() {
                                    n.prom && (n.prom[1](g),
                                    n.prom = null)
                                }
                                ), n.promiseTimeout)
                            }
                            )) : new Promise((function(e, t) {
                                setTimeout((function() {
                                    t(f)
                                }
                                ), 10)
                            }
                            ))),
                            t) {
                                if (!0 !== e)
                                    return 4;
                                setTimeout((function() {
                                    n.prom[0](4)
                                }
                                ), 10)
                            } else
                                this.socket.sendRequest(c.APPLICATION_MANAGER, "getCurrentState");
                            if (!0 === e)
                                return i
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "getCurrentState() exception: " + e)
                        }
                        return null
                    }
                }, {
                    key: "confirmAccessibleMode",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "confirmAccessibleMode(): "),
                            this.socket.sendCommand(c.APPLICATION_MANAGER, "confirmAccessibleMode")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "confirmAccessibleMode() exception: " + e)
                        }
                    }
                }, {
                    key: "completeAccessibleMode",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "completeAccessibleMode(): "),
                            this.socket.sendCommand(c.APPLICATION_MANAGER, "completeAccessibleMode")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "completeAccessibleMode() exception: " + e)
                        }
                    }
                }, {
                    key: "isPendingAccessibleMode",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "isPendingAccessibleMode(): "),
                            this.socket.sendRequest(c.APPLICATION_MANAGER, "isPendingAccessibleMode")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "isPendingAccessibleMode() exception: " + e)
                        }
                    }
                }, {
                    key: "isInAccessibleMode",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "isInAccessibleMode(): "),
                            this.socket.sendRequest(c.APPLICATION_MANAGER, "isInAccessibleMode")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "isInAccessibleMode() exception: " + e)
                        }
                    }
                }, {
                    key: "getCompanyCode",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "getCompanyCode(): "),
                            this.socket.sendRequest(c.APPLICATION_MANAGER, "getCompanyCode")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "getCompanyCode() exception: " + e)
                        }
                    }
                }, {
                    key: "getAppName",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "getAppName(): "),
                            this.socket.sendRequest(c.APPLICATION_MANAGER, "getAppName")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "getAppName() exception: " + e)
                        }
                    }
                }, {
                    key: "setActiveWhenActive",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "setActiveWhenActive(): "),
                            this.socket.sendCommand(c.APPLICATION_MANAGER, "setActiveWhenActive")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "setActiveWhenActive() exception: " + e)
                        }
                    }
                }, {
                    key: "setResetKioskAlert",
                    value: function(e) {
                        this.resetKioskAlert = e
                    }
                }, {
                    key: "sendVersion",
                    value: function(e) {
                        var t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                        try {
                            this.logMessage(l.LOG_TRACE, "sendVersion(): " + e),
                            this.socket.sendCommand(c.APPLICATION_MANAGER, "sendVersion", e, t)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "sendVersion() exception: " + e)
                        }
                    }
                }, {
                    key: "getIsActive",
                    value: function() {
                        return this.isActive
                    }
                }, {
                    key: "applicationTransfer",
                    value: function(e, t, n) {
                        try {
                            this.logMessage(l.LOG_TRACE, "applicationTransfer(): " + e + ", " + t),
                            this.socket.sendCommand(c.APPLICATION_MANAGER, "applicationTransfer", e, t, n)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "applicationTransfer() exception: " + e)
                        }
                    }
                }, {
                    key: "sendApplicationStatusReasonIndicator",
                    value: function(e) {
                        try {
                            this.logMessage(l.LOG_TRACE, "sendApplicationStatusReasonIndicator(): " + e),
                            this.socket.sendCommand(c.APPLICATION_MANAGER, "sendApplicationStatusReasonIndicator", e)
                        } catch (e) {
                            this.logMessage(l.LOG_TRACE, "sendApplicationStatusReasonIndicator() exception: " + e)
                        }
                    }
                }, {
                    key: "sendApplicationStatusTransactionIndicator",
                    value: function(e) {
                        try {
                            this.logMessage(l.LOG_TRACE, "sendApplicationStatusTransactionIndicator(): " + e),
                            this.socket.sendCommand(c.APPLICATION_MANAGER, "sendApplicationStatusTransactionIndicator", e)
                        } catch (e) {
                            this.logMessage(l.LOG_TRACE, "sendApplicationStatusTransactionIndicator() exception: " + e)
                        }
                    }
                }, {
                    key: "getVendor",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "getVendor(): "),
                            this.socket.sendRequest(c.APPLICATION_MANAGER, "getVendor")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "getVendor() exception: " + e)
                        }
                    }
                }, {
                    key: "getConfig",
                    value: function(e) {
                        try {
                            this.logMessage(l.LOG_TRACE, "getConfig(): " + e),
                            console.log("appManager.js getConfig(): " + JSON.stringify(e)),
                            this.socket.sendRequest(c.APPLICATION_MANAGER, "getConfig", e)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "getConfig() exception: " + e)
                        }
                    }
                }, {
                    key: "setKioskTypeId",
                    value: function(e) {
                        this.kioskTypeId = e
                    }
                }]),
                s
            }(Z)
              , ee = function() {
                function e(t, n, i, s, a, o) {
                    r(this, e),
                    this.url = t,
                    this.port = n,
                    this.websocket = null,
                    this.requestId = 0,
                    this.callbacks = [],
                    this.timer = [],
                    this.isOpened = !1,
                    this.listeners = new Map,
                    this.listeners.set("default", this.defaultEventHandler),
                    this.autoReconnect = !0,
                    this.wsCallback = i,
                    this.keepAliveTimer = null,
                    this.noWebsocket = a,
                    this.getMaxTraceLevel = s,
                    this.restarting = !1,
                    this.dmLog = o,
                    this.defaultTimeout = 6e4
                }
                return o(e, [{
                    key: "addListener",
                    value: function(e) {
                        this.listeners.set(e.device.deviceId, e)
                    }
                }, {
                    key: "removeListener",
                    value: function(e) {
                        this.listeners.delete(e)
                    }
                }, {
                    key: "defaultEventHandler",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "LinkSocket::default eventHandler is called.")
                    }
                }, {
                    key: "open",
                    value: function() {
                        this.websocket = new WebSocket("ws://" + this.url + ":" + this.port),
                        this.websocket.onmessage = this.socketOnMessage.bind(this),
                        this.websocket.onclose = this.socketOnClose.bind(this),
                        this.websocket.onopen = this.socketOnOpen.bind(this),
                        this.websocket.onerror = this.socketOnError.bind(this)
                    }
                }, {
                    key: "socketOnOpen",
                    value: function(e) {
                        console.log("WebSocket is connected."),
                        this.isOpened = !0,
                        this.wsCallback(e)
                    }
                }, {
                    key: "socketOnMessage",
                    value: function(e) {
                        this.logMessage(l.LOG_TRACE, "socket on message => Event.data:" + e.data, !0);
                        var t, n, i = "";
                        try {
                            i = JSON.parse(e.data)
                        } catch (t) {
                            "string" == typeof e.data && e.data.indexOf("Hello") >= 0 || this.logMessage(l.LOG_ALERT, "parse event fail, err: " + t),
                            i = e.data
                        }
                        if ("string" == typeof i && i.indexOf("Hello") >= 0)
                            this.logMessage(l.LOG_SYSTEM, "Message from server:[" + i + "]"),
                            this.isOpened = !0,
                            this.listeners.get(c.APPLICATION_MANAGER).socketOpened(this.restarting),
                            this.restarting = !1;
                        else if ("object" == typeof i && "corrId"in i && this.callbacks[i.corrId]) {
                            var s = this.callbacks[i.corrId];
                            delete this.callbacks[i.corrId],
                            clearTimeout(this.timer[i.corrId]),
                            delete this.timer[i.corrId],
                            this.logMessage(l.LOG_SYSTEM, "Response corrId:" + i.corrId + " comp: " + i.comp + " methodId: " + i.methodId),
                            s[0](i.response);
                            var r = null;
                            r = i.comp !== c.APPLICATION_MANAGER && i.methodId === u.status ? "statusResponse" : j(u, i.methodId),
                            console.log("data:", i, ", methodName:", r),
                            this.listeners.get(i.comp)[r](i.response)
                        } else if ("object" == typeof i && "event"in i)
                            try {
                                this.listeners.get(i.comp)[i.event]((n = t = i.params,
                                0 === t.indexOf("[") && (n = t.substring(1, t.length - 1)),
                                n))
                            } catch (e) {
                                this.logMessage(l.LOG_ALERT, "error in listener for: " + i.event + " err: " + e)
                            }
                        else
                            this.logMessage(l.LOG_EXT_TRACE, "command response no need to handle (no corrId).")
                    }
                }, {
                    key: "socketOnError",
                    value: function(e) {
                        this.logMessage(l.ALERT, "ws error: " + e),
                        this.isOpened = !1,
                        this.wsCallback(e)
                    }
                }, {
                    key: "socketOnClose",
                    value: function(e) {
                        var t = this;
                        this.isOpened = !1,
                        this.logMessage(l.LOG_SYSTEM, "socketOnClose: " + e.code + " " + e.reason + " " + e.wasClean),
                        this.autoReconnect && (this.logMessage(l.LOG_SYSTEM, "auto reconnect ..."),
                        setTimeout((function() {
                            t.logMessage(l.LOG_SYSTEM, "reconnect - open"),
                            t.restarting = !0,
                            t.open()
                        }
                        ), 500)),
                        this.wsCallback(e)
                    }
                }, {
                    key: "close",
                    value: function() {
                        this.isOpened = !1,
                        this.autoReconnect = !1,
                        this.websocket.close()
                    }
                }, {
                    key: "getRequestId",
                    value: function() {
                        return ++this.requestId
                    }
                }, {
                    key: "callRemoteMethod",
                    value: function(e, t, n) {
                        for (var i = this, s = arguments.length, r = new Array(s > 3 ? s - 3 : 0), a = 3; a < s; a++)
                            r[a - 3] = arguments[a];
                        if (arguments.length < 2)
                            return "";
                        this.isOpened || this.logMessage(l.LOG_SYSTEM, "websocket is not opened"),
                        2 === arguments.length && (n = !0);
                        var o = -1
                          , c = null;
                        n || (o = this.getRequestId(),
                        this.logMessage(l.LOG_TRACE, "new corrid generated: " + o + " for method:" + t + " comp:" + e),
                        c = new Promise((function(n, s) {
                            i.callbacks[o] = [n, s],
                            i.timer[o] = setTimeout((function(e, t, n) {
                                i.logMessage(l.LOG_TRACE, "Timeout function this.callbacks[corrid]: [" + e + "] " + t + " " + n),
                                i.callbacks[e] && (i.logMessage(l.LOG_TRACE, "Timeout after " + i.defaultTimeout + " ms"),
                                i.callbacks[e][0]("timeout"),
                                i.listeners.get(t).commandTimeout(n),
                                delete i.callbacks[e],
                                delete i.timer[e])
                            }
                            ), i.defaultTimeout, o, e, t)
                        }
                        )));
                        var u = this.buildJSONString.apply(this, [e, t, o].concat(r));
                        return this.isOpened && this.websocket.send(u),
                        n ? o : c
                    }
                }, {
                    key: "sendCommand",
                    value: function(e, t) {
                        if (!0 === this.noWebsocket)
                            return !0;
                        for (var n = arguments.length, i = new Array(n > 2 ? n - 2 : 0), s = 2; s < n; s++)
                            i[s - 2] = arguments[s];
                        return this.callRemoteMethod.apply(this, [e, t, !0].concat(i))
                    }
                }, {
                    key: "sendRequest",
                    value: function(e, t) {
                        if (!0 === this.noWebsocket)
                            return !0;
                        for (var n = arguments.length, i = new Array(n > 2 ? n - 2 : 0), s = 2; s < n; s++)
                            i[s - 2] = arguments[s];
                        return this.callRemoteMethod.apply(this, [e, t, !1].concat(i))
                    }
                }, {
                    key: "buildJSONString",
                    value: function(e, t, n) {
                        for (var i = arguments.length, s = new Array(i > 3 ? i - 3 : 0), r = 3; r < i; r++)
                            s[r - 3] = arguments[r];
                        var a = {
                            comp: e,
                            method: t,
                            corrId: n,
                            params: [].concat(s)
                        };
                        return JSON.stringify(a)
                    }
                }, {
                    key: "logMessage",
                    value: function(e, t, n) {
                        if (n) {
                            var i = t.substring(0, 72);
                            i.indexOf("ticketPrinted") > -1 || i.indexOf("ticketFailed") > -1 || i.indexOf("bagtagPrinted") > -1 || i.indexOf("bagtagFailed") > -1 ? this.dmLog(e, "LS: " + t.substring(0, 85) + "... msg lth: " + t.length) : i.indexOf("Read") > -1 || i.indexOf("pictureTaken") > -1 ? this.dmLog(e, "LS: " + i + "... msg lth: " + t.length) : this.dmLog(e, "LS: " + t)
                        } else
                            this.dmLog(e, "LS: " + t)
                    }
                }, {
                    key: "setDefaultTimeout",
                    value: function(e) {
                        this.defaultTimeout = e
                    }
                }]),
                e
            }();
            var te = function(e) {
                X(s, e);
                var t, n, i = (t = s,
                n = function() {
                    if ("undefined" == typeof Reflect || !Reflect.construct)
                        return !1;
                    if (Reflect.construct.sham)
                        return !1;
                    if ("function" == typeof Proxy)
                        return !0;
                    try {
                        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}
                        ))),
                        !0
                    } catch (e) {
                        return !1
                    }
                }(),
                function() {
                    var e, i = K(t);
                    if (n) {
                        var s = K(this).constructor;
                        e = Reflect.construct(i, arguments, s)
                    } else
                        e = i.apply(this, arguments);
                    return H(this, e)
                }
                );
                function s() {
                    return r(this, s),
                    i.apply(this, arguments)
                }
                return o(s, [{
                    key: "barcodeReadInternal",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "BarcodeReaderListener.barcodeReadInternal() called: ");
                        try {
                            var t = e && e.length > 0 && Y(e, "\r") ? e.substring(0, e.length - 1) : e;
                            this.setEvent("barcodeReadInternal", t)
                        } catch (e) {
                            this.logMessage(l.LOG_EXT_TRACE, "BarcodeReaderListener.barcodeReadInternal() err: " + e)
                        }
                    }
                }, {
                    key: "parsedBarcodeData",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "BarcodeReaderListener.parsedBarcodeData() called: ");
                        try {
                            var t = e && e.length > 0 && Y(e, "\r") ? e.substring(0, e.length - 1) : e;
                            this.setEvent("parsedBarcodeData", t)
                        } catch (e) {
                            this.logMessage(l.LOG_EXT_TRACE, "BarcodeReaderListener.parsedBarcodeData() err: " + e)
                        }
                    }
                }, {
                    key: "barcodeSymbologyScanned",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "BarcodeReaderListener.barcodeSymbologyScanned() called: ");
                        try {
                            var t = e && e.length > 0 && Y(e, "\r") ? e.substring(0, e.length - 1) : e;
                            this.setEvent("barcodeSymbologyScanned", t)
                        } catch (e) {
                            this.logMessage(l.LOG_EXT_TRACE, "BarcodeReaderListener.barcodeSymbologyScanned() err: " + e)
                        }
                    }
                }, {
                    key: "barcodeDamaged",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "BarcodeReaderListener.barcodeDamagedMethod() called"),
                        this.setEvent("barcodeDamaged", null)
                    }
                }, {
                    key: "barcodeInserted",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "BarcodeReaderListener.barcodeInsertedMethod() called"),
                        this.setEvent("barcodeInserted", null)
                    }
                }, {
                    key: "barcodeRead",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "BarcodeReaderListener.barcodeReadMethod() called"),
                        this.setEvent("barcodeRead", e)
                    }
                }, {
                    key: "barcodeRemoved",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "BarcodeReaderListener.barcodeRemovedMethod() called"),
                        this.setEvent("barcodeRemoved", null)
                    }
                }]),
                s
            }(q);
            var ne = function(e) {
                X(s, e);
                var t, n, i = (t = s,
                n = function() {
                    if ("undefined" == typeof Reflect || !Reflect.construct)
                        return !1;
                    if (Reflect.construct.sham)
                        return !1;
                    if ("function" == typeof Proxy)
                        return !0;
                    try {
                        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}
                        ))),
                        !0
                    } catch (e) {
                        return !1
                    }
                }(),
                function() {
                    var e, i = K(t);
                    if (n) {
                        var s = K(this).constructor;
                        e = Reflect.construct(i, arguments, s)
                    } else
                        e = i.apply(this, arguments);
                    return H(this, e)
                }
                );
                function s(e, t) {
                    var n;
                    return r(this, s),
                    (n = i.call(this, e, t)).name = "Barcode Reader",
                    n.deviceId = c.BARCODE_READER,
                    n.setListener(new te),
                    n
                }
                return o(s, [{
                    key: "read",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "read()."),
                            this.socket.sendRequest(this.deviceId, "read")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "read() exception: " + e)
                        }
                    }
                }, {
                    key: "eject",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "eject()."),
                            this.socket.sendRequest(this.deviceId, "eject")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "eject() exception: " + e)
                        }
                    }
                }]),
                s
            }(Z);
            var ie = function(e) {
                X(s, e);
                var t, n, i = (t = s,
                n = function() {
                    if ("undefined" == typeof Reflect || !Reflect.construct)
                        return !1;
                    if (Reflect.construct.sham)
                        return !1;
                    if ("function" == typeof Proxy)
                        return !0;
                    try {
                        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}
                        ))),
                        !0
                    } catch (e) {
                        return !1
                    }
                }(),
                function() {
                    var e, i = K(t);
                    if (n) {
                        var s = K(this).constructor;
                        e = Reflect.construct(i, arguments, s)
                    } else
                        e = i.apply(this, arguments);
                    return H(this, e)
                }
                );
                function s() {
                    return r(this, s),
                    i.apply(this, arguments)
                }
                return o(s, [{
                    key: "cardReadInternal",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "CardReaderListener.cardReadInternal called"),
                        this.setEvent("cardReadInternal", e)
                    }
                }, {
                    key: "cardEjected",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "CardReaderListener.cardEjected() called"),
                        this.setEvent("cardEjected", null)
                    }
                }, {
                    key: "cardInsertedIncomplete",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "CardReaderListener.cardInsertedIncomplete() called"),
                        this.setEvent("cardInsertedIncomplete", null)
                    }
                }, {
                    key: "cardInThroat",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "CardReaderListener.cardInThroat() called"),
                        this.setEvent("cardInThroat", null)
                    }
                }, {
                    key: "cardInserted",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "CardReaderListener.cardInserted() called"),
                        this.setEvent("cardInserted", null)
                    }
                }, {
                    key: "cardRemoved",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "CardReaderListener.cardRemoved() called"),
                        this.setEvent("cardRemoved", null)
                    }
                }, {
                    key: "cardDamaged",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "CardReaderListener.cardDamaged() called"),
                        this.setEvent("cardDamaged", null)
                    }
                }, {
                    key: "cardRead",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "CardReaderListener.cardRead() called"),
                        this.setEvent("cardRead", e)
                    }
                }, {
                    key: "isDIP",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "CardReaderListener.isDIP() " + e),
                        this.setEvent("isDIP", e)
                    }
                }, {
                    key: "isSwipe",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "CardReaderListener.isSwipe() " + e),
                        this.setEvent("isSwipe", e)
                    }
                }, {
                    key: "isMotorized",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "CardReaderListener.isMotorized() " + e),
                        this.setEvent("isMotorized", e)
                    }
                }, {
                    key: "isMagneticStripe",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "CardReaderListener.isMagneticStripe() " + e),
                        this.setEvent("isMagneticStripe", e)
                    }
                }, {
                    key: "isCardInReader",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "CardReaderListener.isCardInReader() " + e),
                        this.setEvent("isCardInReader", e)
                    }
                }, {
                    key: "isCardPartiallyInserted",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "CardReaderListener.isCardPartiallyInserted() " + e),
                        this.setEvent("isCardPartiallyInserted", e)
                    }
                }]),
                s
            }(q);
            var se = function(e) {
                X(s, e);
                var t, n, i = (t = s,
                n = function() {
                    if ("undefined" == typeof Reflect || !Reflect.construct)
                        return !1;
                    if (Reflect.construct.sham)
                        return !1;
                    if ("function" == typeof Proxy)
                        return !0;
                    try {
                        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}
                        ))),
                        !0
                    } catch (e) {
                        return !1
                    }
                }(),
                function() {
                    var e, i = K(t);
                    if (n) {
                        var s = K(this).constructor;
                        e = Reflect.construct(i, arguments, s)
                    } else
                        e = i.apply(this, arguments);
                    return H(this, e)
                }
                );
                function s(e, t) {
                    var n;
                    return r(this, s),
                    (n = i.call(this, e, t)).name = "Card Reader",
                    n.deviceId = c.CARD_READER,
                    n.setListener(new ie),
                    n
                }
                return o(s, [{
                    key: "isDIP",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "isDIP()."),
                            this.socket.sendRequest(this.deviceId, "isDIP")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "isDIP() exception: " + e)
                        }
                    }
                }, {
                    key: "isSwipe",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "isSwipe()."),
                            this.socket.sendRequest(this.deviceId, "isSwipe")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "isSwipe() exception: " + e)
                        }
                    }
                }, {
                    key: "isMotorized",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "isMotorized()."),
                            this.socket.sendRequest(this.deviceId, "isMotorized")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "isMotorized() exception: " + e)
                        }
                    }
                }, {
                    key: "isMagneticStripe",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "isMagneticStripe()."),
                            this.socket.sendRequest(this.deviceId, "isMagneticStripe")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "isMagneticStripe() exception: " + e)
                        }
                    }
                }, {
                    key: "isCardInReader",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "isCardInReader()."),
                            this.socket.sendRequest(this.deviceId, "isCardInReader")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "isCardInReader() exception: " + e)
                        }
                    }
                }, {
                    key: "isCardPartiallyInserted",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "isCardPartiallyInserted()."),
                            this.socket.sendRequest(this.deviceId, "isCardPartiallyInserted")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "isCardPartiallyInserted() exception: " + e)
                        }
                    }
                }]),
                s
            }(Z);
            var re = function(e) {
                X(s, e);
                var t, n, i = (t = s,
                n = function() {
                    if ("undefined" == typeof Reflect || !Reflect.construct)
                        return !1;
                    if (Reflect.construct.sham)
                        return !1;
                    if ("function" == typeof Proxy)
                        return !0;
                    try {
                        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}
                        ))),
                        !0
                    } catch (e) {
                        return !1
                    }
                }(),
                function() {
                    var e, i = K(t);
                    if (n) {
                        var s = K(this).constructor;
                        e = Reflect.construct(i, arguments, s)
                    } else
                        e = i.apply(this, arguments);
                    return H(this, e)
                }
                );
                function s() {
                    return r(this, s),
                    i.apply(this, arguments)
                }
                return o(s, [{
                    key: "passportReadInternal",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "PassportReaderListener.passportReadInternalMethod() called"),
                        this.setEvent("passportReadInternal", e)
                    }
                }, {
                    key: "passportDamaged",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "PassportReaderListener.passportDamagedMethod() called"),
                        this.setEvent("passportDamaged", null)
                    }
                }, {
                    key: "passportInserted",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "PassportReaderListener.passportInsertedMethod() called"),
                        this.setEvent("passportInserted", null)
                    }
                }, {
                    key: "passportRead",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "PassportReaderListener.passportReadMethod() called"),
                        this.setEvent("passportRead", e)
                    }
                }, {
                    key: "passportRemoved",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "PassportReaderListener.passportRemovedMethod() called"),
                        this.setEvent("passportRemoved", null)
                    }
                }, {
                    key: "accessingRFChip",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "PassportReaderListener.accessingRFChip() called"),
                        this.setEvent("accessingRFChip", null)
                    }
                }, {
                    key: "passportDataError",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "PassportReaderListener.passportDataError() called"),
                        this.setEvent("passportDataError", e)
                    }
                }, {
                    key: "setup",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "PassportReaderListener.setup() called: " + e),
                        this.setEvent("setup", e)
                    }
                }, {
                    key: "parse",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "PassportReaderListener.parse() called.");
                        var t = e.split(",").map((function(e) {
                            return e.trim()
                        }
                        ));
                        t.length > 1 ? this.setEvent("parse", t) : (this.logMessage(l.LOG_EXT_TRACE, "PassportReaderListener.parse() incorrect Response! " + e),
                        this.setEvent("parse", []))
                    }
                }, {
                    key: "isDIP",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "PassportReaderListener.isDIP() " + e),
                        this.setEvent("isDIP", e)
                    }
                }, {
                    key: "isSwipe",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "PassportReaderListener.isSwipe() " + e),
                        this.setEvent("isSwipe", e)
                    }
                }, {
                    key: "isMotorized",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "PassportReaderListener.isMotorized() " + e),
                        this.setEvent("isMotorized", e)
                    }
                }, {
                    key: "isPassportInReader",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "PassportReaderListener.isPassportInReader() " + e),
                        this.setEvent("isPassportInReader", e)
                    }
                }, {
                    key: "isPassportPartiallyInserted",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "PassportReaderListener.isPassportPartiallyInserted() " + e),
                        this.setEvent("isPassportPartiallyInserted", e)
                    }
                }]),
                s
            }(q);
            var ae = function(e) {
                X(s, e);
                var t, n, i = (t = s,
                n = function() {
                    if ("undefined" == typeof Reflect || !Reflect.construct)
                        return !1;
                    if (Reflect.construct.sham)
                        return !1;
                    if ("function" == typeof Proxy)
                        return !0;
                    try {
                        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}
                        ))),
                        !0
                    } catch (e) {
                        return !1
                    }
                }(),
                function() {
                    var e, i = K(t);
                    if (n) {
                        var s = K(this).constructor;
                        e = Reflect.construct(i, arguments, s)
                    } else
                        e = i.apply(this, arguments);
                    return H(this, e)
                }
                );
                function s(e, t) {
                    var n;
                    return r(this, s),
                    (n = i.call(this, e, t)).name = "Passport Reader",
                    n.deviceId = c.PASSPORT_READER,
                    n.setListener(new re),
                    n
                }
                return o(s, [{
                    key: "isDIP",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "isDIP()."),
                            this.socket.sendRequest(this.deviceId, "isDIP")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "isDIP() exception: " + e)
                        }
                    }
                }, {
                    key: "isSwipe",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "isSwipe()."),
                            this.socket.sendRequest(this.deviceId, "isSwipe")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "isSwipe() exception: " + e)
                        }
                    }
                }, {
                    key: "isMotorized",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "isMotorized()."),
                            this.socket.sendRequest(this.deviceId, "isMotorized")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "isMotorized() exception: " + e)
                        }
                    }
                }, {
                    key: "isPassportInReader",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "isPassportInReader()."),
                            this.socket.sendRequest(this.deviceId, "isPassportInReader")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "isPassportInReader() exception: " + e)
                        }
                    }
                }, {
                    key: "isPassportPartiallyInserted",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "isPassportPartiallyInserted()."),
                            this.socket.sendRequest(this.deviceId, "isPassportPartiallyInserted")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "isPassportPartiallyInserted() exception: " + e)
                        }
                    }
                }, {
                    key: "read",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "read()."),
                            this.socket.sendRequest(this.deviceId, "read")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "read() exception: " + e)
                        }
                    }
                }, {
                    key: "setup",
                    value: function(e, t) {
                        try {
                            void 0 === t ? (this.logMessage(l.LOG_TRACE, "setup(): called with: " + e),
                            this.socket.sendRequest(this.deviceId, "setup", e)) : (this.logMessage(l.LOG_TRACE, "setup(): called with: " + e + " pax: " + t),
                            this.socket.sendRequest(this.deviceId, "setup", e, t))
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "setup() exception: " + e)
                        }
                    }
                }, {
                    key: "setPaxId",
                    value: function(e) {
                        try {
                            void 0 !== e && (this.logMessage(l.LOG_TRACE, "setPaxId(): called with: " + e),
                            this.socket.sendCommand(this.deviceId, "setPaxId", e))
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "setPaxId() exception: " + e)
                        }
                    }
                }, {
                    key: "parse",
                    value: function(e) {
                        try {
                            void 0 !== e && (this.logMessage(l.LOG_TRACE, "parse(): called with: " + (e ? e.substring(0, 4) : "")),
                            this.socket.sendRequest(this.deviceId, "parse", e))
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "parse() exception: " + e)
                        }
                    }
                }]),
                s
            }(Z);
            var oe = function(e) {
                X(s, e);
                var t, n, i = (t = s,
                n = function() {
                    if ("undefined" == typeof Reflect || !Reflect.construct)
                        return !1;
                    if (Reflect.construct.sham)
                        return !1;
                    if ("function" == typeof Proxy)
                        return !0;
                    try {
                        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}
                        ))),
                        !0
                    } catch (e) {
                        return !1
                    }
                }(),
                function() {
                    var e, i = K(t);
                    if (n) {
                        var s = K(this).constructor;
                        e = Reflect.construct(i, arguments, s)
                    } else
                        e = i.apply(this, arguments);
                    return H(this, e)
                }
                );
                function s() {
                    return r(this, s),
                    i.apply(this, arguments)
                }
                return o(s, [{
                    key: "ticketEjected",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "ATBPrinterListener.ticketEjected() called"),
                        this.setEvent("ticketEjected", null)
                    }
                }, {
                    key: "ticketInserted",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "ATBPrinterListener.ticketInserted() called"),
                        this.setEvent("ticketInserted", null)
                    }
                }, {
                    key: "ticketPresent",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "ATBPrinterListener.ticketPresent() called"),
                        this.setEvent("ticketPresent", null)
                    }
                }, {
                    key: "ticketRemoved",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "ATBPrinterListener.ticketRemoved() called"),
                        this.setEvent("ticketRemoved", null)
                    }
                }, {
                    key: "ticketRead",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "ATBPrinterListener.ticketRead() called"),
                        this.setEvent("ticketRead", e)
                    }
                }, {
                    key: "ticketPrinted",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "ATBPrinterListener.ticketPrinted() called");
                        var t = e ? e.split(",").map((function(e) {
                            return e.trim()
                        }
                        )) : [];
                        this.setEvent("ticketPrinted", t)
                    }
                }, {
                    key: "ticketFailed",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "ATBPrinterListener.ticketFailed() called");
                        var t = e ? e.split(",").map((function(e) {
                            return e.trim()
                        }
                        )) : [];
                        this.setEvent("ticketFailed", t)
                    }
                }, {
                    key: "ticketPrintingComplete",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "ATBPrinterListener.ticketPrintingComplete() called"),
                        this.setEvent("ticketPrintingComplete", null)
                    }
                }, {
                    key: "pectabLoaded",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "ATBPrinterListener.pectabLoaded() called");
                        var t = e ? e.split(",").map((function(e) {
                            return e.trim()
                        }
                        )) : [];
                        this.setEvent("pectabLoaded", t)
                    }
                }, {
                    key: "pectabFailed",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "ATBPrinterListener.pectabFailed() called");
                        var t = e ? e.split(",").map((function(e) {
                            return e.trim()
                        }
                        )) : [];
                        this.setEvent("pectabFailed", t)
                    }
                }, {
                    key: "pectabLoadingComplete",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "ATBPrinterListener.pectabLoadingComplete() called"),
                        this.setEvent("pectabLoadingComplete", null)
                    }
                }, {
                    key: "offer",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "ATBPrinterListener.offer() called"),
                        this.setEvent("offer", e),
                        "104" === e && (this.logMessage(l.LOG_EXT_TRACE, "BagtagPrinterListener.offer() - generate bagtagRemoved event"),
                        this.setEvent("bagtagRemoved", null))
                    }
                }, {
                    key: "isPECTABLoadedInPrinter",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "ATBPrinterListener.isPECTABLoadedInPrinter(): " + e),
                        this.setEvent("isPECTABLoadedInPrinter", "1" === e)
                    }
                }]),
                s
            }(q);
            var ce = function(e) {
                X(s, e);
                var t, n, i = (t = s,
                n = function() {
                    if ("undefined" == typeof Reflect || !Reflect.construct)
                        return !1;
                    if (Reflect.construct.sham)
                        return !1;
                    if ("function" == typeof Proxy)
                        return !0;
                    try {
                        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}
                        ))),
                        !0
                    } catch (e) {
                        return !1
                    }
                }(),
                function() {
                    var e, i = K(t);
                    if (n) {
                        var s = K(this).constructor;
                        e = Reflect.construct(i, arguments, s)
                    } else
                        e = i.apply(this, arguments);
                    return H(this, e)
                }
                );
                function s(e, t) {
                    var n;
                    return r(this, s),
                    (n = i.call(this, e, t)).name = "ATB Printer",
                    n.deviceId = c.ATB_PRINTER,
                    n.setListener(new oe),
                    n
                }
                return o(s, [{
                    key: "areAllBinsEmpty",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "areAllBinsEmpty()."),
                            this.socket.sendRequest(this.deviceId, "areAllBinsEmpty")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "areAllBinsEmpty() exception: " + e)
                        }
                    }
                }, {
                    key: "isTicketInHopper",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_ALERT, "isTicketInHopper()."),
                            this.socket.sendRequest(this.deviceId, "isTicketInHopper")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "isTicketInHopper() exception: " + e)
                        }
                    }
                }, {
                    key: "isTicketInPrinter",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "isTicketInPrinter()."),
                            this.socket.sendRequest(this.deviceId, "isTicketInPrinter")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "isTicketInPrinter() exception: " + e)
                        }
                    }
                }, {
                    key: "isPECTABLoadedInPrinter",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_ALERT, "isPECTABLoadedInPrinter()."),
                            this.socket.sendRequest(this.deviceId, "isPECTABLoadedInPrinter")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "isPECTABLoadedInPrinter() exception: " + e)
                        }
                    }
                }, {
                    key: "getBinStatus",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "getBinStatus()."),
                            this.socket.sendRequest(this.deviceId, "getBinStatus")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "getBinStatus() exception: " + e)
                        }
                    }
                }, {
                    key: "loadPECTAB",
                    value: function(e) {
                        try {
                            var t;
                            this.logMessage(l.LOG_TRACE, "loadPECTAB().");
                            for (var n = arguments.length, i = new Array(n > 1 ? n - 1 : 0), s = 1; s < n; s++)
                                i[s - 1] = arguments[s];
                            (t = this.socket).sendCommand.apply(t, [this.deviceId, "loadPECTAB", e].concat(i))
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "loadPECTAB() exception: " + e)
                        }
                    }
                }, {
                    key: "loadPECTABBase64",
                    value: function(e) {
                        try {
                            this.logMessage(l.LOG_TRACE, "loadPECTABBase64()."),
                            this.socket.sendCommand(this.deviceId, "loadPECTAB", e, !0)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "loadPECTABBase64() exception: " + e)
                        }
                    }
                }, {
                    key: "loadPECTABArray",
                    value: function(e, t) {
                        try {
                            this.logMessage(l.LOG_TRACE, "loadPECTABArray() lth: " + e.length),
                            this.socket.sendCommand(this.deviceId, "loadPECTABArray", e, t)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "loadPECTABArray() exception: " + e)
                        }
                    }
                }, {
                    key: "eject",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "eject()."),
                            this.socket.sendCommand(this.deviceId, "eject")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "eject() exception: " + e)
                        }
                    }
                }, {
                    key: "capture",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "capture()."),
                            this.socket.sendCommand(this.deviceId, "capture")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "capture() exception: " + e)
                        }
                    }
                }, {
                    key: "read",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "read()."),
                            this.socket.sendCommand(this.deviceId, "read")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "read() exception: " + e)
                        }
                    }
                }, {
                    key: "offer",
                    value: function(e) {
                        try {
                            this.logMessage(l.LOG_TRACE, "offer(): " + e),
                            this.socket.sendRequest(this.deviceId, "offer", e)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "offer() exception: " + e)
                        }
                    }
                }, {
                    key: "print",
                    value: function(e, t) {
                        try {
                            this.logMessage(l.LOG_TRACE, "print() lth: " + (e ? e.length : "0") + ", " + t),
                            this.socket.sendCommand(this.deviceId, "print", e, t)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "print() exception: " + e)
                        }
                    }
                }, {
                    key: "printBase64",
                    value: function(e, t) {
                        try {
                            this.logMessage(l.LOG_TRACE, "printBase64(): " + (e ? e.length : "0") + ", " + t),
                            this.socket.sendCommand(this.deviceId, "print", e, !0, t)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "printBase64() exception: " + e)
                        }
                    }
                }, {
                    key: "printArray",
                    value: function(e, t) {
                        try {
                            this.logMessage(l.LOG_TRACE, "printArray() lth: " + (e ? e.length : "0") + ", " + t),
                            this.socket.sendCommand(this.deviceId, "printArray", e, !1, t)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "printArray() exception: " + e)
                        }
                    }
                }, {
                    key: "printBase64Array",
                    value: function(e, t) {
                        try {
                            this.logMessage(l.LOG_TRACE, "printBase64Array() lth: " + (e ? e.length : "0") + ", " + t),
                            this.socket.sendCommand(this.deviceId, "printArray", e, !0, t)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "printBase64Array() exception: " + e)
                        }
                    }
                }]),
                s
            }(Z);
            var ue = function(e) {
                X(s, e);
                var t, n, i = (t = s,
                n = function() {
                    if ("undefined" == typeof Reflect || !Reflect.construct)
                        return !1;
                    if (Reflect.construct.sham)
                        return !1;
                    if ("function" == typeof Proxy)
                        return !0;
                    try {
                        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}
                        ))),
                        !0
                    } catch (e) {
                        return !1
                    }
                }(),
                function() {
                    var e, i = K(t);
                    if (n) {
                        var s = K(this).constructor;
                        e = Reflect.construct(i, arguments, s)
                    } else
                        e = i.apply(this, arguments);
                    return H(this, e)
                }
                );
                function s() {
                    return r(this, s),
                    i.apply(this, arguments)
                }
                return o(s, [{
                    key: "bagtagPresent",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "BagtagPrinterListener.bagtagPresentMethod() called"),
                        this.setEvent("bagtagPresent", null)
                    }
                }, {
                    key: "bagtagRemoved",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "BagtagPrinterListener.bagtagRemovedMethod() called"),
                        this.setEvent("bagtagRemoved", null)
                    }
                }, {
                    key: "bagtagPrinted",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "BagtagPrinterPrinterListener.bagtagPrinted() called");
                        var t = e ? e.split(",").map((function(e) {
                            return e.trim()
                        }
                        )) : [];
                        this.setEvent("bagtagPrinted", t)
                    }
                }, {
                    key: "bagtagFailed",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "BagtagPrinterPrinterListener.bagtagFailedMethod() called");
                        var t = e ? e.split(",").map((function(e) {
                            return e.trim()
                        }
                        )) : [];
                        this.setEvent("bagtagFailed", t)
                    }
                }, {
                    key: "bagtagPrintingComplete",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "BagtagPrinterPrinterListener.bagtagPrintingCompleteMethod() called"),
                        this.setEvent("bagtagPrintingComplete", null)
                    }
                }, {
                    key: "pectabLoaded",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "BagtagPrinterPrinterListener.pectabLoaded() called");
                        var t = e ? e.split(",").map((function(e) {
                            return e.trim()
                        }
                        )) : [];
                        this.setEvent("pectabLoaded", t)
                    }
                }, {
                    key: "pectabFailed",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "BagtagPrinterPrinterListener.pectabFailed() called");
                        var t = e ? e.split(",").map((function(e) {
                            return e.trim()
                        }
                        )) : [];
                        this.setEvent("pectabFailed", t)
                    }
                }, {
                    key: "pectabLoadingComplete",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "BagtagPrinterPrinterListener.pectabLoadingComplete() called"),
                        this.setEvent("pectabLoadingComplete", null)
                    }
                }, {
                    key: "offer",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "BagtagPrinterPrinterListener.offer() called"),
                        this.setEvent("offer", e),
                        "104" === e && (this.logMessage(l.LOG_EXT_TRACE, "BagtagPrinterListener.offer() - generate bagtagRemoved event"),
                        this.setEvent("bagtagRemoved", null))
                    }
                }, {
                    key: "isPECTABLoadedInPrinter",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "ATBPrinterListener.isPECTABLoadedInPrinter(): " + e),
                        this.setEvent("isPECTABLoadedInPrinter", "1" === e)
                    }
                }]),
                s
            }(q);
            var le = function(e) {
                X(s, e);
                var t, n, i = (t = s,
                n = function() {
                    if ("undefined" == typeof Reflect || !Reflect.construct)
                        return !1;
                    if (Reflect.construct.sham)
                        return !1;
                    if ("function" == typeof Proxy)
                        return !0;
                    try {
                        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}
                        ))),
                        !0
                    } catch (e) {
                        return !1
                    }
                }(),
                function() {
                    var e, i = K(t);
                    if (n) {
                        var s = K(this).constructor;
                        e = Reflect.construct(i, arguments, s)
                    } else
                        e = i.apply(this, arguments);
                    return H(this, e)
                }
                );
                function s(e, t) {
                    var n;
                    return r(this, s),
                    (n = i.call(this, e, t)).name = "Bagtag Printer",
                    n.deviceId = c.BAGTAG_PRINTER,
                    n.setListener(new ue),
                    n
                }
                return o(s, [{
                    key: "areAllBinsEmpty",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "areAllBinsEmpty()."),
                            this.socket.sendRequest(this.deviceId, "areAllBinsEmpty")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "areAllBinsEmpty() exception: " + e)
                        }
                    }
                }, {
                    key: "isPECTABLoadedInPrinter",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_ALERT, "isPECTABLoadedInPrinter()."),
                            this.socket.sendRequest(this.deviceId, "isPECTABLoadedInPrinter")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "isPECTABLoadedInPrinter() exception: " + e)
                        }
                    }
                }, {
                    key: "getBinStatus",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "getBinStatus()."),
                            this.socket.sendRequest(this.deviceId, "getBinStatus")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "getBinStatus() exception: " + e)
                        }
                    }
                }, {
                    key: "loadPECTAB",
                    value: function(e) {
                        try {
                            var t;
                            this.logMessage(l.LOG_TRACE, "loadPECTAB().");
                            for (var n = arguments.length, i = new Array(n > 1 ? n - 1 : 0), s = 1; s < n; s++)
                                i[s - 1] = arguments[s];
                            (t = this.socket).sendCommand.apply(t, [this.deviceId, "loadPECTAB", e].concat(i))
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "loadPECTAB() exception: " + e)
                        }
                    }
                }, {
                    key: "loadPECTABBase64",
                    value: function(e) {
                        try {
                            this.logMessage(l.LOG_TRACE, "loadPECTABBase64()."),
                            this.socket.sendCommand(this.deviceId, "loadPECTAB", e, !0)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "loadPECTABBase64() exception: " + e)
                        }
                    }
                }, {
                    key: "loadPECTABArray",
                    value: function(e, t) {
                        try {
                            this.logMessage(l.LOG_TRACE, "loadPECTABArray() lth: " + e.length),
                            this.socket.sendCommand(this.deviceId, "loadPECTABArray", e, t)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "loadPECTABArray() exception: " + e)
                        }
                    }
                }, {
                    key: "offer",
                    value: function(e) {
                        try {
                            this.logMessage(l.LOG_TRACE, "offer(): " + e),
                            this.socket.sendRequest(this.deviceId, "offer", e)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "offer() exception: " + e)
                        }
                    }
                }, {
                    key: "print",
                    value: function(e, t) {
                        try {
                            this.logMessage(l.LOG_TRACE, "print() lth: " + (e ? e.length : "0") + ", " + t),
                            this.socket.sendCommand(this.deviceId, "print", e, t)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "print() exception: " + e)
                        }
                    }
                }, {
                    key: "printBase64",
                    value: function(e, t) {
                        try {
                            this.logMessage(l.LOG_TRACE, "printBase64() lth: " + (e ? e.length : "0") + ", " + t),
                            this.socket.sendCommand(this.deviceId, "print", e, !0, t)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "printBase64() exception: " + e)
                        }
                    }
                }, {
                    key: "printArray",
                    value: function(e, t) {
                        try {
                            this.logMessage(l.LOG_TRACE, "printArray() lth: " + (e ? e.length : "0") + ", " + t),
                            this.socket.sendCommand(this.deviceId, "printArray", e, !1, t)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "printArray() exception: " + e)
                        }
                    }
                }, {
                    key: "printBase64Array",
                    value: function(e, t) {
                        try {
                            this.logMessage(l.LOG_TRACE, "printBase64Array() lth: " + (e ? e.length : "0") + ", " + t),
                            this.socket.sendCommand(this.deviceId, "printArray", e, !0, t)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "printBase64Array() exception: " + e)
                        }
                    }
                }]),
                s
            }(Z);
            var he = function(e) {
                X(s, e);
                var t, n, i = (t = s,
                n = function() {
                    if ("undefined" == typeof Reflect || !Reflect.construct)
                        return !1;
                    if (Reflect.construct.sham)
                        return !1;
                    if ("function" == typeof Proxy)
                        return !0;
                    try {
                        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}
                        ))),
                        !0
                    } catch (e) {
                        return !1
                    }
                }(),
                function() {
                    var e, i = K(t);
                    if (n) {
                        var s = K(this).constructor;
                        e = Reflect.construct(i, arguments, s)
                    } else
                        e = i.apply(this, arguments);
                    return H(this, e)
                }
                );
                function s() {
                    return r(this, s),
                    i.apply(this, arguments)
                }
                return o(s, [{
                    key: "getStatusHeadset",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "CUSSAccessibilityListener.statusHeadset() called: " + e),
                        this.device.headSetStatus = e,
                        this.setEvent("statusHeadset", e)
                    }
                }, {
                    key: "getStatusKeypad",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "CUSSAccessibilityListener.statusKeypad() called: " + e),
                        this.device.keypadStatus = e,
                        this.setEvent("statusKeypad", e)
                    }
                }, {
                    key: "getStatusTTS",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "CUSSAccessibilityListener.statusTTS() called: " + e),
                        this.device.ttsStatus = e,
                        this.setEvent("statusTTS", e)
                    }
                }, {
                    key: "headsetInserted",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "CUSSAccessibilityListener.headsetInserted() called"),
                        this.device.enabled = !0,
                        this.setEvent("enabled", !0)
                    }
                }, {
                    key: "isHeadsetAvailable",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "CUSSAccessibilityListener.isHeadsetAvailable() called"),
                        this.device.headsetAvailable = e,
                        this.setEvent("isHeadsetAvailable", e)
                    }
                }, {
                    key: "isHeadsetInserted",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "CUSSAccessibilityListener.isHeadsetInserted() called"),
                        this.setEvent("isHeadsetInserted", e)
                    }
                }, {
                    key: "headsetRemoved",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "CUSSAccessibilityListener.headsetRemoved() called"),
                        this.device.enabled = !1,
                        this.setEvent("enabled", !1)
                    }
                }, {
                    key: "isKeypadAvailable",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "CUSSAccessibilityListener.isKeypadAvailable() called"),
                        this.setEvent("isKeypadAvailable", e)
                    }
                }, {
                    key: "isTTSAvailable",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "CUSSAccessibilityListener.isTTSAvailable() called"),
                        this.setEvent("isTTSAvailable", e)
                    }
                }, {
                    key: "keyPressed",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "CUSSAccessibilityListener.keyPressed() called: " + e),
                        this.setEvent("keyPressed", e)
                    }
                }, {
                    key: "speechCompleted",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "CUSSAccessibilityListener.speechCompleted() called")
                    }
                }, {
                    key: "speechPaused",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "CUSSAccessibilityListener.speechPaused() called")
                    }
                }, {
                    key: "speechStarted",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "CUSSAccessibilityListener.speechStarted() called")
                    }
                }, {
                    key: "speechStopped",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "CUSSAccessibilityListener.speechStopped() called")
                    }
                }, {
                    key: "isAccessibilitySupported",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "CUSSAccessibilityListener.isAccessibilitySupported() called: " + e),
                        this.setEvent("isAccessibilitySupported", e)
                    }
                }, {
                    key: "speak",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "CUSSAccessibilityListener.speak() called: " + e),
                        this.setEvent("speak", e)
                    }
                }, {
                    key: "play",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "CUSSAccessibilityListener.play() called: " + e),
                        this.setEvent("play", e)
                    }
                }, {
                    key: "enableKeypad",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "CUSSAccessibilityListener.enableKeypad() called: " + e)
                    }
                }, {
                    key: "enableTTS",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "CUSSAccessibilityListener.enableTTS called: " + e)
                    }
                }, {
                    key: "confirmAccessibleMode",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "CUSSAccessibilityListener.confirmAccessibleMode called: " + e)
                    }
                }, {
                    key: "getHeadsetDeviceHelp",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "Listener.getHeadsetDeviceHelp() " + this.device.name),
                        this.setEvent("getHeadsetDeviceHelp", e)
                    }
                }, {
                    key: "getKeypadDeviceHelp",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "Listener.getKeypadDeviceHelp() " + this.device.name),
                        this.setEvent("getKeypadDeviceHelp", e)
                    }
                }, {
                    key: "getKeypadEvents",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "Listener.getKeypadEvents(): " + e),
                        this.setEvent("getKeypadEvents", e)
                    }
                }, {
                    key: "getKeypadType",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "Listener.getKeypadType(): " + e),
                        this.setEvent("getKeypadType", e)
                    }
                }, {
                    key: "getAvailableLanguages",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "Listener.getAvailableLanguages(): " + e),
                        this.setEvent("getAvailableLanguages", e)
                    }
                }, {
                    key: "getDeviceHelpLanguages",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "Listener.getDeviceHelpLanguages(): " + e),
                        this.setEvent("getDeviceHelpLanguages", e)
                    }
                }, {
                    key: "getDefaultLanguage",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "Listener.getDefaultLanguage(): " + e),
                        this.setEvent("getDefaultLanguage", e)
                    }
                }, {
                    key: "getScreenDiagonal",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "Listener.getScreenDiagonal(): " + e),
                        this.setEvent("getScreenDiagonal", e)
                    }
                }]),
                s
            }(q);
            var de = function(e) {
                X(s, e);
                var t, n, i = (t = s,
                n = function() {
                    if ("undefined" == typeof Reflect || !Reflect.construct)
                        return !1;
                    if (Reflect.construct.sham)
                        return !1;
                    if ("function" == typeof Proxy)
                        return !0;
                    try {
                        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}
                        ))),
                        !0
                    } catch (e) {
                        return !1
                    }
                }(),
                function() {
                    var e, i = K(t);
                    if (n) {
                        var s = K(this).constructor;
                        e = Reflect.construct(i, arguments, s)
                    } else
                        e = i.apply(this, arguments);
                    return H(this, e)
                }
                );
                function s(e, t) {
                    var n;
                    return r(this, s),
                    (n = i.call(this, e, t)).name = "Accessibility",
                    n.deviceId = c.CUSS_ACCESSIBILITY,
                    n.headsetStatus = null,
                    n.headsetAvailable = null,
                    n.keypadStatus = null,
                    n.ttsStatus = null,
                    n.enabled = !1,
                    n.setListener(new he),
                    n
                }
                return o(s, [{
                    key: "isAccessibilitySupported",
                    value: function() {
                        try {
                            this.socket.sendRequest(this.deviceId, "isAccessibilitySupported"),
                            this.logMessage(l.LOG_TRACE, "isAccessibilitySupported()")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "isAccessibilitySupported() exception: " + e)
                        }
                    }
                }, {
                    key: "isHeadsetAvailable",
                    value: function() {
                        try {
                            this.socket.sendRequest(this.deviceId, "isHeadsetAvailable"),
                            this.logMessage(l.LOG_TRACE, "isHeadsetAvailable(): ")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "isHeadsetAvailable() exception: " + e)
                        }
                    }
                }, {
                    key: "isHeadsetInserted",
                    value: function() {
                        try {
                            this.socket.sendRequest(this.deviceId, "isHeadsetInserted"),
                            this.logMessage(l.LOG_TRACE, "isHeadsetInserted(): ")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "isHeadsetInserted() exception: " + e)
                        }
                    }
                }, {
                    key: "getStatusHeadset",
                    value: function() {
                        try {
                            this.socket.sendRequest(this.deviceId, "getStatusHeadset"),
                            this.logMessage(l.LOG_TRACE, "getStatusHeadset(): ")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "getStatusHeadset() exception: " + e)
                        }
                    }
                }, {
                    key: "enableHeadset",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "enableHeadset()"),
                            this.socket.sendCommand(this.deviceId, "enableHeadset")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "enableHeadset() exception: " + e)
                        }
                    }
                }, {
                    key: "disableHeadset",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "disableHeadset()"),
                            this.socket.sendCommand(this.deviceId, "disableHeadset")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "disableHeadset() exception: " + e)
                        }
                    }
                }, {
                    key: "getStatusTTS",
                    value: function() {
                        try {
                            this.socket.sendRequest(this.deviceId, "getStatusTTS"),
                            this.logMessage(l.LOG_TRACE, "getStatusTTS(): ")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "getStatusTTS() exception: " + e)
                        }
                    }
                }, {
                    key: "enableTTS",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "enableTTS()"),
                            this.socket.sendCommand(this.deviceId, "enableTTS")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "enableTTS() exception: " + e)
                        }
                    }
                }, {
                    key: "disableTTS",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "disableTTS()"),
                            this.socket.sendCommand(this.deviceId, "disableTTS")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "disableTTS() exception: " + e)
                        }
                    }
                }, {
                    key: "isTTSAvailable",
                    value: function() {
                        try {
                            this.socket.sendRequest(this.deviceId, "isTTSAvailable"),
                            this.logMessage(l.LOG_TRACE, "isTTSAvailable(): ")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "isTTSAvailable() exception: " + e)
                        }
                    }
                }, {
                    key: "speak",
                    value: function(e, t) {
                        try {
                            this.socket.sendRequest(this.deviceId, "speak", e, t),
                            this.logMessage(l.LOG_TRACE, "speak(): ")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "speak() exception: " + e)
                        }
                    }
                }, {
                    key: "play",
                    value: function(e) {
                        try {
                            this.socket.sendRequest(this.deviceId, "play", e),
                            this.logMessage(l.LOG_TRACE, "play(), data:" + (e ? e.substring(0, 40) + "..." : ""))
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "play() exception: " + e)
                        }
                    }
                }, {
                    key: "pause",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "pause()"),
                            this.socket.sendCommand(this.deviceId, "pause")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "pause() exception: " + e)
                        }
                    }
                }, {
                    key: "resume",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "resume()"),
                            this.socket.sendCommand(this.deviceId, "resume")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "resume() exception: " + e)
                        }
                    }
                }, {
                    key: "stop",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "stop()"),
                            this.socket.sendCommand(this.deviceId, "stop")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "stop() exception: " + e)
                        }
                    }
                }, {
                    key: "getStatusKeypad",
                    value: function() {
                        try {
                            this.socket.sendRequest(this.deviceId, "getStatusKeypad"),
                            this.logMessage(l.LOG_TRACE, "getStatusKeypad(): ")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "getStatusKeypad() exception: " + e)
                        }
                    }
                }, {
                    key: "enableKeypad",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "enableKeypad()"),
                            this.socket.sendCommand(this.deviceId, "enableKeypad")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "enableKeypad() exception: " + e)
                        }
                    }
                }, {
                    key: "disableKeypad",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "disableKeypad()"),
                            this.socket.sendCommand(this.deviceId, "disableKeypad")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "disableKeypad() exception: " + e)
                        }
                    }
                }, {
                    key: "getKeypadEvents",
                    value: function() {
                        try {
                            this.socket.sendRequest(this.deviceId, "getKeypadEvents"),
                            this.logMessage(l.LOG_TRACE, "getKeypadEvents(): ")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "getKeypadEvents() exception: " + e)
                        }
                    }
                }, {
                    key: "getKeypadType",
                    value: function() {
                        try {
                            this.socket.sendRequest(this.deviceId, "getKeypadType"),
                            this.logMessage(l.LOG_TRACE, "getKeypadType(): ")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "getKeypadType() exception: " + e)
                        }
                    }
                }, {
                    key: "isKeypadAvailable",
                    value: function() {
                        try {
                            this.socket.sendRequest(this.deviceId, "isKeypadAvailable"),
                            this.logMessage(l.LOG_TRACE, "isKeypadAvailable(): ")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "isKeypadAvailable() exception: " + e)
                        }
                    }
                }, {
                    key: "status",
                    value: function() {
                        try {
                            this.socket.sendRequest(this.deviceId, "getStatusHeadset"),
                            this.socket.sendRequest(this.deviceId, "getStatusKeypad"),
                            this.socket.sendRequest(this.deviceId, "getStatusTTS"),
                            this.logMessage(l.LOG_TRACE, "status(): ")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "status() exception: " + e)
                        }
                    }
                }, {
                    key: "getHeadsetDeviceHelp",
                    value: function() {
                        try {
                            this.socket.sendRequest(this.deviceId, "getHeadsetDeviceHelp"),
                            this.logMessage(l.LOG_TRACE, "getHeadsetDeviceHelp(): ")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "getHeadsetDeviceHelp() exception: " + e)
                        }
                    }
                }, {
                    key: "getKeypadDeviceHelp",
                    value: function() {
                        try {
                            this.socket.sendRequest(this.deviceId, "getKeypadDeviceHelp"),
                            this.logMessage(l.LOG_TRACE, "getKeypadDeviceHelp(): ")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "getKeypadDeviceHelp() exception: " + e)
                        }
                    }
                }, {
                    key: "getAvailableLanguages",
                    value: function() {
                        try {
                            this.socket.sendRequest(this.deviceId, "getAvailableLanguages"),
                            this.logMessage(l.LOG_TRACE, "getAvailableLanguages(): ")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "getAvailableLanguages() exception: " + e)
                        }
                    }
                }, {
                    key: "getDeviceHelpLanguages",
                    value: function() {
                        try {
                            this.socket.sendRequest(this.deviceId, "getDeviceHelpLanguages"),
                            this.logMessage(l.LOG_TRACE, "getDeviceHelpLanguages(): ")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "getDeviceHelpLanguages() exception: " + e)
                        }
                    }
                }, {
                    key: "getDefaultLanguage",
                    value: function() {
                        try {
                            this.socket.sendRequest(this.deviceId, "getDefaultLanguage"),
                            this.logMessage(l.LOG_TRACE, "getDefaultLanguage(): ")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "getDefaultLanguage() exception: " + e)
                        }
                    }
                }, {
                    key: "setDefaultLanguage",
                    value: function(e) {
                        try {
                            this.logMessage(l.LOG_TRACE, "setDefaultLanguage()"),
                            this.socket.sendCommand(this.deviceId, "setDefaultLanguage", e)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "setDefaultLanguage() exception: " + e)
                        }
                    }
                }, {
                    key: "blankDisplay",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "blankDisplay()"),
                            this.socket.sendCommand(this.deviceId, "blankDisplay")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "blankDisplay() exception: " + e)
                        }
                    }
                }, {
                    key: "showDisplay",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "showDisplay()"),
                            this.socket.sendCommand(this.deviceId, "showDisplay")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "showDisplay() exception: " + e)
                        }
                    }
                }, {
                    key: "suppressTouchScreen",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "suppressTouchScreen()"),
                            this.socket.sendCommand(this.deviceId, "suppressTouchScreen")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "suppressTouchScreen() exception: " + e)
                        }
                    }
                }, {
                    key: "resumeTouchScreen",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "resumeTouchScreen()"),
                            this.socket.sendCommand(this.deviceId, "resumeTouchScreen")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "resumeTouchScreen() exception: " + e)
                        }
                    }
                }, {
                    key: "getScreenDiagonal",
                    value: function() {
                        try {
                            this.socket.sendRequest(this.deviceId, "getScreenDiagonal"),
                            this.logMessage(l.LOG_TRACE, "getScreenDiagonal(): ")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "getScreenDiagonal() exception: " + e)
                        }
                    }
                }, {
                    key: "click",
                    value: function(e, t) {
                        try {
                            this.logMessage(l.LOG_TRACE, "click()"),
                            void 0 !== e && void 0 !== t ? this.socket.sendCommand(this.deviceId, "click", e, t) : this.socket.sendCommand(this.deviceId, "click", 1, 1)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "click() exception: " + e)
                        }
                    }
                }]),
                s
            }(Z);
            var ge = function(e) {
                X(s, e);
                var t, n, i = (t = s,
                n = function() {
                    if ("undefined" == typeof Reflect || !Reflect.construct)
                        return !1;
                    if (Reflect.construct.sham)
                        return !1;
                    if ("function" == typeof Proxy)
                        return !0;
                    try {
                        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}
                        ))),
                        !0
                    } catch (e) {
                        return !1
                    }
                }(),
                function() {
                    var e, i = K(t);
                    if (n) {
                        var s = K(this).constructor;
                        e = Reflect.construct(i, arguments, s)
                    } else
                        e = i.apply(this, arguments);
                    return H(this, e)
                }
                );
                function s() {
                    return r(this, s),
                    i.apply(this, arguments)
                }
                return o(s, [{
                    key: "commandCompleted",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "AEABagdropListener.commandCompleted() called"),
                        this.setEvent("commandCompleted", e)
                    }
                }, {
                    key: "unsolicitedMessage",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "AEABagdropListener.unsolicitedMessage() called"),
                        this.setEvent("unsolicitedMessage", e)
                    }
                }, {
                    key: "sendAEA",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "AEABagdropListener.sendAEA() called"),
                        this.setEvent("sendAEA", e)
                    }
                }, {
                    key: "setupAEA",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "AEABagdropListener.setupAEA() called"),
                        this.setEvent("setupAEA", e)
                    }
                }]),
                s
            }(q);
            var fe = function(e) {
                X(s, e);
                var t, n, i = (t = s,
                n = function() {
                    if ("undefined" == typeof Reflect || !Reflect.construct)
                        return !1;
                    if (Reflect.construct.sham)
                        return !1;
                    if ("function" == typeof Proxy)
                        return !0;
                    try {
                        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}
                        ))),
                        !0
                    } catch (e) {
                        return !1
                    }
                }(),
                function() {
                    var e, i = K(t);
                    if (n) {
                        var s = K(this).constructor;
                        e = Reflect.construct(i, arguments, s)
                    } else
                        e = i.apply(this, arguments);
                    return H(this, e)
                }
                );
                function s(e, t) {
                    var n;
                    return r(this, s),
                    (n = i.call(this, e, t)).name = "AEA Bagdrop",
                    n.deviceId = c.AEA_BAGDROP,
                    n.setListener(new ge),
                    n
                }
                return o(s, [{
                    key: "sendAEA",
                    value: function(e, t) {
                        try {
                            this.logMessage(l.LOG_EXT_TRACE, "sendAEA(): " + e + " timeout: " + t),
                            this.socket.sendRequest(this.deviceId, "sendAEA", e, t)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "sendAEA() exception: " + e)
                        }
                    }
                }, {
                    key: "setupAEA",
                    value: function(e, t) {
                        try {
                            this.logMessage(l.LOG_EXT_TRACE, "setupAEA(): " + e + " timeout: " + t),
                            this.socket.sendRequest(this.deviceId, "setupAEA", e, t)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "setupAEA() exception: " + e)
                        }
                    }
                }]),
                s
            }(Z);
            var pe = function(e) {
                X(s, e);
                var t, n, i = (t = s,
                n = function() {
                    if ("undefined" == typeof Reflect || !Reflect.construct)
                        return !1;
                    if (Reflect.construct.sham)
                        return !1;
                    if ("function" == typeof Proxy)
                        return !0;
                    try {
                        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}
                        ))),
                        !0
                    } catch (e) {
                        return !1
                    }
                }(),
                function() {
                    var e, i = K(t);
                    if (n) {
                        var s = K(this).constructor;
                        e = Reflect.construct(i, arguments, s)
                    } else
                        e = i.apply(this, arguments);
                    return H(this, e)
                }
                );
                function s() {
                    return r(this, s),
                    i.apply(this, arguments)
                }
                return o(s, [{
                    key: "faceAbsent",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "FaceTrackingListener.faceAbsent() called"),
                        this.setEvent("faceAbsent")
                    }
                }, {
                    key: "facePresent",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "FaceTrackingListener.facePresent() called"),
                        this.setEvent("facePresent")
                    }
                }, {
                    key: "pictureTaken",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "FaceTrackingListener.pictureTaken() called"),
                        this.setEvent("pictureTaken", e)
                    }
                }, {
                    key: "trackingEvent",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "FaceTrackingListener.trackingEvent() called"),
                        this.setEvent("trackingEvent", e)
                    }
                }, {
                    key: "dataError",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "FaceTrackingListener.dataError() called"),
                        this.setEvent("dataError", e)
                    }
                }, {
                    key: "analyze",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "FaceTrackingListener.analyze() called"),
                        this.setEvent("analyze", e)
                    }
                }, {
                    key: "analyzeResult",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "FaceTrackingListener.analyzeResult() called"),
                        this.setEvent("analyzeResult", e)
                    }
                }, {
                    key: "show",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "FaceTrackingListener.show() called"),
                        this.setEvent("show", e)
                    }
                }, {
                    key: "hide",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "FaceTrackingListener.hide() called"),
                        this.setEvent("hide", e)
                    }
                }, {
                    key: "toggleView",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "FaceTrackingListener.toggleView() called"),
                        this.setEvent("toggleView", e)
                    }
                }, {
                    key: "switchView",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "FaceTrackingListener.switchView() called"),
                        this.setEvent("switchView", e)
                    }
                }, {
                    key: "selectCamera",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "FaceTrackingListener.selectCamera() called"),
                        this.setEvent("selectCamera", e)
                    }
                }, {
                    key: "countDown",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "FaceTrackingListener.countDown() called"),
                        this.setEvent("countDown", e)
                    }
                }, {
                    key: "faceDescriptor",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "FaceTrackingListener.faceDescriptor() called"),
                        this.setEvent("faceDescriptor", e)
                    }
                }, {
                    key: "eesFaceQualityAssessment",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "eesFaceQualityAssessment() result:", e),
                        this.setEvent("eesFaceQualityAssessment", e)
                    }
                }, {
                    key: "faceMatching",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "FaceTrackingListener.faceMatching() called"),
                        this.setEvent("faceMatching", e)
                    }
                }, {
                    key: "enable",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "FaceTrackingListener.enable() called"),
                        this.setEvent("enable", e)
                    }
                }, {
                    key: "disable",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "FaceTrackingListener.disable() called"),
                        this.setEvent("disable", e)
                    }
                }, {
                    key: "getStreamingURL",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "FaceTrackingListener.getStreamingURL() called"),
                        this.setEvent("getStreamingURL", e)
                    }
                }]),
                s
            }(q);
            var ve = function(e) {
                X(s, e);
                var t, n, i = (t = s,
                n = function() {
                    if ("undefined" == typeof Reflect || !Reflect.construct)
                        return !1;
                    if (Reflect.construct.sham)
                        return !1;
                    if ("function" == typeof Proxy)
                        return !0;
                    try {
                        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}
                        ))),
                        !0
                    } catch (e) {
                        return !1
                    }
                }(),
                function() {
                    var e, i = K(t);
                    if (n) {
                        var s = K(this).constructor;
                        e = Reflect.construct(i, arguments, s)
                    } else
                        e = i.apply(this, arguments);
                    return H(this, e)
                }
                );
                function s(e, t) {
                    var n;
                    return r(this, s),
                    (n = i.call(this, e, t)).name = "Face Tracking",
                    n.deviceId = c.FACE_TRACKING,
                    n.setListener(new pe),
                    n
                }
                return o(s, [{
                    key: "show",
                    value: function(e) {
                        try {
                            this.logMessage(l.LOG_TRACE, "show(): " + e),
                            this.socket.sendRequest(this.deviceId, "show", e)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "show() exception: " + e)
                        }
                    }
                }, {
                    key: "hide",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "hide(): "),
                            this.socket.sendRequest(this.deviceId, "hide")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "hide() exception: " + e)
                        }
                    }
                }, {
                    key: "analyze",
                    value: function(e, t, n) {
                        try {
                            this.logMessage(l.LOG_TRACE, "analyze(): image1: "),
                            void 0 === t && void 0 === n ? this.socket.sendRequest(this.deviceId, "analyze", e) : this.socket.sendRequest(this.deviceId, "analyze", e, t, n)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "analyze() exception: " + e)
                        }
                    }
                }, {
                    key: "enable",
                    value: function(e, t, n) {
                        try {
                            if (void 0 === e && void 0 === t)
                                this.logMessage(l.LOG_TRACE, "enable(): " + this.deviceId),
                                this.socket.sendRequest(this.deviceId, "enable");
                            else {
                                void 0 === n && (n = 0);
                                var i = void 0 !== e ? e.substring(0, 8) : ""
                                  , s = t ? t.substring(0, 8) : "";
                                this.logMessage(l.LOG_TRACE, "enable()" + this.deviceId + " mrz/bestShot: " + i + " rfMrz/Photo: " + s + " okPhotoThreshold: " + n),
                                this.socket.sendRequest(this.deviceId, "enable", e, t, n)
                            }
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "enable() exception: " + e)
                        }
                    }
                }, {
                    key: "clearSharedData",
                    value: function() {
                        this.logMessage(l.LOG_TRACE, "clearSharedData()"),
                        this.socket.sendCommand(this.deviceId, "clearSharedData")
                    }
                }, {
                    key: "toggleView",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "toggleView(): "),
                            this.socket.sendRequest(this.deviceId, "toggleView")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "toggleView() exception: " + e)
                        }
                    }
                }, {
                    key: "switchView",
                    value: function(e) {
                        try {
                            this.logMessage(l.LOG_TRACE, "switchView(): " + (void 0 === e ? "" : e)),
                            this.socket.sendRequest(this.deviceId, "switchView", void 0 === e ? "" : e)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "switchView() exception: " + e)
                        }
                    }
                }, {
                    key: "selectCamera",
                    value: function(e) {
                        try {
                            this.logMessage(l.LOG_TRACE, "selectCamera(): " + e),
                            this.socket.sendRequest(this.deviceId, "selectCamera", e)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "selectCamera() exception: " + e)
                        }
                    }
                }, {
                    key: "focusApp",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "focusApp()"),
                            this.socket.sendCommand(this.deviceId, "focusApp")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "focusApp() exception: " + e)
                        }
                    }
                }, {
                    key: "getStreamingURL",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "getStreamingURL()."),
                            this.socket.sendRequest(this.deviceId, "getStreamingURL")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "getStreamingURL() exception: " + e)
                        }
                    }
                }]),
                s
            }(Z);
            var ye = function(e) {
                X(s, e);
                var t, n, i = (t = s,
                n = function() {
                    if ("undefined" == typeof Reflect || !Reflect.construct)
                        return !1;
                    if (Reflect.construct.sham)
                        return !1;
                    if ("function" == typeof Proxy)
                        return !0;
                    try {
                        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}
                        ))),
                        !0
                    } catch (e) {
                        return !1
                    }
                }(),
                function() {
                    var e, i = K(t);
                    if (n) {
                        var s = K(this).constructor;
                        e = Reflect.construct(i, arguments, s)
                    } else
                        e = i.apply(this, arguments);
                    return H(this, e)
                }
                );
                function s() {
                    return r(this, s),
                    i.apply(this, arguments)
                }
                return o(s, [{
                    key: "pagePrintComplete",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "LaserPrinterListener.pagePrintComplete() called index: totalPages: " + e),
                        this.setEvent("pagePrintComplete", e)
                    }
                }, {
                    key: "pagePrintFailed",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "LaserPrinterListener.pagePrintFailed() called index: totalPages: " + e),
                        this.setEvent("pagePrintFailed", e)
                    }
                }, {
                    key: "pagePrinted",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "LaserPrinterListener.pagePrinted() called isPaperNormal: isPaperLow: " + e),
                        this.setEvent("pagePrinted", e)
                    }
                }, {
                    key: "pagePresent",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "LaserPrinterListener.pagePresent() called : "),
                        this.setEvent("pagePresent", "")
                    }
                }, {
                    key: "pageRemoved",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "LaserPrinterListener.pagePresent() called : "),
                        this.setEvent("pageRemoved", "")
                    }
                }, {
                    key: "printerError",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "LaserPrinterListener.printerError() called returnCode: description: isFatal: " + e),
                        this.setEvent("printerError", e)
                    }
                }, {
                    key: "printerTrayStatusChanged",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "LaserPrinterListener.printerTrayStatusChanged() called trayNumber: trayStatus: " + e),
                        this.setEvent("printerTrayStatusChanged", e)
                    }
                }, {
                    key: "printFileByteStream",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "LaserPrinterListener.printFileByteStream() called rc: " + e),
                        this.setEvent("printFileByteStream", e)
                    }
                }, {
                    key: "printImageStream",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "LaserPrinterListener.printImageStream() called rc: " + e),
                        this.setEvent("printImageStream", e)
                    }
                }, {
                    key: "pagePrintFailure",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "LaserPrinterListener.pagePrintFailure() called errorDescr: rc: " + e),
                        this.setEvent("pagePrintFailure", e)
                    }
                }, {
                    key: "offer",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "LaserPrinterListener.offer() called"),
                        this.setEvent("offer", e),
                        "104" === e && (this.logMessage(l.LOG_EXT_TRACE, "LaserPrinterListener.offer() - generate pageRemoved event"),
                        this.setEvent("pageRemoved", null))
                    }
                }]),
                s
            }(q);
            var Ee = function(e) {
                X(s, e);
                var t, n, i = (t = s,
                n = function() {
                    if ("undefined" == typeof Reflect || !Reflect.construct)
                        return !1;
                    if (Reflect.construct.sham)
                        return !1;
                    if ("function" == typeof Proxy)
                        return !0;
                    try {
                        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}
                        ))),
                        !0
                    } catch (e) {
                        return !1
                    }
                }(),
                function() {
                    var e, i = K(t);
                    if (n) {
                        var s = K(this).constructor;
                        e = Reflect.construct(i, arguments, s)
                    } else
                        e = i.apply(this, arguments);
                    return H(this, e)
                }
                );
                function s(e, t) {
                    var n;
                    return r(this, s),
                    (n = i.call(this, e, t)).name = "Laser Printer",
                    n.deviceId = c.LASER_PRINTER,
                    n.setListener(new ye),
                    n
                }
                return o(s, [{
                    key: "printFileByteStream",
                    value: function(e) {
                        try {
                            this.logMessage(l.LOG_TRACE, "printFileByteStream(): called"),
                            this.socket.sendCommand(this.deviceId, "printFileByteStream", e, !0)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "printFileByteStream() exception: " + e)
                        }
                    }
                }, {
                    key: "printFileByteStreamBase64",
                    value: function(e) {
                        try {
                            this.logMessage(l.LOG_TRACE, "printFileByteStreamBase64(): called"),
                            this.socket.sendCommand(this.deviceId, "printFileByteStreamBase64", e, !0)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "printFileByteStreamBase64 exception: " + e)
                        }
                    }
                }, {
                    key: "printImageStream",
                    value: function(e, t, n, i) {
                        try {
                            this.logMessage(l.LOG_TRACE, "printImageStream(): called timeout: " + t + " toneScale: " + n + " dpi: " + i),
                            void 0 === t && (t = 2e4),
                            void 0 === n ? this.socket.sendCommand(this.deviceId, "printImageStream", e, t) : this.socket.sendCommand(this.deviceId, "printImageStream", e, t, n, i)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "printImageStream() exception: " + e)
                        }
                    }
                }, {
                    key: "printPDFStream",
                    value: function(e, t, n, i, s, r) {
                        try {
                            this.logMessage(l.LOG_TRACE, "printPDFStream(): called timeout: " + t + " formHeight: " + n + " formWidth: " + i + " xMargin: " + s + " printOptions: " + r),
                            void 0 === t ? this.socket.sendCommand(this.deviceId, "printPDFStream", e) : void 0 === n ? this.socket.sendCommand(this.deviceId, "printPDFStream", e, t) : void 0 === i ? this.socket.sendCommand(this.deviceId, "printPDFStream", e, t, n) : void 0 === s ? this.socket.sendCommand(this.deviceId, "printPDFStream", e, t, n, i) : void 0 === r ? this.socket.sendCommand(this.deviceId, "printPDFStream", e, t, n, i, s) : this.socket.sendCommand(this.deviceId, "printPDFStream", e, t, n, i, s, r)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "printPDFStream() exception: " + e)
                        }
                    }
                }, {
                    key: "offer",
                    value: function(e) {
                        try {
                            this.logMessage(l.LOG_TRACE, "offer(): " + e),
                            this.socket.sendRequest(this.deviceId, "offer", e)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "offer() exception: " + e)
                        }
                    }
                }]),
                s
            }(Z);
            var Te = function(e) {
                X(s, e);
                var t, n, i = (t = s,
                n = function() {
                    if ("undefined" == typeof Reflect || !Reflect.construct)
                        return !1;
                    if (Reflect.construct.sham)
                        return !1;
                    if ("function" == typeof Proxy)
                        return !0;
                    try {
                        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}
                        ))),
                        !0
                    } catch (e) {
                        return !1
                    }
                }(),
                function() {
                    var e, i = K(t);
                    if (n) {
                        var s = K(this).constructor;
                        e = Reflect.construct(i, arguments, s)
                    } else
                        e = i.apply(this, arguments);
                    return H(this, e)
                }
                );
                function s() {
                    return r(this, s),
                    i.apply(this, arguments)
                }
                return o(s, [{
                    key: "dataAvailable",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "FingerPrintScannerListener.dataAvailable() called"),
                        this.setEvent("dataAvailable", e)
                    }
                }, {
                    key: "mediaPresent",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "FingerPrintScannerListener.mediaPresent() called"),
                        this.setEvent("mediaPresent", null)
                    }
                }, {
                    key: "mediaAbsent",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "FingerPrintScannerListener.mediaAbsent() called"),
                        this.setEvent("mediaAbsent", null)
                    }
                }, {
                    key: "processing",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "FingerPrintScannerListener.processing() called"),
                        this.setEvent("processing", null)
                    }
                }, {
                    key: "dataError",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "FingerPrintScannerListener.dataError() called: " + e);
                        var t = _.DATA_ERROR_ERROR_UNKNOWN;
                        try {
                            t = parseInt(e, 10)
                        } catch (t) {
                            this.logMessage(l.LOG_EXT_TRACE, "FingerPrintScannerListener.dataError() error parsing: " + e)
                        }
                        this.setEvent("dataError", t)
                    }
                }, {
                    key: "setup",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "FingerPrintScannerListener.setup() called"),
                        this.setEvent("setup", e)
                    }
                }, {
                    key: "getVersion",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "FingerPrintScannerListener.getVersion() called"),
                        this.setEvent("getVersion", e)
                    }
                }, {
                    key: "show",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "FingerPrintScannerListener.show() called"),
                        this.setEvent("show", e)
                    }
                }, {
                    key: "hide",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "FingerPrintScannerListener.hide() called"),
                        this.setEvent("hide", e)
                    }
                }, {
                    key: "eesFingerprintSlapQualityAssessment",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "eesFingerprintSlapQualityAssessment result: " + e),
                        this.setEvent("eesFingerprintSlapQualityAssessment", e)
                    }
                }, {
                    key: "indexFingerPresent",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "indexFingerPresent called"),
                        this.setEvent("indexFingerPresent", null)
                    }
                }, {
                    key: "indexFingerPressHarder",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "indexFingerPressHarder called"),
                        this.setEvent("indexFingerPressHarder", null)
                    }
                }, {
                    key: "indexFingerAbsent",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "indexFingerAbsent called"),
                        this.setEvent("indexFingerAbsent", null)
                    }
                }, {
                    key: "middleFingerPresent",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "middleFingerPresent called"),
                        this.setEvent("middleFingerPresent", null)
                    }
                }, {
                    key: "middleFingerPressHarder",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "middleFingerPressHarder called"),
                        this.setEvent("middleFingerPressHarder", null)
                    }
                }, {
                    key: "middleFingerAbsent",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "middleFingerAbsent called"),
                        this.setEvent("middleFingerAbsent", null)
                    }
                }, {
                    key: "ringFingerPresent",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "ringFingerPresent called"),
                        this.setEvent("ringFingerPresent", null)
                    }
                }, {
                    key: "ringFingerPressHarder",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "ringFingerPressHarder called"),
                        this.setEvent("ringFingerPressHarder", null)
                    }
                }, {
                    key: "ringFingerAbsent",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "ringFingerAbsent called"),
                        this.setEvent("ringFingerAbsent", null)
                    }
                }, {
                    key: "littleFingerPresent",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "littleFingerPresent called"),
                        this.setEvent("littleFingerPresent", null)
                    }
                }, {
                    key: "littleFingerPressHarder",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "littleFingerPressHarder called"),
                        this.setEvent("littleFingerPressHarder", null)
                    }
                }, {
                    key: "littleFingerAbsent",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "littleFingerAbsent called"),
                        this.setEvent("littleFingerAbsent", null)
                    }
                }]),
                s
            }(q);
            var me = function(e) {
                X(s, e);
                var t, n, i = (t = s,
                n = function() {
                    if ("undefined" == typeof Reflect || !Reflect.construct)
                        return !1;
                    if (Reflect.construct.sham)
                        return !1;
                    if ("function" == typeof Proxy)
                        return !0;
                    try {
                        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}
                        ))),
                        !0
                    } catch (e) {
                        return !1
                    }
                }(),
                function() {
                    var e, i = K(t);
                    if (n) {
                        var s = K(this).constructor;
                        e = Reflect.construct(i, arguments, s)
                    } else
                        e = i.apply(this, arguments);
                    return H(this, e)
                }
                );
                function s(e, t) {
                    var n;
                    return r(this, s),
                    (n = i.call(this, e, t)).name = "Fingerprint Scanner",
                    n.deviceId = c.FINGERPRINT_SCANNER,
                    n.setListener(new Te),
                    n
                }
                return o(s, [{
                    key: "setup",
                    value: function(e) {
                        try {
                            this.logMessage(l.LOG_EXT_TRACE, "setup(): " + e),
                            this.socket.sendRequest(this.deviceId, "setup", e)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "setup() exception: " + e)
                        }
                    }
                }, {
                    key: "getVersion",
                    value: function(e) {
                        try {
                            e ? (this.logMessage(l.LOG_EXT_TRACE, "getVersion(): " + e),
                            this.socket.sendRequest(this.deviceId, "getVersion", e)) : (this.logMessage(l.LOG_EXT_TRACE, "getVersion()"),
                            this.socket.sendRequest(this.deviceId, "getVersion"))
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "getVersion() exception: " + e)
                        }
                    }
                }, {
                    key: "show",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "show(): " + this.deviceId),
                            this.socket.sendRequest(this.deviceId, "show")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "show() exception: " + e)
                        }
                    }
                }, {
                    key: "hide",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "hide(): " + this.deviceId),
                            this.socket.sendRequest(this.deviceId, "hide")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "hide() exception: " + e)
                        }
                    }
                }]),
                s
            }(Z);
            var Ae = function(e) {
                X(s, e);
                var t, n, i = (t = s,
                n = function() {
                    if ("undefined" == typeof Reflect || !Reflect.construct)
                        return !1;
                    if (Reflect.construct.sham)
                        return !1;
                    if ("function" == typeof Proxy)
                        return !0;
                    try {
                        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}
                        ))),
                        !0
                    } catch (e) {
                        return !1
                    }
                }(),
                function() {
                    var e, i = K(t);
                    if (n) {
                        var s = K(this).constructor;
                        e = Reflect.construct(i, arguments, s)
                    } else
                        e = i.apply(this, arguments);
                    return H(this, e)
                }
                );
                function s() {
                    return r(this, s),
                    i.apply(this, arguments)
                }
                return o(s, [{
                    key: "dataAvailable",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "IrisCameraListener.dataAvailable() called"),
                        this.setEvent("dataAvailable", e)
                    }
                }, {
                    key: "mediaPresent",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "IrisCameraListener.mediaPresent() called"),
                        this.setEvent("mediaPresent", null)
                    }
                }, {
                    key: "mediaAbsent",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "IrisCameraListener.mediaAbsent() called"),
                        this.setEvent("mediaAbsent", null)
                    }
                }, {
                    key: "dataError",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "IrisCameraListener.dataError() called: " + e);
                        var t = k.DATA_ERROR_ERROR_UNKNOWN;
                        try {
                            t = parseInt(e, 10)
                        } catch (t) {
                            this.logMessage(l.LOG_EXT_TRACE, "IrisCameraListener.dataError() error parsing: " + e)
                        }
                        this.setEvent("dataError", t)
                    }
                }, {
                    key: "setup",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "IrisCameraListener.setup() called"),
                        this.setEvent("setup", e)
                    }
                }, {
                    key: "getVersion",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "IrisCameraListener.getVersion() called"),
                        this.setEvent("getVersion", e)
                    }
                }, {
                    key: "imageStatus",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "IrisCameraListener.imageStatus() called: " + e),
                        this.setEvent("imageStatus", e)
                    }
                }, {
                    key: "playAudio",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "IrisCameraListener.playAudio() called: " + e),
                        this.setEvent("playAudio", e)
                    }
                }, {
                    key: "irisCameraCapture",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "IrisCameraListener.irisCameraCapture() called: " + e),
                        this.setEvent("irisCameraCapture", e)
                    }
                }, {
                    key: "irisCameraEnroll",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "IrisCameraListener.irisCameraEnroll() called: " + e),
                        this.setEvent("irisCameraEnroll", e)
                    }
                }, {
                    key: "irisCameraRecognize",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "IrisCameraListener.irisCameraRecognize() called: " + e),
                        this.setEvent("irisCameraRecognize", e)
                    }
                }, {
                    key: "captureStatus",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "IrisCameraListener.captureStatus() called: " + e),
                        this.setEvent("captureStatus", e)
                    }
                }, {
                    key: "lensStatus",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "IrisCameraListener.lensStatus() called: " + e),
                        this.setEvent("lensStatus", e)
                    }
                }, {
                    key: "captureCompleted",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "IrisCameraListener.captureCompleted() called."),
                        this.setEvent("captureCompleted")
                    }
                }, {
                    key: "getRange",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "IrisCameraListener.getRange() called: " + e),
                        this.setEvent("getRange", e)
                    }
                }, {
                    key: "captureAborted",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "IrisCameraListener.captureAborted() called."),
                        this.setEvent("captureAborted")
                    }
                }, {
                    key: "captureFailed",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "IrisCameraListener.captureFailed() called."),
                        this.setEvent("captureFailed")
                    }
                }, {
                    key: "irisCameraDeleteDB",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "IrisCameraListener.irisCameraDeleteDB() called. " + e),
                        this.setEvent("irisCameraDeleteDB")
                    }
                }, {
                    key: "setDeviceLanguage",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "IrisCameraListener.setDeviceLanguage() called. " + e),
                        this.setEvent("setDeviceLanguage")
                    }
                }]),
                s
            }(q);
            var Le = function(e) {
                X(s, e);
                var t, n, i = (t = s,
                n = function() {
                    if ("undefined" == typeof Reflect || !Reflect.construct)
                        return !1;
                    if (Reflect.construct.sham)
                        return !1;
                    if ("function" == typeof Proxy)
                        return !0;
                    try {
                        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}
                        ))),
                        !0
                    } catch (e) {
                        return !1
                    }
                }(),
                function() {
                    var e, i = K(t);
                    if (n) {
                        var s = K(this).constructor;
                        e = Reflect.construct(i, arguments, s)
                    } else
                        e = i.apply(this, arguments);
                    return H(this, e)
                }
                );
                function s(e, t) {
                    var n;
                    return r(this, s),
                    (n = i.call(this, e, t)).name = "Iris Camera",
                    n.deviceId = c.IRIS_CAMERA,
                    n.setListener(new Ae),
                    n
                }
                return o(s, [{
                    key: "setup",
                    value: function(e) {
                        try {
                            this.logMessage(l.LOG_EXT_TRACE, "setup(): " + e),
                            this.socket.sendRequest(this.deviceId, "setup", e)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "setup() exception: " + e)
                        }
                    }
                }, {
                    key: "getVersion",
                    value: function(e) {
                        try {
                            e ? (this.logMessage(l.LOG_EXT_TRACE, "getVersion(): " + e),
                            this.socket.sendRequest(this.deviceId, "getVersion", e)) : (this.logMessage(l.LOG_EXT_TRACE, "getVersion()"),
                            this.socket.sendRequest(this.deviceId, "getVersion"))
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "getVersion() exception: " + e)
                        }
                    }
                }, {
                    key: "setLanguage",
                    value: function(e) {
                        try {
                            this.logMessage(l.LOG_EXT_TRACE, "setLanguage(): " + e),
                            this.socket.sendRequest(this.deviceId, "setDeviceLanguage", e)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "setLanguage() exception: " + e)
                        }
                    }
                }, {
                    key: "captureIris",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_EXT_TRACE, "captureIris()."),
                            this.socket.sendRequest(this.deviceId, "irisCameraCapture")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "captureIris() exception: " + e)
                        }
                    }
                }, {
                    key: "enrollIris",
                    value: function(e, t, n, i) {
                        try {
                            this.logMessage(l.LOG_EXT_TRACE, "enrollIris(): " + e + " " + t + " " + n + " " + i),
                            this.socket.sendRequest(this.deviceId, "irisCameraEnroll", e, t, n, i)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "enrollIris() exception: " + e)
                        }
                    }
                }, {
                    key: "recognizeIris",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_EXT_TRACE, "recognizeIris()."),
                            this.socket.sendRequest(this.deviceId, "irisCameraRecognize")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "recognizeIris() exception: " + e)
                        }
                    }
                }, {
                    key: "irisCameraDeleteDB",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_EXT_TRACE, "irisCameraDeleteDB()."),
                            this.socket.sendRequest(this.deviceId, "irisCameraDeleteDB")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "irisCameraDeleteDB() exception: " + e)
                        }
                    }
                }]),
                s
            }(Z);
            var Re = function(e) {
                X(s, e);
                var t, n, i = (t = s,
                n = function() {
                    if ("undefined" == typeof Reflect || !Reflect.construct)
                        return !1;
                    if (Reflect.construct.sham)
                        return !1;
                    if ("function" == typeof Proxy)
                        return !0;
                    try {
                        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}
                        ))),
                        !0
                    } catch (e) {
                        return !1
                    }
                }(),
                function() {
                    var e, i = K(t);
                    if (n) {
                        var s = K(this).constructor;
                        e = Reflect.construct(i, arguments, s)
                    } else
                        e = i.apply(this, arguments);
                    return H(this, e)
                }
                );
                function s() {
                    return r(this, s),
                    i.apply(this, arguments)
                }
                return o(s, [{
                    key: "openGateForPax",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.openGateForPax() called"),
                        this.setEvent("openGateForPax", e)
                    }
                }, {
                    key: "eGatePassengerFraud",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.eGatePassengerFraud() called"),
                        this.setEvent("eGatePassengerFraud", e)
                    }
                }, {
                    key: "eGatePassengerBlockedEntry",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.eGatePassengerBlockedEntry() called"),
                        this.setEvent("eGatePassengerBlockedEntry", null)
                    }
                }, {
                    key: "eGatePassengerBlockedExit",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.eGatePassengerBlockedExit() called"),
                        this.setEvent("eGatePassengerBlockedExit", null)
                    }
                }, {
                    key: "eGatePassengerClearedEntry",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.eGatePassengerClearedEntry() called"),
                        this.setEvent("eGatePassengerClearedEntry", null)
                    }
                }, {
                    key: "eGatePassengerClearedExit",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.eGatePassengerClearedExit() called"),
                        this.setEvent("eGatePassengerClearedExit", null)
                    }
                }, {
                    key: "eGatePassengerLeft",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.eGatePassengerLeft() called"),
                        this.setEvent("eGatePassengerLeft", null)
                    }
                }, {
                    key: "eGatePassengerMoved",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.eGatePassengerMoved() called"),
                        this.setEvent("eGatePassengerMoved", null)
                    }
                }, {
                    key: "eGateDoorException",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.eGateDoorException() called"),
                        this.setEvent("eGateDoorException", e)
                    }
                }, {
                    key: "eGateDoorExceptionCleared",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.eGateDoorExceptionCleared() called"),
                        this.setEvent("eGateDoorExceptionCleared", null)
                    }
                }, {
                    key: "eGatePaxStartedPassage",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.eGatePaxStartedPassage() called"),
                        this.setEvent("eGatePaxStartedPassage", null)
                    }
                }, {
                    key: "eGateCriticalError",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.eGateCriticalError() called"),
                        this.setEvent("eGateCriticalError", null)
                    }
                }, {
                    key: "eGateLostConnection",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.eGateLostConnection() called"),
                        this.setEvent("eGateLostConnection", null)
                    }
                }, {
                    key: "eGatePaxProcessedOK",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.eGatePaxProcessedOK() called"),
                        this.setEvent("eGatePaxProcessedOK", null)
                    }
                }, {
                    key: "eGatePaxProcessedError",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.eGatePaxProcessedError() called"),
                        this.setEvent("eGatePaxProcessedError", null)
                    }
                }, {
                    key: "eGateClosed",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.eGateClosed() called"),
                        this.setEvent("eGateClosed", null)
                    }
                }, {
                    key: "eGateOpened",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.eGateOpened() called"),
                        this.setEvent("eGateOpened", null)
                    }
                }, {
                    key: "eGateStatusChange",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.eGateStatusChange() called"),
                        this.setEvent("eGateStatusChange", null)
                    }
                }, {
                    key: "eGateUnknownState",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.eGateUnknownState() called"),
                        this.setEvent("eGateUnknownState", e)
                    }
                }, {
                    key: "isGateInManualBoarding",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.isGateInManualBoarding() called"),
                        this.setEvent("isGateInManualBoarding", e)
                    }
                }, {
                    key: "eGatePassengerTurnback",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.eGatePassengerTurnback() called"),
                        this.setEvent("eGatePassengerTurnback", null)
                    }
                }, {
                    key: "eGateModeChange",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.eGateModeChanged() called"),
                        this.setEvent("eGateModeChange", e)
                    }
                }, {
                    key: "eGateEmergencyFireAlarm",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.eGateEmergencyFireAlarm() called"),
                        this.setEvent("eGateEmergencyFireAlarm", null)
                    }
                }, {
                    key: "eGateOpenedEntry",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.eGateOpenedEntry() called"),
                        this.setEvent("eGateOpenedEntry", null)
                    }
                }, {
                    key: "eGateOpenedExit",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.eGateOpenedExit() called"),
                        this.setEvent("eGateOpenedExit", null)
                    }
                }, {
                    key: "eGateClosedEntry",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.eGateClosedEntry() called"),
                        this.setEvent("eGateClosedEntry", null)
                    }
                }, {
                    key: "eGateClosedExit",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.eGateClosedExit() called"),
                        this.setEvent("eGateClosedExit", null)
                    }
                }, {
                    key: "eGatePassengerInMantrap",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.eGatePassengerInMantrap() called"),
                        this.setEvent("eGatePassengerInMantrap", null)
                    }
                }, {
                    key: "eGateExitDoorException",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.eGateExitDoorException() called"),
                        this.setEvent("eGateExitDoorException", null)
                    }
                }, {
                    key: "eGateExitDoorExceptionCleared",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.eGateExitDoorExceptionCleared() called"),
                        this.setEvent("eGateExitDoorExceptionCleared", null)
                    }
                }, {
                    key: "eGatePassengerFraudJumpInMantrap",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.eGatePassengerFraudJumpInMantrap() called"),
                        this.setEvent("eGatePassengerFraudJumpInMantrap", null)
                    }
                }, {
                    key: "eGatePassengerFraudJumpOutMantrap",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.eGatePassengerFraudJumpOutMantrap() called"),
                        this.setEvent("eGatePassengerFraudJumpOutMantrap", null)
                    }
                }, {
                    key: "eGatePassengerLeftObjectInMantrap",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.eGatePassengerLeftObjectInMantrap() called"),
                        this.setEvent("eGatePassengerLeftObjectInMantrap", null)
                    }
                }, {
                    key: "eGatePassengerRequestedMantrapAssistance",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.eGatePassengerRequestedMantrapAssistance() called"),
                        this.setEvent("eGatePassengerRequestedMantrapAssistance", null)
                    }
                }, {
                    key: "queryGateMode",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.queryGateMode() called"),
                        this.setEvent("queryGateMode", e)
                    }
                }, {
                    key: "enableEmergencyMode",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.enableEmergencyMode() called"),
                        this.setEvent("enableEmergencyMode", e)
                    }
                }, {
                    key: "disableEmergencyMode",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.disableEmergencyMode() called"),
                        this.setEvent("disableEmergencyMode", e)
                    }
                }, {
                    key: "startWarningAlarm",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.startWarningAlarm() called"),
                        this.setEvent("startWarningAlarm", e)
                    }
                }, {
                    key: "startStandardAlarm",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.startStandardAlarm() called"),
                        this.setEvent("startStandardAlarm", e)
                    }
                }, {
                    key: "clearAlarm",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.clearAlarm() called"),
                        this.setEvent("clearAlarm", e)
                    }
                }, {
                    key: "isPassengerInLaneAfterBarriersOpen",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.isPassengerInLaneAfterBarriersOpen() called"),
                        this.setEvent("isPassengerInLaneAfterBarriersOpen", e)
                    }
                }, {
                    key: "isGateInAlarm",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.isGateInAlarm() called"),
                        this.setEvent("isGateInAlarm", e)
                    }
                }, {
                    key: "isGateInVandalismState",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "EGateListener.isGateInVandalismState() called"),
                        this.setEvent("isGateInVandalismState", e)
                    }
                }]),
                s
            }(q);
            var Oe = function(e) {
                X(s, e);
                var t, n, i = (t = s,
                n = function() {
                    if ("undefined" == typeof Reflect || !Reflect.construct)
                        return !1;
                    if (Reflect.construct.sham)
                        return !1;
                    if ("function" == typeof Proxy)
                        return !0;
                    try {
                        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}
                        ))),
                        !0
                    } catch (e) {
                        return !1
                    }
                }(),
                function() {
                    var e, i = K(t);
                    if (n) {
                        var s = K(this).constructor;
                        e = Reflect.construct(i, arguments, s)
                    } else
                        e = i.apply(this, arguments);
                    return H(this, e)
                }
                );
                function s(e, t) {
                    var n;
                    return r(this, s),
                    (n = i.call(this, e, t)).name = "eGate",
                    n.deviceId = c.EGATE,
                    n.setListener(new Re),
                    n
                }
                return o(s, [{
                    key: "openGate",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "openGate()."),
                            this.socket.sendCommand(this.deviceId, "openGate")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "openGate() exception: " + e)
                        }
                    }
                }, {
                    key: "closeGate",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "closeGate()."),
                            this.socket.sendCommand(this.deviceId, "closeGate")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "closeGate() exception: " + e)
                        }
                    }
                }, {
                    key: "openGateForPax",
                    value: function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
                        try {
                            this.logMessage(l.LOG_TRACE, "openGateForPax(). ", e),
                            this.socket.sendRequest(this.deviceId, "openGateForPax", e)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "openGateForPax() exception: " + e)
                        }
                    }
                }, {
                    key: "queryGateMode",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "queryGateMode"),
                            this.socket.sendRequest(this.deviceId, "queryGateMode")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "queryGateMode() exception: " + e)
                        }
                    }
                }, {
                    key: "enableEmergencyMode",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "enableEmergencyMode"),
                            this.socket.sendCommand(this.deviceId, "enableEmergencyMode")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "enableEmergencyMode() exception: " + e)
                        }
                    }
                }, {
                    key: "disableEmergencyMode",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "disableEmergencyMode"),
                            this.socket.sendCommand(this.deviceId, "disableEmergencyMode")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "disableEmergencyMode() exception: " + e)
                        }
                    }
                }, {
                    key: "startWarningAlarm",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "startWarningAlarm"),
                            this.socket.sendCommand(this.deviceId, "startWarningAlarm")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "startWarningAlarm() exception: " + e)
                        }
                    }
                }, {
                    key: "startStandardAlarm",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "startStandardAlarm"),
                            this.socket.sendCommand(this.deviceId, "startStandardAlarm")
                        } catch (e) {
                            console.log("startStandardAlarm() exception: " + e),
                            this.logMessage(l.LOG_ALERT, "startStandardAlarm() exception: " + e)
                        }
                    }
                }, {
                    key: "clearAlarm",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "clearAlarm"),
                            this.socket.sendCommand(this.deviceId, "clearAlarm")
                        } catch (e) {
                            console.log("clearAlarm() exception: " + e),
                            this.logMessage(l.LOG_ALERT, "clearAlarm() exception: " + e)
                        }
                    }
                }, {
                    key: "isGateInManualBoarding",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "isGateInManualBoarding()."),
                            this.socket.sendRequest(this.deviceId, "isGateInManualBoarding")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "isGateInManualBoarding() exception: " + e)
                        }
                    }
                }, {
                    key: "isPassengerInLaneAfterBarriersOpen",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "isPassengerInLaneAfterBarriersOpen()."),
                            this.socket.sendRequest(this.deviceId, "isPassengerInLaneAfterBarriersOpen")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "isPassengerInLaneAfterBarriersOpen() exception: " + e)
                        }
                    }
                }, {
                    key: "isGateInAlarm",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "isGateInAlarm()."),
                            this.socket.sendRequest(this.deviceId, "isGateInAlarm")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "isGateInAlarm() exception: " + e)
                        }
                    }
                }, {
                    key: "isGateInVandalismState",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "isGateInVandalismState()."),
                            this.socket.sendRequest(this.deviceId, "isGateInVandalismState")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "isGateInVandalismState() exception: " + e)
                        }
                    }
                }, {
                    key: "setup",
                    value: function(e) {
                        try {
                            this.logMessage(l.LOG_EXT_TRACE, "setup(): " + e),
                            this.socket.sendRequest(this.deviceId, "setup", e)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "setup() exception: " + e)
                        }
                    }
                }, {
                    key: "allowPaxToLeaveMantrapThroughEntry",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_EXT_TRACE, "allowPaxToLeaveMantrapThroughEntry()."),
                            this.socket.sendRequest(this.deviceId, "allowPaxToLeaveMantrapThroughEntry")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "allowPaxToLeaveMantrapThroughEntry() exception: " + e)
                        }
                    }
                }]),
                s
            }(Z);
            var be = function(e) {
                X(s, e);
                var t, n, i = (t = s,
                n = function() {
                    if ("undefined" == typeof Reflect || !Reflect.construct)
                        return !1;
                    if (Reflect.construct.sham)
                        return !1;
                    if ("function" == typeof Proxy)
                        return !0;
                    try {
                        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}
                        ))),
                        !0
                    } catch (e) {
                        return !1
                    }
                }(),
                function() {
                    var e, i = K(t);
                    if (n) {
                        var s = K(this).constructor;
                        e = Reflect.construct(i, arguments, s)
                    } else
                        e = i.apply(this, arguments);
                    return H(this, e)
                }
                );
                function s() {
                    return r(this, s),
                    i.apply(this, arguments)
                }
                return o(s)
            }(q);
            var Se = function(e) {
                X(s, e);
                var t, n, i = (t = s,
                n = function() {
                    if ("undefined" == typeof Reflect || !Reflect.construct)
                        return !1;
                    if (Reflect.construct.sham)
                        return !1;
                    if ("function" == typeof Proxy)
                        return !0;
                    try {
                        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}
                        ))),
                        !0
                    } catch (e) {
                        return !1
                    }
                }(),
                function() {
                    var e, i = K(t);
                    if (n) {
                        var s = K(this).constructor;
                        e = Reflect.construct(i, arguments, s)
                    } else
                        e = i.apply(this, arguments);
                    return H(this, e)
                }
                );
                function s(e, t) {
                    var n;
                    return r(this, s),
                    (n = i.call(this, e, t)).name = "VBDMode",
                    n.deviceId = c.VBD_MODE,
                    n.setListener(new be),
                    n
                }
                return o(s)
            }(Z);
            var _e = function(e) {
                X(s, e);
                var t, n, i = (t = s,
                n = function() {
                    if ("undefined" == typeof Reflect || !Reflect.construct)
                        return !1;
                    if (Reflect.construct.sham)
                        return !1;
                    if ("function" == typeof Proxy)
                        return !0;
                    try {
                        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}
                        ))),
                        !0
                    } catch (e) {
                        return !1
                    }
                }(),
                function() {
                    var e, i = K(t);
                    if (n) {
                        var s = K(this).constructor;
                        e = Reflect.construct(i, arguments, s)
                    } else
                        e = i.apply(this, arguments);
                    return H(this, e)
                }
                );
                function s() {
                    return r(this, s),
                    i.apply(this, arguments)
                }
                return o(s, [{
                    key: "baggageReadInternal",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "BaggageScaleListener.baggageReadInternal() called: ");
                        try {
                            var t = e && e.length > 0 && Y(e, "\r") ? e.substring(0, e.length - 1) : e;
                            this.setEvent("baggageReadInternal", t)
                        } catch (e) {
                            this.logMessage(l.LOG_EXT_TRACE, "BaggageScaleListener.baggageReadInternal() err: " + e)
                        }
                    }
                }, {
                    key: "baggageAbsent",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "BaggageScaleListener.baggageAbsentMethod() called"),
                        this.setEvent("baggageAbsent", null)
                    }
                }, {
                    key: "baggagePresent",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "BaggageScaleListener.baggagePresentMethod() called"),
                        this.setEvent("baggagePresent", null)
                    }
                }, {
                    key: "barcodeRead",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "BaggageScaleListener.barcodeReadMethod() called"),
                        this.setEvent("barcodeRead", e)
                    }
                }, {
                    key: "barcodeRemoved",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "BaggageScaleListener.barcodeRemovedMethod() called"),
                        this.setEvent("barcodeRemoved", null)
                    }
                }, {
                    key: "setWeightUnit",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "BaggageScaleListener.setWeightUnitMethod() called"),
                        this.setEvent("setWeightUnit", null)
                    }
                }, {
                    key: "getMaxWeight",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "BaggageScaleListener.getMaxWeightMethod() called"),
                        this.setEvent("getMaxWeight", e)
                    }
                }]),
                s
            }(q);
            var ke = function(e) {
                X(s, e);
                var t, n, i = (t = s,
                n = function() {
                    if ("undefined" == typeof Reflect || !Reflect.construct)
                        return !1;
                    if (Reflect.construct.sham)
                        return !1;
                    if ("function" == typeof Proxy)
                        return !0;
                    try {
                        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}
                        ))),
                        !0
                    } catch (e) {
                        return !1
                    }
                }(),
                function() {
                    var e, i = K(t);
                    if (n) {
                        var s = K(this).constructor;
                        e = Reflect.construct(i, arguments, s)
                    } else
                        e = i.apply(this, arguments);
                    return H(this, e)
                }
                );
                function s(e, t) {
                    var n;
                    return r(this, s),
                    (n = i.call(this, e, t)).name = "BaggageScale",
                    n.deviceId = c.BAGGAGE_SCALE,
                    n.setListener(new _e),
                    n
                }
                return o(s, [{
                    key: "read",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "read()."),
                            this.socket.sendRequest(this.deviceId, "read")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "read() exception: " + e)
                        }
                    }
                }, {
                    key: "setWeightUnit",
                    value: function(e) {
                        try {
                            this.logMessage(l.LOG_TRACE, "setWeightUnit"),
                            this.socket.sendRequest(this.deviceId, "setWeightUnit", e)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "setWeightUnit() exception: " + e)
                        }
                    }
                }, {
                    key: "getMaxWeight",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "getMaxWeight"),
                            this.socket.sendRequest(this.deviceId, "getMaxWeight")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "getMaxWeight() exception: " + e)
                        }
                    }
                }, {
                    key: "show",
                    value: function(e) {
                        try {
                            this.logMessage(l.LOG_TRACE, "show(): " + e),
                            this.socket.sendCommand(this.deviceId, "show", e)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "show() exception: " + e)
                        }
                    }
                }, {
                    key: "hide",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "hide(): "),
                            this.socket.sendCommand(this.deviceId, "hide")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "hide() exception: " + e)
                        }
                    }
                }]),
                s
            }(Z);
            var Ie = function(e) {
                X(s, e);
                var t, n, i = (t = s,
                n = function() {
                    if ("undefined" == typeof Reflect || !Reflect.construct)
                        return !1;
                    if (Reflect.construct.sham)
                        return !1;
                    if ("function" == typeof Proxy)
                        return !0;
                    try {
                        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}
                        ))),
                        !0
                    } catch (e) {
                        return !1
                    }
                }(),
                function() {
                    var e, i = K(t);
                    if (n) {
                        var s = K(this).constructor;
                        e = Reflect.construct(i, arguments, s)
                    } else
                        e = i.apply(this, arguments);
                    return H(this, e)
                }
                );
                function s() {
                    return r(this, s),
                    i.apply(this, arguments)
                }
                return o(s, [{
                    key: "stateChanged",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "PaymentListener.stateChanged() called"),
                        this.setEvent("stateChanged", e)
                    }
                }, {
                    key: "getTransactionResult",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "PaymentListener.getTransactionResult() called"),
                        this.setEvent("getTransactionResult", e)
                    }
                }, {
                    key: "getPaymentState",
                    value: function(e) {
                        this.logMessage(l.LOG_EXT_TRACE, "PaymentListener.getPaymentState() called"),
                        this.setEvent("getPaymentState", e)
                    }
                }, {
                    key: "keyPressed",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "PaymentListener.keyPressed() called"),
                        this.setEvent("keyPressed")
                    }
                }, {
                    key: "messageChanged",
                    value: function() {
                        this.logMessage(l.LOG_EXT_TRACE, "PaymentListener.messageChanged() called"),
                        this.setEvent("messageChanged")
                    }
                }]),
                s
            }(q);
            var Ce = function(e) {
                X(s, e);
                var t, n, i = (t = s,
                n = function() {
                    if ("undefined" == typeof Reflect || !Reflect.construct)
                        return !1;
                    if (Reflect.construct.sham)
                        return !1;
                    if ("function" == typeof Proxy)
                        return !0;
                    try {
                        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}
                        ))),
                        !0
                    } catch (e) {
                        return !1
                    }
                }(),
                function() {
                    var e, i = K(t);
                    if (n) {
                        var s = K(this).constructor;
                        e = Reflect.construct(i, arguments, s)
                    } else
                        e = i.apply(this, arguments);
                    return H(this, e)
                }
                );
                function s(e, t) {
                    var n;
                    return r(this, s),
                    (n = i.call(this, e, t)).name = "Payment",
                    n.deviceId = c.PAYMENT,
                    n.setListener(new Ie),
                    n
                }
                return o(s, [{
                    key: "set",
                    value: function(e, t) {
                        try {
                            this.logMessage(l.LOG_TRACE, "set(). key: " + e + ", value: " + t),
                            this.socket.sendCommand(this.deviceId, "set", e, t)
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "set() exception: " + e)
                        }
                    }
                }, {
                    key: "startTransaction",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "startTransaction()."),
                            this.socket.sendCommand(this.deviceId, "startTransaction")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "startTransaction() exception: " + e)
                        }
                    }
                }, {
                    key: "getTransactionResult",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "getTransactionResult()."),
                            this.socket.sendRequest(this.deviceId, "getTransactionResult")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "getTransactionResult() exception: " + e)
                        }
                    }
                }, {
                    key: "getPaymentState",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "getPaymentState()."),
                            this.socket.sendRequest(this.deviceId, "getPaymentState")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "getPaymentState() exception: " + e)
                        }
                    }
                }, {
                    key: "cancelTransaction",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "cancelTransaction()."),
                            this.socket.sendCommand(this.deviceId, "cancelTransaction")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "cancelTransaction() exception: " + e)
                        }
                    }
                }, {
                    key: "clearTransactionData",
                    value: function() {
                        try {
                            this.logMessage(l.LOG_TRACE, "clearTransactionData()."),
                            this.socket.sendCommand(this.deviceId, "clearTransactionData")
                        } catch (e) {
                            this.logMessage(l.LOG_ALERT, "clearTransactionData() exception: " + e)
                        }
                    }
                }]),
                s
            }(Z)
              , xe = function() {
                function e(t, n, i) {
                    var s = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
                    r(this, e),
                    this.appManager = null,
                    this.devices = [],
                    this.wsCallback = this.wsCallback.bind(this),
                    this.getMaxTraceLevel = this.getMaxTraceLevel.bind(this),
                    this.onConnected = null,
                    this.loggerSet = !1,
                    this.dmLoggerSet = !1,
                    this.maxTraceLevelToSend = l.LOG_SECURE,
                    this.maxLogLthToSend = 1e3,
                    this.addTimeToTrace = !0,
                    this.noWebsocket = i,
                    this.maxMessagesToBuffer = 100,
                    this.logBuffer = [],
                    this.dmLog = this.dmLog.bind(this),
                    this.logMemoryUsageFlag = !1,
                    this.socket = new ee(t,n,this.wsCallback,this.getMaxTraceLevel,i,this.dmLog),
                    this.defaultLoc = s,
                    this.TSDMan = null,
                    this.onReqDeviceOK = null,
                    this.promiseTimeout = 1e3,
                    this.defaultKioskId = M,
                    this.combinedDevices = []
                }
                return o(e, [{
                    key: "wsCallback",
                    value: function(e) {
                        "open" === e.type && null !== this.onConnected && (this.setLogger(x, !1) && (this.dmLoggerSet = !0),
                        this.dmLog(l.LOG_SYSTEM, "***** DeviceManager ver: " + this.getVersion()),
                        this.dmLog(l.LOG_SYSTEM, "***** DeviceManager build date: " + this.getBuildDate()),
                        this.dmLog(l.LOG_SYSTEM, "***** Browser: " + navigator.appVersion),
                        this.onConnected())
                    }
                }, {
                    key: "setCombinedDevices",
                    value: function(e) {
                        this.combinedDevices = e
                    }
                }, {
                    key: "addDevices",
                    value: function(e, t, n) {
                        switch (e) {
                        case c.BARCODE_READER:
                            var i = new ne(this.socket,this,"BARCODE_READER");
                            i.OnDeviceEvent = t,
                            i.IsRequired = n,
                            i.setPromiseTimeout(this.promiseTimeout),
                            this.devices.push(i);
                            break;
                        case c.CARD_READER:
                            var s = new se(this.socket,this,"CARD_READER");
                            s.OnDeviceEvent = t,
                            s.IsRequired = n,
                            s.setPromiseTimeout(this.promiseTimeout),
                            this.devices.push(s);
                            break;
                        case c.PASSPORT_READER:
                            var r = new ae(this.socket,this,"PASSPORT_READER");
                            r.OnDeviceEvent = t,
                            r.IsRequired = n,
                            r.setPromiseTimeout(this.promiseTimeout),
                            this.devices.push(r);
                            break;
                        case c.ATB_PRINTER:
                            var a = new ce(this.socket,this,"ATB_PRINTER");
                            a.OnDeviceEvent = t,
                            a.IsRequired = n,
                            a.setPromiseTimeout(this.promiseTimeout),
                            this.devices.push(a);
                            break;
                        case c.BAGTAG_PRINTER:
                            var o = new le(this.socket,this,"BAGTAG_PRINTER");
                            o.OnDeviceEvent = t,
                            o.IsRequired = n,
                            o.setPromiseTimeout(this.promiseTimeout),
                            this.devices.push(o);
                            break;
                        case c.AEA_BAGDROP:
                            var u = new fe(this.socket,this,"AEA_BAGDROP");
                            u.OnDeviceEvent = t,
                            u.IsRequired = n,
                            u.setPromiseTimeout(this.promiseTimeout),
                            this.devices.push(u);
                            break;
                        case c.BAG_CONVEYOR:
                        case c.DISPENSER:
                            break;
                        case c.CUSS_ACCESSIBILITY:
                            var l = new de(this.socket,this,"CUSS_ACCESSIBILITY");
                            l.OnDeviceEvent = t,
                            l.IsRequired = n,
                            l.setPromiseTimeout(this.promiseTimeout),
                            this.devices.push(l);
                            break;
                        case c.FACE_TRACKING:
                            var h = new ve(this.socket,this,"FACE_TRACKING");
                            h.OnDeviceEvent = t,
                            h.IsRequired = n,
                            h.setPromiseTimeout(this.promiseTimeout),
                            this.devices.push(h);
                            break;
                        case c.LASER_PRINTER:
                            var d = new Ee(this.socket,this,"LASER_PRINTER");
                            d.OnDeviceEvent = t,
                            d.IsRequired = n,
                            d.setPromiseTimeout(this.promiseTimeout),
                            this.devices.push(d);
                            break;
                        case c.FINGERPRINT_SCANNER:
                            var g = new me(this.socket,this,"FINGERPRINT_SCANNER");
                            g.OnDeviceEvent = t,
                            g.IsRequired = n,
                            g.setPromiseTimeout(this.promiseTimeout),
                            this.devices.push(g);
                            break;
                        case c.IRIS_CAMERA:
                            var f = new Le(this.socket,this,"IRIS_CAMERA");
                            f.OnDeviceEvent = t,
                            f.IsRequired = n,
                            f.setPromiseTimeout(this.promiseTimeout),
                            this.devices.push(f);
                            break;
                        case c.EGATE:
                            var p = new Oe(this.socket,this,"EGATE");
                            p.OnDeviceEvent = t,
                            p.IsRequired = n,
                            p.setPromiseTimeout(this.promiseTimeout),
                            this.devices.push(p);
                            break;
                        case c.VBD_MODE:
                            var v = new Se(this.socket,this,"VBD_MODE");
                            v.OnDeviceEvent = t,
                            v.IsRequired = n,
                            v.setPromiseTimeout(this.promiseTimeout),
                            this.devices.push(v);
                            break;
                        case c.BAGGAGE_SCALE:
                            var y = new ke(this.socket,this,"BAGGAGE_SCALE");
                            y.OnDeviceEvent = t,
                            y.IsRequired = n,
                            y.setPromiseTimeout(this.promiseTimeout),
                            this.devices.push(y);
                            break;
                        case c.PAYMENT:
                            var E = new Ce(this.socket,this,"PAYMENT");
                            E.OnDeviceEvent = t,
                            E.IsRequired = n,
                            E.setPromiseTimeout(this.promiseTimeout),
                            this.devices.push(E)
                        }
                    }
                }, {
                    key: "setAppManager",
                    value: function(e, t, n) {
                        var i = new $(this.socket,this);
                        i.OnChange = e,
                        i.OnActive = t,
                        i.OnDeviceEvent = n,
                        i.setPromiseTimeout(this.promiseTimeout),
                        this.appManager = i
                    }
                }, {
                    key: "connect",
                    value: function() {
                        if (!0 === this.noWebsocket) {
                            console.log("DeviceManager::connect(): noWebsocket."),
                            this.onConnected(),
                            this.appManager.kioskId = "YYZTEST",
                            this.appManager.cussKioskId = M,
                            this.appManager.smKioskId = M,
                            this.appManager.location = this.defaultLoc ? this.defaultLoc : "LOC",
                            this.appManager.airportCode = this.defaultLoc ? this.defaultLoc : "LOC";
                            for (var e = 0; e < this.devices.length; e++)
                                this.devices[e].isDeviceOk = !0;
                            this.appManager.onSocketOpened()
                        } else
                            this.socket.open()
                    }
                }, {
                    key: "disConnect",
                    value: function() {
                        this.socket.isOpened && this.socket.close()
                    }
                }, {
                    key: "isConnected",
                    value: function() {
                        return this.socket.isOpened
                    }
                }, {
                    key: "getDevice",
                    value: function(e) {
                        var t = null;
                        return this.devices.map((function(n) {
                            n.deviceId === e && (t = n)
                        }
                        )),
                        t
                    }
                }, {
                    key: "getAppManager",
                    value: function() {
                        return this.appManager
                    }
                }, {
                    key: "setLogger",
                    value: function(e, t) {
                        return this.socket.isOpened ? (this.socket.sendCommand(c.LOGGER, "setLogger", e, t),
                        this.loggerSet = !0,
                        !0) : !0 === this.noWebsocket || (console.log("setLogger - socket is not opened"),
                        !1)
                    }
                }, {
                    key: "sendLogMsg",
                    value: function(e, t) {
                        return this.socket.isOpened ? (Array.isArray(t) ? this.socket.sendCommand(c.LOGGER, "logs", e, t) : this.socket.sendCommand(c.LOGGER, "log", e, t),
                        !0) : !0 === this.noWebsocket || (console.log("sendLogMsg (socket is not opened) AppMsg: " + t),
                        !1)
                    }
                }, {
                    key: "sendNamedLogMsg",
                    value: function(e, i, s) {
                        var r, a;
                        return this.socket.isOpened ? (Array.isArray(s) ? (r = this.socket).sendCommand.apply(r, [c.LOGGER, e, "logs", i].concat(function(e) {
                            if (Array.isArray(e))
                                return t(e)
                        }(a = s) || function(e) {
                            if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"])
                                return Array.from(e)
                        }(a) || n(a) || function() {
                            throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                        }())) : this.socket.sendCommand(c.LOGGER, "log", e, i, s),
                        !0) : !0 === this.noWebsocket || (console.log("sendNamedLogMsg (socket is not opened) AppMsg: " + s),
                        !1)
                    }
                }, {
                    key: "isLoggerSet",
                    value: function() {
                        return this.loggerSet
                    }
                }, {
                    key: "setMaxTraceLevel",
                    value: function(e) {
                        this.maxTraceLevelToSend = e
                    }
                }, {
                    key: "getMaxTraceLevel",
                    value: function() {
                        return this.maxTraceLevelToSend
                    }
                }, {
                    key: "setMaxLogLth",
                    value: function(e) {
                        W(e) && (this.maxLogLthToSend = e)
                    }
                }, {
                    key: "setAddTimeToTrace",
                    value: function(e) {
                        this.addTimeToTrace = e
                    }
                }, {
                    key: "setMaxMessagesToBuffer",
                    value: function(e) {
                        W(e) && (this.maxMessagesToBuffer = e)
                    }
                }, {
                    key: "setDefaultTimeout",
                    value: function(e) {
                        W(e) && this.socket && this.socket.setDefaultTimeout(e)
                    }
                }, {
                    key: "setPromiseTimeout",
                    value: function(e) {
                        this.promiseTimeout = e
                    }
                }, {
                    key: "areAllRequiredDevicesOK",
                    value: function(e) {
                        for (var t = !0, n = 0; n < this.devices.length && (this.dmLog(l.LOG_SYSTEM, "areAllRequiredDevicesOK name: " + this.devices[n].name + " isRequired: " + this.devices[n].isRequired + " isDeviceOk: " + this.devices[n].isDeviceOk),
                        !this.devices[n].isRequired || this.devices[n].isDeviceOk || (t = !1,
                        e)); n++)
                            ;
                        return t
                    }
                }, {
                    key: "setTSDManager",
                    value: function(e) {
                        this.TSDMan = e,
                        this.TSDMan.setLogger(this.dmLog)
                    }
                }, {
                    key: "tsdDeviceEvent",
                    value: function(e, t, n, i) {
                        null != this.TSDMan && this.TSDMan.addDeviceInterEvent(e, t, n, i)
                    }
                }, {
                    key: "setOnRequiredDeviceOK",
                    value: function(e) {
                        this.onReqDeviceOK = e
                    }
                }, {
                    key: "logMemoryUsage",
                    value: function() {
                        var e = 1048576;
                        this.logMemoryUsageFlag && window.performance && window.performance.memory && this.dmLog(l.LOG_EXT_TRACE, "---\x3e totalJSHeapSize: " + performance.memory.totalJSHeapSize / e + " usedJSHeapSize: " + performance.memory.usedJSHeapSize / e + " jsHeapSizeLimit: " + performance.memory.jsHeapSizeLimit / e)
                    }
                }, {
                    key: "setLogMemoryUsage",
                    value: function(e) {
                        this.logMemoryUsageFlag = e
                    }
                }, {
                    key: "dmLog",
                    value: function(e, t, n) {
                        e <= this.maxTraceLevelToSend && (t.length > this.maxLogLthToSend && (t = t.substring(0, this.maxLogLthToSend) + " ..."),
                        this.isConnected() && this.dmLoggerSet ? (this.logBuffer.length > 0 && (this.logBuffer.push(V() + " DM End of buffered messages:"),
                        this.socket.sendCommand(c.LOGGER, "logs", x, e, this.logBuffer),
                        this.logBuffer.length = 0,
                        console.log("DM End of buffered messages.")),
                        (this.addTimeToTrace || !0 === n) && (t = V() + " " + t),
                        this.socket.sendCommand(c.LOGGER, "log", x, e, t)) : this.maxMessagesToBuffer > 0 ? this.logBuffer.length < this.maxMessagesToBuffer ? (0 === this.logBuffer.length && (this.logBuffer.push(V() + " DM Start of buffered messages:"),
                        console.log("DM Start of buffered messages.")),
                        this.logBuffer.push(V() + " " + t),
                        console.log("DM BF: " + t)) : this.logBuffer.length === this.maxMessagesToBuffer ? (this.logBuffer.push(V() + " DM msg buffer exceeded!"),
                        console.log("DM msg buffer exceeded!")) : console.log("DM no room to buffer: " + t) : console.log("DM dmlog: " + t))
                    }
                }, {
                    key: "setDefaultKioskId",
                    value: function(e) {
                        this.defaultKioskId = e
                    }
                }, {
                    key: "getVersion",
                    value: function() {
                        return "1.6.4"
                    }
                }, {
                    key: "getBuildDate",
                    value: function() {
                        return '"2022-11-10T20:39:32.477Z"'
                    }
                }]),
                e
            }()
              , Me = (i(9601),
            i(9826),
            i(4747),
            i(4553),
            "keyPressed")
              , Ge = "PAGE_LOADED"
              , Pe = "NAVPREVIOUS"
              , De = "NAVNEXT"
              , we = "NAVDOWN"
              , Ne = "NAVUP"
              , Be = "NAVENTER"
              , Fe = "NAVEND"
              , Xe = "POPUP"
              , Ue = "POPUP_HIDE"
              , He = "POPUP_SHOW"
              , Ke = {
                keypadLettersAndNumbers: {
                    id: "keypadLettersNumbers",
                    text: "A - Z 0 - 9",
                    status: "-1",
                    detail: [{
                        id: "btnA",
                        text: "A",
                        textId: "btnA"
                    }, {
                        id: "btnB",
                        text: "B",
                        textId: "btnB"
                    }, {
                        id: "btnC",
                        text: "C",
                        textId: "btnC"
                    }, {
                        id: "btnD",
                        text: "D",
                        textId: "btnD"
                    }, {
                        id: "btnE",
                        text: "E",
                        textId: "btnE"
                    }, {
                        id: "btnF",
                        text: "F",
                        textId: "btnF"
                    }, {
                        id: "btnG",
                        text: "G",
                        textId: "btnG"
                    }, {
                        id: "btnH",
                        text: "H",
                        textId: "btnH"
                    }, {
                        id: "btnI",
                        text: "I",
                        textId: "btnI"
                    }, {
                        id: "btnJ",
                        text: "J",
                        textId: "btnJ"
                    }, {
                        id: "btnK",
                        text: "K",
                        textId: "btnK"
                    }, {
                        id: "btnL",
                        text: "L",
                        textId: "btnL"
                    }, {
                        id: "btnM",
                        text: "M",
                        textId: "btnM"
                    }, {
                        id: "btnN",
                        text: "N",
                        textId: "btnN"
                    }, {
                        id: "btnO",
                        text: "O",
                        textId: "btnO"
                    }, {
                        id: "btnP",
                        text: "P",
                        textId: "btnP"
                    }, {
                        id: "btnQ",
                        text: "Q",
                        textId: "btnQ"
                    }, {
                        id: "btnR",
                        text: "R",
                        textId: "btnR"
                    }, {
                        id: "btnS",
                        text: "S",
                        textId: "btnS"
                    }, {
                        id: "btnT",
                        text: "T",
                        textId: "btnT"
                    }, {
                        id: "btnU",
                        text: "U",
                        textId: "btnU"
                    }, {
                        id: "btnV",
                        text: "V",
                        textId: "btnV"
                    }, {
                        id: "btnW",
                        text: "W",
                        textId: "btnW"
                    }, {
                        id: "btnX",
                        text: "X",
                        textId: "btnX"
                    }, {
                        id: "btnY",
                        text: "Y",
                        textId: "btnY"
                    }, {
                        id: "btnZ",
                        text: "Z",
                        textId: "btnZ"
                    }, {
                        id: "btn0",
                        text: "0",
                        textId: "btn0"
                    }, {
                        id: "btn1",
                        text: "1",
                        textId: "btn1"
                    }, {
                        id: "btn2",
                        text: "2",
                        textId: "btn2"
                    }, {
                        id: "btn3",
                        text: "3",
                        textId: "btn3"
                    }, {
                        id: "btn4",
                        text: "4",
                        textId: "btn4"
                    }, {
                        id: "btn5",
                        text: "5",
                        textId: "btn5"
                    }, {
                        id: "btn6",
                        text: "6",
                        textId: "btn6"
                    }, {
                        id: "btn7",
                        text: "7",
                        textId: "btn7"
                    }, {
                        id: "btn8",
                        text: "8",
                        textId: "btn8"
                    }, {
                        id: "btn9",
                        text: "9",
                        textId: "btn9"
                    }, {
                        id: "btnAT",
                        text: "@",
                        textId: "btnAT"
                    }, {
                        id: "btnDT",
                        text: ".",
                        textId: "btnDT"
                    }, {
                        id: "btnBS",
                        text: "BACK SPACE",
                        textId: "btnBS"
                    }]
                },
                keypadNumbers: {
                    id: "keypadNumbers",
                    text: "0 - 9",
                    status: "-1",
                    detail: [{
                        id: "btn1",
                        text: "1",
                        buttonId: "btn1"
                    }, {
                        id: "btn2",
                        text: "2",
                        buttonId: "btn2"
                    }, {
                        id: "btn3",
                        text: "3",
                        buttonId: "btn3"
                    }, {
                        id: "btn4",
                        text: "4",
                        buttonId: "btn4"
                    }, {
                        id: "btn5",
                        text: "5",
                        buttonId: "btn5"
                    }, {
                        id: "btn6",
                        text: "6",
                        buttonId: "btn6"
                    }, {
                        id: "btn7",
                        text: "7",
                        buttonId: "btn7"
                    }, {
                        id: "btn8",
                        text: "8",
                        buttonId: "btn8"
                    }, {
                        id: "btn9",
                        text: "9",
                        buttonId: "btn9"
                    }, {
                        id: "btn0",
                        text: "0",
                        buttonId: "btn0"
                    }]
                },
                keypadPhoneNumbers: {
                    id: "keypadNumbers",
                    text: "0 - 9",
                    status: "-1",
                    detail: [{
                        id: "btn0",
                        text: "0",
                        textId: "btn0"
                    }, {
                        id: "btn1",
                        text: "1",
                        textId: "btn1"
                    }, {
                        id: "btn2",
                        text: "2",
                        textId: "btn2"
                    }, {
                        id: "btn3",
                        text: "3",
                        textId: "btn3"
                    }, {
                        id: "btn4",
                        text: "4",
                        textId: "btn4"
                    }, {
                        id: "btn5",
                        text: "5",
                        textId: "btn5"
                    }, {
                        id: "btn6",
                        text: "6",
                        textId: "btn6"
                    }, {
                        id: "btn7",
                        text: "7",
                        textId: "btn7"
                    }, {
                        id: "btn8",
                        text: "8",
                        textId: "btn8"
                    }, {
                        id: "btn9",
                        text: "9",
                        textId: "btn9"
                    }, {
                        id: "btnDSH",
                        text: "-",
                        textId: "btnDSH"
                    }]
                },
                keypadLetterA_J: {
                    id: "keypadLetterA-J",
                    text: "A - J",
                    status: "-1",
                    detail: [{
                        id: "btnA",
                        text: "A",
                        textId: "btnA"
                    }, {
                        id: "btnB",
                        text: "B",
                        textId: "btnB"
                    }, {
                        id: "btnC",
                        text: "C",
                        textId: "btnC"
                    }, {
                        id: "btnD",
                        text: "D",
                        textId: "btnD"
                    }, {
                        id: "btnE",
                        text: "E",
                        textId: "btnE"
                    }, {
                        id: "btnF",
                        text: "F",
                        textId: "btnF"
                    }, {
                        id: "btnG",
                        text: "G",
                        textId: "btnG"
                    }, {
                        id: "btnH",
                        text: "H",
                        textId: "btnH"
                    }, {
                        id: "btnI",
                        text: "I",
                        textId: "btnI"
                    }, {
                        id: "btnJ",
                        text: "J",
                        textId: "btnJ"
                    }]
                },
                keypadLetterK_T: {
                    id: "keypadLetterK-T",
                    text: "K - T",
                    status: "-1",
                    detail: [{
                        id: "btnK",
                        text: "K",
                        textId: "btnK"
                    }, {
                        id: "btnL",
                        text: "L",
                        textId: "btnL"
                    }, {
                        id: "btnM",
                        text: "M",
                        textId: "btnM"
                    }, {
                        id: "btnN",
                        text: "N",
                        textId: "btnN"
                    }, {
                        id: "btnO",
                        text: "O",
                        textId: "btnO"
                    }, {
                        id: "btnP",
                        text: "P",
                        textId: "btnP"
                    }, {
                        id: "btnQ",
                        text: "Q",
                        textId: "btnQ"
                    }, {
                        id: "btnR",
                        text: "R",
                        textId: "btnR"
                    }, {
                        id: "btnS",
                        text: "S",
                        textId: "btnS"
                    }, {
                        id: "btnT",
                        text: "T",
                        textId: "btnT"
                    }]
                },
                keypadLetterU_Z: {
                    id: "keypadLetterU-Z",
                    text: "U - Z",
                    status: "-1",
                    detail: [{
                        id: "btnU",
                        text: "U",
                        textId: "btnU"
                    }, {
                        id: "btnV",
                        text: "V",
                        textId: "btnV"
                    }, {
                        id: "btnW",
                        text: "W",
                        textId: "btnW"
                    }, {
                        id: "btnX",
                        text: "X",
                        textId: "btnX"
                    }, {
                        id: "btnY",
                        text: "Y",
                        textId: "btnY"
                    }, {
                        id: "btnZ",
                        text: "Z",
                        textId: "btnZ"
                    }, {
                        id: "btnAT",
                        text: "@",
                        textId: "btnAT"
                    }, {
                        id: "btnDT",
                        text: ".",
                        textId: "btnDT"
                    }, {
                        id: "btnUSC",
                        text: "_",
                        textId: "btnUSC"
                    }, {
                        id: "btnDSH",
                        text: "-",
                        textId: "btnDSH"
                    }]
                },
                keypadLetterU_Z_DSH_SQ: {
                    id: "keypadLetterU_ZWithAccent",
                    text: "U - Z",
                    status: "-1",
                    detail: [{
                        id: "btnU",
                        text: "U",
                        textId: "btnU"
                    }, {
                        id: "btnV",
                        text: "V",
                        textId: "btnV"
                    }, {
                        id: "btnW",
                        text: "W",
                        textId: "btnW"
                    }, {
                        id: "btnX",
                        text: "X",
                        textId: "btnX"
                    }, {
                        id: "btnY",
                        text: "Y",
                        textId: "btnY"
                    }, {
                        id: "btnZ",
                        text: "Z",
                        textId: "btnZ"
                    }, {
                        id: "btnDSH",
                        text: "-",
                        textId: "btnDSH"
                    }, {
                        id: "btnSQ",
                        text: "'",
                        textId: "btnSQ"
                    }]
                },
                keypadLetterOnlyU_Z: {
                    id: "keypadLetterOnlyU_Z",
                    text: "U - Z",
                    status: "-1",
                    detail: [{
                        id: "btnU",
                        text: "U",
                        textId: "btnU"
                    }, {
                        id: "btnV",
                        text: "V",
                        textId: "btnV"
                    }, {
                        id: "btnW",
                        text: "W",
                        textId: "btnW"
                    }, {
                        id: "btnX",
                        text: "X",
                        textId: "btnX"
                    }, {
                        id: "btnY",
                        text: "Y",
                        textId: "btnY"
                    }, {
                        id: "btnZ",
                        text: "Z",
                        textId: "btnZ"
                    }]
                },
                keypadFunction: {
                    id: "keypadFunction",
                    text: "functionKeys",
                    status: "-1",
                    detail: [{
                        id: "abuttonBS",
                        textId: "buttonBS",
                        text: "BACK SPACE",
                        type: "function"
                    }, {
                        id: "abuttonSPC",
                        textId: "buttonSPC",
                        text: "SPACE",
                        type: "function"
                    }, {
                        id: "abuttonCLR",
                        textId: "buttonCLR",
                        text: "CLEAR",
                        type: "function"
                    }, {
                        id: "abuttonAction",
                        textId: "buttonExitInputMode",
                        text: "EXIT",
                        type: "action"
                    }]
                },
                keypadFunctionWithoutSpace: {
                    id: "keypadFunctionWithoutSpace",
                    text: "functionKeys",
                    status: "-1",
                    detail: [{
                        id: "abuttonBS",
                        textId: "buttonBS",
                        text: "BACK SPACE",
                        type: "function"
                    }, {
                        id: "abuttonCLR",
                        textId: "buttonCLR",
                        text: "CLEAR",
                        type: "function"
                    }, {
                        id: "abuttonAction",
                        textId: "buttonExitInputMode",
                        text: "EXIT",
                        type: "action"
                    }]
                },
                keypadFunctionWithSymbol: {
                    id: "keypadFunctionWithoutSpace",
                    text: "functionKeys",
                    status: "-1",
                    detail: [{
                        id: "abuttonBS",
                        textId: "buttonBS",
                        text: "BACK SPACE",
                        type: "function"
                    }, {
                        id: "abuttonCLR",
                        textId: "buttonCLR",
                        text: "CLEAR",
                        type: "function"
                    }, {
                        id: "abuttonSymbol",
                        textId: "buttonToSymKeypad",
                        text: "#@?",
                        type: "action"
                    }, {
                        id: "abuttonAction",
                        textId: "buttonExitInputMode",
                        text: "EXIT",
                        type: "action"
                    }]
                },
                keypadFunctionWithAlpha: {
                    id: "keypadFunctionWithoutSpace",
                    text: "functionKeys",
                    status: "-1",
                    detail: [{
                        id: "abuttonBS",
                        textId: "buttonBS",
                        text: "BACK SPACE",
                        type: "function"
                    }, {
                        id: "abuttonCLR",
                        textId: "buttonCLR",
                        text: "CLEAR",
                        type: "function"
                    }, {
                        id: "abuttonABC",
                        textId: "buttonToABCKeypad",
                        text: "ABC",
                        type: "action"
                    }, {
                        id: "abuttonAction",
                        textId: "buttonExitInputMode",
                        text: "EXIT",
                        type: "action"
                    }]
                },
                keypadFunTwoInput: {
                    id: "keypadFunction",
                    text: "functionKeys",
                    status: "-1",
                    detail: [{
                        id: "abuttonBS",
                        textId: "buttonBS",
                        text: "BACK SPACE",
                        type: "function"
                    }, {
                        id: "abuttonSPC",
                        textId: "buttonSPC",
                        text: "SPACE",
                        type: "function"
                    }, {
                        id: "abuttonCLR",
                        textId: "buttonCLR",
                        text: "CLEAR",
                        type: "function"
                    }, {
                        id: "inputSwitchAction",
                        textId: "switchField",
                        text: "",
                        type: "action"
                    }, {
                        id: "abuttonAction",
                        textId: "buttonExitInputMode",
                        text: "EXIT",
                        type: "action"
                    }]
                },
                keypadSymbolNormal: {
                    id: "keypadSymbolsNormal",
                    text: "SymbolsNormal",
                    status: "-1",
                    detail: [{
                        id: "btnDSH",
                        text: "-"
                    }, {
                        id: "btnNUM",
                        text: "#"
                    }, {
                        id: "btnSQ",
                        text: "'"
                    }, {
                        id: "btnCMM",
                        text: ","
                    }, {
                        id: "btnDT",
                        text: "."
                    }, {
                        id: "btnBS",
                        text: "←"
                    }, {
                        id: "buttonSPC",
                        text: "SPACE",
                        special: !0
                    }, {
                        id: "buttonCLR",
                        text: "CLEAR",
                        special: !0
                    }]
                },
                keypadSymbolOne: {
                    id: "keypadSymbolOne",
                    text: "SymbolsOne",
                    status: "-1",
                    detail: [{
                        id: "btnEM",
                        text: "!",
                        textId: "btnEM"
                    }, {
                        id: "btnNUM",
                        text: "#",
                        textId: "btnNUM"
                    }, {
                        id: "btnDL",
                        text: "$",
                        textId: "btnDL"
                    }, {
                        id: "btnPC",
                        text: "%",
                        textId: "btnPC"
                    }, {
                        id: "btnCRT",
                        text: "^",
                        textId: "btnCRT"
                    }, {
                        id: "btnAMP",
                        text: "&",
                        textId: "btnAMP"
                    }, {
                        id: "btnASK",
                        text: "*",
                        textId: "btnASK"
                    }, {
                        id: "btnPS",
                        text: "+",
                        textId: "btnPS"
                    }, {
                        id: "btnDSH",
                        text: "-",
                        textId: "btnDSH"
                    }, {
                        id: "btnEQ",
                        text: "=",
                        textId: "btnEQ"
                    }]
                },
                keypadSymbolTwo: {
                    id: "keypadSymbolTwo",
                    text: "SymbolsTwo",
                    status: "-1",
                    detail: [{
                        id: "btnUSC",
                        text: "_",
                        textId: "btnUSC"
                    }, {
                        id: "btnOBS",
                        text: "{",
                        textId: "btnOBS"
                    }, {
                        id: "btnCBS",
                        text: "}",
                        textId: "btnCBS"
                    }, {
                        id: "btnVB",
                        text: "|",
                        textId: "btnVB"
                    }, {
                        id: "btnSQ",
                        text: "'",
                        textId: "btnSQ"
                    }, {
                        id: "btnSL",
                        text: "/",
                        textId: "btnSL"
                    }, {
                        id: "btnES",
                        text: "~",
                        textId: "btnES"
                    }, {
                        id: "btnQU",
                        text: "?",
                        textId: "btnQU"
                    }, {
                        id: "btnGA",
                        text: "`",
                        textId: "btnGA"
                    }, {
                        id: "btnDT",
                        text: ".",
                        textId: "btnDT"
                    }]
                },
                keypadSymbol1: {
                    id: "keypadSymbols1",
                    text: "Symbols1",
                    status: "-1",
                    detail: [{
                        id: "btnAT",
                        text: "@"
                    }, {
                        id: "btnDT",
                        text: "."
                    }, {
                        id: "btnUSC",
                        text: "_"
                    }, {
                        id: "btnDSH",
                        text: "-"
                    }, {
                        id: "btnCOM",
                        text: ".COM",
                        special: !0
                    }, {
                        id: "btnBS",
                        text: "←"
                    }]
                },
                keypadSymbol2: {
                    id: "keypadSymbols2",
                    text: "Symbols2",
                    status: "-1",
                    detail: [{
                        id: "btnEM",
                        text: "!"
                    }, {
                        id: "btnNUM",
                        text: "#"
                    }, {
                        id: "btnDL",
                        text: "$"
                    }, {
                        id: "btnPC",
                        text: "%"
                    }, {
                        id: "btnAMP",
                        text: "&"
                    }, {
                        id: "btnSQ",
                        text: "'"
                    }, {
                        id: "btnEQ",
                        text: "="
                    }, {
                        id: "btnQU",
                        text: "?"
                    }, {
                        id: "btnCRT",
                        text: "^"
                    }, {
                        id: "btnSL",
                        text: "/"
                    }, {
                        id: "btnVB",
                        text: "|"
                    }, {
                        id: "btnGA",
                        text: "`"
                    }, {
                        id: "btnASK",
                        text: "*"
                    }, {
                        id: "btnPS",
                        text: "+"
                    }, {
                        id: "btnOBS",
                        text: "{"
                    }, {
                        id: "btnCBS",
                        text: "}"
                    }, {
                        id: "btnES",
                        text: "~"
                    }, {
                        id: "btnBS",
                        text: "←"
                    }]
                },
                emailShortcut: {
                    id: "emailShortcut",
                    text: "@shortcuts",
                    status: "-1",
                    detailCss: "nk_acc_keypad_key"
                }
            }
              , qe = "DEFAULT"
              , je = "KEYPAD"
              , Ve = "CHECKBOX"
              , We = (i(7941),
            i(5306),
            {
                en: "English",
                ru: "русский",
                pt: "Português",
                fr: "Français",
                ar: "العربية",
                sw: "Kiswahili",
                de: "Deutsch",
                zh: "中文",
                sv: "Svenska",
                el: "Eλληνικά",
                nl: "Nederlands",
                tr: "Türkçe",
                it: "Italiano",
                fi: "Suomi",
                ur: "اردو",
                es: "Español",
                ja: "日本語",
                ko: "한국어",
                "zh-Hant": "繁體中文",
                btnA: "A ",
                btnB: "B ",
                btnC: "C ",
                btnD: "D ",
                btnE: "E ",
                btnF: "F ",
                btnG: "G ",
                btnH: "H ",
                btnI: "I ",
                btnJ: "J ",
                btnK: "K ",
                btnL: "L ",
                btnM: "M ",
                btnN: "N ",
                btnO: "O ",
                btnP: "P ",
                btnQ: "Q ",
                btnR: "R ",
                btnS: "S ",
                btnT: "T ",
                btnU: "U ",
                btnV: "V ",
                btnW: "W ",
                btnX: "X ",
                btnY: "Y ",
                btnZ: "Z ",
                btn1: "1 ",
                btn2: "2 ",
                btn3: "3 ",
                btn4: "4 ",
                btn5: "5 ",
                btn6: "6 ",
                btn7: "7 ",
                btn8: "8 ",
                btn9: "9 ",
                btn0: "0 ",
                btnBS: "Backspace. Press enter to erase 1 character.",
                btnAT: "at sign",
                btnDT: "dot",
                currentInputValue: 'you have entered <say-as interpret-as="characters">{0}</say-as>',
                UP: "UP",
                DOWN: "DOWN",
                ButtonYes: "Yes",
                ButtonNo: "No",
                ButtonOk: "Ok",
                ButtonRetry: "Retry",
                ButtonAccept: "Accept",
                ButtonDecline: "Decline",
                NavQuit: "Quit Application",
                NavBack: "Back to previous step",
                NavSkip: "Skip",
                NavNext: "Next",
                NavSelectLanguage: "Select Language",
                NavConfirm: "Confirm",
                NavContinue: "Continue",
                NavDone: "Done",
                EndOfHelp: "end of help",
                PlusInfant: "Plus infant",
                DOB: "Date of Birth ",
                FirstName: "First name",
                LastName: "Last name",
                FlightNumber: "flight number",
                Selected: " selected ",
                UnSelected: " not selected ",
                ScanBoardingPass: "Scan your boarding pass",
                PlaceBagOnBelt: "Place your bag on the belt",
                AgentHelp: "Please see an agent for additional help.",
                Barcode_Reader: "The Barcode scanner is located under the screen monitor. Scan your boarding pass or bar code face {0}",
                Card_Reader: "This is a sample message for Card Reader Help. ",
                Passport_Reader: "This is a sample message for Passport reader help. ",
                BagTag_Printer: "This is a sample message for Bag Tag Printer help. ",
                Aea_BagDrop: "This is a sample message for AEA Bag drop help. ",
                Cuss_Accessibility_keypad: "This is a sample message for Accessibility keypad help. ",
                Application: "Welcome to {0} Bag Drop Kiosk. This self-service kiosk will guide you though the bag drop process. You will need to interact with various hardware devices that are part of this kiosk to complete the bag drop process. The headset plug is part of a navigation keypad that facilitates your interaction with the application.  Press the square button beside the headset plug to cycle through different volume levels.  There are five keys in a diamond group beneath the headset plug. The flat square key in the middle of the diamond is the Enter key. The other four keys are up, down, previous and next.  Press and hold the Enter key for two seconds to select help. Above the navigation keypad is a touchscreen.  To your {1} is a conveyor with built-in weigh scale for your baggage. The top of the conveyor is 0 point 2 meters or eight inches above the floor.   The conveyor area is monitored.  Its motion will stop when you reach in.  As you progress through the bag drop process, the application will provide further instructions on what to do and how to use the kiosk components. ",
                SelectLanguage: "Press up until you hear {0} and press Enter to switch languages. ",
                NavKeypadHelp: "This kiosk has a navigation keypad to control the application. Press down key for further instructions",
                NotSupportAccessibility: "Accessibility is not supported at this time",
                AccessibilityEnabled: "Accessibility enabled",
                AccessibilityDisabled: "Accessibility disabled",
                TranslationUnavailable: "Language translation unavailable for textId ",
                StartApp: "Press enter to start application",
                TimeoutPopupDescription: "Current screen is about to expire, Do you need more time? Please use up and down key to confirm your action.",
                TimeoutPopupYes: "Yes, Press enter to return to the previous step",
                TimeoutPopupNo: "No, Press enter to end current transaction",
                ExitPopupDescription: "\"You have chosen to cancel your transaction. Are you sure? Please use up and down key ' + 'to confirm your action.\"",
                ExitPopupYes: "Yes, Press enter to end current transaction",
                ExitPopupNo: "No, Press enter to return to previous step",
                LanguageSwitchPopupTitle: "Please select your language",
                OneDynamicText: "{0}",
                TwoDynamicText: "{0}, {1}",
                ThreeDynamicText: "{0}, {1}, {2}",
                WelcomeScreenPrompt: "Place your heaviest bag on the conveyor. Ensure there is a bag tag attached to your luggage.  The conveyor is to your {0}.  Its top surface is 0 point 2 meters or eight inches above the floor.  Place the largest side down with no wheels contacting the conveyor. Step back from the conveyor once the bag is placed.",
                WelcomeScreenAllPrompt: "Use one of the following options to process your bag. {0} or {1}. To scan your boarding pass - Please place your boarding pass barcode face {2} under the scanner. You can use your paper boarding pass or the barcode on your mobile phone. Leave the barcode there until you hear the next prompt. Press the Help key for information on the barcode reader location.",
                WelcomeScreenBPPrompt: "Please place your boarding pass barcode face {0} under the scanner. You can use your paper boarding pass or the barcode on your mobile phone. Leave the barcode there until you hear the next prompt. Press the Help key for information on the barcode reader location.",
                WelcomeScreenBTPrompt: "Please place your bag flat down and horizontally on the bag drop belt. Ensure the bag tag is placed on top of the bag and not hanging off the bag drop belt. If your bag has wheels, make sure the wheels are facing up. Then stand clear of belt.",
                WelcomeScreenDescription: "This is a sample of Welcome screen description",
                PassengerSelectionScreenPrompt: "Please select the passengers who are ready to drop off their bags now. Press down key to start",
                NavigateSelectPassenger: "{0} is {1}. Press the enter key to {2} this passenger. Press the down key to select another passenger or go to the Next button and press enter to go to the next page.",
                SelectedAndDisabledPassenger: "{0}, is already selected. Press the down key to select another passenger or go to the Next button and press enter to go to the next page.",
                SelectAllPassengers: "Press enter to select all passengers",
                SelectedAllPassengers: "All checked-in passengers have been selected- {0}. Press down key to go to the Next button and press enter to go to the next page. ",
                PassengerSelectionScreenDescription: '"You will be unable to select passengers who have not yet checked in. You may Press the Select All Passengers button to select all passengers. You may also select individual passengers by pressing the down key to go to the passenger\'s name then press the enter key to select the passenger. After selecting passengers, press the down key to go to the Next button and press enter to go to the next page. "',
                ScanBoardingPassScreenPrompt: "Scan the boarding pass of all passengers on your reservation who wish to drop off their bags now. Please place each boarding pass barcode face {0} under the scanner. You can use their paper boarding pass or the barcode on their mobile devices. Leave the boarding pass in the scanner until you hear a beep then scan the next boarding pass until you are done scanning all boarding passes. Press the Help key for information on the barcode reader location. Navigate to the Next button and press enter to go to the next page.",
                PassengerAlreadyScannedBP: "[TBD] {0} boarding pass has been scanned. Press down key to go to the Next button and press enter to go to the next page",
                ConfirmTotalWeightTitle: "To continue, please confirm that the total weight of all your bags is less than the maximum pool limit of {0} kg. You press the left key for No and the right key for Yes",
                ConfirmTotalWeightYesBtn: "Yes, press enter to confirm that the total weight of all your bags is less than the maximum pool limit allowed. This will allow you continue processing your bags.",
                ConfirmTotalWeightNoBtn: "No, press enter to confirm that the total weight of all your bags is greater than the maximum pool limit allowed. This will cancel your transaction.",
                TakePhotoInstruction: "{0}, Instructions. The camera is located above the monitor. Take off your glasses and hat, Open your eyes and close your mouth. Face front, and please wait.",
                TakePhotoInstructionError: "{0}, Your photo does not match your ID photo, please take off your glasses and hat, open your eyes and close your mouth, face front. You may press the down key to try again.",
                BagEntryScreenPrompt: '"Please select the number of bag tags to be printed for each passenger. For this trip you currently have a total of {0} bag tags. You may add or remove individual passengers bag tags by pressing the up or down key to go to each passenger\'s name. Note that the number of bags declared at check-in is already automatically selected for each passenger. "',
                BagEntryNavigatePassenger: '"{0}, is selected and has {1} bags. Press left to navigate to the minus button to decrease the number of bag tags for this passenger or press the right to navigate to the plus button to increase the number of bag tags. You may press the down key to move to the next passenger or navigate to the next screen.',
                BagEntryTotalBagTags: "{0} Bag tags will be printed for this trip.",
                BagEntryScreenHeadOfPoolPrompt: "Please select the number of bag tags to be printed for all passengers on this reservation. For this trip you currently have a total of {0} bag tags.  You may change this  by pressing the minus or plus button. You will not be able to add more bags than are allowed for your reservation. You may press the down key to start. ",
                BagEntryNavigateHeadOfPool: "{0} bag tags. Press left key to decrease the number of bag tags or press right key to increase the number of bag tags.",
                BagEntryNavigateHeadOfPoolInc: "{0} bag tags. Press right key to increase the number of bag tags.",
                BagEntryNavigateHeadOfPoolDec: "{0} bag tags. Press left key to decrease the number of bag tags",
                BagEntryScreenDescription: "This is a sample of bag entry screen description",
                PrintBagTagsScreenPrompt: "Please wait while your bag tags are printing. Now printing {0} or {1} bag tags. Press help for instructions on how to place the bag tags on your bags.",
                PutBagOnBeltScreenPrompt: "{0} for {1}. Place your next bag on the conveyor then step away. Ensure there is a bag tag attached to your luggage. Place the largest side down with no wheels contacting the conveyor.",
                BagStatusActivated: "Bag tag number {0} is activated",
                BagStatusNotActivated: "Bag tag number {0} is not activated",
                BagProcessingScreenPrompt: "Your bag is being analyzed. Please wait. Your bag is being dispatched.",
                PrintHeavytagsScreenPrompt: "{0}, a heavy label is being printed for your bag. Please take the label from the bag tag printer and attached it on your bag facing up. Then stand clear of the belt and navigate to the done button and press enter.",
                PutNextBagOnBelt: "[TBD] (Add sound or indication that previous bag has been dispatched before this speech begins) {0} of {1} bags has been accepted. Now place the next bag on the belt. If you do not have any more bags, navigate to the No more bags button and press enter.",
                NoMoreBags: "No more bags is selected. Press enter to go to the next page.",
                ClaimReceiptPrintingScreenPrompt: "[TBD] Please wait while your bag claim receipt is being printed. When you hear a beep, take your claim receipt. (Add a sound when printing is complete.)",
                HelpBardeLocation: "The Barcode scanner is located {0} under the screen monitor. Scan your boarding pass or bar code face {1}",
                HelpBeltLocation: "[TBD] Belt (i.e. belt location)",
                GenericErrorsScreenPrompt: " Attention. {0}, {1}",
                FatalErrorsMessage: " {0}, Please see an agent for assistance.",
                ClosingRemarksScreenPrompt: "Thank you. Please go to the security gate. Your gate number is {0}, time at gate is {1}",
                EmailInput: "Your email address is {0}. Please press enter to edit. Otherwise press down key to continue.",
                EmailInputEmpty: "Please press enter to add email address",
                PaymentCardSwipeTitlePrompt: "Please insert your credit card. We will request {0} from your card issuer. We accept the following cards: American Express, Master Card and Visa. Press the Help key for information on the card reader. Press the down key to Quit.",
                HelpPaymentCard: "Insert your credit card with the embossed side facing up.  The leading edge should be the narrow side closest to the start of your embossed credit card number.    Insert card into the reader until you have hit a stop.  Hold the card in the inserted position for 2 seconds then slide the card out of the reader completely.",
                OverweightPaymentPrompt: "Overweight Bag Charges - Overweight Bag Fee : {0}, Baggage Allowance : {1}, Total Bag Weight : {2}, press the down key to go to the Continue or Quit button.",
                ContinueButtonPrompt: "Continue. Press enter to continue to next screen.",
                EmailButtonPrompt: "Email. Press enter to go to the get email screen.",
                SkipButtonPrompt: "Skip. Press enter to skip this and proceed to the next screen.",
                ConfirmButtonPrompt: "Continue. Press enter to confirm your email address",
                EnterEmailAddressPrompt: "The current email address is {0}. Press enter to modify this email address.",
                DisplayPaymentReceiptPrompt: "Your payment was successful. Amount Paid {0}. Paper receipt will not be printed. Press the down key to select Email button to email yourself the payment receipt or to select Continue button to go to the next screen.",
                GetContactEmailPrompt: "Please provide your email address. Your payment receipt will be emailed to this address. Please use up and down key to confirm your action.",
                PleaseRemoveCard: "Please remove your card",
                CardReadError: "Your card could not be read. Touch OK to try again. "
            })
              , Ye = {
                en: "English",
                ru: "русский",
                pt: "Português",
                fr: "Français",
                ar: "العربية",
                sw: "Kiswahili",
                de: "Deutsch",
                zh: "中文",
                sv: "Svenska",
                el: "Eλληνικά",
                nl: "Nederlands",
                tr: "Türkçe",
                it: "Italiano",
                fi: "Suomi",
                ur: "اردو",
                es: "Español",
                ja: "日本語",
                ko: "한국어",
                "zh-Hant": "繁體中文",
                ButtonYes: "",
                ButtonNo: "",
                NavQuit: "Quitter l’application",
                NavBack: "Retourner à l’étape précédente",
                NavSkip: "Omettre",
                NavNext: "",
                NavSelectLanguage: "Sélectionner une langue",
                NavConfirm: "Confirmer",
                NavContinue: "Continuer",
                NavDone: "",
                EndOfHelp: "fin de l'aide",
                PlusInfant: "",
                DOB: "Date de naissance",
                FirstName: "",
                LastName: "",
                FlightNumber: "",
                Selected: "",
                UnSelected: "",
                ScanBoardingPass: "",
                PlaceBagOnBelt: "",
                AgentHelp: "",
                Barcode_Reader: "",
                Card_Reader: "",
                Passport_Reader: "",
                BagTag_Printer: "",
                Aea_BagDrop: "",
                Cuss_Accessibility_keypad: "",
                Application: "Bienvenue à la borne d'enregistrement WESTJET.",
                SelectLanguage: "",
                NavKeypadHelp: "",
                NotSupportAccess: "",
                StartApp: "",
                TimeoutPopupDescription: "",
                TimeoutPopupYes: "Oui, appuyez sur Entrée pour revenir à l’étape précédente",
                TimeoutPopupNo: "Non, appuyez sur Entrée pour mettre fin à la transaction en cours",
                ExitPopupDescription: "Vous avez choisi d’annuler votre transaction. Êtes-vous certain? Cliquez sur Oui ou Non pour poursuivre.",
                ExitPopupYes: "Oui, appuyez sur Entrée pour mettre fin à la transaction en cours",
                ExitPopupNo: "Non, appuyez sur Entrée pour revenir à l’étape précédente",
                LanguageSwitchPopupTitle: "Veuillez sélectionner votre langue préférée. Vous pouvez choisir l’une de deux langues, l’anglais ou le français. Appuyez sur la flèche vers le bas pour commencer, puis utilisez les flèches pour faire une sélection et enfin appuyez sur Entrée pour confirmer.",
                OneDynamicText: "",
                TwoDynamicText: "",
                WelcomeScreenAllPrompt: "",
                WelcomeScreenBPPrompt: "",
                WelcomeScreenBTPrompt: "",
                WelcomeScreenDescription: "",
                PassengerSelectionScreenPrompt: "",
                NavigateSelectPassenger: "",
                SelectAllPassengers: "Appuyez sur Entrée pour sélectionner tous les invités",
                SelectedAllPassengers: "Tous les invités ont été sélectionnés. Appuyez sur la flèche vers le bas pour continuer",
                PassengerSelectionScreenDescription: "",
                ScanBoardingPassScreenPrompt: "",
                PassengerAlreadyScannedBP: "",
                ConfirmTotalWeightTitle: "",
                ConfirmTotalWeightYesBtn: "",
                ConfirmTotalWeightNoBtn: "",
                BagEntryScreenPrompt: "",
                BagEntryNavigatePassenger: "",
                BagEntryTotalBagTags: "",
                BagEntryScreenHeadOfPoolPrompt: "",
                BagEntryNavigateHeadOfPool: "",
                BagEntryNavigateHeadOfPoolInc: "",
                BagEntryNavigateHeadOfPoolDec: "",
                BagEntryScreenDescription: "",
                PrintBagTagsScreenPrompt: "",
                PutBagOnBeltScreenPrompt: "",
                BagProcessingScreenPrompt: "",
                PrintHeavytagsScreenPrompt: "",
                PutNextBagOnBelt: "",
                NoMoreBags: "",
                ClaimReceiptPrintingScreenPrompt: "",
                HelpBardeLocation: "",
                HelpBeltLocation: "",
                GenericErrorsScreenPrompt: "",
                FatalErrorsMessage: "",
                ClosingRemarksScreenPrompt: ""
            };
            function ze(e) {
                return null == e || "" === e || "object" == typeof e && 0 === Object.keys(e).length || Array.isArray(e) && 0 === e.length
            }
            function Je(e, t) {
                var n = void 0 === e ? "" : e;
                if (t && t.length > 0)
                    for (var i = 0; i < t.length; i++)
                        n = n.replace("{" + i + "}", t[i]);
                return n
            }
            function Qe(e, t) {
                var n = null;
                return t && t.sequence && t.sequence.forEach((function(t) {
                    t.subSequence && t.id && t.id === e && (n = t.subSequence)
                }
                )),
                n
            }
            var Ze = function() {
                function t(e, n, i, s) {
                    r(this, t),
                    this.accessibility = e,
                    this.devMgr = n,
                    this.history = i && i.history,
                    this.firstScreen = i && i.firstScreen,
                    this.locale = i && i.locale || "en",
                    this.deviceInfo = i && i.deviceInfo,
                    this.translations = i && i.translations || {
                        en: We,
                        fr: Ye
                    },
                    this.languages = s ? s.languages || s.LanguagesDictionary : [],
                    this.accFocus = s ? s.accFocus || s.accessibility && s.accessibility.outlineOn : ":focus { outline: red solid 5px }",
                    this.isCUSSRequired = s && s.isCUSSRequired,
                    this.theme = s && "default" === s.theme ? "EMBROSS" : s.theme,
                    this.disablePlatformHelp = s && s.disablePlatformHelp,
                    this.barcodeScanFace = s && s.barcodeScanFace,
                    this.passportScanFace = s && s.passportScanFace,
                    this.paymentCardDirection = s && s.paymentCardDirection,
                    this.accInfo = null,
                    this.isKeypadSwitchOn = !1,
                    this.accessibility.OnDeviceEvent = this.accCallback.bind(this),
                    this.handleStatusChanged = this.handleStatusChanged.bind(this),
                    this.handleKeyPress = this.handleKeyPress.bind(this),
                    this.handlePageLoaded = this.handlePageLoaded.bind(this),
                    this.handlePopup = this.handlePopup.bind(this),
                    this.handleLanguageChanged = this.handleLanguageChanged.bind(this),
                    this.buildHelpGroup = this.buildHelpGroup.bind(this),
                    this.setFocus = this.setFocus.bind(this),
                    this.getLanguageDef = this.getLanguageDef.bind(this),
                    this.setCurrentAIndex = this.setCurrentAIndex.bind(this),
                    this.handleCountEvent = this.handleCountEvent.bind(this),
                    this.handleNavigateToNext = this.handleNavigateToNext.bind(this),
                    this.getSequenceSpeechText = this.getSequenceSpeechText.bind(this),
                    this.moveToSubgroup = this.moveToSubgroup.bind(this),
                    this.addHelp = this.addHelp.bind(this),
                    this.getDeviceHelp = this.getDeviceHelp.bind(this),
                    this.getCurrentSequence = this.getCurrentSequence.bind(this),
                    this.playAccessibilityNotSupported = this.playAccessibilityNotSupported.bind(this),
                    this.getScrollGroupIndex = this.getScrollGroupIndex.bind(this),
                    this.readButtonText = this.readButtonText.bind(this),
                    this.languageDef = this.getLanguageDef(this.locale),
                    this.firstLanguage = this.languages.length > 0 ? this.getLanguageDef(this.languages[0].id) : this.languageDef,
                    this.secondLanguage = this.languages.length > 1 ? this.getLanguageDef(this.languages[1].id) : this.firstLanguage,
                    this.currentPath = "",
                    this.accessibleGroup = [],
                    this.currentGroup = [],
                    this.currentAIndex = -1,
                    this.groupArray = [],
                    this.helpArray = [],
                    this.numberOfHelpPressed = -1,
                    this.currentHelp = "",
                    this.input = {},
                    this.inputElement = null,
                    this.parentElement = null,
                    this.handler = qe,
                    this.keypadRow = -1,
                    this.keypadCol = -1,
                    this.subListIndex = 0,
                    this.checkboxIndex = 0,
                    this.prevPath = "",
                    this.scrollDirection = 0,
                    this.scrollClicked = !1,
                    this.playedInitialMessage = !1,
                    this.initialMessageInPlaying = !1,
                    this.isHelpReady = !1,
                    this.scrollGroupIndex = 0,
                    this.scrollGroupList = []
                }
                return o(t, [{
                    key: "accCallback",
                    value: function(e) {
                        switch (this.devMgr.dmLog(l.LOG_EXT_TRACE, "AccManager accCallback() event: " + JSON.stringify(e)),
                        this.languageDef = this.getLanguageDef(this.locale),
                        document.body.focus(),
                        e.key) {
                        case "enabled":
                            this.handleStatusChanged(e.value);
                            break;
                        case Me:
                            this.handleKeyPress(e.value);
                            break;
                        case Ge:
                            this.handlePageLoaded(e.value);
                            break;
                        case "POPUP_SHOW":
                            this.handlePopup(!0, e.value);
                            break;
                        case "POPUP_HIDE":
                            this.handlePopup(!1, e.value);
                            break;
                        case "LANGUAGE_CHANGED":
                            this.handleLanguageChanged(e.value);
                            break;
                        case "play":
                            this.devMgr.dmLog(l.LOG_EXT_TRACE, "AccManager accCallback() paly : ", e.value);
                            break;
                        case "language":
                            this.devMgr.dmLog(l.LOG_EXT_TRACE, "AccManager accCallback() language : ", e.value),
                            this.languageDef = this.getLanguageDef(e.value)
                        }
                    }
                }, {
                    key: "handleStatusChanged",
                    value: function(e) {
                        if (this.translations[this.locale]) {
                            if (this.accessibility.enabled = e,
                            this.devMgr.dmLog(l.LOG_EXT_TRACE, "AccManager handleCallback() accessibility.enabled is set to : " + e),
                            this.groupArray = [],
                            ":focus" === document.styleSheets[0].cssRules[0].selectorText && document.styleSheets[0].deleteRule(0),
                            this.accessibility.enabled)
                                this.devMgr.dmLog(l.LOG_EXT_TRACE, "AccManager handleCallback() enabled set outline"),
                                document.styleSheets[0].insertRule(this.accFocus, 0),
                                document.body.focus(),
                                this.currentGroup = this.accInfo.sequenceDef,
                                this.currentAIndex = -1,
                                this.initialMessage = this.buildInitialMessage(),
                                this.devMgr.dmLog(l.LOG_EXT_TRACE, "initialMessage:" + this.initialMessage),
                                this.accessibility.play(this.initialMessage),
                                this.playedInitialMessage = !0,
                                this.initialMessageInPlaying = !0;
                            else if (":focus" === document.styleSheets[0].cssRules[0].selectorText && document.styleSheets[0].deleteRule(0),
                            document.styleSheets[0].insertRule(":focus { outline: none; }", 0),
                            this.handler = qe,
                            !this.isCUSSRequired) {
                                var t = this.getLanguageText(this.languageDef, "AccessibilityDisabled", !1);
                                this.accessibility.play(t),
                                this.currentAIndex = -1
                            }
                        } else
                            this.accessibility.play("Accessibility is not supported for current language")
                    }
                }, {
                    key: "handleKeyPress",
                    value: function(t) {
                        if (this.handler !== je) {
                            var n = null
                              , i = this.helpArray ? this.helpArray.length : 0;
                            switch (t) {
                            case Pe:
                                if (this.devMgr.dmLog(l.LOG_EXT_TRACE, "AccManager handleKeyPress() key pressed: PREVIOUS"),
                                this.currentGroup && this.currentGroup.enableScroll)
                                    return this.currentAIndex = this.getScrollGroupIndex(this.currentGroup.sequence, "DECREASE", 1),
                                    void this.setFocus();
                                if (this.currentAIndex > 0 && this.currentGroup.sequence[this.currentAIndex].isCounter && this.handleCountEvent(Pe),
                                this.currentGroup.type === Xe)
                                    return;
                                if (this.groupArray.length > 0) {
                                    var s = this.groupArray.pop();
                                    this.currentGroup = s.group,
                                    this.currentAIndex = s.index,
                                    this.setFocus()
                                }
                                break;
                            case De:
                                if (this.devMgr.dmLog(l.LOG_EXT_TRACE, "AccManager handleKeyPress() key pressed: NEXT"),
                                this.currentGroup && this.currentGroup.enableScroll)
                                    return this.currentAIndex = this.getScrollGroupIndex(this.currentGroup.sequence, "INCREASE", 1),
                                    void this.setFocus();
                                if (this.currentAIndex > 0 && this.currentGroup.sequence[this.currentAIndex].isCounter)
                                    return void this.handleCountEvent(De);
                                if (ze(this.currentGroup.nextKeyNavId))
                                    return;
                                this.handleNavigateToNext();
                                break;
                            case Ne:
                                this.devMgr.dmLog(l.LOG_EXT_TRACE, "AccManager handleKeyPress() key pressed: UP"),
                                this.setCurrentAIndex(Ne),
                                this.setFocus();
                                break;
                            case we:
                                this.devMgr.dmLog(l.LOG_EXT_TRACE, "AccManager handleKeyPress() key pressed: DOWN"),
                                this.setCurrentAIndex(we),
                                this.scrollDirection = 1,
                                this.setFocus();
                                break;
                            case Be:
                                if (this.devMgr.dmLog(l.LOG_EXT_TRACE, "AccManager handleKeyPress() key pressed: ENTER"),
                                ze(this.currentGroup))
                                    return;
                                var r = this.currentGroup.sequence[this.currentAIndex];
                                if (ze(r))
                                    return;
                                if (r.buttonId)
                                    if (n = document.getElementById(r.buttonId),
                                    r.subSequence)
                                        n && (n.click(),
                                        this.scrollDirection = 0,
                                        this.moveToSubgroup(r));
                                    else if (r.exitOnClick) {
                                        if (n && (n.click(),
                                        this.groupArray.length > 0)) {
                                            var a = this.groupArray.pop();
                                            this.currentGroup = a.group,
                                            this.currentAIndex = r.stayOnExit ? a.index : a.index + 1,
                                            this.setFocus()
                                        }
                                    } else
                                        r.nextNavOnClick ? n && (n.click(),
                                        this.handleNavigateToNext()) : r.gotoOnClick > -1 ? (n.click(),
                                        this.currentAIndex = r.gotoOnClick) : r.resetIndexOnClick ? (n.click(),
                                        this.currentAIndex = 0) : n && (n.focus(),
                                        this.languages.length < 3 && "langBtn" === n.id && ("en" === this.locale ? r.language = this.languages[1].id : r.language = this.languages[0].id),
                                        this.languageDef = this.getLanguageDef(r.language),
                                        n.click(),
                                        this.currentGroup.type === je ? this.inputElement.value.length < this.input.maxLength && this.accessibility.play(this.getSequenceSpeechText(r, this.currentGroup.type)) : this.currentGroup.type === Ve && this.accessibility.play(this.getSequenceSpeechText(r, this.currentGroup.type)));
                                else if (r.inputId)
                                    this.keypadCol = 0,
                                    this.keypadRow = 0,
                                    this.input = r,
                                    this.inputElement = document.getElementById(r.id),
                                    console.log(this.input, this.inputElement),
                                    this.moveToSubgroup(r);
                                else if (document.getElementById(r.id)) {
                                    (n = document.getElementById(r.id)).click(),
                                    this.currentGroup = this.getCurrentSequence(this.accessibleGroup);
                                    var o = this.getSequenceSpeechText(r);
                                    this.accessibility.play(o),
                                    this.currentHelp = o
                                }
                                break;
                            case "NAVHELP":
                                this.devMgr.dmLog(l.LOG_EXT_TRACE, "AccManager handleCallback() key pressed: HELP"),
                                -1 === this.numberOfHelpPressed ? this.currentHelp && "" !== this.currentHelp ? this.accessibility.play(this.currentHelp) : (this.numberOfHelpPressed++,
                                this.accessibility.play(this.helpArray[this.numberOfHelpPressed])) : i > 0 && this.numberOfHelpPressed < i && this.accessibility.play(this.helpArray[this.numberOfHelpPressed]),
                                this.numberOfHelpPressed < i ? this.numberOfHelpPressed++ : (this.accessibility.play(this.getLanguageText(this.languageDef, "EndOfHelp")),
                                this.numberOfHelpPressed = -1);
                                break;
                            default:
                                this.devMgr.dmLog(l.LOG_EXT_TRACE, "AccManager handleCallback() key pressed, key: " + e.value + " is not handled.")
                            }
                        } else
                            this.handleKeypadEvent(t)
                    }
                }, {
                    key: "handlePopup",
                    value: function(e, t) {
                        if (this.devMgr.dmLog(l.LOG_EXT_TRACE, "AccManager accCallback() handelPopup : ", t),
                        e) {
                            console.log("ACC_POPUPS.POPUP_SHOW: ", t);
                            var n = this.currentAIndex > -1 ? this.currentAIndex : 0;
                            this.groupArray.push({
                                id: this.currentGroup.sequence[n].id,
                                group: this.currentGroup,
                                index: this.currentAIndex
                            }),
                            this.currentGroup = t,
                            this.currentAIndex = 0,
                            this.handler = qe,
                            this.setFocus()
                        } else if (console.log("ACC_POPUPS.POPUP_HIDE: ", t),
                        this.groupArray.length > 0) {
                            var i = this.groupArray.pop();
                            i && (this.currentGroup = i.group,
                            void 0 === t.keepPrevIndex ? this.currentAIndex = 0 : this.currentAIndex = i.index),
                            t && t.disableFocus ? console.log("this.setFocus() is disabled...") : "QUIT" === t.action && "YES" === t.response ? console.log("action is QUIT. this.setFocus() is disabled...") : "UPDATE" === t.action ? console.log("action is UPDATE. this.setFocus() is disabled...") : this.setFocus()
                        }
                    }
                }, {
                    key: "handleLanguageChanged",
                    value: function(e) {
                        this.devMgr.dmLog("AccManager accCallback() language changed : ", e)
                    }
                }, {
                    key: "handlePageLoaded",
                    value: function(e) {
                        this.devMgr.dmLog("AccManager handleCallback() accessibility page loaded : ", e),
                        this.getSequence(e)
                    }
                }, {
                    key: "setCurrentAIndex",
                    value: function(e) {
                        this.devMgr.dmLog(l.LOG_EXT_TRACE, "setCurrentAIndex() this.currentGroup: " + JSON.stringify(this.currentGroup)),
                        this.currentGroup.sequence ? e === we ? this.currentAIndex < this.currentGroup.sequence.length - 1 ? this.currentAIndex++ : this.currentAIndex = 0 : this.currentAIndex > 0 ? this.currentAIndex-- : this.currentAIndex = this.currentGroup.sequence.length - 1 : this.currentAIndex = -1
                    }
                }, {
                    key: "buildAccessibilityGroup",
                    value: function(e, t) {
                        if (this.translations[this.locale]) {
                            var n, i = this.history.location;
                            if (e && e.pathName && e.pathName.toLowerCase() !== ((n = i.pathname.split("/")).length > 2 ? "" === n[2] ? "OutOfService" : n[2] : "" === n[1] ? "OutOfService" : n[1]).toLowerCase())
                                this.accInfo = null;
                            else if (ze(e))
                                return void this.devMgr.dmLog(l.LOG_EXT_TRACE, "(" + i.pathname + ") pathName in accDef is not defined for accessibility");
                            if (e && e.isLangRequired)
                                if (this.languages.length < 3) {
                                    var s = t === this.languages[0].id ? this.languages[1].id : this.languages[0].id;
                                    e.sequenceDef.sequence.push({
                                        id: "langBtn",
                                        textId: s,
                                        buttonId: "langBtn",
                                        language: s
                                    })
                                } else
                                    e.langBtnText ? e.sequenceDef.sequence.push({
                                        id: "langBtn",
                                        text: e.langBtnText,
                                        buttonId: "langBtn"
                                    }) : e.sequenceDef.sequence.push({
                                        id: "langBtn",
                                        textId: "NavSelectLanguage",
                                        buttonId: "langBtn"
                                    });
                            e && e.isQuitRequired && (e.quitBtnText ? e.sequenceDef.sequence.push({
                                id: "quitBtn",
                                text: e.quitBtnText,
                                buttonId: "quitBtn"
                            }) : e.sequenceDef.sequence.push({
                                id: "quitBtn",
                                textId: "NavQuit",
                                buttonId: "quitBtn"
                            })),
                            this.accInfo = e,
                            this.accessibility.enabled && (this.devMgr.dmLog(l.LOG_TRACE, "buildAccessibilityGroup() called { key: ".concat(Ge, ", value: ").concat(JSON.stringify(e), "}")),
                            this.accessibility.DeviceEvent = {
                                key: Ge,
                                value: e
                            })
                        }
                    }
                }, {
                    key: "buildPopupGroup",
                    value: function(e, t) {
                        var n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                        if (this.devMgr.dmLog(l.LOG_TRACE, "locale: ".concat(this.locale, ", accDef: ").concat(JSON.stringify(t), ", accInfo: ").concat(JSON.stringify(this.accInfo))),
                        e)
                            t.sequenceDef && t.sequenceDef.enableScroll && (this.scrollGroupList = t.sequenceDef.sequence.map((function(e) {
                                return e.scrollGroupId
                            }
                            )).filter((function(e, t, n) {
                                return n.indexOf(e) == t
                            }
                            ))),
                            this.accInfo = Object.assign({
                                savedGroup: this.accInfo
                            }, t),
                            this.accessibility.enabled && (this.accessibility.DeviceEvent = {
                                key: He,
                                value: t.sequenceDef
                            });
                        else {
                            if (n)
                                return;
                            this.accInfo = this.accInfo.savedGroup,
                            this.accessibility.enabled && (this.accessibility.DeviceEvent = {
                                key: Ue,
                                value: t || ""
                            })
                        }
                    }
                }, {
                    key: "playAccessibilityNotSupported",
                    value: function(e) {
                        this.accessibility.enabled && (e ? (this.devMgr.dmLog(l.LOG_EXT_TRACE, e),
                        this.accessibility.play(e)) : (this.devMgr.dmLog(l.LOG_EXT_TRACE, "AccManager is not supported for: " + window.location.pathname),
                        this.accessibility.play(this.getLanguageText(this.languageDef, "NotSupportAccessibility"))))
                    }
                }, {
                    key: "setFocus",
                    value: function() {
                        var e = this;
                        if (this.devMgr.dmLog(l.LOG_EXT_TRACE, "AccManager setFocus() currentIndex: " + this.currentAIndex),
                        this.devMgr.dmLog(l.LOG_EXT_TRACE, "AccManager setFocus() currentGroup: " + JSON.stringify(this.currentGroup)),
                        -1 === this.currentAIndex && ze(this.currentGroup))
                            this.playAccessibilityNotSupported();
                        else {
                            ze(this.currentGroup.sequence[this.currentAIndex]) && (this.currentAIndex = 0);
                            var t = this.currentGroup.sequence[this.currentAIndex]
                              , n = document.getElementById(t.id);
                            if (!n)
                                return this.devMgr.dmLog(l.LOG_EXT_TRACE, "AccManager setFocus() element: " + n),
                                void this.playAccessibilityNotSupported("Accessibility is not supported due to the element with item.id: ".concat(t.id, " is not defined."));
                            var i = "";
                            if (t.textId || t.text)
                                if ("BUTTON" === n.nodeName.toUpperCase() && t.buttonId)
                                    t.buttonId === this.currentGroup.nextKeyNavId ? z(200).then((function() {
                                        e.readButtonText(n, t)
                                    }
                                    )) : this.readButtonText(n, t);
                                else {
                                    if (t.bilingual) {
                                        var s = this.getLanguageDef(t.bilingual[0])
                                          , r = this.getLanguageDef(t.bilingual[1]);
                                        i = this.isCUSSRequired ? this.xmlTTSBilingual(s.languageStr, s.language[t.textId], r.languageStr, r.language[t.textId]) : [{
                                            text: this.getLanguageText(s, t.textId),
                                            languageStr: s.languageStr
                                        }, {
                                            text: this.getLanguageText(r, t.textId),
                                            languageStr: r.languageStr
                                        }]
                                    } else if (t.language) {
                                        var a = this.getLanguageDef(t.language);
                                        i = this.getLanguageText(a, t.textId)
                                    } else
                                        i = t.keypad ? this.getLanguageText(this.languageDef, [t.textId, "keyInstruction"]) : t.textParameters ? t.text ? Je(this.xmlTTSLanguage(this.languageDef.languageStr, t.text), t.textParameters) : Je(this.getLanguageText(this.languageDef, t.textId), t.textParameters) : t.text ? this.xmlTTSLanguage(this.languageDef.languageStr, t.text) : this.getLanguageText(this.languageDef, t.textId);
                                    this.devMgr.dmLog(l.LOG_EXT_TRACE, "(AccManager.js) setFocus()" + JSON.stringify(i)),
                                    this.initialMessageInPlaying = !1,
                                    this.initialMessageInPlaying ? (this.devMgr.dmLog(l.LOG_EXT_TRACE, "speechText is stopped because initial message is in playing"),
                                    this.initialMessageInPlaying = !1) : this.isCUSSRequired || !t.bilingual ? this.accessibility.play(i) : this.accessibility.playBilingual(i),
                                    this.currentHelp = i
                                }
                            else
                                console.log("Speech text is not defined for: ", t, this.currentGroup),
                                this.accessibility.play("speech text is not defined.", "en");
                            n ? n.focus() : document.activeElement.blur()
                        }
                    }
                }, {
                    key: "buildInitialMessage",
                    value: function() {
                        this.isCUSSRequired;
                        var e = this.languageDef
                          , t = null
                          , n = e.language.NavSelectLanguage
                          , i = 0;
                        e.languageStr.indexOf("en") > -1 ? (t = this.secondLanguage,
                        i = 0) : (t = this.firstLanguage,
                        i = 1);
                        var s = this.languages.length > 1
                          , r = e.language.NavKeypadHelp
                          , a = null;
                        this.deviceInfo && this.deviceInfo.Cuss_Accessibility_keypad && (a = this.deviceInfo.Cuss_Accessibility_keypad.deviceHelp),
                        this.isCUSSRequired && a && (r = Array.isArray(a.deviceDescription.speak) ? "<s>".concat(a.deviceDescription.speak[i], "</s>\n           <s>").concat(a.deviceLocation.speak[i], "</s>\n           <s>").concat(a.deviceProfile.speak[i], "</s>\n           <s>").concat(a.deviceUsage.speak[i], "</s>'") : "<s>".concat(a.deviceDescription.speak, "</s>\n           <s>").concat(a.deviceLocation.speak, "</s>\n           <s>").concat(a.deviceProfile.speak, "</s>\n           <s>").concat(a.deviceUsage.speak, "</s>'"));
                        var o = ["EMBROSS"].pop().toUpperCase()
                          , c = this.isCUSSRequired ? '<?xml version="1.0" encoding="UTF-8"?><speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.w3.org/2001/10/synthesis http://www.w3.org/TR/speech-synthesis/synthesis.xsd" xml:lang="' + e.languageStr + '"><p xml:lang="' + e.languageStr + '">' + Je(e.language.Application, [this.theme, o]) + "</p>" : Je(e.language.Application, [this.theme, o]);
                        return a && Array.isArray(a.deviceDescription.speak) ? c += this.isCUSSRequired ? '<p xml:lang="'.concat(t.languageStr, '">\n                ').concat(s ? Je(t.language.SelectLanguage, [n]) : "", '\n              </p>\n              <p xml:lang="').concat(e.languageStr, '">').concat(r, '</p>\n              <p xml:lang="').concat(t.languageStr, '">').concat(t.language.NavKeypadHelp, "</p>\n            </speak>") : "".concat(Je(t.language.SelectLanguage, [n]), "  ").concat(r, " ").concat(t.language.NavKeypadHelp) : c += this.isCUSSRequired ? '<p xml:lang="'.concat(e.languageStr, '">\n                ').concat(s ? Je(e.language.SelectLanguage, [n]) : "", ' \n              </p>\n              <p xml:lang="').concat(e.languageStr, '">').concat(r, "</p>\n            </speak>") : "".concat(s ? Je(e.language.SelectLanguage, [n]) : "", " ").concat(r),
                        console.log("msg: " + c),
                        c
                    }
                }, {
                    key: "getSequence",
                    value: function(e) {
                        e ? (this.currentPath = e.pathName,
                        this.accessibleGroup = e.sequenceDef,
                        this.numberOfHelpPressed = -1,
                        this.currentGroup = this.accessibleGroup,
                        this.devMgr.dmLog(l.LOG_EXT_TRACE, "AccManager getSequence() previous path : " + this.prevPath),
                        this.devMgr.dmLog(l.LOG_EXT_TRACE, "AccManager getSequence() path : " + this.currentPath),
                        this.devMgr.dmLog(l.LOG_EXT_TRACE, "AccManager getSequence() group : " + JSON.stringify(this.accessibleGroup)),
                        this.currentPath !== this.prevPath && (this.currentAIndex = e.startIndex,
                        this.isHelpReady = !1),
                        this.devMgr.dmLog(l.LOG_EXT_TRACE, "AccManager getSequence() currentAIndex : " + this.currentAIndex),
                        this.isHelpReady || (this.buildHelpGroup(e.pathName, this.languageDef),
                        this.accessibility.enabled && e.screenDescription && this.helpArray.unshift(this.getLanguageText(this.languageDef, e.screenDescription)),
                        this.isHelpReady = !0),
                        this.prevPath = e.pathName,
                        this.setFocus()) : this.playAccessibilityNotSupported()
                    }
                }, {
                    key: "getLanguageText",
                    value: function(e, t) {
                        var n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2]
                          , i = this.isCUSSRequired;
                        this.devMgr.dmLog(l.LOG_EXT_TRACE, "AccManager getLanguageText() textId: ".concat(t));
                        var s = "";
                        return "string" == typeof t && (t = [t]),
                        t.map((function(t) {
                            e.language[t] ? s += e.language[t] + " " : n || (s += e.language.TranslationUnavailable + ": " + t)
                        }
                        )),
                        i ? this.xmlTTSLanguage(e.languageStr, s) : s
                    }
                }, {
                    key: "getLanguageDef",
                    value: function(e) {
                        var t = this.translations[e] || this.translations.en
                          , n = this.languages.find((function(t) {
                            return t.id === e
                        }
                        ))
                          , i = {
                            language: t,
                            languageStr: n ? n.str || n.languageCode : "en-US",
                            languageText: n ? n.text : "ENGLISH"
                        };
                        return this.isCUSSRequired || (this.accessibility.languageStr = i.languageStr),
                        i
                    }
                }, {
                    key: "xmlTTSLanguage",
                    value: function(e, t) {
                        return this.devMgr.dmLog(l.LOG_EXT_TRACE, "AccManager xmlTTSLanguage() lang: " + e + " text: " + t),
                        '<?xml version="1.0" encoding="UTF-8"?><speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.w3.org/2001/10/synthesis http://www.w3.org/TR/speech-synthesis/synthesis.xsd" xml:lang="' + e + '">' + t + "</speak>"
                    }
                }, {
                    key: "xmlTTSBilingual",
                    value: function(e, t, n, i) {
                        return console.log("xmlTTSBilingual()", e, t, n, i),
                        '<?xml version="1.0" encoding="UTF-8"?><speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.w3.org/2001/10/synthesis http://www.w3.org/TR/speech-synthesis/synthesis.xsd" xml:lang="' + e + '"><p>' + t + '</p><p xml:lang="' + n + '">' + i + "</p></speak>"
                    }
                }, {
                    key: "handleCountEvent",
                    value: function(e, t) {
                        var n = "";
                        e === De ? n = t || "plusButtonId" : e === Pe && (n = t || "minusButtonId"),
                        document.getElementById(this.currentGroup.sequence[this.currentAIndex][n]).click()
                    }
                }, {
                    key: "handleKeypadEvent",
                    value: function(e) {
                        var t = ""
                          , n = this.currentGroup.sequence[this.currentAIndex].subSequence.sequence
                          , i = n[this.keypadRow].subSequence.sequence.detail;
                        console.log("handleKeypadEvent:", this.currentGroup, this.currentAIndex, e);
                        var s = !1
                          , r = null
                          , a = null;
                        switch (e.value) {
                        case Pe:
                            return this.handler = qe,
                            console.log("Back key button pressed.", r),
                            this.input || (this.input = this.currentGroup.sequence[this.currentAIndex]),
                            this.inputElement.value.length >= this.input.minLength && this.currentAIndex++,
                            void this.setFocus();
                        case De:
                            break;
                        case Ne:
                            this.keypadCol > 0 ? this.keypadCol-- : 0 === this.keypadCol && (this.keypadCol = i.length - 1,
                            this.keypadRow > 0 ? this.keypadRow-- : 0 === this.keypadRow && (this.keypadRow = n.length - 1));
                            break;
                        case we:
                            this.keypadCol < i.length - 1 ? this.keypadCol++ : this.keypadCol === i.length - 1 && (this.keypadCol = 0,
                            this.keypadRow < n.length - 1 ? this.keypadRow++ : this.keypadRow === n.length - 1 && (this.keypadRow = 0));
                            break;
                        case Be:
                            if ("abuttonAction" === (r = i[this.keypadCol]).id || e.action === Fe)
                                return this.handler = qe,
                                console.log("Exit button pressed.", r),
                                this.input || (this.input = this.currentGroup.sequence[this.currentAIndex]),
                                this.inputElement.value.length >= this.input.minLength && this.currentAIndex++,
                                void this.setFocus();
                            if ("inputSwitchAction" === r.id)
                                return (a = document.getElementById(r.id)) && a.click(),
                                this.handler = qe,
                                this.currentAIndex++,
                                void this.setFocus();
                            "abuttonSymbol" === r.id || "abuttonABC" === r.id ? (this.isKeypadSwitchOn = !0,
                            (a = document.getElementById(r.id)) && a.click()) : (a = document.getElementById(r.id)) && a.click(),
                            this.getInputValues()[this.getCurrentInputId()].length === this.getInputMaxLength()[this.getCurrentInputId()] && (s = !0,
                            this.handleKeypadEvent({
                                value: Be,
                                action: Fe
                            }))
                        }
                        s || (this.isKeypadSwitchOn && (this.keypadRow = 0,
                        this.keypadCol = 0,
                        n = this.currentGroup.sequence[this.currentAIndex].subSequence.sequence,
                        this.isKeypadSwitchOn = !1),
                        i = n[this.keypadRow].subSequence.sequence.detail,
                        this.keypadCol > i.length - 1 && (this.keypadCol = i.length - 1),
                        console.log("row:", this.keypadRow, "key:", this.keypadCol, "current keys:", i),
                        r = i[this.keypadCol],
                        (a = document.getElementById(r.id)) && (a.focus(),
                        r.type && "action" === r.type ? "inputSwitchAction" === r.id ? r.textId && (t = Je(this.getLanguageText(this.languageDef, r.textId), [a.innerText]),
                        this.accessibility.play(t)) : r.textId && (t = this.getLanguageText(this.languageDef, r.textId),
                        this.accessibility.play(t)) : r.textId && (t = e.value === Be ? Je(this.getLanguageText(this.languageDef, "currentInputValue"), [this.getInputValues()[this.getCurrentInputId()]]) : this.getLanguageText(this.languageDef, [r.textId]),
                        this.accessibility.play(t))))
                    }
                }, {
                    key: "buildHelpGroup",
                    value: function(e, t) {
                        var n = this;
                        if (this.disablePlatformHelp && this.accessibleGroup.help) {
                            var i = [];
                            this.accessibleGroup.help.map((function(e) {
                                var s = "";
                                switch (e) {
                                case "Barcode_Reader":
                                    s = t.language[n.barcodeScanFace.toUpperCase()];
                                    break;
                                case "Passport_Reader":
                                    s = t.language[n.passportScanFace.toUpperCase()];
                                    break;
                                case "Card_Reader":
                                    s = "V" === n.paymentCardDirection ? "Vertical" : "Horizontal"
                                }
                                i.push(Je(n.getLanguageText(t, e), [s]))
                            }
                            )),
                            this.accessibleGroup.help = i
                        } else
                            this.addHelp(e, this.accessibleGroup, t);
                        this.accessibleGroup.help.push(this.getLanguageText(this.languageDef, "AgentHelp")),
                        this.helpArray = this.accessibleGroup.help
                    }
                }, {
                    key: "switchLocale",
                    value: function(e) {
                        this.locale = e,
                        console.log(this.accessibility.name),
                        "KeypadSimulator" === this.accessibility.name && (this.accessibility.locale = e,
                        console.log(this.language, this.languageDef))
                    }
                }, {
                    key: "handleNavigateToNext",
                    value: function() {
                        var e = this;
                        if (this.currentGroup.type !== Xe && this.groupArray && this.groupArray.length > 0) {
                            var t = this.groupArray.pop();
                            this.currentGroup = t.group
                        }
                        this.currentAIndex = -1,
                        this.currentGroup && this.currentGroup.sequence && this.currentGroup.sequence.forEach((function(t, n) {
                            t.id === e.currentGroup.nextKeyNavId && (e.currentAIndex = n)
                        }
                        )),
                        -1 !== this.currentAIndex && (this.currentGroup.sequence[this.currentAIndex].id === this.currentGroup.nextKeyNavId ? z(200).then((function() {
                            e.setFocus()
                        }
                        )) : this.setFocus())
                    }
                }, {
                    key: "getSequenceSpeechText",
                    value: function(e, t) {
                        var n = "";
                        if (e.textId)
                            n = e.textParameters ? Je(this.getLanguageText(this.languageDef, e.textId), e.textParameters) : this.getLanguageText(this.languageDef, e.textId);
                        else if (e.text)
                            if (t === je)
                                n = Je(this.getLanguageText(this.languageDef, "KeypadPressed"), [e.text]);
                            else if (t === Ve) {
                                var i = document.getElementById(e.id);
                                n = i.attributes["aria-checked"] ? e.text : i.children[0].attributes["aria-checked"] ? "-1" === i.children[0].attributes["aria-checked"].nodeValue ? Je(this.getLanguageText(this.languageDef, "Checked"), [e.text]) : "1" === i.children[0].attributes["aria-checked"].nodeValue ? Je(this.getLanguageText(this.languageDef, "UnChecked"), [e.text]) : e.text : e.text
                            } else
                                n = Je(e.text, e.textParameters);
                        return n
                    }
                }, {
                    key: "moveToSubgroup",
                    value: function(e) {
                        this.groupArray.push({
                            id: e.id,
                            group: this.currentGroup,
                            index: this.currentAIndex
                        }),
                        this.currentGroup = e.subSequence,
                        this.currentAIndex = 0,
                        this.setFocus()
                    }
                }, {
                    key: "readButtonText",
                    value: function(e, t) {
                        var n = "";
                        if (e.attributes["aria-disabled"] && "true" === e.attributes["aria-disabled"].nodeValue) {
                            var i = e.innerText;
                            n = Je(this.getLanguageText(this.languageDef, "ButtonDisabled"), [i])
                        } else
                            n = t.textParameters ? Je(this.getLanguageText(this.languageDef, t.textId), t.textParameters) : t.language ? this.getLanguageText(this.getLanguageDef(t.language), t.textId, this.isCUSSRequired) : t.text ? this.xmlTTSLanguage(this.languageDef.languageStr, t.text) : this.getLanguageText(this.languageDef, t.textId);
                        this.accessibility.play(n),
                        this.currentHelp = n
                    }
                }, {
                    key: "addHelp",
                    value: function(e, t, n) {
                        var i = "";
                        if (t) {
                            var s = t.help ? t.help : [];
                            switch (t.help = [],
                            s.map((function(e) {
                                (i = n.language[e]) ? t.help.push(i) : t.help.push("message id ".concat(e, " is undefined"))
                            }
                            )),
                            t.help || (t.help = []),
                            e) {
                            case "Welcome":
                                "" !== (i = this.getDeviceHelp(n, "AEA_BAGDROP")) && t.help.push(i),
                                "" !== (i = this.getDeviceHelp(n, "BARCODE_READER")) && t.help.push(i);
                                break;
                            case "PutBagOnBelt":
                                "" !== (i = this.getDeviceHelp(n, "AEA_BAGDROP")) && t.help.push(i);
                                break;
                            case "scanPassport":
                            case "getTravelDoc":
                            case "getTravelDocs":
                                "" !== (i = this.getDeviceHelp(n, "PASSPORT_READER")) && t.help.push(i);
                                break;
                            case "takePhoto":
                                "" !== (i = this.getDeviceHelp(n, "FACE_TRACKING")) && t.help.push(i);
                                break;
                            case "PaymentCardSwipe":
                                "" !== (i = this.getDeviceHelp(n, "CARD_READER")) && t.help.push(i)
                            }
                            this.isCUSSRequired && (i = this.getDeviceHelp(n, "CUSS_ACCESSIBILITY_KEYPAD")),
                            "" !== i && t.help.push(i)
                        }
                    }
                }, {
                    key: "getDeviceHelp",
                    value: function(e, t) {
                        var n, i = this.languages[0], s = i.languageStr ? i.languageStr : "en-US", r = "", a = "";
                        return n = e.languageStr === i.str ? 0 : 1,
                        this.deviceInfo && this.deviceInfo[t] && (Array.isArray(this.deviceInfo[t].deviceHelp.deviceDescription.speak) ? (r = this.deviceInfo[t].deviceHelp.deviceDescription.speak[n],
                        r += this.deviceInfo[t].deviceHelp.deviceLocation.speak[n],
                        r += this.deviceInfo[t].deviceHelp.deviceProfile.speak[n],
                        r += this.deviceInfo[t].deviceHelp.deviceUsage.speak[n],
                        a = this.xmlTTSLanguage(e.languageStr, r)) : (r = this.deviceInfo[t].deviceHelp.deviceDescription.speak,
                        r += this.deviceInfo[t].deviceHelp.deviceLocation.speak,
                        r += this.deviceInfo[t].deviceHelp.deviceProfile.speak,
                        r += this.deviceInfo[t].deviceHelp.deviceUsage.speak,
                        a = this.xmlTTSLanguage(s, r))),
                        this.isCUSSRequired ? a : r
                    }
                }, {
                    key: "getCurrentSequence",
                    value: function(e) {
                        for (var t = this.groupArray.length, n = e, i = 0; i < t; i++)
                            n = Qe(this.groupArray[i].id, n);
                        return n || e
                    }
                }, {
                    key: "getCurrentInputId",
                    value: function() {
                        var e = null;
                        switch (this.currentGroup.sequence[this.currentAIndex].id) {
                        case "input1":
                        case "first":
                        default:
                            e = 0;
                            break;
                        case "input2":
                        case "second":
                            e = 1;
                            break;
                        case "input3":
                        case "third":
                            e = 2
                        }
                        return e
                    }
                }, {
                    key: "getInputMaxLength",
                    value: function() {
                        var e = [];
                        return this.currentGroup.sequence.forEach((function(t) {
                            t.maxLength && e.push(t.maxLength)
                        }
                        )),
                        e
                    }
                }, {
                    key: "getInputValues",
                    value: function() {
                        var e, t = [];
                        return this.currentGroup.sequence.forEach((function(n) {
                            n.isField && (e = document.getElementById(n.id)) && t.push(e.value)
                        }
                        )),
                        t
                    }
                }, {
                    key: "getScrollGroupIndex",
                    value: function(e, t) {
                        var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                        this.scrollGroupIndex < n && (this.scrollGroupIndex = n),
                        this.scrollGroupIndex = "INCREASE" === t ? this.scrollGroupIndex < this.scrollGroupList.length - 1 ? this.scrollGroupIndex + 1 : n : this.scrollGroupIndex > n ? this.scrollGroupIndex - 1 : this.scrollGroupList.length - 1;
                        var i = this.scrollGroupList[this.scrollGroupIndex];
                        return e.findIndex((function(e) {
                            return e.scrollGroupId && e.scrollGroupId.toUpperCase() === i
                        }
                        ))
                    }
                }]),
                t
            }()
              , $e = function() {
                function e() {
                    r(this, e),
                    this.OK = 0,
                    this.TIMEOUT = 1,
                    this.CANCELLED = 3,
                    this.SEQUENCE_ERR = 5,
                    this.JAM = 101,
                    this.MEDIA_HIGH = 102,
                    this.MEDIA_PRESENT = 103,
                    this.MEDIA_ABSENT = 104,
                    this.MEDIA_SWIPE = 105,
                    this.MEDIA_FULL = 106,
                    this.MEDIA_LOW = 107,
                    this.MEDIA_EMPTY = 108,
                    this.MEDIA_DAMAGED = 109,
                    this.MEDIA_INCOMPLETE_INSERTION = 110,
                    this.FORMAT_ERROR = 201,
                    this.DATA_PRESENT = 205,
                    this.HW_ERROR = 302,
                    this.SW_ERROR = 303,
                    this.NOT_RESPONDING = 305,
                    this.CFG_ERROR = 308
                }
                return o(e, [{
                    key: "getRCString",
                    value: function(e) {
                        switch (e) {
                        case this.OK:
                            return "OK";
                        case this.TIMEOUT:
                            return "Timed out";
                        case this.CANCELLED:
                            return "Cancelled";
                        case this.SEQUENCE_ERR:
                            return "Command sequence error";
                        case this.JAM:
                            return "Jammed";
                        case this.MEDIA_PRESENT:
                            return "media present or inserted";
                        case this.MEDIA_ABSENT:
                            return "No media present and/or removed";
                        case this.MEDIA_INCOMPLETE_INSERTION:
                            return "Incomplete insertion of media";
                        case this.FORMAT_ERROR:
                            return "Format, parameter or length error";
                        case this.HW_ERROR:
                            return "Hardware error";
                        case this.SW_ERROR:
                            return "Software error";
                        case this.NOT_RESPONDING:
                            return "Device not responding";
                        case this.CFG_ERROR:
                            return "Configuration error";
                        case this.MEDIA_LOW:
                            return "Media is low";
                        case this.MEDIA_EMPTY:
                            return "Media is empty";
                        case this.MEDIA_DAMAGED:
                            return "Media is damaged";
                        case this.DATA_PRESENT:
                            return "Data Present";
                        case this.MEDIA_HIGH:
                            return "Media High";
                        case this.MEDIA_FULL:
                            return "Media Full";
                        case this.MEDIA_SWIPE:
                            return "Media Swiped (deprecated)"
                        }
                        return ""
                    }
                }]),
                e
            }();
            function et(e, t, n, i, s, r, a) {
                try {
                    var o = e[r](a)
                      , c = o.value
                } catch (e) {
                    return void n(e)
                }
                o.done ? t(c) : Promise.resolve(c).then(i, s)
            }
            function tt(e) {
                return function() {
                    var t = this
                      , n = arguments;
                    return new Promise((function(i, s) {
                        var r = e.apply(t, n);
                        function a(e) {
                            et(r, i, s, a, o, "next", e)
                        }
                        function o(e) {
                            et(r, i, s, a, o, "throw", e)
                        }
                        a(void 0)
                    }
                    ))
                }
            }
            var nt = i(4687)
              , it = i.n(nt)
              , st = (i(6210),
            i(9669))
              , rt = i.n(st);
            function at(e, t, n, i) {
                return ot.apply(this, arguments)
            }
            function ot() {
                return (ot = tt(it().mark((function e(t, n, i, s) {
                    var r;
                    return it().wrap((function(e) {
                        for (; ; )
                            switch (e.prev = e.next) {
                            case 0:
                                return r = null,
                                W(i) && 0 !== i || (i = 6e4),
                                s ? s("fetchWithTimeout: url:[" + t + "] timeout(ms):" + i) : console.log("fetchWithTimeout: url:[" + t + "] timeout(ms):" + i),
                                e.prev = 3,
                                e.next = 6,
                                rt().post(t, n, {
                                    timeout: i
                                });
                            case 6:
                                r = e.sent,
                                e.next = 13;
                                break;
                            case 9:
                                e.prev = 9,
                                e.t0 = e.catch(3),
                                s && s(">> (FetchWithTimeout.js) Catch:" + e.t0),
                                console.log(">> (FetchWithTimeout.js) Catch:" + e.t0);
                            case 13:
                                if (!r) {
                                    e.next = 17;
                                    break
                                }
                                return e.abrupt("return", r.data);
                            case 17:
                                return e.abrupt("return", null);
                            case 18:
                            case "end":
                                return e.stop()
                            }
                    }
                    ), e, null, [[3, 9]])
                }
                )))).apply(this, arguments)
            }
            var ct = function() {
                function e(t, n, i, s, a, o) {
                    r(this, e),
                    this.dm = t,
                    this.url = null,
                    this.timeout = n,
                    this.clientType = s,
                    this.appVersion = a,
                    this.locale = i,
                    this.carrierCode = o,
                    this.interval = null,
                    this.retryInterval = 3e4,
                    this.inService = !1,
                    this.timer = null,
                    this.retries = 0,
                    this.maxRetries = 0,
                    this.started = !1,
                    this.isResponseInService = this.isResponseInServiceCB,
                    this.serverDataUpdate = null,
                    this.serverVersion = "",
                    this.serverTimeDelta = 0,
                    this.serverTimeDeltaMaxDiff = 1e3,
                    this.serverTimeDeltaMinChange = 100
                }
                return o(e, [{
                    key: "start",
                    value: function(e) {
                        if (!this.started)
                            return e ? (this.interval = 0,
                            this.inService = !0,
                            void (this.started = !0)) : void this._doRequest()
                    }
                }, {
                    key: "stop",
                    value: function() {
                        this.interval = 0
                    }
                }, {
                    key: "setInterval",
                    value: function(e) {
                        this.interval = e
                    }
                }, {
                    key: "setRetryInterval",
                    value: function(e) {
                        this.retryInterval = e
                    }
                }, {
                    key: "setUrl",
                    value: function(e) {
                        this.url = e
                    }
                }, {
                    key: "isInService",
                    value: function() {
                        return this.inService
                    }
                }, {
                    key: "_doRequest",
                    value: function() {
                        var e = this;
                        this.dm.dmLog(l.LOG_TRACE, "HB.doRequest doHeartbeat start with:[" + this.url + "]"),
                        console.log("host timeout:", this.timeout, "heartbeat interval", this.interval, "heartbeat short interval:", this.retryInterval, "");
                        var t = {
                            clientDetail: {
                                location: this.dm.appManager.location,
                                clientID: this.dm.appManager.kioskId,
                                clientTime: new Date,
                                kmClientID: this.dm.appManager.smKioskId,
                                selectedLanguage: this.locale,
                                clientType: this.clientType,
                                appVersion: this.appVersion,
                                carrierCode: this.carrierCode
                            }
                        };
                        this.dm.dmLog(l.LOG_TRACE, "ETS Heartbeat request: " + JSON.stringify(t)),
                        at(this.url, t, this.timeout, this.dm.dmLog).then((function(t) {
                            e.dm.dmLog(l.LOG_TRACE, "ETS Heartbeat response", t),
                            e.dm.dmLog(l.LOG_TRACE, "ETS response ... inService ... ... " + t.etsResponse.inService),
                            e._heartbeatSuccess(t)
                        }
                        )).catch((function(t) {
                            e.dm.dmLog(l.LOG_ALERT, "HB.doRequest Catch: " + t),
                            e._heartbeatFailed(t)
                        }
                        ))
                    }
                }, {
                    key: "onInService",
                    value: function() {
                        this.dm.dmLog(l.LOG_TRACE, "HB.onInService default onInService")
                    }
                }, {
                    key: "onOutOfService",
                    value: function() {
                        this.dm.dmLog(l.LOG_TRACE, "HB.onOutOfService default onOutOfService")
                    }
                }, {
                    key: "_heartbeatSuccess",
                    value: function(e) {
                        var t = this;
                        if (this.dm.dmLog(l.LOG_TRACE, "HB.heartbeatSuccess json: " + JSON.stringify(e)),
                        this._updateServerData(e),
                        this.isResponseInService(e)) {
                            if (this.retries = 0,
                            !this.inService) {
                                this.dm.dmLog(l.LOG_TRACE, "HB ->Going into service"),
                                this.inService = !0,
                                this.dm.appManager.sendApplicationLog(100, "CDS_HOSTSTAT,HOSTSTAT_UP");
                                try {
                                    this.onInService(e)
                                } catch (e) {
                                    this.dm.dmLog(l.LOG_ALERT, "HB -> Error in inService: " + e)
                                }
                            }
                        } else if (this.inService)
                            if (this.retries < this.maxRetries)
                                this.retries++,
                                this.dm.dmLog(l.LOG_TRACE, "HB isResponseInService() false. Number of retries left: " + (this.maxRetries - this.retries));
                            else {
                                this.dm.dmLog(l.LOG_TRACE, "HB isResponseInService() false: Going out of service"),
                                this.inService = !1,
                                this.dm.appManager.sendApplicationLog(100, "CDS_HOSTSTAT,HOSTSTAT_DOWN");
                                try {
                                    this.onOutOfService(e)
                                } catch (e) {
                                    this.dm.dmLog(l.LOG_ALERT, "HB Error in onOutOfService: " + e)
                                }
                            }
                        else
                            this.started || this.dm.appManager.sendApplicationLog(100, "CDS_HOSTSTAT,HOSTSTAT_DOWN");
                        this.interval > 0 && (this.timer = setTimeout((function() {
                            t._doRequest()
                        }
                        ), this.interval)),
                        this.started = !0,
                        this.onResponse(e)
                    }
                }, {
                    key: "_heartbeatFailed",
                    value: function(e) {
                        var t = this;
                        if (this.dm.dmLog(l.LOG_ALERT, "HB.heartbeatFailed..."),
                        this.inService)
                            if (this.retries < this.maxRetries)
                                this.retries++,
                                this.dm.dmLog(l.LOG_ALERT, "HB ETS response shows not in service. Number of retries left: " + (this.maxRetries - this.retries));
                            else {
                                this.dm.dmLog(l.LOG_ALERT, "HB ETS response shows not in service: Going out of service"),
                                this.inService = !1,
                                this.dm.appManager.sendApplicationLog(100, "CDS_HOSTSTAT,HOSTSTAT_DOWN");
                                try {
                                    this.dm.dmLog(l.LOG_ALERT, "HB call onOutOfService: " + JSON.stringify(e)),
                                    this.onOutOfService(e)
                                } catch (e) {
                                    this.dm.dmLog(l.LOG_ALERT, "HB Error in onOutOfService: " + e)
                                }
                            }
                        else
                            this.started || this.dm.appManager.sendApplicationLog(100, "CDS_HOSTSTAT,HOSTSTAT_DOWN");
                        this.retryInterval > 0 && (this.timer = setTimeout((function() {
                            t._doRequest()
                        }
                        ), this.retryInterval)),
                        this.started = !0
                    }
                }, {
                    key: "setRetries",
                    value: function(e) {
                        this.maxRetries = e
                    }
                }, {
                    key: "onResponse",
                    value: function(e) {
                        this.dm.dmLog(l.LOG_TRACE, "HB onResponse json: " + e)
                    }
                }, {
                    key: "isResponseInServiceCB",
                    value: function(e) {
                        return this.dm.dmLog(l.LOG_TRACE, "HB isResponseInServiceCB json: " + e),
                        !0
                    }
                }, {
                    key: "_updateServerData",
                    value: function(e) {
                        var t = e.etsResponse.serverDetail.etsVersion;
                        this.dm.dmLog(l.LOG_TRACE, "HB serverversion: " + t);
                        var n = e.etsResponse.serverDetail.currentDateTime;
                        this.dm.dmLog(l.LOG_TRACE, "HB currentDateTime: " + e.etsResponse.serverDetail.currentDateTime);
                        var i = 0
                          , s = !1;
                        null != n && (i = (new Date).getTime() - n),
                        this.dm.dmLog(l.LOG_TRACE, "HB serverTime delta: " + i),
                        i > this.serverTimeDeltaMaxDiff && Math.abs(this.serverTimeDelta - i) > this.serverTimeDeltaMinChange && (this.dm.dmLog(l.LOG_TRACE, "HB serverTime delta update: " + i),
                        this.serverTimeDelta = i,
                        s = !0,
                        this.dm.TSDMan && this.dm.TSDMan.updateServerDeltaTime(i)),
                        (this.serverVersion !== t || s) && (this.serverVersion = t,
                        null !== this.serverDataUpdate && this.serverDataUpdate(t, n, this.serverTimeDelta))
                    }
                }, {
                    key: "setServerTimeDeltaMaxDiff",
                    value: function(e) {
                        this.serverTimeDeltaMaxDiff = e
                    }
                }, {
                    key: "setServerTimeDeltaMinChange",
                    value: function(e) {
                        this.serverTimeDeltaMinChange = e
                    }
                }]),
                e
            }()
              , ut = function() {
                function e(t, n, i, s, a, o) {
                    var c = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
                    r(this, e),
                    this.enableAuthentication = c,
                    this.authenticationSteps = c ? P : D,
                    this.authenticationUrl = t,
                    this.heartbeatUrl = n,
                    this.deviceManager = i,
                    this.onAuthenticationCompleted = s,
                    this.onInService = a,
                    this.onOutOfService = o,
                    this.clientType = "",
                    this.appVersion = "",
                    this.locale = "",
                    this.carrierCode = "",
                    this.emptyDevices = [],
                    this.heartbeat = null,
                    this.authRetryDelay = 1e4,
                    this.deviceAvailTimeout = 3e4,
                    this.deviceUnavailTimeout = 3e4,
                    this.heartbeatAvailTimeout = 3e5,
                    this.heartbeatUnavailTimeout = 3e4,
                    this.maxInitialWait = 1e3,
                    this.heartbeatTimeout = 0,
                    this.deviceTimer = null,
                    this.deviceTimerTS = null,
                    this.deviceTimerTO = 0,
                    this.deviceTimerMaxDelta = 2e3,
                    this.startTimer = null,
                    this.heartbeatOK = !0,
                    this.devicesOK = !1,
                    this.inService = !1,
                    this.isStarted = !1,
                    this.isHBResponseInService = null,
                    this.serverDataUpdate = null,
                    this.statuses = {},
                    this.isOK = {},
                    this.checkDeviceActive = !1,
                    this.componentRC = new $e,
                    this.serverTimeDeltaMaxDiff = 1e3,
                    this.serverTimeDeltaMinChange = 100,
                    this.firstAvailDelay = 0,
                    this.logIt = null,
                    this.firstAvail = !0,
                    this.manualSwitch = !1,
                    localStorage.setItem("auth-token", null)
                }
                return o(e, [{
                    key: "setHeartbeatTimeout",
                    value: function(e) {
                        W(e) && (this.heartbeatTimeout = e)
                    }
                }, {
                    key: "start",
                    value: function(e, t, n, i, s) {
                        var r = this;
                        this.isStarted || (this.deviceManager.dmLog(l.LOG_SYSTEM, ">>>>>>>>>>>>>> Starting OOSManager <<<<<<<<<<<<"),
                        this.clientType = t,
                        this.appVersion = n,
                        this.locale = e,
                        this.carrierCode = i,
                        this.isStarted = !0,
                        this.heartbeat = new ct(this.deviceManager,this.heartbeatTimeout,e,t,n,i),
                        this.heartbeat.onOutOfService = this.checkStatus.bind(this),
                        this.heartbeat.onInService = this.checkStatus.bind(this),
                        this.heartbeat.setUrl(this.heartbeatUrl),
                        this.heartbeat.setInterval(this.heartbeatUnavailTimeout),
                        this.heartbeat.setRetryInterval(this.heartbeatUnavailTimeout),
                        this.heartbeat.setRetries(2),
                        this.heartbeat.setServerTimeDeltaMaxDiff(this.serverTimeDeltaMaxDiff),
                        this.heartbeat.setServerTimeDeltaMinChange(this.serverTimeDeltaMinChange),
                        this.logIt = this._logmsg.bind(this),
                        this.deviceManager.setOnRequiredDeviceOK(this._onRequiredDeviceOK.bind(this)),
                        this.isHBResponseInService && (this.heartbeat.isResponseInService = this.isHBResponseInService),
                        this.serverDataUpdate && (this.heartbeat.serverDataUpdate = this.serverDataUpdate),
                        this.startTimer = setInterval((function() {
                            null != r.deviceManager.appManager.kioskId && null != r.deviceManager.appManager.location ? (clearInterval(r.startTimer),
                            "" !== r.authenticationUrl ? r._authenticate() : r.heartbeat.start(s),
                            r._checkDevices()) : r.deviceManager.dmLog(l.LOG_SYSTEM, "START - waiting for kioskId and location.")
                        }
                        ), 50))
                    }
                }, {
                    key: "_buildAuthenticate",
                    value: function(e) {
                        return this.deviceManager.dmLog(l.LOG_TRACE, "buildAuthenticate"),
                        {
                            action: e,
                            clientDetail: {
                                location: this.deviceManager.appManager.location,
                                clientID: this.deviceManager.appManager.kioskId,
                                clientTime: new Date,
                                kmClientID: this.deviceManager.appManager.smKioskId,
                                selectedLanguage: this.locale,
                                clientType: this.clientType,
                                appVersion: this.appVersion,
                                carrierCode: this.carrierCode
                            },
                            key: ""
                        }
                    }
                }, {
                    key: "_authenticate",
                    value: function() {
                        var e = this;
                        this.deviceManager.dmLog(l.LOG_SYSTEM, "OOS.authenticate url:[" + this.authenticationUrl + "]"),
                        at(this.authenticationUrl, this._buildAuthenticate(this.authenticationSteps), this.heartbeatTimeout, this.logIt).then((function(t) {
                            e.deviceManager.dmLog(l.LOG_SYSTEM, "OOS.authenticate response: " + JSON.stringify(t)),
                            e.enableAuthentication || e._authSuccess(t)
                        }
                        )).catch((function(t) {
                            e.deviceManager.dmLog(l.LOG_SYSTEM, "OOS.authenticate Catch: " + t),
                            e._authFailed(t)
                        }
                        ))
                    }
                }, {
                    key: "_authSuccess",
                    value: function(e) {
                        this.deviceManager.dmLog(l.LOG_SYSTEM, "Authentication response"),
                        this.onAuthenticationCompleted(e) ? (this.deviceManager.dmLog(l.LOG_SYSTEM, "Authentication success"),
                        this.heartbeat.start()) : (this.deviceManager.dmLog(l.LOG_SYSTEM, "Authentication failed - onAuthenticationCompleted returned false - retry after: " + this.authRetryDelay),
                        this.deviceManager.appManager.unavailable(),
                        setTimeout(this._authenticate.bind(this), this.authRetryDelay))
                    }
                }, {
                    key: "_authFailed",
                    value: function(e) {
                        this.deviceManager.dmLog(l.LOG_SYSTEM, "Authentication failed: " + e + " retry after: " + this.authRetryDelay),
                        this.deviceManager.appManager.unavailable(),
                        setTimeout(this._authenticate.bind(this), this.authRetryDelay)
                    }
                }, {
                    key: "_onAuthenticationCompletedDefault",
                    value: function(e) {
                        return this.deviceManager.dmLog(l.LOG_TRACE, "OOS.onAuthenticationCompleted default json " + e),
                        !0
                    }
                }, {
                    key: "_checkDevices",
                    value: function() {
                        var e = this;
                        this.deviceManager.dmLog(l.LOG_LEVEL2, "OOS.checkDevices *****************************"),
                        !0 !== this.deviceManager.noWebsocket ? this.deviceManager.appManager.getCurrentState(G).then((function(t) {
                            var n = parseInt(t, 10);
                            if (e.deviceManager.dmLog(l.LOG_TRACE, ".OOS.checkDevices appState = " + n + " [" + j(h, n) + "] checkDeviceActive = " + e.checkDeviceActive),
                            n !== h.ACTIVE || e.checkDeviceActive)
                                for (var i = e.deviceManager.devices, s = i.length, r = function(t) {
                                    e.deviceManager.dmLog(l.LOG_EXT_TRACE, "..OOS.checkDevices device: " + i[t].name),
                                    i[t].statusIsOK(G).then((function(r) {
                                        var a = i[t].deviceStatus
                                          , o = i[t].isDeviceOk;
                                        e.deviceManager.dmLog(l.LOG_EXT_TRACE, "..OOS.checkDevices device:[" + i[t].name + "] isDeviceOK: [" + o + "] status: [" + a + "] response: [" + r + "]"),
                                        0 == --s && e._checkDevices2(n)
                                    }
                                    )).catch((function(t) {
                                        e.deviceManager.dmLog(l.LOG_ALERT, "..OOS.checkDevices statusIsOK error: " + t),
                                        t === g && 0 == --s && e._checkDevices2(n)
                                    }
                                    ))
                                }, a = 0; a < i.length; a++)
                                    r(a);
                            else
                                e.deviceManager.dmLog(l.LOG_SYSTEM, "OOS.checkDevices application is active...when we go available we'll start again.")
                        }
                        )).catch((function(t) {
                            e.deviceManager.dmLog(l.LOG_ALERT, "..OOS.checkDevices getCurrentState error: " + t),
                            t === g && (e.devicesOK = !1,
                            e._checkDevices2(2))
                        }
                        )) : this.devicesOK = !0
                    }
                }, {
                    key: "_checkDevices2",
                    value: function(e) {
                        this.deviceManager.dmLog(l.LOG_TRACE, "OOS.checkDevices2.");
                        for (var t = "", n = this.devicesOK, i = !0, s = this.deviceManager, r = s.combinedDevices, a = s.devices, o = 0; o < a.length; o++) {
                            this.deviceManager.dmLog(l.LOG_EXT_TRACE, "..OOS.checkDevices2 device: " + a[o].name);
                            var c = a[o].deviceStatus
                              , u = a[o].isDeviceOk;
                            this.deviceManager.dmLog(l.LOG_EXT_TRACE, "..OOS.checkDevices2 device:[" + a[o].name + "] isDeviceOK: [" + u + "] status: [" + c + "] " + (a[o].isRequired ? "Required" : "Optional")),
                            u && this.emptyDevices.indexOf(a[o].deviceId) >= 0 && (e === h.ACTIVE || c !== this.componentRC.MEDIAFULL && c !== this.componentRCMEDIAHIGH && c !== this.componentRC.MEDIAPRESENT || (this.deviceManager.dmLog(l.LOG_EXT_TRACE, "..OOS.checkDevices2 " + a[o].name + " still has documents or media inserted!"),
                            u = !1)),
                            !u && a[o].isRequired ? (this.devicesOK = !1,
                            i = !1,
                            t += a[o].name + " not OK! ") : t += u ? a[o].name + (a[o].isRequired ? " OK. " : " (OK). ") : a[o].name + " (not OK) ",
                            a[o].manualModeSwitch && (c === C.VBD_MODE_MANUAL || c === C.VBD_MODE_ERROR ? (this.manualSwitch = !0,
                            t += " manual mode ON. ") : (this.manualSwitch = !1,
                            t += " manual mode OFF. "))
                        }
                        this.deviceManager.dmLog(l.LOG_SYSTEM, "Checking combined devices" + r.length);
                        var d = !1
                          , g = null;
                        if (r.length > 0)
                            for (var f = 0; f < r.length; f++)
                                (g = this.deviceManager.getDevice(r[f])) && g.getIsDeviceOk() && (d = !0);
                        else
                            d = !0,
                            this.deviceManager.dmLog(l.LOG_SYSTEM, "no combined devices");
                        d || this.deviceManager.dmLog(l.LOG_SYSTEM, "combined devices is not OK"),
                        this.deviceManager.dmLog(l.LOG_SYSTEM, "devicesOK:" + this.devicesOK + ", combined devices:" + d),
                        this.devicesOK = i && d,
                        this.deviceManager.dmLog(l.LOG_SYSTEM, "OOS.checkDevices2 ----\x3e " + t),
                        !n || this.devicesOK || this.manualSwitch || this._kmLog(8, "Transaction aborted - device error");
                        var p = this.deviceAvailTimeout;
                        this.inService || (p = this.deviceUnavailTimeout),
                        this.deviceManager.dmLog(l.LOG_SYSTEM, "OOS.checkDevices2 appinservice: " + this.inService + " timer: " + p),
                        this.deviceTimer && clearTimeout(this.deviceTimer),
                        this.deviceTimerTS = new Date,
                        this.deviceTimerTO = p,
                        this.deviceTimer = setTimeout(this._checkDevices.bind(this), p),
                        e !== h.INITIALIZE || this.inService || this.manualSwitch || this.deviceManager.appManager.unavailable(),
                        this.checkStatus()
                    }
                }, {
                    key: "checkStatus",
                    value: function() {
                        var e = this;
                        this.deviceManager.dmLog(l.LOG_TRACE, "OOS.checkStatus: " + (this.manualSwitch ? "manualSwitch ON" : "")),
                        this.deviceManager.logMemoryUsage(),
                        this.deviceManager.appManager.getCurrentState(G, !0 === this.deviceManager.noWebsocket).then((function(t) {
                            var n = parseInt(t, 10)
                              , i = e.deviceManager.appManager;
                            e.heartbeatOK = e.heartbeat.isInService(),
                            e.deviceManager.dmLog(l.LOG_SYSTEM, "-----\x3eOOS.checkStatus=> appState: " + n + " devicesOK:" + e.devicesOK + ", heartbeatOK:" + e.heartbeatOK + ", inService:" + e.inService + (e.manualSwitch ? ", manualSwitch ON" : "") + " ***"),
                            e.manualSwitch ? e.inService || (e.inService = !0,
                            i.available(),
                            e.heartbeat.setInterval(e.heartbeatAvailTimeout),
                            e.deviceManager.dmLog(l.LOG_TRACE, ".OOS.checkStatus -> call this.onInService"),
                            setTimeout(e.onInService, 100)) : e.devicesOK && e.heartbeatOK && !e.inService ? (e.inService = !0,
                            e.deviceManager.dmLog(l.LOG_SYSTEM, ".OOS.checkStatus -> Application going into service."),
                            e.firstAvail && 0 !== e.firstAvailDelay ? (e.firstAvail = !1,
                            setTimeout((function() {
                                e._kmLog(300, "Application in service"),
                                i.available(),
                                e.heartbeat.setInterval(e.heartbeatAvailTimeout),
                                e.deviceManager.dmLog(l.LOG_TRACE, ".OOS.checkStatus -> call this.onInService"),
                                setTimeout(e.onInService, 100)
                            }
                            ), 1e3 * e.firstAvailDelay)) : (e._kmLog(300, "Application in service"),
                            i.available(),
                            e.heartbeat.setInterval(e.heartbeatAvailTimeout),
                            e.deviceManager.dmLog(l.LOG_TRACE, ".OOS.checkStatus -> call this.onInService"),
                            setTimeout(e.onInService, 100))) : e.devicesOK && e.heartbeatOK || !e.inService && n !== h.AVAILABLE || (e.inService = !1,
                            e.deviceManager.dmLog(l.LOG_SYSTEM, ".OOS.checkStatus -> Application going out of service."),
                            e._kmLog(301, "Application out of service"),
                            n === h.ACTIVE ? e.onActiveOOS(!e.heartbeatOK) : n !== h.AVAILABLE && n !== h.INITIALIZE || (i.unavailable(),
                            setTimeout(e.onOutOfService, 100)),
                            e.heartbeat.setInterval(e.heartbeatUnavailTimeout))
                        }
                        )).catch((function(t) {
                            e.deviceManager.dmLog(l.LOG_ALERT, ".OOS.checkStatus getCurrentState error: " + t)
                        }
                        ))
                    }
                }, {
                    key: "onActiveOOS",
                    value: function(e) {
                        e ? (this.deviceManager.dmLog(l.LOG_SYSTEM, "OOS.onActiveOOS -> application OOS because ETS is not available"),
                        this.completeTransaction(!0)) : (this.deviceManager.dmLog(l.LOG_SYSTEM, "OOS.onActiveOOS -> application OOS because some devices are not available"),
                        this.completeTransaction(!1))
                    }
                }, {
                    key: "setEmptyDevices",
                    value: function() {
                        for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
                            t[n] = arguments[n];
                        this.emptyDevices = [];
                        for (var i = 0; i < arguments.length; i++)
                            this.emptyDevices.push(arguments[i])
                    }
                }, {
                    key: "getHeartbeat",
                    value: function() {
                        return this.heartbeat
                    }
                }, {
                    key: "setHeartbeatTime",
                    value: function(e) {
                        W(e) && (this.heartbeatAvailTimeout = e)
                    }
                }, {
                    key: "setHeartbeatTimeUnavail",
                    value: function(e) {
                        W(e) && (this.heartbeatUnavailTimeout = e)
                    }
                }, {
                    key: "setDeviceTime",
                    value: function(e) {
                        W(e) && (this.deviceAvailTimeout = e)
                    }
                }, {
                    key: "setDeviceTimeUnavail",
                    value: function(e) {
                        W(e) && (this.deviceUnavailTimeout = e)
                    }
                }, {
                    key: "isInService",
                    value: function() {
                        return this.inService
                    }
                }, {
                    key: "isDevicesOK",
                    value: function() {
                        return this.devicesOK
                    }
                }, {
                    key: "isHeartbeatOK",
                    value: function() {
                        return this.heartbeatOK
                    }
                }, {
                    key: "completeTransaction",
                    value: function(e) {
                        if (this.deviceManager.dmLog(l.LOG_SYSTEM, "OOS.completeTransaction start forceUnavailable: " + e),
                        !0 !== this.deviceManager.noWebsocket) {
                            this.deviceTimer && (clearTimeout(this.deviceTimer),
                            this.deviceTimer = null);
                            var t = this.deviceManager.getAppManager();
                            this.deviceManager.dmLog(l.LOG_TRACE, ".OOS.completeTransaction app manager."),
                            this.inService && !e ? (this.deviceManager.dmLog(l.LOG_TRACE, ".OOS.completeTransaction() called. Going available."),
                            t.available(),
                            this.deviceTimerTS = new Date,
                            this.deviceTimerTO = this.deviceAvailTimeout,
                            this.deviceTimer = setTimeout(this._checkDevices.bind(this), this.deviceAvailTimeout)) : (e ? (this.devicesOK = !1,
                            this.inService = !1,
                            this.deviceManager.dmLog(l.LOG_TRACE, ".OOS.completeTransaction() called. Forcing app into unavailable state.")) : this.heartbeatOK ? this.deviceManager.dmLog(l.LOG_TRACE, ".OOS.completeTransaction() called. Devices not OK, going unavailable.") : this.devicesOK ? this.deviceManager.dmLog(l.LOG_TRACE, ".OOS.completeTransaction() called. Heartbeat not OK, going unavailable.") : this.deviceManager.dmLog(l.LOG_TRACE, ".OOS.completeTransaction() called. Devices and heartbeat not OK, going unavailable."),
                            t.unavailable(),
                            this.heartbeat && this.heartbeat.setInterval(this.heartbeatUnavailTimeout),
                            this.deviceTimerTS = new Date,
                            this.deviceTimerTO = this.deviceUnavailTimeout,
                            this.deviceTimer = setTimeout(this._checkDevices.bind(this), this.deviceUnavailTimeout))
                        } else
                            this.deviceManager.dmLog(l.LOG_SYSTEM, "OOS.completeTransaction exit: noWebsocket === true")
                    }
                }, {
                    key: "setCheckDeviceActive",
                    value: function(e) {
                        this.checkDeviceActive = e
                    }
                }, {
                    key: "onDeviceCheck",
                    value: function(e, t) {}
                }, {
                    key: "getDeviceStatus",
                    value: function(e) {
                        return this.statuses[e] || -1
                    }
                }, {
                    key: "isDeviceOK",
                    value: function(e) {
                        this.deviceManager.dmLog(l.LOG_TRACE, ".OOS.isDeviceOK() called: " + e);
                        for (var t = this.deviceManager.devices, n = 0; n < t.length; n++)
                            if (e === t[n].deviceId)
                                return t[n].isDeviceOk;
                        return this.deviceManager.dmLog(l.LOG_TRACE, ".OOS.isDeviceOK() device not found (return false): " + e),
                        !1
                    }
                }, {
                    key: "_kmLog",
                    value: function(e, t) {
                        this.deviceManager.appManager.sendApplicationLog(100, "CDS_APPLOG," + e + ", " + t)
                    }
                }, {
                    key: "setIsHBResponseInService",
                    value: function(e) {
                        this.isHBResponseInService = e
                    }
                }, {
                    key: "setServerDataUpdate",
                    value: function(e) {
                        this.serverDataUpdate = e
                    }
                }, {
                    key: "_logmsg",
                    value: function(e) {
                        this.deviceManager.dmLog(l.LOG_TRACE, e)
                    }
                }, {
                    key: "_onRequiredDeviceOK",
                    value: function(e) {
                        this.deviceManager.dmLog(l.LOG_SYSTEM, "OOS._onRequiredDeviceOK: " + e);
                        var t = new Date;
                        this.deviceTimerTS > 0 && this.deviceTimerTO > 0 && t - this.deviceTimerTS < this.deviceTimerTO - this.deviceTimerMaxDelta ? (this.deviceTimer && (clearTimeout(this.deviceTimer),
                        this.deviceTimer = null),
                        this.deviceTimerTS = new Date,
                        this.deviceTimerTO = 0,
                        this.deviceTimer = setTimeout(this._checkDevices.bind(this), 0)) : (this.deviceManager.dmLog(l.LOG_SYSTEM, "OOS._onRequiredDeviceOK: delta: " + (this.deviceTimerTS + this.deviceTimerTO - (t + this.deviceTimerMaxDelta))),
                        this.deviceManager.dmLog(l.LOG_SYSTEM, "OOS._onRequiredDeviceOK: elapsed: " + (t - this.deviceTimerTS)),
                        this.deviceManager.dmLog(l.LOG_SYSTEM, "OOS._onRequiredDeviceOK: this.deviceTimerTS: " + this.deviceTimerTS),
                        this.deviceManager.dmLog(l.LOG_SYSTEM, "OOS._onRequiredDeviceOK: this.deviceTimerTO: " + this.deviceTimerTO),
                        this.deviceManager.dmLog(l.LOG_SYSTEM, "OOS._onRequiredDeviceOK: now:                " + t),
                        this.deviceManager.dmLog(l.LOG_SYSTEM, "OOS._onRequiredDeviceOK: this.deviceTimerMaxDelta: " + this.deviceTimerMaxDelta))
                    }
                }, {
                    key: "setServerTimeDeltaMaxDiff",
                    value: function(e) {
                        this.serverTimeDeltaMaxDiff = e
                    }
                }, {
                    key: "setServerTimeDeltaMinChange",
                    value: function(e) {
                        this.serverTimeDeltaMinChange = e
                    }
                }, {
                    key: "setFirstAvailDelay",
                    value: function(e) {
                        this.firstAvailDelay = e
                    }
                }]),
                e
            }()
              , lt = function() {
                function e() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
                      , n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                    r(this, e),
                    this.logScreenInteractionEvent = !0,
                    this.logScreenFlowEvent = !0,
                    this.logDeviceInteractionEvent = !0,
                    this.logApplicationStateEvent = !0,
                    this.logBusinessFlowEvent = !0,
                    this.logHostInterfaceEvent = !0,
                    this.OOSevent = t,
                    this.logger = null,
                    this.formatVersion = n,
                    this.maxEventsToBuffer = 1e3,
                    this.eventsBuffer = [],
                    this.startTxn = 0,
                    this.sessionId = "",
                    this.startSession = 0,
                    this.screenId = "",
                    this.popupScreenId = "",
                    this.serverDeltaTime = 0,
                    this.serverDeltaTimePending = 0,
                    this.clearAtStartTxn = !0
                }
                return o(e, [{
                    key: "setLogger",
                    value: function(e) {
                        this.logger = e,
                        this.logIt(l.LOG_TRACE, "TSD set logger.")
                    }
                }, {
                    key: "noLogs",
                    value: function() {
                        this.logScreenInteractionEvent = !1,
                        this.logScreenFlowEvent = !1,
                        this.logDeviceInteractionEvent = !1,
                        this.logApplicationStateEvent = !1,
                        this.logBusinessFlowEvent = !1,
                        this.logHostInterfaceEvent = !1
                    }
                }, {
                    key: "setLogScreenInteractionEvent",
                    value: function(e) {
                        this.logScreenInteractionEvent = e
                    }
                }, {
                    key: "setLogScreenFlowEvent",
                    value: function(e) {
                        this.logScreenFlowEvent = e
                    }
                }, {
                    key: "setLogDeviceInteractionEvent",
                    value: function(e) {
                        this.logDeviceInteractionEvent = e
                    }
                }, {
                    key: "setLogApplicationStateEvent",
                    value: function(e) {
                        this.logApplicationStateEvent = e
                    }
                }, {
                    key: "setLogBusinessFlowEvent",
                    value: function(e) {
                        this.logBusinessFlowEvent = e
                    }
                }, {
                    key: "setLogHostInterfaceEvent",
                    value: function(e) {
                        this.logHostInterfaceEvent = e
                    }
                }, {
                    key: "setClearAtStartTxn",
                    value: function(e) {
                        this.clearAtStartTxn = e
                    }
                }, {
                    key: "clearTxn",
                    value: function(e, t) {
                        if (e) {
                            if (0 !== this.startTxn) {
                                var n = this.eventsBuffer.findIndex((function(e) {
                                    return e.eventType === R.TXN_START
                                }
                                ));
                                n >= 0 && (this.logIt(l.LOG_TRACE, " clearTxn: cleared prev startTxn at index:" + n),
                                this.eventsBuffer = this.eventsBuffer.filter((function(e, t) {
                                    return t > n
                                }
                                )))
                            }
                            var i = 30;
                            if (!isNaN(t) && W(t) && (i = t),
                            i > 0) {
                                var s = this.eventsBuffer.length
                                  , r = this.getEventTime();
                                i *= 1e3,
                                this.eventsBuffer = this.eventsBuffer.filter((function(e) {
                                    return r - e.eventTime < i
                                }
                                )),
                                this.logIt(l.LOG_TRACE, " clearTxn: cleared old events cnt: " + (s - this.eventsBuffer.length))
                            }
                        } else
                            this.eventsBuffer = [];
                        this.startTxn = 0,
                        this.startSession = 0,
                        this.sessionId = "",
                        this.screenId = "",
                        this.popupScreenId = "",
                        0 !== this.serverDeltaTimePending && (this.serverDeltaTime = this.serverDeltaTimePending,
                        this.serverDeltaTimePending = 0)
                    }
                }, {
                    key: "addScrInterEvent",
                    value: function(e, t, n, i, s, r) {
                        if (this.logScreenInteractionEvent && this.checkSpace())
                            if (0 === this.formatVersion) {
                                var a = {
                                    tsdType: 0,
                                    eventId: e,
                                    sessionID: this.sessionId,
                                    eventTime: this.getEventTime(),
                                    screenID: "" !== this.popupScreenId ? this.popupScreenId : t || this.screenId,
                                    xpos: null != i ? i : -1,
                                    ypos: null != s ? s : -1
                                };
                                n && (a.elementID = n),
                                this.logIt(l.LOG_LEVEL6, " addScrInterEvent: " + JSON.stringify(a)),
                                this.eventsBuffer.push(a)
                            } else if (1 === this.formatVersion) {
                                var o = {
                                    eventTime: this.getEventTime(),
                                    sessionID: this.sessionId,
                                    stateData: {
                                        eventId: e,
                                        screenID: "" !== this.popupScreenId ? this.popupScreenId : t || this.screenId,
                                        x: null != i ? i : -1,
                                        y: null != s ? s : -1
                                    }
                                };
                                n && (o.stateData.elementID = n),
                                r && (o.stateData.description = r),
                                this.logIt(l.LOG_LEVEL6, " addScrInterEvent2: " + JSON.stringify(o)),
                                this.eventsBuffer.push(o)
                            } else {
                                var c = {
                                    eventTime: this.getEventTime(),
                                    sessionID: this.sessionId,
                                    eventType: "SCREEN_INTERACTION_EVENT_DETAILS",
                                    stateData: {
                                        eventID: e,
                                        screenID: "" !== this.popupScreenId ? this.popupScreenId : t || this.screenId,
                                        x: null != i ? i : -1,
                                        y: null != s ? s : -1
                                    }
                                };
                                n && (c.stateData.elementID = n),
                                r && (c.stateData.description = r),
                                this.eventsBuffer.push(c)
                            }
                    }
                }, {
                    key: "addDeviceInterEvent",
                    value: function(e, t, n, i, s, r, a, o) {
                        if (this.logDeviceInteractionEvent && this.checkSpace() || null !== this.OOSevent) {
                            var c = this.mapCBtoDevEventType(e, i, t);
                            if (!c || !this.logDeviceInteractionEvent)
                                return;
                            if (0 === this.formatVersion) {
                                var u = {
                                    tsdType: 2,
                                    eventId: c,
                                    sessionID: this.sessionId,
                                    eventTime: this.getEventTime(),
                                    screenID: "" !== this.popupScreenId ? this.popupScreenId : s || this.screenId,
                                    deviceName: n
                                };
                                this.logIt(l.LOG_LEVEL6, " addDeviceInterEvent: " + JSON.stringify(u)),
                                this.eventsBuffer.push(u)
                            } else if (1 === this.formatVersion) {
                                var h = {
                                    eventTime: this.getEventTime(),
                                    sessionID: this.sessionId,
                                    stateData: {
                                        eventId: e,
                                        screenID: "" !== this.popupScreenId ? this.popupScreenId : s || this.screenId,
                                        device: {
                                            name: n
                                        }
                                    }
                                };
                                r && (h.stateData.device.type = r),
                                a && (h.stateData.device.version = a),
                                o && (h.stateData.description = o),
                                this.logIt(l.LOG_LEVEL6, " addDeviceInterEvent2: " + JSON.stringify(h)),
                                this.eventsBuffer.push(h)
                            } else {
                                var d = {
                                    eventTime: this.getEventTime(),
                                    sessionID: this.sessionId,
                                    eventType: "DEVICE_INTERACTION_EVENT_DETAILS",
                                    stateData: {
                                        eventID: c,
                                        deviceScreenID: "" !== this.popupScreenId ? this.popupScreenId : s || this.screenId,
                                        device: {
                                            name: n
                                        }
                                    }
                                };
                                r && (d.stateData.device.type = r),
                                a && (d.stateData.device.version = a),
                                o && (d.stateData.description = o),
                                this.eventsBuffer.push(d)
                            }
                        }
                    }
                }, {
                    key: "addScrFlowEvent",
                    value: function(e, t, n, i, s, r, a) {
                        if (this.logScreenFlowEvent && this.checkSpace())
                            if (e === L.LOCAL_TRANSITION || e === L.CONTROL_TRANSITION ? (n && (this.screenId = n),
                            this.popupScreenId = "") : e === L.POPUP_END && (n = null === n ? "" : this.screenId),
                            0 === this.formatVersion) {
                                var o = {
                                    tsdType: 1,
                                    eventId: e,
                                    sessionID: this.sessionId,
                                    eventTime: this.getEventTime(),
                                    screenID: "" !== this.popupScreenId ? this.popupScreenId : this.screenId
                                };
                                n && (o.targetScreenID = n),
                                i && (o.transitionCode = i),
                                void 0 !== s && "" !== s && (o.travelerID = s),
                                void 0 !== r && "" !== r && (o.travelerName = r),
                                void 0 !== a && "" !== a && (o.errorCode = a),
                                e === L.POPUP_END ? this.popupScreenId = "" : e === L.POPUP_START ? this.popupScreenId = n : e !== L.LOCAL_TRANSITION && e !== L.CONTROL_TRANSITION || (this.screenId = n),
                                this.logIt(l.LOG_LEVEL6, " addScrFlowEvent: " + JSON.stringify(o)),
                                this.eventsBuffer.push(o)
                            } else if (1 === this.formatVersion) {
                                var c = {
                                    eventTime: this.getEventTime(),
                                    sessionID: this.sessionId,
                                    stateData: {
                                        eventId: e,
                                        screenID: "" !== this.popupScreenId ? this.popupScreenId : t || this.screenId,
                                        targetScreenID: n || "",
                                        transitionCode: i
                                    }
                                };
                                s && (c.stateData.description = s),
                                s || void 0 === a || "" === a || (c.stateData.description = "ErrorCode=" + a),
                                this.logIt(l.LOG_LEVEL6, " addScrFlowEvent: " + JSON.stringify(c)),
                                this.eventsBuffer.push(c)
                            } else {
                                var u = {
                                    eventTime: this.getEventTime(),
                                    sessionID: this.sessionId,
                                    eventType: "SCREEN_FLOW_EVENT_DETAILS",
                                    stateData: {
                                        eventID: e,
                                        screenID: "" !== this.popupScreenId ? this.popupScreenId : t || this.screenId,
                                        targetScreenID: n || "",
                                        transitionCode: i
                                    }
                                };
                                s && (u.stateData.description = s),
                                s || void 0 === a || "" === a || (u.stateData.description = "ErrorCode=" + a),
                                this.eventsBuffer.push(u)
                            }
                    }
                }, {
                    key: "addAppStateEvent",
                    value: function(e, t, n) {
                        if (this.logApplicationStateEvent && this.checkSpace()) {
                            var i = this.getEventTime();
                            e === R.TXN_START && (this.clearAtStartTxn && this.clearTxn(!0),
                            this.startTxn = i,
                            this.sessionId = t || "");
                            var s = this.sessionId ? this.sessionId : "";
                            if (0 === this.formatVersion) {
                                var r = {
                                    tsdType: 3,
                                    eventId: e,
                                    sessionID: s,
                                    eventTime: i
                                };
                                this.logIt(l.LOG_LEVEL6, " addAppStateEvent: " + JSON.stringify(r)),
                                this.eventsBuffer.push(r)
                            } else if (1 === this.formatVersion) {
                                var a = {
                                    eventTime: this.getEventTime(),
                                    sessionID: this.sessionId,
                                    stateData: {
                                        eventId: e
                                    }
                                };
                                n && (a.stateData.description = n),
                                this.logIt(l.LOG_LEVEL6, " addAppStateEvent2: " + JSON.stringify(a)),
                                this.eventsBuffer.push(a)
                            } else {
                                var o = {
                                    eventTime: this.getEventTime(),
                                    sessionID: this.sessionId,
                                    eventType: "APP_STATE_EVENT_DETAILS",
                                    stateData: {
                                        eventID: e
                                    }
                                };
                                n && (o.stateData.description = n),
                                this.eventsBuffer.push(o)
                            }
                        }
                    }
                }, {
                    key: "addHostInterfaceEvent",
                    value: function(e, t, n, i) {
                        if (this.logHostInterfaceEvent && this.checkSpace())
                            if (0 === this.formatVersion) {
                                var s = {
                                    tsdType: 4,
                                    eventId: e,
                                    sessionID: this.sessionId,
                                    eventTime: this.getEventTime(),
                                    endpointAddress: t
                                };
                                void 0 !== n && "" !== n && (s.description = n),
                                this.logIt(l.LOG_LEVEL6, " addHostInterfaceEvent: " + JSON.stringify(s)),
                                this.eventsBuffer.push(s)
                            } else if (1 === this.formatVersion) {
                                var r = {
                                    eventTime: this.getEventTime(),
                                    sessionID: this.sessionId,
                                    stateData: {
                                        eventId: e,
                                        endpointAddress: t,
                                        serviceName: n
                                    }
                                };
                                void 0 !== i && "" !== i && (r.stateData.message = i),
                                this.logIt(l.LOG_LEVEL6, " addHostInterfaceEvent2: " + JSON.stringify(r)),
                                this.eventsBuffer.push(r)
                            } else {
                                var a = {
                                    eventTime: this.getEventTime(),
                                    sessionID: this.sessionId,
                                    eventType: "HOST_INTERFACE_EVENT_DETAILS",
                                    stateData: {
                                        eventID: e,
                                        endpointAddress: t,
                                        serviceName: n
                                    }
                                };
                                void 0 !== i && "" !== i && (a.stateData.message = i),
                                this.eventsBuffer.push(a)
                            }
                    }
                }, {
                    key: "addEnvInfoEvent",
                    value: function(e, t, n, i) {
                        if (this.logApplicationStateEvent && this.checkSpace())
                            if (1 === this.formatVersion || 0 === this.formatVersion) {
                                var s = {
                                    eventTime: this.getEventTime(),
                                    sessionID: this.sessionId ? this.sessionId : "",
                                    stateData: {
                                        eventId: e,
                                        appInfo: {
                                            name: t,
                                            version: n
                                        }
                                    }
                                };
                                i && (s.stateData.description = i),
                                this.logIt(l.LOG_LEVEL6, " addEnvInfoEvent2: " + JSON.stringify(s)),
                                this.eventsBuffer.push(s)
                            } else {
                                var r = {
                                    eventTime: this.getEventTime(),
                                    sessionID: this.sessionId ? this.sessionId : "",
                                    eventType: "ENVIRONMENT_DETAILS",
                                    stateData: {
                                        eventID: e,
                                        appInfo: {
                                            name: t,
                                            version: n
                                        }
                                    }
                                };
                                this.eventsBuffer.push(r)
                            }
                    }
                }, {
                    key: "addSessionInfoEvent",
                    value: function(e, t, n, i) {
                        if (this.logApplicationStateEvent && this.checkSpace()) {
                            var s = this.getEventTime();
                            if (e === S.SESSION_START && (this.clearAtStartTxn && this.clearTxn(!0),
                            this.startSession = s),
                            1 === this.formatVersion || 0 === this.formatVersion) {
                                var r = {
                                    eventTime: s,
                                    sessionID: this.sessionId ? this.sessionId : "",
                                    stateData: {
                                        eventId: e,
                                        startTime: this.startSession
                                    }
                                };
                                e === S.SESSION_END && (r.stateData.endTime = s),
                                t && (r.stateData.language = t),
                                n && (r.stateData.sessionData = n),
                                i && (r.stateData.description = i),
                                this.logIt(l.LOG_LEVEL6, " addSessionInfoEvent2: " + JSON.stringify(r)),
                                this.eventsBuffer.push(r)
                            } else {
                                var a = {
                                    eventTime: s,
                                    sessionID: this.sessionId ? this.sessionId : "",
                                    eventType: "SESSION_SUMMARY_DETAILS",
                                    stateData: {
                                        eventID: e,
                                        startTime: this.startSession
                                    }
                                };
                                e === S.SESSION_END && (a.stateData.endTime = s),
                                t && (a.stateData.language = t),
                                n && (a.stateData.sessionData = n),
                                i && (a.stateData.description = i),
                                this.eventsBuffer.push(a)
                            }
                        }
                    }
                }, {
                    key: "updateServerDeltaTime",
                    value: function(e) {
                        this.logIt(l.LOG_TRACE, "TSD updateServerDeltaTime: " + e),
                        0 === this.startTxn ? (this.serverDeltaTime = e,
                        this.serverDeltaTimePending = 0) : this.serverDeltaTimePending = e
                    }
                }, {
                    key: "getEventTime",
                    value: function() {
                        var e = (new Date).getTime() + this.serverDeltaTime;
                        return 0 === this.formatVersion && 0 !== this.startTxn ? e - this.startTxn : e
                    }
                }, {
                    key: "getEvents",
                    value: function() {
                        return this.eventsBuffer
                    }
                }, {
                    key: "mapCBtoDevEventType",
                    value: function(e, t, n) {
                        var i = "";
                        switch (e) {
                        case "barcodeInserted":
                        case "cardInserted":
                        case "passportInserted":
                        case "ticketInserted":
                            i = "MEDIA_INSERTED";
                            break;
                        case "barcodeRemoved":
                        case "cardRemoved":
                        case "passportRemoved":
                        case "ticketRemoved":
                        case "bagtagRemoved":
                            i = "MEDIA_REMOVED";
                            break;
                        case "barcodeDamaged":
                        case "cardDamaged":
                        case "passportDamaged":
                            i = m;
                            break;
                        case "dataError":
                            i = c.FACE_TRACKING === n && this.isFatalError(n, t, "true") ? y : m;
                            break;
                        case "barcodeReadInternal":
                        case "barcodeRead":
                        case "cardReadInternal":
                        case "cardRead":
                        case "passportReadInternal":
                        case "passportRead":
                        case "ticketRead":
                            i = "DATA_READ";
                            break;
                        case "getKioskDeviceHelp":
                            i = "HELP_LEVEL_INVOKED";
                            break;
                        case "headsetInserted":
                            i = "HEADSET_INSERTED";
                            break;
                        case "headsetRemoved":
                            i = "HEADSET_REMOVED";
                            break;
                        case "keyPressed":
                            i = "NAVIGATION_KEY_PRESSED";
                            break;
                        case "pictureTaken":
                            i = "PICTURE_TAKEN";
                            break;
                        case "faceDescriptor":
                            i = "FACE_DESCRIPTOR";
                            break;
                        case "ticketPrintingComplete":
                        case "bagtagPrintingComplete":
                        case "pagePrintComplete":
                            i = "PRINT_ENDED";
                            break;
                        case "printerError":
                            this.logIt(l.LOG_LEVEL6, "printerError: " + t),
                            this.isFatalError(n, t, "true") && (i = 0 === t.indexOf("101,") ? "JAMMED" : 0 === t.indexOf("108,") ? "OUT" : y);
                            break;
                        case "statusChange":
                            Array.isArray(t) ? (this.logIt(l.LOG_LEVEL6, "TSD statusChange codeId: " + t),
                            t[1] ? (null !== this.OOSevent && this.OOSevent(n, t[0]),
                            i = y) : i = A) : i = this.isFatalError(n, t, "true") ? y : A;
                            break;
                        case "statusIsOK":
                            this.isFatalError(n, t, "0") && (i = y);
                            break;
                        case "ticketEjected":
                        case "cardEjected":
                            i = "EJECTED";
                            break;
                        case "pectabLoaded":
                        case "pectabLoadingComplete":
                            i = "LOADED";
                            break;
                        case "ticketPresent":
                        case "bagtagPresent":
                            i = "PRESENT";
                            break;
                        case "ticketPrinted":
                        case "bagtagPrinted":
                        case "pagePrinted":
                            i = "PRINTED";
                            break;
                        case "passportDataError":
                            i = "DATA_ERROR";
                            break;
                        case "ticketFailed":
                        case "bagtagFailed":
                        case "pagePrintFailed":
                        case "pectabFailed":
                            i = "FAILED";
                            break;
                        case "cardInsertedIncomplete":
                            i = "INSERTED_INCOMPLETE";
                            break;
                        case "accessingRFChip":
                            i = "ACCESSING_RF_CHIP";
                            break;
                        case "printerTrayStatusChanged":
                            i = A;
                            break;
                        case "cardInThroat":
                            i = "";
                            break;
                        case "getCurrentState":
                        case "notificationText":
                        case "isOK":
                        case "getStatusHeadset":
                        case "getStatusKeypad":
                        case "getStatusTTS":
                        case "isHeadsetAvailable":
                        case "speechCompleted":
                        case "speechPaused":
                        case "speechStarted":
                        case "speechStopped":
                        case "isAccessibilitySupported":
                        case "play":
                        case "sysmgrCommand":
                        case "setup":
                        case "faceAbsent":
                        case "facePresent":
                        case "trackingEvent":
                        case "countDown":
                        case "analyze":
                        case "analyzeResult":
                        case "show":
                        case "inputChanged":
                        case "outputChanged":
                        case "printFileByteStream":
                            break;
                        case E:
                        case T:
                            i = e;
                            break;
                        default:
                            i = ""
                        }
                        return i
                    }
                }, {
                    key: "isFatalError",
                    value: function(e, t, n) {
                        if (this.logIt(l.LOG_TRACE, "TSD isFatalError deviceId: " + e + " codeId: " + t + " val: " + n),
                        t) {
                            var i = t.split(",");
                            if (2 === i.length && i[1].trim() === n || 3 === i.length && i[2].trim() === n)
                                return null !== this.OOSevent && this.OOSevent(e, i[0].trim()),
                                !0
                        }
                        return !1
                    }
                }, {
                    key: "checkSpace",
                    value: function() {
                        var e = !0;
                        return this.maxEventsToBuffer > 0 && this.eventsBuffer.length >= this.maxEventsToBuffer && (e = !1,
                        this.logIt(l.LOG_ALERT, "TSD no room to buffer events.")),
                        e
                    }
                }, {
                    key: "logIt",
                    value: function(e, t) {
                        null != this.logger ? this.logger(e, t) : e <= l.LOG_SECURE && console.log(t)
                    }
                }]),
                e
            }()
              , ht = function() {
                function e() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 45e3
                      , n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
                    r(this, e),
                    this.timeoutDuration = t,
                    this.timeoutCallback = n,
                    this.windowsKeyEventListener = this.windowsKeyEventListener.bind(this),
                    this.windowsMouseEventListener = this.windowsMouseEventListener.bind(this),
                    this.windowsFocusEventListener = this.windowsFocusEventListener.bind(this),
                    this.handleTimeout = this.handleTimeout.bind(this),
                    this.resetTimer = this.resetTimer.bind(this),
                    this.startTimer = this.startTimer.bind(this),
                    this.stopTimer = this.stopTimer.bind(this),
                    this.setTimeoutCallback = this.setTimeoutCallback.bind(this),
                    this.setTimeoutDuration = this.setTimeoutDuration.bind(this),
                    this.timer = null,
                    this.isDisableTimeout = !1,
                    this.windowsMouseEventListener()
                }
                return o(e, [{
                    key: "setTimeoutCallback",
                    value: function(e) {
                        this.timeoutCallback = e
                    }
                }, {
                    key: "setTimeoutDuration",
                    value: function(e) {
                        this.timeoutDuration = e
                    }
                }, {
                    key: "setDisableTimeout",
                    value: function(e) {
                        this.isDisableTimeout = e
                    }
                }, {
                    key: "resetTimer",
                    value: function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.timeoutDuration;
                        this.isDisableTimeout ? console.log("Timer resetTimer(): timeout is disabled. ") : (console.log("Timer resetTimer() ... duration ... " + e),
                        this.stopTimer(),
                        this.startTimer(e))
                    }
                }, {
                    key: "startTimer",
                    value: function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.timeoutDuration;
                        this.isDisableTimeout ? console.log("Timer startTimer(): timeout is disabled. ") : (this.timer = setTimeout(this.handleTimeout, e),
                        console.log("Timer startTimer() ... START ... ", this.timer, " ... duration ... ", e))
                    }
                }, {
                    key: "stopTimer",
                    value: function() {
                        console.log("Timer stopTimer() ..."),
                        !this.isDisableTimeout && this.timer && (clearTimeout(this.timer),
                        console.log("Timer stopTimer()  ... STOP  ... ", this.timer),
                        this.timer = null)
                    }
                }, {
                    key: "windowsKeyEventListener",
                    value: function() {
                        var e = this;
                        document.onkeydown = function(t) {
                            console.log("Timer windowsKeyEventListener() ... onkeydown ... key code ... ", t.keyCode),
                            e.timer && e.resetTimer(e.timeoutDuration)
                        }
                    }
                }, {
                    key: "windowsMouseEventListener",
                    value: function() {
                        var e = this;
                        document.body.addEventListener("click", (function() {
                            console.log("screen clicked."),
                            e.timer && e.resetTimer(e.timeoutDuration)
                        }
                        ), !0)
                    }
                }, {
                    key: "windowsFocusEventListener",
                    value: function() {
                        this.timer && this.resetTimer(this.timeoutDuration)
                    }
                }, {
                    key: "handleTimeout",
                    value: function() {
                        console.log("Timer handleTimeout(): "),
                        this.timeoutCallback && this.timeoutCallback()
                    }
                }]),
                e
            }()
              , dt = (i(6699),
            i(2023),
            function() {
                function e() {
                    r(this, e),
                    this.name = "KeypadSimulator",
                    this.deviceId = null,
                    this.onDeviceEvent = null,
                    this.deviceEvent = null,
                    this.deviceStatus = null,
                    this.isDeviceOk = !1,
                    this.isRequired = !1,
                    this.enabled = !1,
                    this.synth = window.speechSynthesis,
                    this.cancelDelay = null,
                    this.createDeviceEvent = this.createDeviceEvent.bind(this),
                    this.locale = "en",
                    this.languageStr = "",
                    this.voiceType = "winVoice"
                }
                return o(e, [{
                    key: "createDeviceEvent",
                    value: function() {
                        var e = this;
                        document.body.onkeydown = function(t) {
                            console.log("KeypadSimulator ... Key Code ... ", t.code);
                            var n = void 0;
                            switch ((t = t || window.event).code) {
                            case "ArrowLeft":
                                n = {
                                    key: "keyPressed",
                                    value: "NAVPREVIOUS"
                                };
                                break;
                            case "ArrowUp":
                                n = {
                                    key: "keyPressed",
                                    value: "NAVUP"
                                };
                                break;
                            case "ArrowRight":
                                n = {
                                    key: "keyPressed",
                                    value: "NAVNEXT"
                                };
                                break;
                            case "ArrowDown":
                                n = {
                                    key: "keyPressed",
                                    value: "NAVDOWN"
                                };
                                break;
                            case "Backquote":
                                n = {
                                    key: "keyPressed",
                                    value: "NAVHELP"
                                };
                                break;
                            case "Enter":
                                n = {
                                    key: "keyPressed",
                                    value: "NAVENTER"
                                },
                                t.preventDefault(),
                                t.stopPropagation();
                                break;
                            case "Escape":
                                n = {
                                    key: "keyPressed",
                                    value: "ESC"
                                },
                                e.enabled ? e.DeviceEvent = {
                                    key: "enabled",
                                    value: !1
                                } : e.DeviceEvent = {
                                    key: "enabled",
                                    value: !0
                                }
                            }
                            n && "ESC" !== n.value && e.enabled && (e.DeviceEvent = n)
                        }
                    }
                }, {
                    key: "DeviceEvent",
                    set: function(e) {
                        this.deviceEvent = e,
                        this.onDeviceEvent && "function" == typeof this.onDeviceEvent && this.onDeviceEvent(e)
                    }
                }, {
                    key: "OnDeviceEvent",
                    set: function(e) {
                        this.onDeviceEvent = e
                    }
                }, {
                    key: "IsRequired",
                    set: function(e) {
                        this.isRequired = e
                    }
                }, {
                    key: "setWindowsVoice",
                    value: function(e, t) {
                        var n = t.filter((function(t) {
                            return t.name.includes("Microsoft") && t.lang === e
                        }
                        ))
                          , i = t.filter((function(t) {
                            return t.name.includes("Google") && t.lang === e
                        }
                        ));
                        return console.log("win voice:", n),
                        console.log("google voice:", i),
                        "googleVoice" === this.voiceType ? i.length > 0 ? i[0] : t[0] : n.length > 0 ? n[0] : t[0]
                    }
                }, {
                    key: "setTTSLanguage",
                    value: function(e) {
                        if (this.languageStr)
                            return this.languageStr;
                        var t = ""
                          , n = e || this.locale;
                        switch (n) {
                        case "en":
                            t = "en-US";
                            break;
                        case "ar":
                            t = "hi-IN";
                            break;
                        case "es":
                            t = "es-MX";
                            break;
                        case "zh":
                            t = "zh-CN";
                            break;
                        default:
                            t = n.toLowerCase() + "-" + n.toUpperCase()
                        }
                        return t
                    }
                }, {
                    key: "play",
                    value: function(e) {
                        var t = this
                          , n = this.synth.getVoices();
                        if (this.synth.speaking)
                            speechSynthesis.cancel(),
                            null !== this.cancelDelay && clearTimeout(this.cancelDelay),
                            this.cancelDelay = setTimeout((function() {
                                t.play(e)
                            }
                            ), 250);
                        else {
                            var i = new SpeechSynthesisUtterance(e);
                            i.lang = this.setTTSLanguage(),
                            i.voice = this.setWindowsVoice(i.lang, n),
                            this.synth.speak(i)
                        }
                    }
                }, {
                    key: "playBilingual",
                    value: function(e) {
                        var t = this
                          , n = this.synth.getVoices();
                        if (this.synth.speaking)
                            speechSynthesis.cancel(),
                            null !== this.cancelDelay && clearTimeout(this.cancelDelay),
                            this.cancelDelay = setTimeout((function() {
                                t.playBilingual(e)
                            }
                            ), 250);
                        else {
                            var i = "";
                            e.forEach((function(e, s) {
                                0 === s && (i = e.languageStr);
                                var r = new SpeechSynthesisUtterance(e.text);
                                t.languageStr = e.languageStr,
                                r.lang = t.setTTSLanguage(),
                                r.voice = t.setWindowsVoice(r.lang, n),
                                t.synth.speak(r)
                            }
                            )),
                            this.languageStr = i
                        }
                    }
                }]),
                e
            }())
        }(),
        s
    }()
}
));
//# sourceMappingURL=embross-device-manager.js.map

(function () {
  "use strict";

  var cfg = window.BX_CONFIG || {};
  window.dataLayer = window.dataLayer || [];

  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = window.gtag || gtag;

  if (cfg.GA4_MEASUREMENT_ID) {
    var ga = document.createElement("script");
    ga.async = true;
    ga.src =
      "https://www.googletagmanager.com/gtag/js?id=" +
      encodeURIComponent(cfg.GA4_MEASUREMENT_ID);
    document.head.appendChild(ga);
    gtag("js", new Date());
    gtag("config", cfg.GA4_MEASUREMENT_ID, { anonymize_ip: true });
  }

  if (cfg.META_PIXEL_ID) {
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod
          ? n.callMethod.apply(n, arguments)
          : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(
      window,
      document,
      "script",
      "https://connect.facebook.net/en_US/fbevents.js"
    );
    window.fbq("init", cfg.META_PIXEL_ID);
    window.fbq("track", "PageView");
  }

  window.bxTrack = function (eventName, params) {
    var payload = Object.assign({}, params || {}, { event: eventName });
    window.dataLayer.push(payload);
    if (typeof window.gtag === "function" && cfg.GA4_MEASUREMENT_ID) {
      var gaParams = Object.assign({}, params || {});
      window.gtag("event", eventName, gaParams);
    }
    if (typeof window.fbq === "function" && cfg.META_PIXEL_ID) {
      if (eventName === "generate_lead") {
        window.fbq("track", "Lead", params || {});
      } else if (eventName === "begin_checkout") {
        window.fbq("track", "InitiateCheckout", params || {});
      } else {
        window.fbq("trackCustom", eventName, params || {});
      }
    }
  };

  window.bxGetUtms = function () {
    var params = new URLSearchParams(window.location.search);
    var keys = [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_content",
      "utm_term"
    ];
    var out = {};
    keys.forEach(function (k) {
      var v = params.get(k);
      if (v) out[k] = v;
    });
    try {
      if (Object.keys(out).length) {
        sessionStorage.setItem("bx_utm", JSON.stringify(out));
      } else {
        var stored = sessionStorage.getItem("bx_utm");
        if (stored) out = JSON.parse(stored);
      }
    } catch (e) {
      /* ignore */
    }
    return out;
  };

  window.bxGetUtms();
})();

/* ==========================================================================
   실부담 레이더 경량 어트리뷰션 · 클릭 트래킹 (SILBUDAM_AFF 연동)
   - ?v=A-004 / M-001 / D-001 / P-001 및 utm_* 세션 유지 + 내부 허브 자동 전파
   - window.SILBUDAM_AFF.ga4Id 설정 시 GA4 자동 로드 & outbound_deal_click 전송
   ========================================================================== */
(function () {
  "use strict";

  var AFF = window.SILBUDAM_AFF || {};
  var STORE_KEY = "radar_attr_v1";
  var LOG_KEY = "radar_click_log_v1";

  function parseAgent(code) {
    if (!code) return "direct";
    var m = String(code).trim().toUpperCase().match(/^([AMDP])[-_]?(\d+)/);
    if (m) return m[1];
    if (/^#?\d+$/.test(String(code).trim())) return "legacy";
    return "other";
  }

  function loadAttr() {
    var saved = {};
    try { saved = JSON.parse(sessionStorage.getItem(STORE_KEY) || "{}"); } catch (e) {}

    var params = new URLSearchParams(window.location.search);
    var v = params.get("v") || params.get("id") || saved.v || "";
    var src = params.get("utm_source") || saved.utm_source || "";
    var med = params.get("utm_medium") || saved.utm_medium || "";
    var cmp = params.get("utm_campaign") || saved.utm_campaign || "";
    var cnt = params.get("utm_content") || saved.utm_content || "";

    var attr = {
      v: v,
      agent: parseAgent(v),
      utm_source: src,
      utm_medium: med,
      utm_campaign: cmp,
      utm_content: cnt,
      landing: saved.landing || window.location.pathname
    };
    try { sessionStorage.setItem(STORE_KEY, JSON.stringify(attr)); } catch (e) {}
    return attr;
  }

  var ATTR = loadAttr();

  function initGA4() {
    var id = AFF.ga4Id && String(AFF.ga4Id).trim();
    if (!id || !/^G-[A-Z0-9]+$/i.test(id)) return;
    if (window.__radarGaLoaded) return;
    window.__radarGaLoaded = true;

    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", id, { anonymize_ip: true });

    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
    document.head.appendChild(s);
  }

  function detectNetwork(href, el) {
    var explicit = el && (el.getAttribute("data-net") || el.getAttribute("data-network"));
    if (explicit) return explicit;
    var h = (href || "").toLowerCase();
    if (h.indexOf("coupang.com") >= 0 || h.indexOf("coupa.ng") >= 0) return "coupang";
    if (h.indexOf("naver.com") >= 0 || h.indexOf("naver.me") >= 0) return "naver";
    if (h.indexOf("gmarket.co.kr") >= 0 || h.indexOf("linkru") >= 0) return "gmarket_curator";
    if (h.indexOf("enuri.com") >= 0) return "enuri";
    if (h.indexOf("danawa.com") >= 0) return "danawa";
    if (h.indexOf("gumroad.com") >= 0) return "gumroad";
    return "external";
  }

  function recordClick(payload) {
    if (typeof window.gtag === "function") {
      try { window.gtag("event", "outbound_deal_click", payload); } catch (e) {}
    }
    try {
      var list = JSON.parse(localStorage.getItem(LOG_KEY) || "[]");
      list.push(payload);
      if (list.length > 200) list = list.slice(list.length - 200);
      localStorage.setItem(LOG_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function propagateParams() {
    if (!ATTR.v) return;
    var anchors = document.querySelectorAll("a[href]");
    for (var i = 0; i < anchors.length; i++) {
      var a = anchors[i];
      var raw = a.getAttribute("href");
      if (!raw || raw.charAt(0) === "#" || raw.indexOf("mailto:") === 0 || raw.indexOf("javascript:") === 0) continue;
      try {
        var u = new URL(raw, window.location.href);
        if (u.origin === window.location.origin && u.pathname.indexOf("/seller-tools/") === 0) {
          if (!u.searchParams.has("v")) {
            u.searchParams.set("v", ATTR.v);
            if (ATTR.utm_source && !u.searchParams.has("utm_source")) u.searchParams.set("utm_source", ATTR.utm_source);
            a.setAttribute("href", u.pathname + u.search + u.hash);
          }
        }
      } catch (e) {}
    }
  }

  document.addEventListener("click", function (ev) {
    var el = ev.target && ev.target.closest ? ev.target.closest("a[href]") : null;
    if (!el) return;
    var href = el.getAttribute("href") || "";
    if (!/^https?:\/\//i.test(href)) return;
    try {
      var u = new URL(href);
      if (u.origin === window.location.origin) return;
    } catch (e) { return; }

    var slot = el.closest("[data-aff]");
    var card = el.closest("[id]");
    recordClick({
      ts: new Date().toISOString(),
      page: window.location.pathname,
      agent: ATTR.agent,
      video_code: ATTR.v || "none",
      utm_source: ATTR.utm_source || "direct",
      utm_medium: ATTR.utm_medium || "none",
      network: detectNetwork(href, el),
      item_id: (slot && slot.getAttribute("data-aff")) || (card ? card.id : "unknown"),
      aff_active: el.classList.contains("aff-btn"),
      label: (el.textContent || "").trim().slice(0, 60),
      destination: href.slice(0, 180)
    });
  }, { passive: true });

  initGA4();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", propagateParams);
  } else {
    propagateParams();
  }

  window.RadarTrack = {
    attr: ATTR,
    summary: function () {
      try { return JSON.parse(localStorage.getItem(LOG_KEY) || "[]"); } catch (e) { return []; }
    }
  };
})();

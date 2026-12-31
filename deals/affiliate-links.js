/* ═══════════════════════════════════════════════════════════════════════
   실부담 레이더 제휴 링크 — 단일 소스 (deals/ 전 페이지가 이 파일만 읽습니다)
   ───────────────────────────────────────────────────────────────────────
   ▶ 링크 넣는 법 (잭님 계정 대시보드에서 직접 발급한 단축링크만)
     items["키"].coupang / naver / gmarket_curator 에 붙여넣기 → 끝.
     · 쿠팡 파트너스(AF2556338): https://link.coupang.com/a/XXXX
     · 네이버 쇼핑 커넥트(tongdori7): 발급된 https:// 링크 그대로
     · G마켓 큐레이터(링크루 · skythink): 발급된 https:// 링크 그대로
   ▶ 비워 두면("") 그 버튼은 화면에 아예 나오지 않습니다.
     미발급 표시 문구([단축링크 발급 후 삽입] 등)는 절대 넣지 마세요.
   ▶ 링크를 직접 만들거나 추측하지 마세요(쿠팡 자동 생성 금지 정책).
   ▶ 수정 후: git pull --rebase → python3 scripts/qa_audit.py (0 errors) → push
   ═══════════════════════════════════════════════════════════════════════ */
(function (root) {
  "use strict";

  var NETWORKS = {
    coupang:         { name: "쿠팡 파트너스",        account: "AF2556338", button: "쿠팡에서 보기" },
    naver:           { name: "네이버 쇼핑 커넥트",    account: "tongdori7", button: "네이버에서 보기" },
    gmarket_curator: { name: "G마켓 큐레이터(링크루)", account: "skythink",  button: "G마켓에서 보기" }
  };

  /* 공정위 경제적 이해관계 고지 — 3사 명시 원문 (모든 페이지 상단에 같은 문장) */
  var DISCLOSURE =
    "이 페이지는 쿠팡 파트너스, 네이버 쇼핑 커넥트, G마켓 큐레이터(링크루) 제휴 활동의 일환으로, " +
    "링크를 통해 구매가 이루어지면 일정액의 수수료를 제공받습니다. 구매 가격은 달라지지 않습니다.";

  /* 발급 우선순위: P1 단위단가 역전 TOP 33 → P2 설 선물 4종 → P3 레이더 카드
     키 규칙: 레이더 카드 = deal.id / 역전 허브 = "unit:<case>" / 설 허브 = "seollal:<case-id>" */
  var items = {
    /* ── P1 단위단가 역전 TOP 33 (/deals/unit-trap/) — NO.33 p001은 아래 P3 키와 ALIAS 공유 ── */
    "unit:toothbrush": { prio: "P1-1", name: "크리오 덴티메이트 시즌2 초극세모 칫솔 (40개 구성)", coupang: "", naver: "", gmarket_curator: "" },
    "unit:ansungtangmyun": { prio: "P1-2", name: "농심 안성탕면 125g (40개 구성)", coupang: "", naver: "", gmarket_curator: "" },
    "unit:shinramyun": { prio: "P1-3", name: "농심 신라면 120g (40개 구성)", coupang: "", naver: "", gmarket_curator: "" },
    "unit:coke":     { prio: "P1-4", name: "코카콜라음료 코카콜라 250ml (60개 구성)", coupang: "", naver: "", gmarket_curator: "" },
    "unit:canola":   { prio: "P1-5", name: "CJ제일제당 백설 카놀라유 900ml (12개 구성)", coupang: "", naver: "", gmarket_curator: "" },
    "unit:haetban":  { prio: "P1-6", name: "CJ제일제당 햇반 백미 210g (18개 구성)", coupang: "", naver: "", gmarket_curator: "" },
    "unit:toothpaste": { prio: "P1-7", name: "LG생활건강 페리오 뉴 후레쉬 알파 치약 170g (10개 구성)", coupang: "", naver: "", gmarket_curator: "" },
    "unit:pocari":   { prio: "P1-8", name: "동아오츠카 포카리스웨트 500ml (40개 구성)", coupang: "", naver: "", gmarket_curator: "" },
    "unit:isis":     { prio: "P1-9", name: "롯데칠성음료 아이시스 2L 무라벨 (24개 구성)",     coupang: "", naver: "", gmarket_curator: "" },
    "unit:spam":     { prio: "P1-10", name: "CJ제일제당 스팸 클래식 200g (20개 구성)", coupang: "", naver: "", gmarket_curator: "" },
    "unit:ketchup":  { prio: "P1-11", name: "오뚜기 토마토케찹 500g (20개 구성)", coupang: "", naver: "", gmarket_curator: "" },
    "unit:sugar":    { prio: "P1-12", name: "CJ제일제당 백설 하얀설탕 1kg (16개 구성)", coupang: "", naver: "", gmarket_curator: "" },
    "unit:haechandle-gochujang": { prio: "P1-13", name: "해찬들 100% 태양초 우리쌀 고추장 2kg (2개 구성)", coupang: "", naver: "", gmarket_curator: "" },
    "unit:haepyo-oil": { prio: "P1-14", name: "해표 식용유 1.8L (12개 구성)", coupang: "", naver: "", gmarket_curator: "" },
    "unit:jinramyun": { prio: "P1-15", name: "오뚜기 진라면 매운맛 120g (40개 구성)",        coupang: "", naver: "", gmarket_curator: "" },
    "unit:buldak":   { prio: "P1-16", name: "삼양 불닭볶음면 140g (40개 구성)",              coupang: "", naver: "", gmarket_curator: "" },
    "unit:jjapagetti": { prio: "P1-17", name: "농심 올리브 짜파게티 140g (40개 구성)",      coupang: "", naver: "", gmarket_curator: "" },
    "unit:bibigo-sagol": { prio: "P1-18", name: "CJ제일제당 비비고 사골곰탕 500g (18개 구성)", coupang: "", naver: "", gmarket_curator: "" },
    "unit:huggies":  { prio: "P1-19", name: "유한킴벌리 하기스 2025 맥스드라이 팬티형 4단계-남아용 (208매 구성)", coupang: "", naver: "", gmarket_curator: "" },
    "unit:dove-whitepeach": { prio: "P1-20", name: "도브 화이트피치 리밸런싱 바디워시 1000ml (2개 구성)", coupang: "", naver: "", gmarket_curator: "" },
    "unit:downy":    { prio: "P1-21", name: "다우니 초고농축 섬유유연제 리필 2.6L (3개 구성)", coupang: "", naver: "", gmarket_curator: "" },
    "unit:darkchoco": { prio: "P1-22", name: "켈로그 콘푸로스트 다크초코 550g (3개 구성)", coupang: "", naver: "", gmarket_curator: "" },
    "unit:bebesup":  { prio: "P1-23", name: "베베숲 오리진 물티슈 캡형 100매 (10팩)",       coupang: "", naver: "", gmarket_curator: "" },
    "unit:pongpong": { prio: "P1-24", name: "LG생활건강 퐁퐁 베이킹소다 주방세제 3L (4개 구성)", coupang: "", naver: "", gmarket_curator: "" },
    "unit:persil":   { prio: "P1-25", name: "퍼실 디스크 캡슐세제 30개입 (2개 구성)",        coupang: "", naver: "", gmarket_curator: "" },
    "unit:tuna":     { prio: "P1-26", name: "동원 라이트 스탠다드 참치 150g (12개 구성)",     coupang: "", naver: "", gmarket_curator: "" },
    "unit:headshoulders": { prio: "P1-27", name: "헤드앤숄더 가려운 두피케어 샴푸 850ml (2개 구성)", coupang: "", naver: "", gmarket_curator: "" },
    "unit:otogi-sesame-oil": { prio: "P1-28", name: "오뚜기 고소한 참기름 500ml (2개 구성)", coupang: "", naver: "", gmarket_curator: "" },
    "unit:kitchen":  { prio: "P1-29", name: "크리넥스 안심 3겹 키친타월 120매 12입 (2팩)",   coupang: "", naver: "", gmarket_curator: "" },
    "unit:maxim":    { prio: "P1-30", name: "맥심 모카골드 마일드 250T (4개 구성)",          coupang: "", naver: "", gmarket_curator: "" },
    "unit:beat":     { prio: "P1-31", name: "비트 진드기 침투세탁 리필 2L (3개 구성)",       coupang: "", naver: "", gmarket_curator: "" },
    "unit:samdasu":  { prio: "P1-32", name: "제주 삼다수 그린 무라벨 500ml (40개)",         coupang: "", naver: "", gmarket_curator: "" },

    /* ── P2 설 선물·새해 식단 4종 (/deals/seollal-trap/) ── */
    "seollal:case-harim":            { prio: "P2-1", name: "하림 닭가슴살 100g 30팩",                 coupang: "", naver: "", gmarket_curator: "" },
    "seollal:case-lactofit":         { prio: "P2-2", name: "종근당건강 락토핏 골드 50포 × 6통",        coupang: "", naver: "", gmarket_curator: "" },
    "seollal:case-everytime-balance":{ prio: "P2-3", name: "정관장 에브리타임 밸런스 30포 (단품)",     coupang: "", naver: "", gmarket_curator: "" },
    "seollal:case-everytime-soft":   { prio: "P2-4", name: "정관장 에브리타임 소프트 30포 (2개 세트)", coupang: "", naver: "", gmarket_curator: "" },

    /* ── P3 실부담 레이더 카드 (/deals/) — 키 = deal.id ── */
    "kleenex-deco-soft-30m-24roll-102mm": { prio: "P3", code: "P-001", name: "크리넥스 데코앤소프트 30m 24롤 (역전 허브 NO.33 겸용)", coupang: "", naver: "", gmarket_curator: "" },
    "shinil-ptc-heater-seh-t2000kp":      { prio: "P3", code: "004", name: "신일 PTC 온풍기 SEH-T2000KP", coupang: "", naver: "", gmarket_curator: "" },
    "dyson-supersonic-hd15-nickel-copper":{ prio: "P3", code: "005", name: "다이슨 슈퍼소닉 HD15",        coupang: "", naver: "", gmarket_curator: "" },
    "winix-humidifier-wlte750":           { prio: "P3", code: "003", name: "위닉스 가습기 WLTE750",      coupang: "", naver: "", gmarket_curator: "" },
    "samsung-eb-p4520":                   { prio: "P3", code: "001", name: "삼성 45W 보조배터리 EB-P4520", coupang: "", naver: "", gmarket_curator: "" }
  };
  /* 역전 허브 NO.33 은 레이더 P-001 과 같은 상품 → 링크 하나로 공유 */
  var ALIAS = { "unit:p001": "kleenex-deco-soft-30m-24roll-102mm" };

  /* 발급된 진짜 링크만 통과: https:// 로 시작, 공백·대괄호·'발급'·'준비중' 없음 */
  function valid(u) {
    return typeof u === "string" && /^https:\/\/[^\s\[\]<>"']+$/.test(u) && !/발급|준비중|삽입/.test(u);
  }
  function entry(key) { return items[ALIAS[key] || key] || null; }
  function get(key, net) { var e = entry(key); return e && valid(e[net]) ? e[net] : null; }
  function available(key) {
    var out = [];
    for (var n in NETWORKS) { var u = get(key, n); if (u) out.push({ network: n, url: u, label: NETWORKS[n].button, name: NETWORKS[n].name }); }
    return out;
  }
  function map(net) {
    var m = {};
    for (var k in items) { var u = get(k, net); if (u) m[k] = u; }
    for (var a in ALIAS) { var v = get(a, net); if (v) m[a] = v; }
    return m;
  }

  /* 유입 추적 링크(유튜브·인스타·DM·블로그 → 실부담 레이더) 만들기
     예) track("D-001", "instagram", "dm", "A") →
         .../deals/?v=D-001&utm_source=instagram&utm_medium=dm&utm_campaign=D-001&utm_content=A */
  var BASE = "https://skythink1-collab.github.io/seller-tools/deals/";
  function track(code, source, medium, variant, path) {
    var q = "v=" + encodeURIComponent(code) +
      "&utm_source=" + encodeURIComponent(source) +
      "&utm_medium=" + encodeURIComponent(medium || "social") +
      "&utm_campaign=" + encodeURIComponent(code) +
      (variant ? "&utm_content=" + encodeURIComponent(variant) : "");
    return BASE + (path || "") + "?" + q;
  }

  /* 페이지의 [data-aff="키"] 자리에 발급된 링크 버튼만 그립니다(없으면 자리 숨김) */
  function fill(doc) {
    doc = doc || root.document;
    if (!doc) return;
    var slots = doc.querySelectorAll("[data-aff]");
    for (var i = 0; i < slots.length; i++) {
      var s = slots[i], list = available(s.getAttribute("data-aff"));
      if (!list.length) { s.hidden = true; continue; }
      s.hidden = false;
      s.innerHTML = list.map(function (x) {
        return '<a class="aff-btn" data-net="' + x.network + '" href="' + x.url +
          '" target="_blank" rel="nofollow sponsored noopener">' + x.label + "</a>";
      }).join("");
    }
  }

  /* GA4 측정 ID (예: "G-XXXXXXXXXX") — 여기 1곳에 입력하면 전 허브 클릭 추적이 자동 ON */
  var GA4_ID = "";

  var API = { updated: "2026-12-31", ga4Id: GA4_ID, networks: NETWORKS, disclosure: DISCLOSURE, items: items, alias: ALIAS,
              valid: valid, get: get, available: available, map: map, track: track, fill: fill };
  root.SILBUDAM_AFF = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : globalThis);

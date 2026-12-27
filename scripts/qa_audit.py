#!/usr/bin/env python3
"""실부담 레이더(deals/) 출시 전 QA — 0 errors 여야 push.

검사 항목
  E1 노출 금지 미완성 문구 ([단축링크 발급 후 삽입]·[제휴 링크 준비중]·[실측 필요]·TODO 등)
  E2 공정위 고지: 3사(쿠팡 파트너스·네이버 쇼핑 커넥트·G마켓 큐레이터) + '수수료' 명시, 표준 문장 일치
  E3 제휴 링크 단일 소스: 각 페이지가 affiliate-links.js 를 읽고, HTML 안에 단축링크(link.coupang.com 등) 하드코딩 금지
  E4 affiliate-links.js 값 검사: 빈 값("") 또는 https:// 진짜 링크만 허용
  E5 실측 시각: 페이지에 'YYYY-MM-DD HH:MM' 또는 'HH:MM~HH:MM … 실측' 형태의 시각 표기 1개 이상
  E6 유입 추적 링크(skythink1-collab.github.io/seller-tools/deals 로 들어오는 링크)에 ?v=와 utm_source 동반
사용: python3 scripts/qa_audit.py   (종료코드 0 = 통과)
"""
import re, sys, pathlib, json

ROOT = pathlib.Path(__file__).resolve().parent.parent
DEALS = ROOT / "deals"
AFF = DEALS / "affiliate-links.js"
PAGES = sorted(DEALS.glob("**/index.html"))
FORBIDDEN = ["발급 후 삽입", "링크 준비중", "[실측 필요]", "실측 필요]", "TODO", "TBD", "단축링크 삽입", "[링크]", "링크 삽입 예정"]
NETS = ["쿠팡 파트너스", "네이버 쇼핑 커넥트", "G마켓 큐레이터"]
HARDCODE = re.compile(r"https?://(link\.coupang\.com|coupa\.ng|naver\.me|link\.gmarket\.co\.kr)/[^\s\"'<>]*")
TIME = re.compile(r"(\d{4}[-.]\d{2}[-.]\d{2}[ T]\d{2}:\d{2})|(\d{2}:\d{2}\s*[~–-]\s*\d{2}:\d{2}[^<]{0,40}실측)|(실측[^<]{0,20}\d{2}:\d{2})|(verifiedAt\":\"\d{4}-\d{2}-\d{2}T\d{2}:\d{2})")
INBOUND = re.compile(r"https://skythink1-collab\.github\.io/seller-tools/deals/[^\s\"'<>]*\?[^\s\"'<>]*")

errors, warns = [], []
def err(f, msg): errors.append(f"[ERROR] {f}: {msg}")
def warn(f, msg): warns.append(f"[WARN]  {f}: {msg}")

def canonical_disclosure():
    m = re.search(r'var DISCLOSURE =\s*((?:"[^"]*"\s*\+?\s*)+);', AFF.read_text(encoding="utf-8"))
    return "".join(re.findall(r'"([^"]*)"', m.group(1))) if m else None

def visible_text(html):
    html = re.sub(r"<!--.*?-->", "", html, flags=re.S)
    return html

if not AFF.exists():
    err("deals/affiliate-links.js", "파일 없음")
    canon = None
else:
    js = AFF.read_text(encoding="utf-8")
    canon = canonical_disclosure()
    if not canon:
        err(AFF.name, "DISCLOSURE 표준 문장을 찾지 못함")
    else:
        for n in NETS:
            if n not in canon: err(AFF.name, f"DISCLOSURE 에 '{n}' 없음")
    for key, net, val in re.findall(r'"([^"]+)":\s*\{[^}]*?\}', js) and []:
        pass
    for m in re.finditer(r'(coupang|naver|gmarket_curator):\s*"([^"]*)"', js):
        net, val = m.group(1), m.group(2)
        if val == "": continue
        if not re.match(r"^https://[^\s\[\]<>\"']+$", val) or re.search("발급|준비중|삽입", val):
            line = js[:m.start()].count("\n") + 1
            err(AFF.name, f"{line}행 {net} 값이 진짜 링크가 아님: {val[:60]}")

for p in PAGES:
    rel = p.relative_to(ROOT).as_posix()
    t = p.read_text(encoding="utf-8")
    vis = visible_text(t)
    for s in FORBIDDEN:
        c = vis.count(s)
        if c: err(rel, f"미완성 문구 '{s}' {c}곳 노출")
    if "affiliate-links.js" not in t:
        err(rel, "affiliate-links.js 를 읽지 않음(링크 단일 소스 위반)")
    for m in HARDCODE.finditer(t):
        err(rel, f"단축링크 하드코딩(affiliate-links.js 로 옮길 것): {m.group(0)[:60]}")
    d = re.search(r'class="disclosure">(.*?)</div>', t, re.S)
    if not d:
        err(rel, "공정위 고지 블록(.disclosure) 없음")
    else:
        block = re.sub(r"<[^>]+>", "", d.group(1))
        for n in NETS:
            if n not in block: err(rel, f"공정위 고지에 '{n}' 미명시")
        if "수수료" not in block: err(rel, "공정위 고지에 '수수료' 미명시")
        if canon and canon not in re.sub(r"\s+", " ", block): err(rel, "공정위 고지가 affiliate-links.js 표준 문장과 다름")
    if not TIME.search(t):
        err(rel, "실측 시각(HH:MM) 표기 없음 — 날짜만 있음")
    for m in INBOUND.finditer(t):
        u = m.group(0)
        if "og.png" in u: continue
        if ("utm_source=" in u) != ("v=" in u):
            err(rel, f"유입 링크에 ?v= 와 utm_source 를 함께 붙일 것: {u[:80]}")

if not PAGES:
    err("deals/", "검사할 페이지 없음")

for line in warns + errors:
    print(line)
print(f"\nqa_audit: {len(PAGES)} pages · {len(errors)} errors · {len(warns)} warnings")
sys.exit(1 if errors else 0)

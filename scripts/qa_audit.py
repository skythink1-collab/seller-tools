#!/usr/bin/env python3
"""실부담 레이더 & seller-tools 통합 출시 전 QA 게이트 — 0 errors 여야 push.

검사 항목
  [deals/ 수익·규정 검사 — E1~E6]
  E1 노출 금지 미완성 문구 ([단축링크 발급 후 삽입]·[제휴 링크 준비중]·[실측 필요]·TODO 등)
  E2 공정위 고지: 3사(쿠팡 파트너스·네이버 쇼핑 커넥트·G마켓 큐레이터) + '수수료' 명시, 표준 문장 일치
  E3 제휴 링크 단일 소스: 각 deals 페이지가 affiliate-links.js 를 읽고 HTML 안 단축링크 하드코딩 금지
  E4 affiliate-links.js 값 검사: 빈 값("") 또는 https:// 진짜 링크만 허용
  E5 실측 시각: 페이지에 'YYYY-MM-DD HH:MM' 또는 'HH:MM~HH:MM … 실측' 형태의 시각 표기 1개 이상
  E6 유입 추적 링크(skythink1-collab.github.io/seller-tools/deals 로 들어오는 링크)에 ?v=와 utm_source 동반

  [전 사이트 무결성·동기화 검사 — E7~E11]
  E7 전 HTML 페이지(146+) 상대경로·내부 링크·OG/Twitter 이미지 404 검사
  E8 <script type="application/json"> 및 JSON-LD 문법 유효성 검증
  E9 sitemap.xml XML 유효성 및 전체 HTML 페이지 100% 등재 확인
  E10 단위단가 역전 허브(unit-trap) 실측 건수 ↔ 타 허브(index·deals·seollal-trap·silson) 건수 동기화
  E11 핵심 5개 허브(deals·unit-trap·seollal-trap·silson·unit-calc) radar-track.js 탑재 확인
사용: python3 scripts/qa_audit.py   (종료코드 0 = 통과)
"""
import json
import os
import pathlib
import re
import sys
import xml.etree.ElementTree as ET
from urllib.parse import urljoin, urlparse

ROOT = pathlib.Path(__file__).resolve().parent.parent
BASE_URL = "https://skythink1-collab.github.io/seller-tools/"
DEALS = ROOT / "deals"
AFF = DEALS / "affiliate-links.js"
DEALS_PAGES = sorted(DEALS.glob("**/index.html"))
ALL_HTML = sorted(
    p for p in ROOT.rglob("*.html")
    if ".git" not in p.parts and ".github" not in p.parts and not p.name.startswith("google")
)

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


def strip_comments(html):
    return re.sub(r"<!--.*?-->", "", html, flags=re.S)


# --- E4: affiliate-links.js check ---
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
            if n not in canon:
                err(AFF.name, f"DISCLOSURE 에 '{n}' 없음")
    for m in re.finditer(r'(coupang|naver|gmarket_curator):\s*"([^"]*)"', js):
        net, val = m.group(1), m.group(2)
        if val == "":
            continue
        if not re.match(r"^https://[^\s\[\]<>\"']+$", val) or re.search("발급|준비중|삽입", val):
            line = js[:m.start()].count("\n") + 1
            err(AFF.name, f"{line}행 {net} 값이 진짜 링크가 아님: {val[:60]}")

# --- E1~E3, E5~E6: deals/ checks ---
for p in DEALS_PAGES:
    rel = p.relative_to(ROOT).as_posix()
    t = p.read_text(encoding="utf-8")
    vis = strip_comments(t)
    for s in FORBIDDEN:
        c = vis.count(s)
        if c:
            err(rel, f"[E1] 미완성 문구 '{s}' {c}곳 노출")
    if "affiliate-links.js" not in t:
        err(rel, "[E3] affiliate-links.js 를 읽지 않음(링크 단일 소스 위반)")
    for m in HARDCODE.finditer(t):
        err(rel, f"[E3] 단축링크 하드코딩(affiliate-links.js 로 옮길 것): {m.group(0)[:60]}")
    d = re.search(r'class="disclosure">(.*?)</div>', t, re.S)
    if not d:
        err(rel, "[E2] 공정위 고지 블록(.disclosure) 없음")
    else:
        block = re.sub(r"<[^>]+>", "", d.group(1))
        for n in NETS:
            if n not in block:
                err(rel, f"[E2] 공정위 고지에 '{n}' 미명시")
        if "수수료" not in block:
            err(rel, "[E2] 공정위 고지에 '수수료' 미명시")
        if canon and canon not in re.sub(r"\s+", " ", block):
            err(rel, "[E2] 공정위 고지가 affiliate-links.js 표준 문장과 다름")
    if not TIME.search(t):
        err(rel, "[E5] 실측 시각(HH:MM) 표기 없음 — 날짜만 있음")
    for m in INBOUND.finditer(t):
        u = m.group(0)
        if "og.png" in u:
            continue
        if ("utm_source=" in u) != ("v=" in u):
            err(rel, f"[E6] 유입 링크에 ?v= 와 utm_source 를 함께 붙일 것: {u[:80]}")

if not DEALS_PAGES:
    err("deals/", "검사할 페이지 없음")

# --- E7~E8: Repo-wide 404 internal links, OG images & JSON/JSON-LD ---
for p in ALL_HTML:
    rel = p.relative_to(ROOT).as_posix()
    t = p.read_text(encoding="utf-8", errors="ignore")
    page_url = BASE_URL + (rel[:-10] if rel.endswith("index.html") else rel)

    for attr, val in re.findall(r'(href|src|content)="([^"]+)"', t):
        if "${" in val or "' +" in val or '" +' in val or val.startswith(("mailto:", "tel:", "javascript:", "#", "data:")):
            continue
        if attr == "content" and not val.startswith(BASE_URL):
            continue
        if val.startswith(("http://", "https://")):
            if not val.startswith(BASE_URL):
                continue
            resolved = val
        else:
            if attr == "content":
                continue
            resolved = urljoin(page_url, val)

        path = urlparse(resolved).path
        if not path.startswith("/seller-tools/"):
            err(rel, f'[E7] 경로 이탈: {attr}="{val}" -> {path}')
            continue
        sub = path[len("/seller-tools/"):]
        if sub == "" or sub.endswith("/"):
            sub += "index.html"
        if not (ROOT / sub).exists():
            err(rel, f'[E7] 404 깨진 링크: {attr}="{val}" (없는 파일: {sub})')

    for jtype, jbody in re.findall(r'<script[^>]*type="application/(json|ld\+json)"[^>]*>(.*?)</script>', t, re.S | re.I):
        try:
            json.loads(jbody)
        except Exception as e:
            err(rel, f"[E8] 잘못된 {jtype}: {e}")

# --- E9: sitemap.xml 100% coverage ---
sm_path = ROOT / "sitemap.xml"
if not sm_path.exists():
    err("sitemap.xml", "[E9] sitemap.xml 없음")
else:
    try:
        tree = ET.parse(sm_path)
        ns = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
        locs = {u.find("sm:loc", ns).text.strip() for u in tree.findall("sm:url", ns) if u.find("sm:loc", ns) is not None}
        for p in ALL_HTML:
            rel = p.relative_to(ROOT).as_posix()
            u1 = BASE_URL + (rel[:-10] if rel.endswith("index.html") else rel)
            u2 = BASE_URL + rel
            if u1 not in locs and u2 not in locs:
                err("sitemap.xml", f"[E9] 페이지 누락: {rel} ({u1})")
    except Exception as e:
        err("sitemap.xml", f"[E9] XML 파싱 오류: {e}")

# --- E10~E11: Cross-hub case count sync & radar-track.js presence ---
ut_path = DEALS / "unit-trap/index.html"
if ut_path.exists():
    ut_txt = ut_path.read_text(encoding="utf-8")
    m = re.search(r'<script id="traps-data" type="application/json">(.*?)</script>', ut_txt, re.S)
    if m:
        actual_cases = len(json.loads(m.group(1)).get("cases", []))
        siblings = [
            ("index.html", r"단위단가 역전 허브[^\n<]*?(\d+)건"),
            ("deals/index.html", r"단위단가 역전 랭킹 허브[^\n<]*?(\d+)건"),
            ("deals/seollal-trap/index.html", r"단위단가 역전 허브[^\n<]*?(\d+)건"),
            ("silson/index.html", r"단위단가 역전 허브[^\n]*?(\d+)건"),
        ]
        for rel, pat in siblings:
            fp = ROOT / rel
            if fp.exists():
                mm = re.search(pat, fp.read_text(encoding="utf-8"))
                if not mm:
                    warn(rel, "[E10] unit-trap 건수 표기 미확인")
                elif int(mm.group(1)) != actual_cases:
                    err(rel, f"[E10] 건수 불일치: {mm.group(1)}건 표기 (실제 unit-trap {actual_cases}건)")

for rel in ["deals/index.html", "deals/unit-trap/index.html", "deals/seollal-trap/index.html", "silson/index.html", "unit-calc/index.html"]:
    fp = ROOT / rel
    if fp.exists() and "radar-track.js" not in fp.read_text(encoding="utf-8"):
        err(rel, "[E11] radar-track.js 미탑재")

for line in warns + errors:
    print(line)
print(f"\nqa_audit: {len(ALL_HTML)} total HTML ({len(DEALS_PAGES)} deals) · {len(errors)} errors · {len(warns)} warnings")
sys.exit(1 if errors else 0)

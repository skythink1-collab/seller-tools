# 셀러 성장 도구 5종 · Free Seller Tools

회원가입·설치·결제 없이 브라우저에서 바로 쓰는 실무 웹툴 모음입니다.
모든 도구는 의존성 없는 단일 HTML 파일(HTML·CSS·JS)로 만들어졌고, 입력한 값은 서버로 전송되지 않습니다.

**라이브 사이트 → https://skythink1-collab.github.io/seller-tools/**

검색·공유용 메타: 모든 도구 페이지에 `canonical`, OpenGraph(`og:title·description·url·image`), Twitter 카드가 들어 있습니다. OG 이미지는 각 도구 폴더의 `og.png`(1200×630)이고, `margin`만 `og-ko.png`·`og-en.png`를 따로 씁니다. 새 이미지를 만들 때는 `../og-build/make_og.py`를 실행합니다(폴더별 배경색·문구는 `PAGES` 목록에서 수정).

| 도구 | Live | 소스 |
|---|---|---|
| 쇼핑몰 마진 계산기 (한국어) | [/margin/](https://skythink1-collab.github.io/seller-tools/margin/) | `margin/index.html` |
| Profit & Break-Even ROAS Calculator (English) | [/margin/en.html](https://skythink1-collab.github.io/seller-tools/margin/en.html) | `margin/en.html` |
| AI 상세페이지 X-Ray 진단 | [/xray/](https://skythink1-collab.github.io/seller-tools/xray/) | `xray/index.html` |
| 해외 리스팅 로컬라이저 (아마존·쇼피파이·큐텐) | [/localize/](https://skythink1-collab.github.io/seller-tools/localize/) | `localize/index.html` |
| 커머스 카피 스튜디오 (상품명·숏폼 대본) | [/copy/](https://skythink1-collab.github.io/seller-tools/copy/) | `copy/index.html` |
| K-Pop 컴백·콘서트 트래커 | [/kpop/](https://skythink1-collab.github.io/seller-tools/kpop/) | `kpop/index.html` |
| 오늘의 최저가 · 핫딜 큐레이션 (매일 업데이트) | [/deals/](https://skythink1-collab.github.io/seller-tools/deals/) | `deals/index.html` |
| 영문 가이드 허브 (SEO) | [/guides/](https://skythink1-collab.github.io/seller-tools/guides/) | `guides/index.html` |
| Shopify·DTC 마진 프레임워크 2026 | [/guides/shopify-dtc-margin-framework.html](https://skythink1-collab.github.io/seller-tools/guides/shopify-dtc-margin-framework.html) | `guides/shopify-dtc-margin-framework.html` |
| Korea Pharmacy & Olive Young 2026 | [/guides/korea-pharmacy-oliveyoung-2026.html](https://skythink1-collab.github.io/seller-tools/guides/korea-pharmacy-oliveyoung-2026.html) | `guides/korea-pharmacy-oliveyoung-2026.html` |
| Seoul & Busan K-Pop Pilgrimage 2026 | [/guides/seoul-busan-kpop-pilgrimage-2026.html](https://skythink1-collab.github.io/seller-tools/guides/seoul-busan-kpop-pilgrimage-2026.html) | `guides/seoul-busan-kpop-pilgrimage-2026.html` |

## 각 도구가 하는 일

- **마진 계산기** — 판매가·매입원가·배송비·플랫폼 수수료·반품률·광고비를 넣으면 개당 순이익, 마진율, 손익분기 ROAS, 1건당 한계 광고비, 목표 월순익 달성 필요 판매량을 계산합니다. 스마트스토어·쿠팡·자사몰 수수료 프리셋 포함.
- **X-Ray** — 상품 정보와 상세페이지 카피를 넣으면 12블록 전환 프레임워크로 수익 누수 Top 5, 전환 점수, 리라이팅 훅, 월 추가 순이익 시뮬레이션을 보여 줍니다.
- **해외 리스팅 로컬라이저** — 국문 상품명·카테고리·소구점·원문 카피를 넣으면 미국 아마존·쇼피파이 영문 리스팅(제목·불릿 5개·A+ 모듈·백엔드 검색어)과 일본 큐텐 일문 리스팅(商品名·5つのポイント·商品説明·検索キーワード)을 생성합니다. 입력에서 FDA/FTC·薬機法·표시광고법 위험 표현을 찾아 현지어 대체 표현을 제시하고, ml→fl oz·정→tablets 등 단위를 변환합니다. 무료 3건/월 이후에는 Pro 사전신청 안내가 뜨고, 사용량은 브라우저 localStorage에만 저장됩니다.
- **카피 스튜디오** — 상품명·카테고리·핵심 혜택으로 네이버(50자)·쿠팡(100자)·릴스·틱톡 규격에 맞춘 제목 5개와 30초 숏폼 대본 3편을 만들고, 표시광고법 위험 표현을 점검합니다.
- **K-Pop 트래커** — 컴백 카운트다운, 포토카드 컬렉션 진행률, 콘서트 준비 체크리스트. 데이터는 브라우저 localStorage에만 저장됩니다.
- **오늘의 최저가** — 카테고리(생활·겨울가전 / 테크 / K-뷰티 / 글로벌 직구) 필터, 검색, 할인율 정렬을 갖춘 핫딜 큐레이션. 상품 데이터는 `deals/index.html`의 `deals-data` JSON 블록에 들어가고, 제휴 ID·리다이렉트는 같은 파일의 `CONFIG` 객체 하나만 고치면 전체 링크에 반영됩니다. 원본 데이터는 `../deals-curation/deals.json`이며 `../deals-curation/build_deals.py`가 주입합니다.

## 배포

GitHub Pages, `main` 브랜치 루트에서 서빙합니다. 빌드 단계나 외부 CDN·폰트 의존성은 없습니다.
검색엔진용 `sitemap.xml`·`robots.txt`는 사이트 루트에 있고, 새 페이지를 추가하면 `sitemap.xml`에 URL도 함께 넣습니다.
각 도구 안의 수익화 링크는 해당 HTML의 `LINKS` 객체에서 교체합니다.

© 2026 권영돌 · 문의 skythink1@gmail.com

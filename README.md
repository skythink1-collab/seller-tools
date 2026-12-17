# 셀러 성장 도구 6종 · Free Seller Tools

회원가입·설치·결제 없이 브라우저에서 바로 쓰는 실무 웹툴 모음입니다.
모든 도구는 의존성 없는 단일 HTML 파일(HTML·CSS·JS)로 만들어졌고, 입력한 값은 서버로 전송되지 않습니다.

**라이브 사이트 → https://skythink1-collab.github.io/seller-tools/**

검색·공유용 메타: 모든 도구 페이지에 `canonical`, OpenGraph(`og:title·description·url·image`), Twitter 카드가 들어 있습니다. OG 이미지는 각 도구 폴더의 `og.png`(1200×630)이고, `margin`만 `og-ko.png`·`og-en.png`를 따로 씁니다. 새 이미지를 만들 때는 `../og-build/make_og.py`를 실행합니다(폴더별 배경색·문구는 `PAGES` 목록에서 수정).

| 도구 | Live | 소스 |
|---|---|---|
| **B2B 에이전시 · 기업 도입 (한국어)** | [/agency/](https://skythink1-collab.github.io/seller-tools/agency/) | `agency/index.html` · `agency/agency.css` |
| **B2B agency (English)** | [/agency/en.html](https://skythink1-collab.github.io/seller-tools/agency/en.html) | `agency/en.html` · `agency/agency.css` |
| **Seller Tools — English entry (tools·localizer walkthrough·kits)** | [/en.html](https://skythink1-collab.github.io/seller-tools/en.html) | `en.html` (원본 `../global-launch-kit/english-entry/en.html`) |
| **Japanese entry — ソウル実践ガイド11選 (일본인 관광객 유입 허브)** | [/jp.html](https://skythink1-collab.github.io/seller-tools/jp.html) | `jp.html` (손으로 유지) |
| 쇼핑몰 마진 계산기 (한국어) | [/margin/](https://skythink1-collab.github.io/seller-tools/margin/) | `margin/index.html` |
| Profit & Break-Even ROAS Calculator (English) | [/margin/en.html](https://skythink1-collab.github.io/seller-tools/margin/en.html) | `margin/en.html` |
| AI 상세페이지 X-Ray 진단 | [/xray/](https://skythink1-collab.github.io/seller-tools/xray/) | `xray/index.html` |
| 해외 리스팅 로컬라이저 (아마존·쇼피파이·큐텐) | [/localize/](https://skythink1-collab.github.io/seller-tools/localize/) | `localize/index.html` |
| 커머스 카피 스튜디오 (상품명·숏폼 대본) | [/copy/](https://skythink1-collab.github.io/seller-tools/copy/) | `copy/index.html` |
| K-Pop 컴백·콘서트 트래커 | [/kpop/](https://skythink1-collab.github.io/seller-tools/kpop/) | `kpop/index.html` |
| 단가 계산기 (1매·100ml·단백질 1g당 4개 비교) | [/unit-calc/](https://skythink1-collab.github.io/seller-tools/unit-calc/) | `unit-calc/index.html` |
| 오늘의 최저가 · 핫딜 큐레이션 (매일 업데이트) | [/deals/](https://skythink1-collab.github.io/seller-tools/deals/) | `deals/index.html` |
| 영문 가이드 허브 (SEO) | [/guides/](https://skythink1-collab.github.io/seller-tools/guides/) | `guides/index.html` |
| Shopify·DTC 마진 프레임워크 2026 | [/guides/shopify-dtc-margin-framework.html](https://skythink1-collab.github.io/seller-tools/guides/shopify-dtc-margin-framework.html) | `guides/shopify-dtc-margin-framework.html` |
| Korea Pharmacy & Olive Young 2026 | [/guides/korea-pharmacy-oliveyoung-2026.html](https://skythink1-collab.github.io/seller-tools/guides/korea-pharmacy-oliveyoung-2026.html) | `guides/korea-pharmacy-oliveyoung-2026.html` |
| Seoul & Busan K-Pop Pilgrimage 2026 | [/guides/seoul-busan-kpop-pilgrimage-2026.html](https://skythink1-collab.github.io/seller-tools/guides/seoul-busan-kpop-pilgrimage-2026.html) | `guides/seoul-busan-kpop-pilgrimage-2026.html` |
| 롱테일 라이브러리 허브 (영문 45편 + 일본어 25편 + 한국어 2편 = 72편) | [/p/](https://skythink1-collab.github.io/seller-tools/p/) | `p/index.html` · `p/assets/pseo.css` · 생성기 `../pseo-generator/build_pseo.py` |
| K-뷰티 소싱 10편 (PDRN·올리브영 어워즈 2편·약국 2편·레티날·선크림·헤트라스·무신사·두쫀쿠) | `/p/pdrn-serum-korea-sourcing.html` 등 | `../pseo-generator/pages/kbeauty_a.py`·`kbeauty_b.py` |
| K-Pop 성지순례 6편 (성수·홍대·강남·부산·티머니·폐업) | `/p/seoul-seongsu-kpop-spots.html` 등 | `../pseo-generator/pages/kpop.py` |
| K-Pop 티켓팅·공연장 2편 (NOL World·Melon·YES24 비교 / 서울·싱가포르 공연장 동선·반입 규정) | [/p/kpop-concert-tickets-foreigners-2027.html](https://skythink1-collab.github.io/seller-tools/p/kpop-concert-tickets-foreigners-2027.html) · [/p/kpop-concert-venues-seoul-singapore.html](https://skythink1-collab.github.io/seller-tools/p/kpop-concert-venues-seoul-singapore.html) | `../pseo-generator/pages/tickets.py` |
| 해외 판매 규제·수수료 6편 (FDA·약기법·ROAS·FBA·MoCRA·숏폼) | `/p/amazon-us-cosmetics-fda-prohibited-claims.html` 등 | `../pseo-generator/pages/seller.py` |
| 성수 맛집 일본어 1편 (聖水グルメBEST10) | [/p/seongsu-gourmet-japanese-2026.html](https://skythink1-collab.github.io/seller-tools/p/seongsu-gourmet-japanese-2026.html) | `p/seongsu-gourmet-japanese-2026.html` (손으로 유지) · 원본 내용 `../seongsu-gourmet-jp/seo-article-jp.html` |
| 올리브영 어워즈WEEK 일본어 (オリーブヤング アワードWEEK 12/18〜24) | [/p/olive-young-awards-2026-sale-jp.html](https://skythink1-collab.github.io/seller-tools/p/olive-young-awards-2026-sale-jp.html) | `p/olive-young-awards-2026-sale-jp.html` (손으로 유지) · 영문 원문 `p/olive-young-awards-2026-sale-guide.html` · 생성기 `JA_TWINS` |
| 한국 약국 흉터·여드름 연고 일본어 (韓国薬局の傷あと・ニキビ軟膏) | [/p/korea-pharmacy-acne-scar-creams-jp.html](https://skythink1-collab.github.io/seller-tools/p/korea-pharmacy-acne-scar-creams-jp.html) | `p/korea-pharmacy-acne-scar-creams-jp.html` (손으로 유지) · 영문 원문 `p/korea-pharmacy-acne-scar-creams-2026.html` · 생성기 `JA_TWINS` |
| 북촌 17시 과태료 일본어 (北村韓屋村 17時ルール) | [/p/bukchon-hanok-1700-curfew-fine-2026-jp.html](https://skythink1-collab.github.io/seller-tools/p/bukchon-hanok-1700-curfew-fine-2026-jp.html) | `p/bukchon-hanok-1700-curfew-fine-2026-jp.html` (손으로 유지) · 영문 원문 `p/bukchon-hanok-1700-curfew-fine-2026.html` · 생성기 `JA_TWINS` |
| 즉시 텍스리펀 일본어 (韓国 免税還付 2026) | [/p/korea-tax-refund-2026-airport-instant-jp.html](https://skythink1-collab.github.io/seller-tools/p/korea-tax-refund-2026-airport-instant-jp.html) | `p/korea-tax-refund-2026-airport-instant-jp.html` (손으로 유지) · 영문 원문 `p/korea-tax-refund-2026-airport-instant.html` · 생성기 `JA_TWINS` |
| K-POP 티켓팅 일본어 (韓国K-POPチケットを海外から買う 2027) | [/p/kpop-concert-tickets-foreigners-2027-jp.html](https://skythink1-collab.github.io/seller-tools/p/kpop-concert-tickets-foreigners-2027-jp.html) | `p/kpop-concert-tickets-foreigners-2027-jp.html` (손으로 유지) · 영문 원문 `p/kpop-concert-tickets-foreigners-2027.html` · 생성기 `JA_TWINS` |
| K-POP 공연장 일본어 (K-POP会場 ソウル・シンガポール) | [/p/kpop-concert-venues-seoul-singapore-jp.html](https://skythink1-collab.github.io/seller-tools/p/kpop-concert-venues-seoul-singapore-jp.html) | `p/kpop-concert-venues-seoul-singapore-jp.html` (손으로 유지) · 영문 원문 `p/kpop-concert-venues-seoul-singapore.html` · 생성기 `JA_TWINS` |
| 성수 12월 팝업 일본어 (聖水（ソンス）ポップアップ75件) | [/p/seongsu-popups-december-2026-route-jp.html](https://skythink1-collab.github.io/seller-tools/p/seongsu-popups-december-2026-route-jp.html) | `p/seongsu-popups-december-2026-route-jp.html` (손으로 유지) · 영문 원문 `p/seongsu-popups-december-2026-route.html` · 생성기 `JA_TWINS` |
| 서울 교통카드 영·일 2편 (기후동행 단기권·T-money·WOWPASS / 気候同行カード・T-money・WOWPASS) | [/p/seoul-transit-cards-climate-tmoney-wowpass-2026.html](https://skythink1-collab.github.io/seller-tools/p/seoul-transit-cards-climate-tmoney-wowpass-2026.html) · [/p/…-jp.html](https://skythink1-collab.github.io/seller-tools/p/seoul-transit-cards-climate-tmoney-wowpass-2026-jp.html) | `p/` 두 파일 (손으로 유지) · 생성기 `MANUAL_PAGES` + `MANUAL_JA_TWINS` |
| 서울↔부산 KTX 영·일 2편 (운임·2개월 예약·환불표·패스·대행) | [/p/seoul-busan-ktx-srt-booking-2026.html](https://skythink1-collab.github.io/seller-tools/p/seoul-busan-ktx-srt-booking-2026.html) · [/p/…-jp.html](https://skythink1-collab.github.io/seller-tools/p/seoul-busan-ktx-srt-booking-2026-jp.html) | `p/` 두 파일 (손으로 유지) · 생성기 `MANUAL_PAGES` + `MANUAL_JA_TWINS` |
| 서울 짐 보관·캐리어 배송 영·일 2편 (T-Locker 3시간 2,000원·T-Luggage 12시 마감·짐캐리·인천공항 카운터) | [/p/seoul-luggage-storage-delivery-2026.html](https://skythink1-collab.github.io/seller-tools/p/seoul-luggage-storage-delivery-2026.html) · [/p/…-jp.html](https://skythink1-collab.github.io/seller-tools/p/seoul-luggage-storage-delivery-2026-jp.html) | `p/` 두 파일 (손으로 유지) · 생성기 `MANUAL_PAGES` + `MANUAL_JA_TWINS` |
| 한국 편의점 완벽가이드 영·일 2편 (1+1/2+1·교차증정, 즉시 텍스리펀 15,000원, 글로벌 ATM, T-money 현금 충전, 4,600원 야식, 반값택배) | [/p/korea-convenience-store-guide-2026.html](https://skythink1-collab.github.io/seller-tools/p/korea-convenience-store-guide-2026.html) · [/p/…-jp.html](https://skythink1-collab.github.io/seller-tools/p/korea-convenience-store-guide-2026-jp.html) | `p/` 두 파일 (손으로 유지) · 생성기 `MANUAL_PAGES` + `MANUAL_JA_TWINS` |
| 서울 찜질방·사우나 영·일 2편 (스파렉스 동대문 昼 ₩14,000·夜 ₩16,000·20:00 경계·24시간, 만 19세 미만 22:00~05:00 제한, 세신 ₩25,000~, 아쿠아필드 ₩26,000·6h, 씨메르 겨울 ₩70,000, 스파레이 여성전용 ₩22,000, 스파앳홈 24h, 드래곤힐스파 폐업) | [/p/seoul-jjimjilbang-korean-sauna-guide-2026.html](https://skythink1-collab.github.io/seller-tools/p/seoul-jjimjilbang-korean-sauna-guide-2026.html) · [/p/…-jp.html](https://skythink1-collab.github.io/seller-tools/p/seoul-jjimjilbang-korean-sauna-guide-2026-jp.html) | `p/` 두 파일 (손으로 유지) · 생성기 `MANUAL_PAGES` + `MANUAL_JA_TWINS` |
| 텍스리펀·면세품 인도장 영·일 2편 (즉시환급 15,000원/100만원 미만/입국당 500만원, 인천 T1 28게이트 키오스크 24h vs 유인 07:00~22:00, 롯데 인도장 T1 04:30·T2 05:00, 출국시각별 주문 마감, 액체류 100ml·STEB, 귀국 $800) | [/p/korea-tax-refund-duty-free-pickup-2026.html](https://skythink1-collab.github.io/seller-tools/p/korea-tax-refund-duty-free-pickup-2026.html) · [/p/…-jp.html](https://skythink1-collab.github.io/seller-tools/p/korea-tax-refund-duty-free-pickup-2026-jp.html) | `p/` 두 파일 (손으로 유지) · 생성기 `MANUAL_PAGES` + `MANUAL_JA_TWINS` |
| 한국 다이소 영·일 2편 (500~5,000원 6단계 균일가·5,000원 초과 없음·1,000원 이하 50%·2,000원 이하 80%, 명동역점 B1~12층 약 500평·10:00~22:00·외국인 매출 60~70%·셀프계산대 30여 대, 명동본점·홍대2호점·강남고속버스터미널점, VT 리들샷 100/300 2ml×6 ₩3,000·손앤박·어퓨·본셉·바세린과 구매 제한, 다이소 마데카솔은 의약외품(항생제·스테로이드 없음), 해외카드 셀프계산대·교통카드·WOWPASS, 지점별 택스리펀드, 다이소몰 재고조회(비로그인)·주문은 회원가입 필요) | [/p/korea-daiso-shopping-guide-2026.html](https://skythink1-collab.github.io/seller-tools/p/korea-daiso-shopping-guide-2026.html) · [/p/…-jp.html](https://skythink1-collab.github.io/seller-tools/p/korea-daiso-shopping-guide-2026-jp.html) | `p/` 두 파일 (손으로 유지) · 생성기 `MANUAL_PAGES` + `MANUAL_JA_TWINS` |
| 한국 배달앱 영·일 2편 (배민 비회원 해외번호·2024-03-26부터 해외카드 원화결제·2025-09-29 위챗/알리페이+·2026-06-02부터 해외카드 애플페이, 요기요 10.4.0(2026-09-17) 비회원 해외번호·해외카드, 쿠팡이츠 영어 메뉴·Coupay 본인명의 Visa/Mastercard/JCB 최대 3장·본인인증, 셔틀 17지역·10:00~22:00·PayPal 1,210원=1달러·2026-12-07 결제 개편, 호텔 1층 로비 수령·소테츠 명동 공식 FAQ, 050 안심번호, 한강 배달존) | [/p/korea-food-delivery-apps-2026.html](https://skythink1-collab.github.io/seller-tools/p/korea-food-delivery-apps-2026.html) · [/p/korea-food-delivery-apps-2026-jp.html](https://skythink1-collab.github.io/seller-tools/p/korea-food-delivery-apps-2026-jp.html) | `p/korea-food-delivery-apps-2026.html`·`-jp.html` (손으로 유지) · 생성기 `MANUAL_PAGES`·`MANUAL_JA_TWINS` |
| 한국 대형마트 영·일 2편 (대형마트·SSM 월2회 의무휴업·서울은 제2·제4일요일이 기본이나 서초·동대문·중구·관악은 제2·제4수요일, 롯데마트 제타플렉스 서울역점 10:00~24:00·서울역 1번 출구 54m·12월 9·23일 휴무, 이마트 용산·청계천·영등포, 코스트코 코리아 20개 창고·골드스타 43,000원·해외 회원권 사용 가능·현금/현대카드/해외 발급 Visa만 가능(Mastercard·AMEX 불가)·택스리펀 없음, 즉시 텍스리펀 15,000원·100만원 미만·입국당 500만원·6~8%·생고기·과일 등 생식품은 부가세 면제, 로커 3시간 무료·고객센터 2시간 무료, 국제택배 EMS, 인기 기념품 상위 5종, 육류·생과일 검역 금지·액체류 100ml·고추장·참기름·소주 위탁수하물) | [/p/korea-supermarket-shopping-guide-2026.html](https://skythink1-collab.github.io/seller-tools/p/korea-supermarket-shopping-guide-2026.html) · [/p/korea-supermarket-shopping-guide-2026-jp.html](https://skythink1-collab.github.io/seller-tools/p/korea-supermarket-shopping-guide-2026-jp.html) | `p/korea-supermarket-shopping-guide-2026.html`·`-jp.html` (손으로 유지) · 생성기 `MANUAL_PAGES`·`MANUAL_JA_TWINS` |

## 각 도구가 하는 일

- **일본어 유입 허브 (`/jp.html`)** — 일본인 서울 여행객이 첫 화면으로 쓰는 진입점입니다. 실전 가이드 25선(찜질방·사우나: 스파렉스 동대문 낮 ₩14,000·밤 ₩16,000·20시 경계·22:00~05:00 19세 미만 제한·세신 ₩25,000~·아쿠아필드 ₩26,000·씨메르 겨울 ₩70,000·드래곤힐스파 폐업, 성수 맛집 대기·성수 12월 팝업 75곳과 동선·올리브영 어워즈WEEK 가격·약국 연고/파스·북촌 17시 과태료·즉시 텍스리펀·K-POP 티켓 3사·서울·싱가포르 공연장·인천공항→서울·한국 지도·웨이팅 앱·서울 교통카드·eSIM·한국 환전·카드·DCC·택시·짐 보관과 캐리 배송·편의점 1+1과 즉시환급·ATM·다이소 6단계 균일가·명동역점 12층·3,000원 리들샷·한국 대형마트(롯데마트 제타플렉스 서울역점 10:00~24:00·수요일 휴무, 이마트, 코스트코 현금/현대카드/해외 Visa, 15,000원 즉시환급·생선·과일 제외, 로커 3시간 무료, 검역))을 숫자·확인일과 함께 요약하고, 각 카드에서 영문/일본어 상세 pSEO 페이지로 보냅니다. Gumroad 결제 오버레이 3개(`koreapharmacy` $17·`seoul-busan-kpop-pilgrimage` $19·`issue-01-preview` $0)를 연결했고, 한·영·일 세 진입점이 헤더에서 서로를 링크하며 `hreflang` ko/en/ja/x-default를 상호 표기합니다. 이 파일은 생성기가 만드는 페이지가 아니므로(`MANUAL_PAGES` 아님, 사이트맵 `SITEMAP_STATIC`에만 등록) 직접 고칩니다. 숫자는 `../new-6-kbeauty-pharma`, `../new-trend-weekly`, `../seongsu-gourmet-jp` 조사와 같은 출처이며, 바뀌면 원문 페이지와 함께 고칩니다.

- **B2B 에이전시 (`/agency/`)** — 콜드메일을 받은 브랜드 대표와 해외 방문자가 보는 공식 소개·가격·상담 페이지. 3대 솔루션(상세페이지 전환 진단 15만/풀패키지 89만, AI 숏폼 광고소재 월 99만, 해외 크리에이터 공구 중개 세팅비 0원·순매출 10~20%, 리스팅 로컬라이징 월 79만), 가격표, 진행 절차, 사업자등록 전 거래 안내, FAQ, 문의 양식(메일 초안 생성)을 담았습니다. 문의 양식은 서버 없이 `mailto:` 초안만 만들고, 숏폼 파트에는 4컷 스토리보드(`agency/story/`)와 대행료 회수선 계산기(제안서 표와 같은 식)가 들어 있습니다. 텍스트는 `../track1-b2b-md-proposal.md`, `../new-shorts-factory-b2b/b2b-retainer-proposal.md`, `../new-global-localize-saas/sales-pack.md`, `../new-agency-kbrand-global/agency-blueprint.md`의 공개 조건과 맞춰 두었고, 가격·조건이 바뀌면 네 파일과 이 페이지를 함께 고칩니다. OG 이미지는 `../og-build/make_agency_og.py`.
- **마진 계산기** — 판매가·매입원가·배송비·플랫폼 수수료·반품률·광고비를 넣으면 개당 순이익, 마진율, 손익분기 ROAS, 1건당 한계 광고비, 목표 월순익 달성 필요 판매량을 계산합니다. 스마트스토어·쿠팡·자사몰 수수료 프리셋 포함.
- **X-Ray** — 상품 정보와 상세페이지 카피를 넣으면 12블록 전환 프레임워크로 수익 누수 Top 5, 전환 점수, 리라이팅 훅, 월 추가 순이익 시뮬레이션을 보여 줍니다.
- **해외 리스팅 로컬라이저** — 국문 상품명·카테고리·소구점·원문 카피를 넣으면 미국 아마존·쇼피파이 영문 리스팅(제목·불릿 5개·A+ 모듈·백엔드 검색어)과 일본 큐텐 일문 리스팅(商品名·5つのポイント·商品説明·検索キーワード)을 생성합니다. 입력에서 FDA/FTC·薬機法·표시광고법 위험 표현을 찾아 현지어 대체 표현을 제시하고, ml→fl oz·정→tablets 등 단위를 변환합니다. 무료 3건/월 이후에는 Pro 사전신청 안내가 뜨고, 사용량은 브라우저 localStorage에만 저장됩니다.
- **카피 스튜디오** — 상품명·카테고리·핵심 혜택으로 네이버(50자)·쿠팡(100자)·릴스·틱톡 규격에 맞춘 제목 5개와 30초 숏폼 대본 3편을 만들고, 표시광고법 위험 표현을 점검합니다.
- **K-Pop 트래커** — 컴백 카운트다운, 포토카드 컬렉션 진행률, 콘서트 준비 체크리스트. 데이터는 브라우저 localStorage에만 저장됩니다.
- **오늘의 최저가** — 카테고리(생활·겨울가전 / 테크 / K-뷰티 / 글로벌 직구) 필터, 검색, 할인율 정렬을 갖춘 핫딜 큐레이션. 상품 데이터는 `deals/index.html`의 `deals-data` JSON 블록에 들어가고, 제휴 ID·리다이렉트는 같은 파일의 `CONFIG` 객체 하나만 고치면 전체 링크에 반영됩니다. 원본 데이터는 `../deals-curation/deals.json`이며 `../deals-curation/build_deals.py`가 주입합니다.
- **단가 계산기 (`/unit-calc/`)** — 물티슈 1매당·생수 100ml당·프로틴 단백질 1g당·세제 1회 세탁당 실결제 단가를 최대 4개 상품으로 비교하고 1위·연간 절약액을 냅니다. 기준 최저가 프리셋 16개는 `unit-calc/index.html`의 `PRESETS` 배열(출처·확인일 포함), 쿠팡 제휴는 같은 파일 상단 `CONFIG.coupang` 하나만 고치면 전체 버튼에 반영됩니다(`enabled:true` + `afCode`). 계산 회귀 테스트는 `../unit-calc-tests/run_tests.py`.

## 롱테일 라이브러리 (`/p/`) — 2026-12-17

영문 pSEO 45편 + 일본어 25편 + 한국어 2편, 모두 72편입니다. 한국어 2편(단위단가 기준표·가짜 할인 판별)은 Gumroad 결제 버튼 대신 무료 도구(`/unit-calc/`·`/deals/`)로 연결됩니다. 페이지마다 고유 `<title>`·`<meta description>`·`canonical`·`og:*`·Twitter 카드, JSON-LD `Article`+`FAQPage`+`BreadcrumbList`, 목차, 관련 내부 링크 3+1개, 출처·확인일 표, 그리고 Gumroad 상품으로 바로 이어지는 결제 버튼(`class="gumroad-button"`, `gumroad.com/js/gumroad.js` 오버레이)이 들어갑니다. 결제 버튼 옆에는 같은 URL을 새 탭으로 여는 직접 링크를 함께 두어 스크립트가 막혀도 전환이 끊기지 않습니다.

- 생성: `python3 ../pseo-generator/build_pseo.py` → `p/*.html`, `p/index.html`, `sitemap.xml`(91 URL)을 다시 씁니다. 문구는 `../pseo-generator/pages/*.py`, 공통 렌더러·헬퍼는 `../pseo-generator/build_pseo.py`·`sitekit.py`.
- **손으로 유지하는 페이지**(성수 패션, 일본어 25편)는 생성기 밖 파일이지만 `build_pseo.py`의 `MANUAL_PAGES`·`MANUAL_GROUPS`·`JA_TWINS`에 등록되어 있어, 재생성해도 허브·사이트맵에서 빠지지 않고 en↔ja `hreflang`도 자동으로 붙습니다. 파일이 없으면 빌드가 실패하고, 빌드 뒤 `verify()`가 사이트맵 URL↔파일 불일치와 hreflang 누락을 검사합니다.
- 성수 맛집 일본어 페이지는 `<html lang="ja">`, `hreflang="ja"`·`x-default`, JSON-LD `Article`+`ItemList`+`FAQPage`+`BreadcrumbList`, 같은 `pseo.css?v=20261214`를 씁니다. 내용 원본은 `../seongsu-gourmet-jp/`(유튜브 쇼츠·검증표)입니다.
- OG 이미지: `python3 ../pseo-generator/make_pseo_og.py` (`../og-build/make_og.py`의 그리기 코드 재사용, 1200×630 4장) + 일본어 페이지용 `python3 ../pseo-generator/make_og_seongsu_jp.py` → `p/assets/og-seongsu-jp.png` (Noto Sans JP로 렌더).
- 새 페이지를 추가할 때: `pages/` 의 `PAGES`에 dict 하나를 넣고(필요하면 `pages/__init__.py`에 모듈 등록) `build_pseo.py`의 `NAV`에 짧은 제목을 추가한 뒤 재생성합니다. `ALL_PAGES`가 20편 미만이거나 slug가 중복되면 빌드가 실패합니다.
- 문구 원칙: 모든 수치는 `business/new-trend-weekly/issue-01-…md`, `new-6-kbeauty-pharma/pharmacy-oliveyoung-guide.md`, `kpop-fandom/seoul-busan-kpop-pilgrimage-guide.md`, `localize/index.html`의 규제 사전, `guides/*.html`, `gumroad-expansion/*`에서만 가져왔고, 페이지 하단 출처 표에 확인 날짜를 적었습니다.

## 배포

GitHub Pages, `main` 브랜치 루트에서 서빙합니다. 빌드 단계나 외부 CDN·폰트 의존성은 없습니다.
검색엔진용 `sitemap.xml`·`robots.txt`는 사이트 루트에 있고, 새 페이지를 추가하면 `sitemap.xml`에 URL도 함께 넣습니다.
각 도구 안의 수익화 링크는 해당 HTML의 `LINKS` 객체에서 교체합니다.
`agency/`만 두 언어 페이지가 같은 `agency/agency.css`를 공유합니다(로컬 파일, 외부 의존성 아님).

© 2026 권영돌 · 문의 skythink1@gmail.com

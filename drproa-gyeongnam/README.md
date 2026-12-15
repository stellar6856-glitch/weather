# 닥터프로아 경남지사 — 홍보 홈페이지

콘크리트 바닥 폴리싱 · 세라믹 · 에폭시 전문 **닥터프로아 경남지사**(경남지사장 강회숙) 홍보·영업용
반응형 사이트입니다. 빌드 도구 없이 정적 HTML/CSS/JS로만 동작해 GitHub Pages에 바로 배포됩니다.

- 라이브: https://stellar6856-glitch.github.io/weather/drproa-gyeongnam/
- 브랜드 컬러: 로고 실측 그린 `#3BA730` · 라임 그린 `#7DBF2E`/`#9BC53D` · 스월 블루 `#01749B`(보조) · 콘크리트 그레이 `#F4F5F3`/`#4A4F55`/`#1F2421`
  - 흰 배경 위 작은 글씨·라벨은 `#226E1B`, 버튼·그라데이션은 `#2A8721`~`#226E1B` (WCAG AA 대비 확보)

## 공식 표기 (2026-12-14 확정 · 전 페이지 공통)

| 항목 | 값 |
| --- | --- |
| 상호 | 닥터프로아 경남지사 (경남지사장 강회숙) |
| 전화 · 문자 | 010-9315-6856 (`tel:01093156856` · `sms:01093156856`) |
| 이메일 | stellar6856@gmail.com |
| 사무실 | 경남 창원시 의창구 평산로 23 신화테크노밸리 501호 |
| 문의 수단 | 전화 · 문자 · 메일 3가지 (카카오톡 채널 없음) |
| 본사 표기 | `본사: ㈜에이치케이닥터프로아` 수준의 최소 표기만 사용 |

- 만료된 **HB 친환경 최우수 인증(2027년 갱신 예정)** 이미지·문구는 전 페이지에서 삭제했습니다. 다시 넣지 마세요.

## 페이지 구성

1. **메인 `index.html`** — 첫 화면이 곧 `40년 바닥 시공 비용 절감 계산기`(간이 계산기, `assets/js/home-calc.js`).
   상단 메뉴: 40년 계산기(#calc) · 바닥 진단기 · 장비·패드 SHOP · 공법·특허/인증(#certs) · 온라인 견적 문의(#contact).
   첫 화면·공유 미리보기 사진은 `assets/img/site-wide.jpg`(손 없는 공장 바닥 전경, 1440×1080)입니다.
   이어서 40년 원가 비교 → 진단기 안내 → 핵심 경쟁력 4 → 5대 공법·단가표 → 시공 사례 → **특허·인증 4칸** → 상담.
   지사장 인사말·개인 사진 섹션은 두지 않습니다.
2. **계산기 `calculator/index.html`** — Tailwind CDN + Chart.js, 단일 파일. 8년 주기 4회 보수 포함 40년 비교
   (에폭시 68,000원/㎡ vs P-Crete 스탠다드 45,000원/㎡, VAT 별도). 출처 표기: `현대건설 Tech Expo 소개 사례 기준`.
3. **진단기 `diagnosis/index.html`** — Tailwind CDN, 단일 파일(외부 CSS/JS 없음). 현장 유형·면적·증상 체크로
   참고용 점수와 추천 공법·기준 단가·개략 예산을 안내. 카톡 공유 미리보기(Open Graph) 포함.

## 특허·인증 4칸 (`#certs`)

| 카드 | 이미지 | 근거 문서 |
| --- | --- | --- |
| 닥터P크리트 특허 (제10-2130492호) | `assets/img/cert-patent-pcrete.jpg` | `닥터P크리트 특허증` PDF |
| 인쇄 시공방법 특허 (제10-1631228호) | `assets/img/cert-patent-print.jpg` | `특허_건물 내외 표면의 인쇄 시공방법` PDF |
| ISO 9001·14001·45001 통합 인증 (TQC.01.6254 / 02.6254 / 07.6254) | `assets/img/cert-iso-9001-14001-45001.jpg` (1200×1600, 3:4) | `6254 - HK DR.FLOOR VN - ISO 9K, 14K, 14K` PDF 영문본 2쪽(9001)·8쪽(14001)·14쪽(45001) 합성 |
| 『콘크리트 폴리싱 DF 공법』 272쪽 | `assets/img/cert-book-df.jpg` | `콘크리트 폴리싱 DF 공법_내지(최종)` PDF 앞표지 |

## 수정 가이드

| 바꾸고 싶은 것 | 위치 |
| --- | --- |
| 공식 조합형 로고 | `assets/img/logo-drfloor-ko.png` · 파비콘 `favicon-32.png` / `apple-touch-icon.png` |
| 전화·이메일 (메인) | `index.html`의 `tel:01093156856` · `sms:01093156856` · `stellar6856@gmail.com` |
| 전화·이메일 (계산기·진단기) | 각 페이지 푸터·상담 모달, `calculator/index.html`의 `send-email-btn` 핸들러 |
| 전화·이메일 (문의 폼) | `assets/js/main.js` 의 `TEL` · `EMAIL` |
| 메인 간이 계산기 기준값 | `assets/js/home-calc.js` 의 `EPOXY_PER_M2` · `POLISH_PER_M2` · `TYPES` |
| 계산기 절감 단가 | `calculator/index.html` 스크립트의 `SAVINGS_PER_M2` · 공법 단가 |
| 인증서 이미지·문구 | `assets/img/cert-*.jpg` · `#certs` 안 `.cert-body` |
| 장비·패드 SHOP 링크 | `index.html` 의 `https://www.drfloor.net/80` (네비·계산기 카드·푸터) |
| 공법·단가표 | `#methods` 의 `<table class="price-table">` |
| 상담 지역 목록 | `#contact` 안 `<ul class="chips">` |
| 진단 단가·로직 | `diagnosis/index.html` 스크립트의 `FACILITIES` · `DAMAGE_SYMPTOMS` · 공법 데이터 |

## 문의 폼 동작 방식

정적 페이지라 서버가 없습니다. `견적 문의 메일로 보내기`를 누르면 방문자의 메일 앱에 문의 내용이
`stellar6856@gmail.com` 수신으로 채워진 상태로 열리고, `문의 내용 복사`로 내용을 복사해
010-9315-6856으로 문자·전화할 수 있습니다. 나중에 구글 폼이나 폼 서비스(Formspree 등)를 붙이면 자동 접수도 가능합니다.

## 파일 구조

```
index.html                 (계산기가 첫 화면인 메인)
calculator/index.html      (40년 비용 절감 계산기)
diagnosis/index.html       (바닥 상태 자가 체크 & 맞춤 공법 가이드)
assets/css/style.css
assets/js/main.js          (헤더·메뉴·라이트박스·문의 폼)
assets/js/home-calc.js     (메인 첫 화면 간이 계산기)
assets/img/*.jpg           (현장·샘플 사진, 특허·인증 이미지)
assets/img/logo-drfloor-ko.png · favicon-32.png · apple-touch-icon.png · icon-192.png
```

# 닥터프로아 경남지사 — 홍보 홈페이지 (2차 시안)

콘크리트 바닥 폴리싱 · 세라믹 · 에폭시 전문 **닥터프로아 경남지사**(경남지사장 강회숙) 홍보·영업용
반응형 원페이지 사이트입니다. 빌드 도구 없이 정적 HTML/CSS/JS로만 동작해 GitHub Pages에 바로 배포됩니다.

- 라이브: https://stellar6856-glitch.github.io/weather/drproa-gyeongnam/
- 브랜드 컬러: 로고 실측 그린 `#3BA730` · 라임 그린 `#7DBF2E`/`#9BC53D` · 스월 블루 `#01749B`(보조) · 콘크리트 그레이 `#F4F5F3`/`#4A4F55`/`#1F2421`
  - 흰 배경 위 작은 글씨·라벨은 `#226E1B`, 버튼·그라데이션은 `#2A8721`~`#226E1B` (WCAG AA 대비 확보)
- 구성: 히어로 / 40년 생애주기 원가 비교 / **40년 비용 절감 계산기(서브페이지)** / 핵심 경쟁력 4 / 5대 공법·기준 단가 / 시공 사례·샘플 갤러리 / **특허·면허·기술인증** / 온라인 견적 문의

## 2차 개편에서 바뀐 점

1. **로고**: 본사 CI 원본(AI)에서 추출한 공식 조합형(Dr.Floor 배지 + 닥터프로아 국문 워드마크) 투명 PNG를 헤더·푸터에 적용
2. **연락처**: 개인 휴대폰·개인 메일을 페이지 전체에서 제거. 헤더 전화 버튼 → `온라인 견적 문의` CTA, 문의는 본사 공식 메일 `hkdrfloor@gmail.com`, 전화 상담은 본사 대표번호 `031-798-5007`로 안내
3. **지사장 소개 → 특허·인증 섹션**: 한국 특허(제10-1631228호) · 미국 특허(US 10,369,805 B2) · 친환경 HB 최우수 인증 · ISO 9001:2015 4종을 카드로 배치하고 클릭 시 라이트박스 확대
4. **본사 링크**: 본사 홈페이지 `http://www.drfloor.net` · 자재 쇼핑몰 `http://drfloor.net/80` (새 창)

## 40년 비용 절감 계산기 (서브페이지)

- 라이브: https://stellar6856-glitch.github.io/weather/drproa-gyeongnam/calculator/
- 원본: `calculator/index.html` (Tailwind CDN + Chart.js CDN 단일 파일, 빌드 불필요)
- 메인 연결: 상단 메뉴 `비용 계산기` · `#why` 40년 비용 비교의 `우리 현장 40년 절감액 직접 계산해 보기` 버튼
- 계산기 → 메인 복귀: 헤더·푸터의 `홈페이지로 돌아가기` (`../`), `무료 방문 진단 · 온라인 견적 문의` (`../#contact`)

## AI 바닥 상태 진단기 (1단계 무료 버전)

- 라이브: https://stellar6856-glitch.github.io/weather/drproa-gyeongnam/diagnosis/
- 원본: `diagnosis/index.html` + `assets/css/diagnosis.css` + `assets/js/diagnosis.js` (빌드 불필요)
- 구성: ① 현장 사진 업로드(FileReader, 서버 전송 없음) 또는 예시 사진 3종 → ② 용도·면적(㎡/평)·증상 6가지 체크 → ③ 진단 리포트(원인·추천 공법·기준 단가·개략 예산·작업 일수·텍스트 복사·계산기/견적 연결)
- 진단 기준 단가: 라이트 35,000 / 스탠다드 45,000 / 프리미엄 55,000 / 세라믹·무기질 55,000~65,000 원/㎡ (부가세 별도, 기존 에폭시 제거 별도). 홈페이지 `#methods`의 1,000㎡ 기준 설계·시공 단가표와는 산정 기준이 다릅니다.
- 진단 로직: `assets/js/diagnosis.js`의 `PURPOSES`(용도별 가중치) · `SYMPTOMS`(증상별 원인·조치·가중치) · `METHODS`(공법·단가) · `compute()`(위험도·추천·예산·일수). '화재 안전'을 체크하면 세라믹·무기질을 1순위로 고정합니다.
- 메인 연결: 상단 메뉴 `AI 바닥 진단`, `#diagnosis` 프로모션 섹션, 푸터 / 계산기: 헤더·하단 CTA·푸터

## 수정 가이드

| 바꾸고 싶은 것 | 위치 |
| --- | --- |
| 공식 조합형 로고 | `assets/img/logo-drfloor-ko.png` (헤더·푸터 공통) · 파비콘은 `favicon-32.png` / `apple-touch-icon.png` |
| 이메일(문의 접수) | `index.html`의 `hkdrfloor@gmail.com`, `assets/js/main.js`의 `EMAIL` |
| 전화번호(본사) | `index.html`의 `tel:0317985007`, 표시 텍스트 `031-798-5007`, `assets/js/main.js`의 `TEL` |
| 인증서 이미지 | `assets/img/cert-patent-kr.jpg` · `cert-patent-us.jpg` · `cert-hb.jpg` · `cert-iso9001.jpg` |
| 인증서 문구 | `#certs` 안 `.cert-body` (제목·`.cert-meta`·`.cert-desc`) |
| 카카오톡 상담 채널 | `#contact` 안 `.contact-big--kakao` — 채널 개설 후 `href` 링크로 교체하고 `.cb-badge`(준비 중) 삭제 |
| 본사·쇼핑몰 링크 | `index.html`의 `drfloor.net` (네비·푸터) |
| 상담 지역 목록 | `<ul class="chips">` 안의 `<li>` |
| 사진 교체·추가 | `assets/img/` 에 넣고 `index.html`의 `<img src>` 경로와 `data-caption` 수정 |
| 공법·단가 | `#methods` 의 `<table class="price-table">` 값 |
| 계산기 절감 단가·공법별 단가 | `calculator/index.html` 상단 스크립트의 `SAVINGS_PER_M2` · 공법 단가 데이터 |
| 계산기 버튼·링크 | `calculator/index.html` 의 `../` · `../#contact` |
| 진단 단가·진단 로직 | `assets/js/diagnosis.js` 의 `METHODS` · `SYMPTOMS` · `PURPOSES` |
| 진단 페이지 링크 | `diagnosis/index.html` 의 `../` · `../#contact` · `../calculator/` |
| 본사 표기 | `<footer>` 의 `본사 · 공장` 블록 |

## 파일 구조

```
index.html
calculator/index.html   (40년 비용 절감 계산기 서브페이지)
diagnosis/index.html    (AI 바닥 상태 진단기 · 1단계 무료 버전)
assets/css/diagnosis.css
diagnosis.js 대응 스크립트: assets/js/diagnosis.js
assets/css/style.css
assets/js/main.js
assets/img/*.jpg   (시연용으로 최적화한 현장·샘플 사진)
assets/img/cert-patent-kr.jpg · cert-patent-us.jpg · cert-hb.jpg · cert-iso9001.jpg  (특허·인증 원본 정리본)
assets/img/logo-drfloor-ko.png  (공식 조합형 로고 — 본사 CI 원본 AI에서 추출)
assets/img/favicon-32.png · apple-touch-icon.png · icon-192.png
```

## 문의 폼 동작 방식

정적 페이지라 서버가 없습니다. `본사로 견적 문의 보내기` 를 누르면 방문자의 메일 앱에 문의 내용이
본사 공식 메일(`hkdrfloor@gmail.com`) 수신으로 채워진 상태로 열리고, `문의 내용 복사` 로 내용을 복사해
본사(031-798-5007)로 전화하거나 카카오톡 상담(개설 후)으로 보낼 수 있습니다.
나중에 구글 폼이나 폼 서비스(Formspree 등)를 붙이면 자동 접수도 가능합니다.

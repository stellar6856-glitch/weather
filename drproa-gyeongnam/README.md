# 닥터프로아 경남지사 — 홍보 홈페이지 (1차 시안)

콘크리트 바닥 폴리싱 · 세라믹 · 에폭시 전문 **닥터프로아 경남지사**(경남지사장 강회숙) 홍보·영업용
반응형 원페이지 사이트입니다. 빌드 도구 없이 정적 HTML/CSS/JS로만 동작해 GitHub Pages에 바로 배포됩니다.

- 라이브: https://stellar6856-glitch.github.io/weather/drproa-gyeongnam/
- 브랜드 컬러: 로고(Dr.Floor 배지) 실측 그린 `#3BA730` · 라임 그린 `#7DBF2E`/`#9BC53D` · 스월 블루 `#01749B`(보조) · 콘크리트 그레이 `#F4F5F3`/`#4A4F55`/`#1F2421`
  - 흰 배경 위 작은 글씨·라벨은 `#226E1B`, 버튼·그라데이션은 `#2A8721`~`#226E1B` (WCAG AA 대비 확보)
- 구성: 히어로 / 40년 생애주기 원가 비교 / 핵심 경쟁력 4 / 5대 공법·기준 단가 / 시공 사례·샘플 갤러리 / 지사장 소개 / 견적 문의

## 수정 가이드

| 바꾸고 싶은 것 | 위치 |
| --- | --- |
| 본사 로고 | `assets/img/logo-drfloor.png` (헤더·푸터 공통, 높이 120px PNG 1개로 함께 관리) · 파비콘은 `favicon-32.png` / `apple-touch-icon.png` |
| 전화번호 | `index.html`의 `tel:01093156856` (전체 검색), 표시 텍스트 `010-9315-6856` |
| 이메일 | `index.html`의 `stellar6856@gmail.com`, `assets/js/main.js`의 `EMAIL` |
| 상담 지역 목록 | `<ul class="chips">` 안의 `<li>` |
| 지사장 프로필 사진 | `#about` 안의 `.about-photo-placeholder` 를 `<img src="assets/img/manager.jpg" alt="닥터프로아 경남지사장 강회숙">` 로 교체 |
| 사진 교체·추가 | `assets/img/` 에 넣고 `index.html`의 `<img src>` 경로와 `data-caption` 수정 |
| 지사 주소 · 오픈채팅 링크 | `#contact` 의 `.contact-mail` 아래에 `.contact-mail` 형식으로 한 줄 추가 |
| 공법·단가 | `#methods` 의 `<table class="price-table">` 값 |
| 본사 표기 | `<footer>` 의 `본사 · 공장` 블록 |

## 파일 구조

```
index.html
assets/css/style.css
assets/js/main.js
assets/img/*.jpg   (시연용으로 최적화한 현장·샘플 사진)
assets/img/logo-drfloor.png     (헤더·푸터 로고 — 본사 명함 캡처에서 추린 임시본)
assets/img/favicon-32.png · apple-touch-icon.png · icon-192.png
```

## 문의 폼 동작 방식

정적 페이지라 서버가 없습니다. `이메일로 보내기` 를 누르면 방문자의 메일 앱에 문의 내용이 채워진 상태로
열리고, `문의 내용 복사` 로 내용을 복사해 문자로 보낼 수도 있습니다.
나중에 구글 폼이나 폼 서비스(Formspree 등)를 붙이면 자동 접수도 가능합니다.

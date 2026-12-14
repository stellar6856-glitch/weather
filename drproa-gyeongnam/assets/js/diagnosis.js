/* =========================================================
   닥터프로아 경남지사 — 바닥 상태 체크 진단기 (1단계 자가진단)
   · 사진은 FileReader 로 브라우저 안에서만 미리보기 (서버 전송 없음)
   · 체크 기반 개략 진단 → 추천 공법·기준 단가·예상 예산·작업 일수
   ========================================================= */
(function () {
  'use strict';

  var TEL = '031-798-5007';
  var EMAIL = 'hkdrfloor@gmail.com';
  var PY = 3.3058;              // 1평 = 3.3058㎡
  var PAGE_URL = 'https://stellar6856-glitch.github.io/weather/drproa-gyeongnam/diagnosis/';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* =========================================================
     1. 예시 사진 (SVG 일러스트를 그 자리에서 생성)
     ========================================================= */
  function wrap(inner) {
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800">' + inner + '</svg>'
    );
  }

  var GRAIN = '<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>'
    + '<radialGradient id="vig" cx=".5" cy=".46" r=".8"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></radialGradient>';

  /* ① 에폭시 들뜸·박리 */
  var SVG_DELAM = wrap(
    '<defs>'
    + '<linearGradient id="fa" x1="0" y1="0" x2=".2" y2="1"><stop offset="0" stop-color="#7A9187"/><stop offset=".4" stop-color="#5C7167"/><stop offset="1" stop-color="#3C4D45"/></linearGradient>'
    + '<radialGradient id="la" cx=".24" cy="-.06" r=".85"><stop offset="0" stop-color="#FFF" stop-opacity=".26"/><stop offset="1" stop-color="#FFF" stop-opacity="0"/></radialGradient>'
    + '<linearGradient id="ca" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#D5D0BE"/><stop offset=".55" stop-color="#BDB8A6"/><stop offset="1" stop-color="#97937F"/></linearGradient>'
    + '<linearGradient id="fpa" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="#D3E0D6"/><stop offset=".5" stop-color="#93A89E"/><stop offset="1" stop-color="#4F6259"/></linearGradient>'
    + '<filter id="b1" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="22"/></filter>'
    + '<filter id="b2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="8"/></filter>'
    + '<filter id="b3" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.5"/></filter>'
    + GRAIN + '</defs>'
    + '<rect width="1200" height="800" fill="url(#fa)"/>'
    + '<rect width="1200" height="800" fill="url(#la)"/>'
    + '<g opacity=".4" filter="url(#b1)"><ellipse cx="160" cy="80" rx="300" ry="120" fill="#A2B9AF"/>'
    + '<ellipse cx="1040" cy="740" rx="320" ry="140" fill="#33443C"/></g>'
    + '<g opacity=".13" filter="url(#b2)"><path d="M130 740 L500 120" stroke="#EAF4EF" stroke-width="56"/>'
    + '<path d="M470 820 L800 240" stroke="#EAF4EF" stroke-width="24"/></g>'
    // 들뜬 부위: 바깥 그림자 → 바탕 콘크리트 → 안쪽 그림자
    + '<path d="M250 470 L292 408 L360 388 L402 344 L470 336 L520 300 L586 316 L630 356 L700 372 L736 428 L722 470 L762 512 L728 566 L664 582 L640 634 L570 640 L512 682 L452 650 L386 648 L348 600 L280 586 L262 532 Z" fill="none" stroke="#16211B" stroke-width="22" opacity=".45" filter="url(#b2)"/>'
    + '<path d="M250 470 L292 408 L360 388 L402 344 L470 336 L520 300 L586 316 L630 356 L700 372 L736 428 L722 470 L762 512 L728 566 L664 582 L640 634 L570 640 L512 682 L452 650 L386 648 L348 600 L280 586 L262 532 Z" fill="url(#ca)"/>'
    + '<path d="M250 470 L292 408 L360 388 L402 344 L470 336 L520 300 L586 316 L630 356 L700 372 L736 428 L722 470 L762 512 L728 566 L664 582 L640 634 L570 640 L512 682 L452 650 L386 648 L348 600 L280 586 L262 532 Z" fill="none" stroke="#2B3A32" stroke-width="26" opacity=".26" filter="url(#b2)"/>'
    // 바탕 골재·먼지
    + '<g>'
    + '<circle cx="300" cy="470" r="6" fill="#8A8672"/><circle cx="330" cy="514" r="3.6" fill="#767263"/>'
    + '<circle cx="366" cy="452" r="4.6" fill="#948F7B"/><circle cx="402" cy="530" r="7" fill="#6F6B5B"/>'
    + '<circle cx="438" cy="470" r="3.8" fill="#9A957F"/><circle cx="474" cy="522" r="5.6" fill="#7C7866"/>'
    + '<circle cx="512" cy="466" r="4.4" fill="#8E8A76"/><circle cx="552" cy="536" r="6.8" fill="#6D695A"/>'
    + '<circle cx="598" cy="492" r="3.6" fill="#97927C"/><circle cx="636" cy="536" r="5.2" fill="#7F7B68"/>'
    + '<circle cx="344" cy="580" r="5.4" fill="#767263"/><circle cx="396" cy="616" r="4" fill="#918C78"/>'
    + '<circle cx="452" cy="590" r="3.6" fill="#9C9781"/><circle cx="508" cy="628" r="6" fill="#6F6B5B"/>'
    + '<circle cx="562" cy="592" r="4.2" fill="#8B8773"/><circle cx="612" cy="596" r="3.4" fill="#95907A"/>'
    + '<circle cx="278" cy="540" r="4.4" fill="#837F6C"/><circle cx="672" cy="506" r="4" fill="#8C8874"/>'
    + '<circle cx="684" cy="552" r="3.2" fill="#7B7765"/><circle cx="574" cy="336" r="4.6" fill="#89856F"/>'
    + '<circle cx="512" cy="352" r="3.4" fill="#96917B"/><circle cx="640" cy="380" r="4.2" fill="#7E7A67"/>'
    + '<circle cx="700" cy="428" r="3.2" fill="#8F8B77"/><circle cx="456" cy="372" r="3.6" fill="#8A8672"/></g>'
    + '<g fill="#E6E1D0" opacity=".6"><circle cx="316" cy="494" r="2.4"/><circle cx="352" cy="470" r="2"/>'
    + '<circle cx="420" cy="502" r="2.6"/><circle cx="488" cy="556" r="2.2"/><circle cx="530" cy="606" r="2.4"/>'
    + '<circle cx="590" cy="560" r="2"/><circle cx="648" cy="588" r="2.4"/><circle cx="380" cy="596" r="2.2"/>'
    + '<circle cx="284" cy="506" r="2"/><circle cx="614" cy="352" r="2.2"/></g>'
    + '<ellipse cx="470" cy="500" rx="180" ry="90" fill="#EDE8D7" opacity=".16" filter="url(#b1)"/>'
    // 들린 코팅 립(모서리 하이라이트) + 접힌 플랩
    + '<path d="M250 470 L292 408 L360 388 L402 344 L470 336 L520 300 L586 316 L630 356 L700 372 L736 428" fill="none" stroke="#EEF7F1" stroke-width="5" opacity=".55" filter="url(#b3)"/>'
    + '<path d="M700 372 L736 428 L722 470 C744 446 742 404 724 378 C716 366 706 366 700 372 Z" fill="url(#fpa)"/>'
    + '<path d="M700 372 L736 428" fill="none" stroke="#F2FAF5" stroke-width="3.5" opacity=".9"/>'
    + '<path d="M250 470 C238 452 240 430 252 414 C270 430 274 452 262 470 Z" fill="url(#fpa)" opacity=".9"/>'
    + '<path d="M762 512 C784 500 796 476 790 452 C770 468 760 490 756 508 Z" fill="url(#fpa)" opacity=".85"/>'
    + '<path d="M452 650 C458 672 452 690 436 700 C428 680 432 660 444 650 Z" fill="url(#fpa)" opacity=".8"/>'
    // 균열
    + '<g fill="none" stroke-linecap="round">'
    + '<path d="M736 428 l56 20 30 52" stroke="#2F3D36" stroke-width="3.6" opacity=".55"/>'
    + '<path d="M470 336 l-16 -46 -42 -26" stroke="#2F3D36" stroke-width="3.2" opacity=".5"/>'
    + '<path d="M512 682 l46 44 12 42" stroke="#2F3D36" stroke-width="3" opacity=".45"/>'
    + '<path d="M262 532 l-52 16 -28 38" stroke="#2F3D36" stroke-width="2.8" opacity=".4"/>'
    + '<path d="M640 634 l34 34 8 40" stroke="#2F3D36" stroke-width="2.4" opacity=".4"/></g>'
    // 부스러기
    + '<g fill="#B7B2A2"><path d="M782 486 l24 -11 9 15 -23 12 z"/><path d="M822 456 l14 -6 5 10 -14 7 z"/>'
    + '<path d="M214 546 l21 -9 7 14 -20 9 z"/><path d="M556 706 l23 -10 7 15 -21 10 z"/>'
    + '<path d="M330 706 l15 -7 5 10 -14 8 z"/><path d="M700 620 l16 -7 6 11 -15 8 z"/></g>'
    + '<rect width="1200" height="800" fill="url(#vig)"/>'
    + '<rect width="1200" height="800" filter="url(#grain)" opacity=".13"/>'
  );

  /* ② 콘크리트 분진·크랙 */
  var SVG_DUST = wrap(
    '<defs>'
    + '<linearGradient id="fb" x1="0" y1="0" x2=".28" y2="1"><stop offset="0" stop-color="#D2CEBF"/><stop offset=".48" stop-color="#B7B3A4"/><stop offset="1" stop-color="#928F81"/></linearGradient>'
    + '<radialGradient id="lb" cx=".18" cy="-.05" r=".9"><stop offset="0" stop-color="#FFF" stop-opacity=".38"/><stop offset="1" stop-color="#FFF" stop-opacity="0"/></radialGradient>'
    + '<linearGradient id="wear" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#DCD7C5" stop-opacity=".95"/><stop offset="1" stop-color="#C6C1B0" stop-opacity=".5"/></linearGradient>'
    + '<filter id="c1" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="24"/></filter>'
    + '<filter id="c2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="10"/></filter>'
    + '<filter id="c3" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3"/></filter>'
    + GRAIN + '</defs>'
    + '<rect width="1200" height="800" fill="url(#fb)"/>'
    + '<rect width="1200" height="800" fill="url(#lb)"/>'
    + '<g opacity=".55" filter="url(#c1)"><ellipse cx="300" cy="600" rx="300" ry="150" fill="#9C9789"/>'
    + '<ellipse cx="980" cy="240" rx="260" ry="130" fill="#CFCAB9"/><ellipse cx="700" cy="120" rx="240" ry="110" fill="#C8C3B2"/></g>'
    + '<path d="M-20 660 C240 520 520 470 800 520 C980 552 1110 578 1220 594 L1220 800 L-20 800 Z" fill="url(#wear)"/>'
    + '<g opacity=".8">'
    + '<circle cx="120" cy="700" r="4.6" fill="#A09B87"/><circle cx="182" cy="672" r="3.2" fill="#8C8876"/>'
    + '<circle cx="248" cy="640" r="5.4" fill="#A5A08C"/><circle cx="316" cy="612" r="3.6" fill="#8E8A77"/>'
    + '<circle cx="392" cy="590" r="4.4" fill="#A29D89"/><circle cx="470" cy="574" r="3.2" fill="#8B8775"/>'
    + '<circle cx="548" cy="562" r="5" fill="#A6A18D"/><circle cx="628" cy="560" r="3.4" fill="#8E8A77"/>'
    + '<circle cx="708" cy="572" r="4.6" fill="#A39E8A"/><circle cx="790" cy="594" r="3.2" fill="#8B8775"/>'
    + '<circle cx="880" cy="620" r="5" fill="#A6A18D"/><circle cx="960" cy="650" r="3.6" fill="#8E8A77"/>'
    + '<circle cx="1040" cy="684" r="4.4" fill="#A29D89"/><circle cx="1120" cy="722" r="3.4" fill="#8B8775"/>'
    + '<circle cx="60" cy="760" r="5" fill="#A39E8A"/><circle cx="420" cy="700" r="4" fill="#9B9682"/>'
    + '<circle cx="660" cy="680" r="3.6" fill="#A49F8B"/><circle cx="900" cy="740" r="4.6" fill="#9E9985"/></g>'
    + '<g fill="#E9E4D2" opacity=".5">'
    + '<circle cx="152" cy="690" r="2.4"/><circle cx="284" cy="630" r="2.2"/><circle cx="430" cy="598" r="2.6"/>'
    + '<circle cx="586" cy="574" r="2.2"/><circle cx="742" cy="586" r="2.6"/><circle cx="912" cy="634" r="2.2"/>'
    + '<circle cx="1064" cy="690" r="2.6"/><circle cx="520" cy="660" r="2"/></g>'
    + '<g opacity=".6" filter="url(#c2)"><ellipse cx="560" cy="470" rx="120" ry="46" fill="#EFEAD9"/>'
    + '<ellipse cx="860" cy="300" rx="90" ry="34" fill="#EDE8D6"/><ellipse cx="330" cy="250" rx="80" ry="30" fill="#EDE8D6"/></g>'
    + '<g fill="none" stroke-linecap="round" stroke-linejoin="round">'
    + '<path d="M628 40 L604 168 L644 246 L606 330 L634 414 L594 500 L624 584 L584 676 L606 800" stroke="#57544A" stroke-width="6" opacity=".72"/>'
    + '<path d="M626 44 L602 170 L642 248 L604 332 L632 416 L592 502 L622 586 L582 678 L604 796" stroke="#F0EBDC" stroke-width="2.2" opacity=".45"/>'
    + '<path d="M604 168 L536 216 L512 286 L470 330" stroke="#5B584E" stroke-width="4" opacity=".6"/>'
    + '<path d="M634 414 L712 452 L760 522 L806 560" stroke="#5B584E" stroke-width="4" opacity=".6"/>'
    + '<path d="M594 500 L508 528 L462 600" stroke="#5B584E" stroke-width="3.4" opacity=".55"/>'
    + '<path d="M624 584 L700 618 L744 682" stroke="#5B584E" stroke-width="3" opacity=".5"/>'
    + '<path d="M606 330 L660 350 L688 392" stroke="#5B584E" stroke-width="2.6" opacity=".45"/>'
    + '<path d="M180 120 L330 190 L400 288 L392 372" stroke="#6E6A5D" stroke-width="3.4" opacity=".45"/>'
    + '<path d="M330 190 L286 262 L232 292" stroke="#6E6A5D" stroke-width="2.4" opacity=".4"/>'
    + '<path d="M980 140 L900 214 L880 300" stroke="#6E6A5D" stroke-width="3" opacity=".4"/>'
    + '<path d="M1090 620 L1000 660 L960 730" stroke="#6E6A5D" stroke-width="2.6" opacity=".38"/>'
    + '<path d="M120 470 L260 496 L330 470" stroke="#7B7769" stroke-width="2.4" opacity=".35"/></g>'
    + '<g fill="#87836F" opacity=".55">'
    + '<circle cx="240" cy="180" r="2.6"/><circle cx="290" cy="340" r="2"/><circle cx="380" cy="430" r="2.4"/>'
    + '<circle cx="470" cy="180" r="2.2"/><circle cx="740" cy="220" r="2.6"/><circle cx="820" cy="380" r="2"/>'
    + '<circle cx="900" cy="480" r="2.4"/><circle cx="1010" cy="300" r="2.2"/><circle cx="1080" cy="420" r="2.6"/>'
    + '<circle cx="160" cy="580" r="2"/><circle cx="700" cy="700" r="2.4"/><circle cx="260" cy="720" r="2.2"/></g>'
    + '<g stroke="#D9D4C2" fill="none" opacity=".45" filter="url(#c3)">'
    + '<path d="M200 640 C300 590 420 566 540 570" stroke-width="18"/>'
    + '<path d="M760 620 C860 630 960 654 1060 690" stroke-width="16"/></g>'
    + '<rect width="1200" height="800" fill="url(#vig)"/>'
    + '<rect width="1200" height="800" filter="url(#grain)" opacity=".17"/>'
  );

  /* ③ 지게차 바퀴 자국·오염 */
  var SVG_TRACK = wrap(
    '<defs>'
    + '<linearGradient id="fc" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#9AA093"/><stop offset=".45" stop-color="#7F857A"/><stop offset="1" stop-color="#5B6158"/></linearGradient>'
    + '<radialGradient id="lc" cx=".2" cy="-.05" r=".9"><stop offset="0" stop-color="#FFF" stop-opacity=".3"/><stop offset="1" stop-color="#FFF" stop-opacity="0"/></radialGradient>'
    + '<radialGradient id="oil" cx=".45" cy=".42" r=".58"><stop offset="0" stop-color="#241F16" stop-opacity=".9"/><stop offset=".66" stop-color="#3A3223" stop-opacity=".72"/><stop offset="1" stop-color="#4C4331" stop-opacity="0"/></radialGradient>'
    + '<linearGradient id="sheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C9B36E" stop-opacity=".22"/><stop offset=".5" stop-color="#8FBF9A" stop-opacity=".16"/><stop offset="1" stop-color="#C9B36E" stop-opacity=".08"/></linearGradient>'
    + '<filter id="d1" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="20"/></filter>'
    + '<filter id="d2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter>'
    + '<filter id="d3" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2"/></filter>'
    + GRAIN + '</defs>'
    + '<rect width="1200" height="800" fill="url(#fc)"/>'
    + '<rect width="1200" height="800" fill="url(#lc)"/>'
    + '<g opacity=".38" filter="url(#d1)"><ellipse cx="1000" cy="110" rx="280" ry="120" fill="#B8BCAF"/>'
    + '<ellipse cx="180" cy="720" rx="320" ry="140" fill="#4B5148"/><ellipse cx="620" cy="60" rx="260" ry="90" fill="#A7ACA0"/></g>'
    + '<g fill="none" stroke-linecap="round">'
    // 흐릿한 자국 번짐
    + '<path d="M-40 664 C240 500 520 450 900 528 C1010 550 1100 566 1220 572" stroke="#15190F" stroke-width="92" opacity=".16" filter="url(#d2)"/>'
    + '<path d="M20 306 C320 216 620 252 940 332 C1040 356 1130 370 1220 372" stroke="#15190F" stroke-width="86" opacity=".15" filter="url(#d2)"/>'
    // 본 자국 (가운데가 진하고 가장자리로 번지는 고무 자국)
    + '<path d="M-40 664 C240 500 520 450 900 528 C1010 550 1100 566 1220 572" stroke="#171C13" stroke-width="68" opacity=".16" filter="url(#d2)"/>'
    + '<path d="M20 306 C320 216 620 252 940 332 C1040 356 1130 370 1220 372" stroke="#171C13" stroke-width="62" opacity=".15" filter="url(#d2)"/>'
    + '<path d="M-40 664 C240 500 520 450 900 528 C1010 550 1100 566 1220 572" stroke="#1A2016" stroke-width="44" opacity=".26"/>'
    + '<path d="M20 306 C320 216 620 252 940 332 C1040 356 1130 370 1220 372" stroke="#1A2016" stroke-width="40" opacity=".24"/>'
    + '<path d="M-40 664 C240 500 520 450 900 528 C1010 550 1100 566 1220 572" stroke="#0E130C" stroke-width="24" opacity=".3"/>'
    + '<path d="M20 306 C320 216 620 252 940 332 C1040 356 1130 370 1220 372" stroke="#0E130C" stroke-width="22" opacity=".28"/>'
    + '<path d="M-40 664 C240 500 520 450 900 528 C1010 550 1100 566 1220 572" stroke="#0B100A" stroke-width="11" opacity=".26" stroke-dasharray="16 12"/>'
    + '<path d="M20 306 C320 216 620 252 940 332 C1040 356 1130 370 1220 372" stroke="#0B100A" stroke-width="10" opacity=".24" stroke-dasharray="14 11"/>'
    // 자국 주변 고무 번짐·먼지 묻은 자리
    + '<path d="M120 606 C196 566 268 548 340 552" stroke="#2B3228" stroke-width="7" opacity=".3" filter="url(#d3)"/>'
    + '<path d="M780 610 C836 624 890 630 944 626" stroke="#2B3228" stroke-width="6" opacity=".26" filter="url(#d3)"/>'
    + '<path d="M420 386 C470 400 520 406 570 406" stroke="#2B3228" stroke-width="5" opacity=".24" filter="url(#d3)"/>'
    + '<path d="M-20 700 C240 540 520 486 900 562" stroke="#8F958B" stroke-width="3" opacity=".22"/>'
    + '</g>'
    // 기름 오염
    + '<g><path d="M394 566 C430 540 482 538 514 558 C552 580 546 622 514 640 C480 660 424 652 400 626 C378 602 372 584 394 566 Z" fill="url(#oil)"/>'
    + '<path d="M410 578 C438 560 480 560 504 576 C528 592 524 612 504 624 C478 640 436 632 418 616 C402 602 400 590 410 578 Z" fill="url(#sheen)"/>'
    + '<ellipse cx="448" cy="584" rx="34" ry="14" fill="#6A7259" opacity=".16" filter="url(#d3)"/>'
    + '<ellipse cx="536" cy="648" rx="22" ry="10" fill="#241F16" opacity=".5"/></g>'
    + '<g><path d="M856 206 C878 190 918 190 934 208 C950 226 940 246 918 252 C894 260 866 250 856 236 C848 224 848 214 856 206 Z" fill="url(#oil)"/>'
    + '<path d="M870 214 C886 204 912 204 924 216 C936 228 928 240 914 244 C898 250 880 242 872 232 C866 224 866 218 870 214 Z" fill="url(#sheen)"/></g>'
    + '<g fill="#242219" opacity=".45"><ellipse cx="664" cy="700" rx="24" ry="10"/><ellipse cx="702" cy="720" rx="13" ry="6"/>'
    + '<ellipse cx="1042" cy="442" rx="18" ry="8"/></g>'
    // 스크래치
    + '<g stroke="#C9CFBE" fill="none" opacity=".5" filter="url(#d3)">'
    + '<path d="M170 230 C236 296 300 328 386 340" stroke-width="6"/>'
    + '<path d="M690 660 C756 700 826 714 900 702" stroke-width="6"/>'
    + '<path d="M508 168 C552 200 606 218 660 222" stroke-width="4"/></g>'
    + '<g stroke="#454C43" fill="none" opacity=".45"><path d="M228 470 C272 492 322 504 374 504" stroke-width="3"/>'
    + '<path d="M640 566 C692 580 744 586 796 584" stroke-width="3"/>'
    + '<path d="M960 320 C1004 336 1046 342 1088 342" stroke-width="2.6"/></g>'
    + '<g fill="#BDB8A8" opacity=".9"><path d="M150 520 l24 -11 9 15 -22 12 z"/><path d="M242 562 l15 -6 5 10 -14 7 z"/>'
    + '<path d="M1012 468 l19 -9 8 13 -18 10 z"/><path d="M958 702 l22 -10 8 14 -20 11 z"/>'
    + '<path d="M360 736 l16 -7 5 10 -14 8 z"/></g>'
    + '<rect width="1200" height="800" fill="url(#vig)"/>'
    + '<rect width="1200" height="800" filter="url(#grain)" opacity=".14"/>'
  );

  var SAMPLES = {
    delam: { src: SVG_DELAM, name: '에폭시 들뜸·박리', caption: '기존 에폭시 코팅이 들떠 조각지고, 바탕 콘크리트가 드러난 바닥' },
    dust: { src: SVG_DUST, name: '분진·크랙', caption: '표면 마모로 골재가 드러나 먼지가 날리고 균열이 번진 바닥' },
    track: { src: SVG_TRACK, name: '지게차 자국·오염', caption: '지게차 바퀴 자국과 기름 오염이 누적된 물류창고 바닥' }
  };

  /* =========================================================
     2. 진단 데이터
     ========================================================= */
  var PURPOSES = {
    factory: {
      code: 'W', name: '공장·물류창고', desc: '지게차·중장비 통행, 분진과 충격',
      note: '지게차·중장비 하중이 상시 걸리는 현장입니다. 표면 경도(모스 2~3 → 4~6)와 타이어 자국 저항이 공법 선택의 기준이 됩니다.',
      base: { standard: 2.0, premium: 1.3, light: 0.9, ceramic: 0.4 }
    },
    parking: {
      code: 'P', name: '아파트·지하주차장', desc: '차량 통행·불연·미끄럼 안전',
      note: '차량 통행과 화재 안전 대응이 요구되는 공간입니다. 불연성 마감과 미끄럼 저항, 소음·분진 관리를 함께 고려해야 합니다.',
      base: { standard: 1.0, premium: 1.5, light: 0.2, ceramic: 1.7 }
    },
    retail: {
      code: 'C', name: '상가·카페·전시장', desc: '방문객이 보는 마감과 디자인',
      note: '방문객이 직접 보고 걷는 공간입니다. 광택·색상·이음새 등 마감 품질이 만족도를 좌우합니다.',
      base: { standard: 0.6, premium: 2.0, light: 0.3, ceramic: 1.0 }
    },
    cleanroom: {
      code: 'F', name: '식품·제약·클린룸', desc: '분진 억제·세척·관리 대응',
      note: '분진 억제와 세척수 관리가 중요한 공간입니다. 이음새 없는 표면과 내화학성을 갖춘 무기질 마감이 우선 검토됩니다.',
      base: { standard: 0.4, premium: 1.0, light: 0.1, ceramic: 3.0 }
    }
  };

  var SYMPTOMS = [
    {
      id: 'delam', no: '01', title: '에폭시·우레탄 들뜸/박리', hint: '코팅층이 부풀거나 조각져 떨어짐',
      w: { standard: 2.0, premium: 1.7, ceramic: 1.3, light: 0.2 },
      cause: '콘크리트 함수율이 높은 상태에서 코팅을 올렸거나, 하중·온도 변화로 코팅층과 바탕 사이에 공극이 생긴 경우가 대부분입니다. 들뜬 부위는 경계에서 계속 번지고, 떨어진 조각은 지게차 타이어에 말려 분진과 사고 위험을 키웁니다.',
      care: '들뜬 부위 컷팅·제거 후 바탕면 건조와 평활 보수, 남은 코팅의 전면 제거 여부를 함께 판단합니다.'
    },
    {
      id: 'dust', no: '02', title: '콘크리트 분진(먼지 날림)·표면 마모', hint: '걸을 때 먼지가 날리고 골재가 드러남',
      w: { standard: 2.0, premium: 1.0, ceramic: 0.8, light: 1.4 },
      cause: '표면 강도가 낮아 미세 골재가 떨어져 나가는 상태입니다. 바닥 먼지가 제품·장비에 쌓이고, 마모가 진행되면 요철과 균열로 이어집니다.',
      care: '강화제를 깊이 침투시켜 경도를 올리고, 연마로 치밀한 표면을 만듭니다(분진 억제).'
    },
    {
      id: 'crack', no: '03', title: '바닥 균열(크랙)·줄눈 파손', hint: '실금이 번지고 줄눈이 벌어짐',
      w: { standard: 1.6, premium: 1.2, ceramic: 1.0, light: 0.6 },
      cause: '건조수축과 온도 변화, 구조 침하가 원인입니다. 폭 0.3mm 이상 균열은 물과 이물이 들어가 겨울철 동결로 더 벌어집니다.',
      care: '균열 폭에 따라 V컷·에폭시 주입으로 보수하고, 줄눈은 재시공해 재발을 막습니다.'
    },
    {
      id: 'slip', no: '04', title: '미끄럼 위험·물기/기름 오염', hint: '비 오는 날·기름때에 미끄러짐',
      w: { standard: 0.8, premium: 1.0, ceramic: 2.0, light: 0.2 },
      cause: '광택 마감이거나 마모로 미세 요철이 사라지면 물기·기름에 미끄럼 저항이 급격히 떨어집니다. 산업재해와 민원의 직접 원인이 됩니다.',
      care: '발수·발유 기능성 마감(닥터세라크리트) 또는 미끄럼 방지 사양을 적용합니다.'
    },
    {
      id: 'fire', no: '05', title: '불연성 무기질 마감·화재 대응', hint: '불연성 마감 요구·전기차 화재 시 유독가스 저감',
      w: { standard: 0.3, premium: 0.8, ceramic: 3.2, light: 0.1 },
      cause: '에폭시·우레탄은 유기질 코팅재로 화재 시 연소하며 유독가스 발생 우려가 있습니다. 지하주차장 화재 안전 기준 강화에 따라 불연성 무기질 마감 및 콘크리트 폴리싱 전환 수요가 늘고 있습니다.',
      care: '불연성 무기질 세라믹 마감 또는 콘크리트 폴리싱 공법으로 전환해 화재 시 유독가스 위험을 낮춥니다.'
    },
    {
      id: 'forklift', no: '06', title: '지게차·중장비 자국·내구성 저하', hint: '바퀴 자국·스크래치가 계속 남음',
      w: { standard: 1.5, premium: 2.0, ceramic: 1.0, light: 0.3 },
      cause: '표면 경도가 하중을 견디지 못해 타이어 자국과 마모가 누적된 상태입니다. 자국이 남는 구간은 마모가 빠르고 분진도 함께 늘어납니다.',
      care: '고강도 강화제와 다회 연마 폴리싱으로 표면 경도와 내마모성을 확보합니다.'
    }
  ];

  var METHODS = {
    light: {
      key: 'light', name: '라이트 폴리싱', en: 'Light Polishing',
      price: [35000, 35000],
      desc: '분진·마모가 가벼운 신축·경미 마모 현장에 맞는 경제형 사양입니다. 표면 강화와 기본 연마로 분진을 잡습니다.',
      inc: ['강화제 침투', '1~2단계 연마', '기본 마감']
    },
    standard: {
      key: 'standard', name: '스탠다드 폴리싱', en: 'Standard Polishing',
      price: [45000, 45000],
      desc: '공장·물류창고에서 가장 많이 선택하는 표준 사양입니다. 지게차 하중과 타이어 자국, 반복 세척에 대응합니다.',
      inc: ['강화제 침투', '3~4단계 연마', '반광 마감', '분진·박리 방지']
    },
    premium: {
      key: 'premium', name: '프리미엄 폴리싱', en: 'Premium Polishing',
      price: [55000, 55000],
      desc: '고광택·고내구 마감입니다. 차량 통행과 잦은 세척, 방문객에게 보이는 마감 품질이 중요한 현장에 적합합니다.',
      inc: ['강화제 2회 침투', '5~7단계 연마', '고광택 마감', '내구성 강화']
    },
    ceramic: {
      key: 'ceramic', name: '세라믹·무기질 마감', en: 'Ceramic / Inorganic',
      price: [55000, 65000],
      desc: '무기질 세라믹 계열 마감으로 불연성 특성을 가지며 발수·발유 및 방오 성능을 제공합니다. 지하주차장 화재 안전 및 위생 관리가 필요한 시설에 적합합니다.',
      inc: ['무기질 세라믹', '불연성 무기질 마감', '발수·발유 방오', '세척·관리 용이']
    }
  };
  var ORDER = ['standard', 'premium', 'ceramic', 'light'];

  /* =========================================================
     3. 상태
     ========================================================= */
  var state = {
    photo: null,           // {src, name, caption, tag, sample}
    purpose: 'factory',
    unit: 'm2',
    areaM2: 1000,
    symptoms: []
  };

  /* =========================================================
     4. 유틸
     ========================================================= */
  function nf(n) { return Math.round(n).toLocaleString('ko-KR'); }
  function manWon(amount) {
    if (amount >= 100000000) {
      var eok = Math.floor(amount / 100000000);
      var man = Math.round((amount % 100000000) / 10000);
      return man > 0 ? eok + '억 ' + nf(man) + '만 원' : eok + '억 원';
    }
    return nf(Math.round(amount / 10000)) + '만 원';
  }
  function areaLabel() {
    return state.unit === 'm2'
      ? nf(state.areaM2) + '㎡'
      : (Math.round(state.areaM2 / PY * 10) / 10).toLocaleString('ko-KR') + '평';
  }
  function pyLabel() { return nf(state.areaM2 / PY) + '평'; }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------- Toast ---------- */
  var toast = $('#dxToast'), toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2800);
  }

  /* =========================================================
     5. 사진 영역
     ========================================================= */
  var drop = $('#dxDrop'), fileInput = $('#dxFile'), previewWrap = $('#dxPreviewWrap');
  var previewImg = $('#dxPreviewImg'), previewName = $('#dxPreviewName'), previewTag = $('#dxPreviewTag');
  var removeBtn = $('#dxRemove');

  function setPhoto(p) {
    state.photo = p;
    renderPhotoUI();
    renderReport();
  }

  function renderPhotoUI() {
    if (state.photo) {
      drop.hidden = true;
      previewWrap.hidden = false;
      previewImg.src = state.photo.src;
      previewImg.alt = '진단할 현장 바닥 사진 미리보기';
      previewName.textContent = state.photo.name;
      previewTag.textContent = state.photo.tag;
    } else {
      drop.hidden = false;
      previewWrap.hidden = true;
      previewImg.removeAttribute('src');
    }
    $$('.dx-sample').forEach(function (b) {
      var on = state.photo && state.photo.sample === b.dataset.sample;
      b.classList.toggle('is-on', !!on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function readFile(file) {
    if (!file) return;
    if (/\.heic$/i.test(file.name) || /heic/i.test(file.type)) {
      showToast('아이폰 HEIC 사진은 미리보기가 제한될 수 있습니다. JPG 또는 PNG로 변환해 주세요.');
      return;
    }
    if (!/^image\//.test(file.type)) {
      showToast('이미지 파일(JPG·PNG·WebP)을 올려 주세요.');
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      showToast('15MB 이하의 사진을 올려 주세요. (10MB 이하 권장)');
      return;
    }
    var reader = new FileReader();
    reader.onload = function (e) {
      setPhoto({
        src: e.target.result,
        name: file.name,
        caption: '직접 올리신 현장 사진 (상담 참고용 · 서버 미전송)',
        tag: '현장 사진',
        sample: null
      });
      showToast('사진을 불러왔습니다. 사진은 서버로 전송되지 않습니다.');
    };
    reader.onerror = function () { showToast('사진을 읽지 못했습니다. 다시 시도해 주세요.'); };
    reader.readAsDataURL(file);
  }

  drop.addEventListener('click', function () { fileInput.click(); });
  drop.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fileInput.click(); }
  });
  fileInput.addEventListener('change', function (e) {
    readFile(e.target.files && e.target.files[0]);
    fileInput.value = '';
  });
  ['dragenter', 'dragover'].forEach(function (ev) {
    drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add('is-drag'); });
  });
  ['dragleave', 'drop'].forEach(function (ev) {
    drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove('is-drag'); });
  });
  drop.addEventListener('drop', function (e) {
    var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    readFile(f);
  });
  removeBtn.addEventListener('click', function () { setPhoto(null); });

  $$('.dx-sample').forEach(function (btn) {
    var s = SAMPLES[btn.dataset.sample];
    var img = $('img', btn);
    if (img && s) img.src = s.src;
    btn.addEventListener('click', function () {
      if (!s) return;
      setPhoto({ src: s.src, name: s.name, caption: s.caption, tag: '예시 사진', sample: btn.dataset.sample });
      showToast('예시 사진으로 진단을 체험합니다.');
    });
  });

  /* =========================================================
     6. 용도 · 면적
     ========================================================= */
  $$('.dx-purpose').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.purpose = btn.dataset.purpose;
      $$('.dx-purpose').forEach(function (b) {
        var on = b.dataset.purpose === state.purpose;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      renderReport();
    });
  });

  var areaInput = $('#dxAreaInput'), areaUnit = $('#dxAreaUnit'), range = $('#dxRange');
  var scaleMin = $('#dxScaleMin'), scaleMax = $('#dxScaleMax'), chipRow = $('#dxChips'), conv = $('#dxConverted');
  var unitM2 = $('#dxUnitM2'), unitPy = $('#dxUnitPy');

  var RANGE = {
    m2: { min: 100, max: 20000, step: 100 },
    py: { min: 30, max: 6000, step: 10 }
  };
  var CHIPS_M2 = [300, 500, 1000, 3000, 10000];

  function unitValue() {
    return state.unit === 'm2' ? Math.round(state.areaM2) : Math.round(state.areaM2 / PY);
  }

  // 슬라이더는 0~1000 위치를 제곱 곡선으로 면적에 대응시켜, 작은 면적도 세밀하게 조절되게 한다.
  function toSlider(v) {
    var r = RANGE[state.unit];
    var t = Math.max(0, Math.min(1, (v - r.min) / (r.max - r.min)));
    return Math.round(Math.sqrt(t) * 1000);
  }
  function fromSlider(s) {
    var r = RANGE[state.unit];
    return Math.round(r.min + (r.max - r.min) * Math.pow(s / 1000, 2));
  }

  function paintRange() {
    var r = RANGE[state.unit];
    var v = Math.min(Math.max(unitValue(), r.min), r.max);
    var s = toSlider(v);
    range.min = 0; range.max = 1000; range.step = 1; range.value = s;
    range.style.setProperty('--p', (s / 10) + '%');
    scaleMin.textContent = nf(r.min) + (state.unit === 'm2' ? '㎡' : '평');
    scaleMax.textContent = nf(r.max) + (state.unit === 'm2' ? '㎡' : '평');
  }

  function paintArea() {
    areaUnit.textContent = state.unit === 'm2' ? '㎡' : '평';
    areaInput.value = unitValue().toLocaleString('ko-KR');
    conv.textContent = state.unit === 'm2'
      ? '약 ' + pyLabel() + ' · 1평 = 3.3058㎡'
      : '약 ' + nf(state.areaM2) + '㎡ · 1평 = 3.3058㎡';
    unitM2.classList.toggle('is-on', state.unit === 'm2');
    unitPy.classList.toggle('is-on', state.unit === 'py');
    unitM2.setAttribute('aria-pressed', state.unit === 'm2' ? 'true' : 'false');
    unitPy.setAttribute('aria-pressed', state.unit === 'py' ? 'true' : 'false');
    chipRow.innerHTML = CHIPS_M2.map(function (m) {
      var label = state.unit === 'm2' ? nf(m) + '㎡' : nf(Math.round(m / PY)) + '평';
      return '<button type="button" data-m2="' + m + '">' + label + '</button>';
    }).join('');
    $$('button', chipRow).forEach(function (b) {
      b.addEventListener('click', function () {
        state.areaM2 = Number(b.dataset.m2);
        paintRange(); paintArea(); renderReport();
      });
    });
    paintRange();
  }

  function setArea(m2) {
    state.areaM2 = Math.min(Math.max(Math.round(m2), 100), 20000);
    paintArea(); renderReport();
  }

  areaInput.addEventListener('input', function () {
    var raw = areaInput.value.replace(/[^\d.]/g, '');
    var v = parseFloat(raw);
    if (isNaN(v)) return;
    state.areaM2 = Math.min(Math.max(state.unit === 'm2' ? v : v * PY, 30), 20000);
    paintRange(); renderReport();
    conv.textContent = state.unit === 'm2'
      ? '약 ' + pyLabel() + ' · 1평 = 3.3058㎡'
      : '약 ' + nf(state.areaM2) + '㎡ · 1평 = 3.3058㎡';
  });
  areaInput.addEventListener('blur', function () { areaInput.value = unitValue().toLocaleString('ko-KR'); });
  areaInput.addEventListener('focus', function () { areaInput.value = String(unitValue()); });

  unitM2.addEventListener('click', function () { state.unit = 'm2'; paintArea(); });
  unitPy.addEventListener('click', function () { state.unit = 'py'; paintArea(); });

  range.addEventListener('input', function () {
    var v = fromSlider(Number(range.value));
    state.areaM2 = state.unit === 'm2' ? v : v * PY;
    range.style.setProperty('--p', (Number(range.value) / 10) + '%');
    areaInput.value = v.toLocaleString('ko-KR');
    conv.textContent = state.unit === 'm2'
      ? '약 ' + pyLabel() + ' · 1평 = 3.3058㎡'
      : '약 ' + nf(state.areaM2) + '㎡ · 1평 = 3.3058㎡';
    renderReport();
  });

  /* =========================================================
     7. 증상 선택
     ========================================================= */
  var countEl = $('#dxCount');

  function paintSymptoms() {
    $$('.dx-symptom').forEach(function (b) {
      var on = state.symptoms.indexOf(b.dataset.symptom) > -1;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    countEl.textContent = state.symptoms.length + ' / 6 선택';
  }

  $$('.dx-symptom').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.dataset.symptom;
      var i = state.symptoms.indexOf(id);
      if (i > -1) state.symptoms.splice(i, 1);
      else state.symptoms.push(id);
      paintSymptoms();
      renderReport();
    });
  });

  var resetBtn = $('#dxResetSymptoms');
  if (resetBtn) resetBtn.addEventListener('click', function () {
    state.symptoms = []; paintSymptoms(); renderReport();
  });

  /* =========================================================
     8. 진단 계산
     ========================================================= */
  function compute() {
    var p = PURPOSES[state.purpose];
    var picked = state.symptoms.map(function (id) {
      return SYMPTOMS.filter(function (s) { return s.id === id; })[0];
    }).filter(Boolean);

    var score = { standard: 0.001, premium: 0.001, ceramic: 0.001, light: 0.001 };
    if (p) Object.keys(p.base).forEach(function (k) { score[k] += p.base[k]; });
    picked.forEach(function (s) {
      Object.keys(s.w).forEach(function (k) { score[k] += s.w[k]; });
    });
    var ranked = ORDER.slice().sort(function (a, b) {
      if (score[b] !== score[a]) return score[b] - score[a];
      return ORDER.indexOf(a) - ORDER.indexOf(b);
    });
    // 불연 마감 요구는 공법을 결정하는 조건 — 세라믹·무기질을 1순위로 고정
    if (state.symptoms.indexOf('fire') > -1) {
      ranked = ['ceramic'].concat(ranked.filter(function (k) { return k !== 'ceramic'; }));
    }
    var primary = METHODS[ranked[0]];
    var alt = METHODS[ranked[1]];

    // 위험도
    var RISK = { delam: 2, fire: 2, crack: 1.5, dust: 1, slip: 1, forklift: 1.5 };
    var risk = picked.reduce(function (a, s) { return a + (RISK[s.id] || 1); }, 0);
    var level = risk >= 6 ? 3 : (risk >= 3 ? 2 : 1);

    // 예산
    var lo = Math.round(state.areaM2 * primary.price[0] / 10000) * 10000;
    var hi = primary.price[1] > primary.price[0]
      ? Math.round(state.areaM2 * primary.price[1] / 10000) * 10000
      : lo;

    // 일수
    var dMin = Math.max(1, Math.ceil(state.areaM2 / 500));
    var dMax = Math.max(1, Math.ceil(state.areaM2 / 300));

    // 별도 항목
    var addons = [];
    if (state.symptoms.indexOf('delam') > -1) addons.push('기존 에폭시·우레탄 제거와 바탕면 보수: 박리 면적·두께 확인 후 별도 산정');
    if (state.symptoms.indexOf('crack') > -1) addons.push('균열 보수(에폭시 주입·V컷)·줄눈 재시공: 균열 길이에 따라 별도');
    if (state.symptoms.indexOf('slip') > -1) addons.push('발수·발유 기능성 사양(닥터세라크리트): 필요 시 사양에 추가');
    if (state.symptoms.indexOf('fire') > -1 && primary.key !== 'ceramic') addons.push('불연 사양(무기질 세라믹) 적용: 세라믹 단가 기준으로 산정');

    // 부분 보수 대안
    var partial = picked.length > 0 && picked.length <= 2
      && picked.every(function (s) { return s.id === 'crack' || s.id === 'slip'; })
      && state.areaM2 <= 600;

    return {
      purpose: p, picked: picked, primary: primary, alt: alt,
      level: level, lo: lo, hi: hi, dMin: dMin, dMax: dMax,
      addons: addons, partial: partial
    };
  }

  function verdictText(r) {
    if (r.level === 3) return '지금은 <strong>정밀 실측 및 전면 보수 검토</strong>를 권장하는 단계입니다. 손상 부위가 넓거나 반복 박리가 일어나는 경우 부분 땜질보다 바탕면 정리 후 전면 시공을 계획하는 편이 안전합니다.';
    if (r.level === 2) return '지금은 <strong>보수 및 관리</strong>가 필요한 단계입니다. 방치하면 보수 범위가 넓어져 비용이 커질 수 있습니다.';
    return '지금은 <strong>경미한 상태</strong>입니다. 부분 보수나 표면 강화 시공으로 먼저 대응할 수 있습니다.';
  }

  /* =========================================================
     9. 리포트 렌더
     ========================================================= */
  var reportEl = $('#dxReport');

  function today() {
    var d = new Date();
    return d.getFullYear() + '.' + ('0' + (d.getMonth() + 1)).slice(-2) + '.' + ('0' + d.getDate()).slice(-2);
  }

  function renderReport() {
    if (!reportEl) return;
    var hasInput = state.symptoms.length > 0;
    var r = compute();

    var photoHtml = state.photo
      ? '<div class="dx-report-photo"><img src="' + state.photo.src + '" alt="진단 대상 바닥 사진">'
        + '<span class="dx-photo-cap"><b>' + esc(state.photo.tag) + '</b>' + esc(state.photo.caption) + '</span></div>'
      : '<div class="dx-report-photo dx-report-photo--empty">'
        + '<div><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h2l1.4-1.4A2 2 0 0 1 10.8 1h2.4a2 2 0 0 1 1.4.6L16 3h2a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5zm8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" fill="currentColor"/></svg>'
        + '<p>현장 사진을 올리면<br>이곳에 함께 표시됩니다</p></div></div>';

    var head = '<div class="dx-report-head">'
      + '<span class="dx-free">1단계 자가진단</span>'
      + '<div class="dx-report-brand"><img src="../assets/img/logo-drfloor-ko.png" alt="닥터프로아 Dr.Floor"><span>DR.FLOOR CHECK DIAGNOSIS</span></div>'
      + '<h3>닥터프로아 바닥 상태 자가진단 리포트</h3>'
      + '<p class="meta"><span>진단일 <b>' + today() + '</b></span><span>경남지사 · 체크 기반 1단계 개략 진단</span></p>'
      + '</div>';

    if (!hasInput) {
      reportEl.innerHTML = head + photoHtml
        + '<div class="dx-report-body"><div class="dx-empty">'
        + '<div class="ico"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M11 2h2v9h9v2h-9v9h-2v-9H2v-2h9V2z" fill="currentColor"/></svg></div>'
        + '<h4>아직 진단 전입니다</h4>'
        + '<p>현장 사진(또는 예시 사진)을 고르고<br>바닥 증상을 1개 이상 체크해 주세요.</p>'
        + '<button type="button" class="btn btn-primary" id="dxQuickDemo">30초 예시로 체험하기</button>'
        + '</div></div>';
      var q = $('#dxQuickDemo');
      if (q) q.addEventListener('click', function () {
        state.purpose = 'factory';
        state.symptoms = ['delam', 'dust'];
        state.areaM2 = 1000;
        setPhoto({
          src: SAMPLES.delam.src, name: SAMPLES.delam.name, caption: SAMPLES.delam.caption,
          tag: '예시 사진', sample: 'delam'
        });
        $$('.dx-purpose').forEach(function (b) {
          var on = b.dataset.purpose === 'factory';
          b.classList.toggle('is-on', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        paintSymptoms(); paintArea(); renderReport();
        showToast('예시 진단 리포트를 만들었습니다.');
      });
      return;
    }

    var facts = '<dl class="dx-facts">'
      + '<div><dt>현장 용도</dt><dd>' + (r.purpose ? esc(r.purpose.name) : '미선택') + '</dd></div>'
      + '<div><dt>진단 면적</dt><dd>' + nf(state.areaM2) + '㎡</dd></div>'
      + '<div><dt>체크 증상</dt><dd>' + r.picked.length + '가지</dd></div>'
      + '</dl>';

    var verdict = '<div class="dx-verdict"><span class="lv lv-' + r.level + '">'
      + (r.level === 3 ? '심각' : r.level === 2 ? '주의' : '경미') + '</span><p>' + verdictText(r) + '</p></div>';

    var causeItems = [];
    if (r.purpose && r.purpose.note) {
      causeItems.push('<li><strong>' + esc(r.purpose.name) + ' 현장 특성</strong><br>' + esc(r.purpose.note) + '</li>');
    }
    r.picked.forEach(function (s) {
      causeItems.push('<li><strong>' + esc(s.title) + '</strong><br>' + esc(s.cause)
        + '<span class="care">→ ' + s.care + '</span></li>');
    });
    var causes = '<ul class="dx-cause">' + causeItems.join('') + '</ul>';

    var method = '<div class="dx-method">'
      + '<div class="dx-method-top">'
      + '<h5><span class="rank">추천</span>' + esc(r.primary.name) + '</h5>'
      + '<span class="price">' + nf(r.primary.price[0]) + (r.primary.price[1] > r.primary.price[0] ? '~' + nf(r.primary.price[1]) : '') + '원<small>/㎡</small></span>'
      + '</div>'
      + '<p>' + esc(r.primary.desc) + '</p>'
      + '<div class="inc">' + r.primary.inc.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>'
      + '</div>'
      + '<div class="dx-alt"><span>대안 공법</span><b>' + esc(r.alt.name) + '</b><span class="price">'
      + nf(r.alt.price[0]) + (r.alt.price[1] > r.alt.price[0] ? '~' + nf(r.alt.price[1]) : '') + '원/㎡</span></div>'
      + (r.addons.length
        ? '<ul class="dx-addons">' + r.addons.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>'
        : '');

    var budget = '<div class="dx-budget">'
      + '<p class="lbl">예상 개략 예산</p>'
      + '<p class="amt">약 ' + manWon(r.lo) + (r.hi > r.lo ? ' ~ ' + manWon(r.hi) : '') + '</p>'
      + '<p class="basis">' + nf(state.areaM2) + '㎡ × ' + nf(r.primary.price[0]) + (r.primary.price[1] > r.primary.price[0] ? '~' + nf(r.primary.price[1]) : '') + '원/㎡ 기준 · <b>부가세 별도</b> · 철거·균열 보수 등 별도 항목 제외<br>※ 본 예산은 1,000㎡ 기준 개략 산출액이며, 현장 여건(크랙 보수·기존 코팅 철거·바탕면 평삭·장비 진입로) 및 실측 면적에 따라 달라질 수 있습니다.</p>'
      + '</div>';

    var days = '<div class="dx-days">'
      + '<span class="ico"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 5h-2v6l5 3 1-1.7-4-2.3V7z" fill="currentColor"/></svg></span>'
      + '<div><b>예상 작업 기간 약 ' + (r.dMin === r.dMax ? r.dMin : r.dMin + '~' + r.dMax) + '일</b>'
      + '<p>1일 300~500㎡ 표준 연마 시공 기준이며, 기존 바닥 철거·크랙 보수 및 양생 여건에 따라 일정이 달라질 수 있습니다. '
      + (state.areaM2 >= 800
        ? '구획(존)별 순차 시공이 가능해 공장·창고 가동을 완전히 멈추지 않고 진행할 수 있습니다.'
        : '소규모 구획 시공으로 빠르게 마무리되는 규모입니다.')
      + '</p></div></div>';

    var partialNote = r.partial
      ? '<p class="dx-disclaimer"><strong>부분 보수 우선 검토:</strong> 현재 체크된 증상은 보수 범위가 좁습니다. 균열 보수·미끄럼 마감만 먼저 하고 2~3년 안에 전면 시공을 계획하는 방법도 있습니다.</p>'
      : '';

    var body = '<div class="dx-report-body">'
      + facts + verdict
      + '<div class="dx-sec"><p class="dx-sec-title">원인 진단</p>' + causes + '</div>'
      + '<div class="dx-sec"><p class="dx-sec-title">추천 공법 · 기준 단가</p>' + method + '</div>'
      + budget + days
      + '<p class="dx-disclaimer">본 리포트는 사진과 체크 항목을 바탕으로 한 <strong>1단계 개략 진단</strong>입니다. 실제 공법과 금액은 현장 실측(면적·바탕 상태·철거 범위) 후 확정됩니다.</p>'
      + partialNote
      + '<div class="dx-actions">'
      + '<button type="button" class="btn btn-copy" id="dxCopy">'
      + '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M9 2h9a2 2 0 0 1 2 2v12h-2V4H9V2zM6 6h9a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zm0 2v12h9V8H6z" fill="currentColor"/></svg>'
      + '<span>진단 요약 텍스트 복사</span></button>'
      + '<div class="btn-row">'
      + '<a class="btn btn-line" href="../calculator/">40년 비용 계산기</a>'
      + '<a class="btn btn-line" href="../#contact">정밀 견적 문의</a>'
      + '</div>'
      + '<p class="dx-generate-hint" style="margin-top:2px">본사 대표번호 <a href="tel:0317985007" style="color:var(--green-dk);font-weight:800">031-798-5007</a> · <a href="mailto:hkdrfloor@gmail.com" style="color:var(--green-dk);font-weight:800">hkdrfloor@gmail.com</a></p>'
      + '</div></div>';

    reportEl.innerHTML = head + photoHtml + body;

    var copyBtn = $('#dxCopy');
    if (copyBtn) copyBtn.addEventListener('click', function () { copyReport(copyBtn); });
    reportEl.dataset.ready = '1';
  }

  /* =========================================================
     10. 요약 텍스트 복사
     ========================================================= */
  function summaryText() {
    var r = compute();
    var lines = [];
    lines.push('[닥터프로아 바닥 상태 자가진단 리포트]');
    lines.push('진단일: ' + today());
    lines.push('');
    lines.push('· 현장 용도: ' + (r.purpose ? r.purpose.name : '미선택'));
    lines.push('· 진단 면적: ' + nf(state.areaM2) + '㎡ (약 ' + pyLabel() + ')');
    lines.push('· 체크 증상: ' + (r.picked.length ? r.picked.map(function (s) { return s.title; }).join(', ') : '-'));
    lines.push('· 사진: ' + (state.photo ? state.photo.tag + ' (' + state.photo.name + ')' : '미첨부 (증상 체크 기준)'));
    lines.push('');
    lines.push('[진단 요지]');
    lines.push(r.level === 3 ? '· 위험도: 심각 — 정밀 실측 및 전면 보수 검토 권장' : r.level === 2 ? '· 위험도: 주의 — 보수 및 관리 권장' : '· 위험도: 경미 — 부분 보수 또는 표면 강화 검토');
    if (r.purpose && r.purpose.note) lines.push('· ' + r.purpose.note);
    r.picked.forEach(function (s) {
      lines.push('· ' + s.title + ': ' + s.cause);
    });
    lines.push('');
    lines.push('[추천 공법]');
    lines.push('· 1순위: ' + r.primary.name + ' — ' + nf(r.primary.price[0]) + (r.primary.price[1] > r.primary.price[0] ? '~' + nf(r.primary.price[1]) : '') + '원/㎡');
    lines.push('· 대안: ' + r.alt.name + ' — ' + nf(r.alt.price[0]) + (r.alt.price[1] > r.alt.price[0] ? '~' + nf(r.alt.price[1]) : '') + '원/㎡');
    r.addons.forEach(function (t) { lines.push('· 별도: ' + t); });
    lines.push('');
    lines.push('[예상 개략 예산] 약 ' + manWon(r.lo) + (r.hi > r.lo ? ' ~ ' + manWon(r.hi) : '') + ' (부가세 별도, 철거·보수 별도)');
    lines.push('[예상 작업 기간] 약 ' + (r.dMin === r.dMax ? r.dMin : r.dMin + '~' + r.dMax) + '일 (표준 연마 공정 기준)');
    lines.push('');
    lines.push('※ 사진은 상담 참고용이며, 증상 체크 항목 기준의 1단계 개략 자가진단입니다. 정확한 공법·금액은 현장 실측 후 본사 견적으로 확정됩니다.');
    lines.push('문의: 닥터프로아 경남지사 · 본사 ' + TEL + ' · ' + EMAIL);
    lines.push(PAGE_URL);
    return lines.join('\n');
  }

  function copyReport(btn) {
    if (!state.symptoms.length) {
      showToast('바닥 증상을 1개 이상 선택해 주세요.');
      return;
    }
    var text = summaryText();
    function done() {
      showToast('진단 요약을 복사했습니다. 카톡·문자에 붙여넣어 보내세요.');
      if (btn) {
        var label = $('span', btn);
        var original = label ? label.textContent : '';
        btn.classList.add('is-done');
        if (label) label.textContent = '복사 완료 ✔';
        setTimeout(function () {
          btn.classList.remove('is-done');
          if (label) label.textContent = original;
        }, 2400);
      }
    }
    function fail() { showToast('복사가 되지 않았습니다. 화면의 진단 내용을 직접 선택해 주세요.'); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(fallback);
    } else {
      fallback();
    }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy') ? done() : fail(); }
      catch (e) { fail(); }
      document.body.removeChild(ta);
    }
  }

  /* =========================================================
     11. 생성 버튼 · 헤더 · 초기화
     ========================================================= */
  var genBtn = $('#dxGenerate');
  if (genBtn) genBtn.addEventListener('click', function () {
    if (!state.symptoms.length) {
      showToast('바닥 증상을 1개 이상 체크해 주세요.');
      var first = $('.dx-symptom');
      if (first) first.focus();
      return;
    }
    renderReport();
    showToast('진단 리포트를 만들었습니다.');
    if (window.matchMedia('(max-width:1039px)').matches && reportEl) {
      reportEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  /* 헤더: 스크롤 시 솔리드 + 모바일 메뉴 */
  var header = $('#siteHeader'), burger = $('#burger'), nav = $('#nav');
  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-solid', window.scrollY > 30);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  var y = $('#year');
  if (y) y.textContent = new Date().getFullYear();

  /* 초기 상태 */
  paintArea();
  paintSymptoms();
  renderPhotoUI();
  renderReport();
})();

/* =========================================================
   닥터프로아 경남지사 — main.js
   정적 페이지용: 헤더, 모바일 메뉴, 라이트박스, 견적 폼(mailto)
   ========================================================= */
(function () {
  'use strict';

  var TEL = '031-798-5007';
  var EMAIL = 'hkdrfloor@gmail.com';

  /* ---------- Header solid on scroll ---------- */
  var header = document.getElementById('siteHeader');
  function onScroll() {
    if (window.scrollY > 40) header.classList.add('is-solid');
    else header.classList.remove('is-solid');
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  function closeNav() {
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', '메뉴 열기');
  }
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') closeNav();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeNav(); closeLightbox(); }
  });

  /* ---------- Reveal on scroll ---------- */
  var revealTargets = document.querySelectorAll(
    '.section-head, .compare, .compare-note, .core-card, .split, .table-wrap, .price-table, .table-unit, .sub-head, .rec, .gallery, .cert-grid, .cert-note, .contact-grid'
  );
  revealTargets.forEach(function (el) { el.classList.add('reveal'); });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealTargets.forEach(function (el) { io.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Toast ---------- */
  var toast = document.getElementById('toast');
  var toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2600);
  }

  /* ---------- Lightbox ---------- */
  var lightbox = document.getElementById('lightbox');
  var lbImg = document.getElementById('lbImg');
  var lbCap = document.getElementById('lbCap');
  var lbClose = document.getElementById('lbClose');
  var lastFocus = null;

  function openLightbox(btn) {
    var img = btn.querySelector('img');
    var cap = btn.getAttribute('data-caption') || '';
    lbImg.src = img.getAttribute('src');
    lbImg.alt = img.getAttribute('alt') || '';
    lbCap.textContent = cap;
    lastFocus = btn;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  }
  function closeLightbox() {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    lbImg.removeAttribute('src');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  document.querySelectorAll('.g-item, .cert-shot').forEach(function (btn) {
    btn.addEventListener('click', function () { openLightbox(btn); });
  });
  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  /* ---------- Quote form (static → mailto / copy / tel) ---------- */
  var form = document.getElementById('quoteForm');
  var copyBtn = document.getElementById('copyBtn');
  var fallback = document.getElementById('formFallback');
  var fallbackLink = document.getElementById('mailFallbackLink');

  function val(id) {
    var el = document.getElementById(id);
    return el ? el.value.trim() : '';
  }

  function buildBody() {
    var type = val('f-type');
    var area = val('f-area');
    var region = val('f-region');
    var name = val('f-name');
    var msg = val('f-msg');
    var lines = [
      '[닥터프로아 경남지사 견적 문의]',
      '',
      '현장 유형: ' + (type || '-'),
      '시공 면적: ' + (area ? area + '㎡' : '-'),
      '지역: ' + (region || '-'),
      '성함/연락처: ' + (name || '-'),
      '',
      '문의 내용:',
      (msg || '-'),
      '',
      '---',
      '위 내용은 drproa 경남지사 홈페이지 견적 문의 폼으로 작성되었습니다.'
    ];
    return lines.join('\n');
  }

  function validate() {
    var ok = true;
    ['f-type', 'f-name'].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el.value.trim()) { el.classList.add('is-invalid'); ok = false; }
      else el.classList.remove('is-invalid');
    });
    return ok;
  }

  form.addEventListener('input', function (e) {
    if (e.target.classList.contains('is-invalid') && e.target.value.trim()) {
      e.target.classList.remove('is-invalid');
    }
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate()) {
      showToast('현장 유형과 성함·연락처를 입력해 주세요.');
      var first = form.querySelector('.is-invalid');
      if (first) first.focus();
      return;
    }
    var subject = '[견적 문의] ' + (val('f-type') || '현장') + ' 바닥 시공'
      + (val('f-region') ? ' / ' + val('f-region') : '');
    var href = 'mailto:' + EMAIL
      + '?subject=' + encodeURIComponent(subject)
      + '&body=' + encodeURIComponent(buildBody());

    fallbackLink.href = href;
    fallback.hidden = false;
    window.location.href = href;
    showToast('메일 앱을 엽니다. 내용을 확인하고 전송해 주세요.');
  });

  copyBtn.addEventListener('click', function () {
    var text = buildBody();
    function done() { showToast('문의 내용을 복사했습니다. 본사(' + TEL + ')로 붙여넣어 보내주세요.'); }
    function fail() { showToast('복사가 되지 않았습니다. 내용을 직접 선택해 주세요.'); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
    function fallbackCopy() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy') ? done() : fail(); }
      catch (err) { fail(); }
      document.body.removeChild(ta);
    }
  });

  /* ---------- Bar chart animate on view ---------- */
  var bars = document.querySelectorAll('.bar');
  bars.forEach(function (b) {
    var w = b.style.getPropertyValue('--w');
    b.style.width = '0';
    b.dataset.target = w;
  });
  if ('IntersectionObserver' in window) {
    var barIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.dataset.target;
          barIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    bars.forEach(function (b) { barIO.observe(b); });
  } else {
    bars.forEach(function (b) { b.style.width = b.dataset.target; });
  }

  /* ---------- Kakao channel (준비 중) ---------- */
  var kakaoBtn = document.getElementById('kakaoBtn');
  if (kakaoBtn) {
    kakaoBtn.addEventListener('click', function () {
      showToast('카카오톡 1:1 상담 채널을 준비 중입니다. 온라인 견적 문의를 이용해 주세요.');
    });
  }

  /* ---------- Year ---------- */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();

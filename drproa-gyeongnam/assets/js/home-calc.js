/* =========================================================
   닥터프로아 경남지사 — 홈 첫 화면 40년 비용 절감 계산기
   계산 기준은 calculator/ 페이지와 동일:
   에폭시 3mm 68,000원/㎡ · P-Crete 스탠다드 45,000원/㎡ (8년 주기 4회 보수 포함, VAT 별도)
   ========================================================= */
(function () {
  'use strict';

  var PYEONG = 3.305785;
  var EPOXY_PER_M2 = 68000;
  var POLISH_PER_M2 = 45000;
  var SAVE_PER_M2 = EPOXY_PER_M2 - POLISH_PER_M2;

  var TYPES = {
    P: { name: '지하주차장', method: '스탠다드 폴리싱 · 닥터세라크리트' },
    W: { name: '공장 · 물류창고', method: '스탠다드 폴리싱 (하드닝·베이직 포함)' },
    S: { name: '학교 · 관공서', method: '베이직 · 스탠다드 폴리싱' },
    C: { name: '상업시설 · 카페', method: '뷰티 폴리싱 · 컬러 마감' }
  };

  var card = document.getElementById('homeCalc');
  if (!card) return;

  var input = document.getElementById('hcArea');
  var unitBtns = card.querySelectorAll('.calc-unit button');
  var typeBtns = card.querySelectorAll('.calc-type');
  var hint = document.getElementById('hcHint');
  var savingsEl = document.getElementById('hcSavings');
  var exactEl = document.getElementById('hcExact');
  var epoxyEl = document.getElementById('hcEpoxy');
  var polishEl = document.getElementById('hcPolish');
  var methodEl = document.getElementById('hcMethod');

  var state = { type: 'P', unit: 'm2', areaM2: 3000 };

  /* 소수점 한 자리까지 유지하며 천 단위 구분 */
  function comma(n) {
    var v = Math.round(n * 10) / 10;
    var parts = String(v).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  /* 원 → "6억 9,000만 원" */
  function won(n) {
    var eok = Math.floor(n / 100000000);
    var man = Math.round((n % 100000000) / 10000);
    var out = '';
    if (eok > 0) out += comma(eok) + '억 ';
    if (man > 0 || eok === 0) out += comma(man) + '만';
    return out.replace(/\s+$/, '') + ' 원';
  }

  function render() {
    var m2 = state.areaM2;
    savingsEl.textContent = won(m2 * SAVE_PER_M2);
    exactEl.textContent = '(' + comma(m2 * SAVE_PER_M2) + '원 절감 · VAT 별도)';
    epoxyEl.textContent = won(m2 * EPOXY_PER_M2);
    polishEl.textContent = won(m2 * POLISH_PER_M2);
    methodEl.textContent = TYPES[state.type].method;
    card.dataset.facility = TYPES[state.type].name;
  }

  function readArea() {
    var raw = (input.value || '').replace(/[^0-9.]/g, '');
    var v = parseFloat(raw);
    if (!isFinite(v) || v <= 0) {
      hint.textContent = '면적을 숫자로 입력해 주세요.';
      hint.classList.add('is-error');
      return null;
    }
    var m2 = state.unit === 'm2' ? v : v * PYEONG;
    if (m2 < 50) {
      hint.textContent = '50㎡ 이상부터 계산됩니다. (소규모 현장은 별도 상담)';
      hint.classList.add('is-error');
      return null;
    }
    if (m2 > 100000) m2 = 100000;
    hint.classList.remove('is-error');
    if (state.unit === 'm2') {
      hint.textContent = '약 ' + comma(Math.round(m2 / PYEONG * 10) / 10) + '평';
    } else {
      hint.textContent = '약 ' + comma(m2) + '㎡ 로 환산됩니다.';
    }
    return m2;
  }

  function onInput() {
    var m2 = readArea();
    if (m2 === null) return;
    state.areaM2 = m2;
    render();
  }

  input.addEventListener('input', onInput);
  input.addEventListener('focus', function () {
    input.value = String(state.unit === 'm2' ? Math.round(state.areaM2) : Math.round(state.areaM2 / PYEONG * 10) / 10);
  });
  input.addEventListener('blur', function () {
    input.value = state.unit === 'm2'
      ? comma(state.areaM2)
      : comma(Math.round(state.areaM2 / PYEONG * 10) / 10);
    readArea();
    render();
  });

  unitBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.dataset.unit === state.unit) return;
      state.unit = b.dataset.unit;
      unitBtns.forEach(function (x) { x.classList.toggle('is-on', x === b); });
      input.value = state.unit === 'm2'
        ? comma(state.areaM2)
        : comma(Math.round(state.areaM2 / PYEONG * 10) / 10);
      input.setAttribute('aria-label', state.unit === 'm2' ? '시공 면적 제곱미터' : '시공 면적 평');
      readArea();
      render();
    });
  });

  typeBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      state.type = b.dataset.type;
      typeBtns.forEach(function (x) {
        var on = x === b;
        x.classList.toggle('is-on', on);
        x.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      render();
    });
  });

  render();
})();

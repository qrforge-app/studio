const state = {
  type: 'url',
  customLogoDataUri: '',
  lastSvg: '',
};

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function debounce(fn, ms = 180) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildPayloadText() {
  switch (state.type) {
    case 'url': {
      const raw = $('#url-target').value.trim();
      if (!raw) return '';
      const src = $('#utm-source').value.trim();
      const med = $('#utm-medium').value.trim();
      const camp = $('#utm-campaign').value.trim();
      if (!src && !med && !camp) return raw;
      try {
        const u = new URL(raw);
        if (src) u.searchParams.set('utm_source', src);
        if (med) u.searchParams.set('utm_medium', med);
        if (camp) u.searchParams.set('utm_campaign', camp);
        return u.toString();
      } catch {
        return raw;
      }
    }
    case 'wifi': {
      const ssid = $('#wifi-ssid').value.trim();
      const enc = $('#wifi-enc').value;
      const pass = $('#wifi-pass').value;
      const hidden = $('#wifi-hidden').checked;
      return `WIFI:T:${enc};S:${ssid};P:${enc === 'nopass' ? '' : pass};H:${hidden};;`;
    }
    case 'vcard': {
      const fn = $('#vc-first').value.trim();
      const ln = $('#vc-last').value.trim();
      return [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `N:${ln};${fn};;;`,
        `FN:${fn} ${ln}`.trim(),
        $('#vc-org').value.trim() ? `ORG:${$('#vc-org').value.trim()}` : '',
        $('#vc-title').value.trim() ? `TITLE:${$('#vc-title').value.trim()}` : '',
        $('#vc-phone').value.trim() ? `TEL:${$('#vc-phone').value.trim()}` : '',
        $('#vc-email').value.trim() ? `EMAIL:${$('#vc-email').value.trim()}` : '',
        $('#vc-url').value.trim() ? `URL:${$('#vc-url').value.trim()}` : '',
        'END:VCARD',
      ].filter(Boolean).join('\n');
    }
    case 'email': {
      const to = $('#em-to').value.trim();
      const sub = encodeURIComponent($('#em-sub').value.trim());
      const body = encodeURIComponent($('#em-body').value.trim());
      return `mailto:${to}?subject=${sub}&body=${body}`;
    }
    case 'sms': {
      return `SMSTO:${$('#sms-phone').value.trim()}:${$('#sms-msg').value.trim()}`;
    }
    case 'whatsapp': {
      const phone = $('#wa-phone').value.replace(/\D/g, '');
      const msg = encodeURIComponent($('#wa-msg').value.trim());
      return `https://wa.me/${phone}?text=${msg}`;
    }
    case 'event': {
      const fmtDate = (v) => (v ? v.replace(/[-:]/g, '') + '00' : '');
      return [
        'BEGIN:VEVENT',
        `SUMMARY:${$('#ev-title').value.trim()}`,
        $('#ev-start').value ? `DTSTART:${fmtDate($('#ev-start').value)}` : '',
        $('#ev-end').value ? `DTEND:${fmtDate($('#ev-end').value)}` : '',
        $('#ev-loc').value.trim() ? `LOCATION:${$('#ev-loc').value.trim()}` : '',
        'END:VEVENT',
      ].filter(Boolean).join('\n');
    }
    case 'upi': {
      const pa = $('#upi-pa').value.trim();
      const pn = $('#upi-pn').value.trim();
      const am = $('#upi-am').value.trim();
      const tn = $('#upi-tn').value.trim();
      const params = new URLSearchParams({ pa, pn, cu: 'INR' });
      if (am) params.set('am', am);
      if (tn) params.set('tn', tn);
      return pa ? `upi://pay?${params.toString()}` : '';
    }
    case 'geo': {
      const lat = $('#geo-lat').value.trim();
      const lng = $('#geo-lng').value.trim();
      return lat && lng ? `geo:${lat},${lng}` : '';
    }
    case 'text':
      return $('#txt-content').value;
    default:
      return '';
  }
}

function getDesignOptions() {
  return {
    dotStyle: $('#opt-dot').value,
    eyeStyle: $('#opt-eye').value,
    errorCorrectionLevel: $('#opt-ecl').value,
    fgColor: $('#opt-fg').value,
    bgColor: $('#opt-bg-trans').checked ? 'transparent' : $('#opt-bg').value,
    useGradient: $('#opt-grad').checked,
    fgColor2: $('#opt-fg2').value,
    eyeColor: $('#opt-eye-custom').checked ? $('#opt-eye-color').value : '',
    logoDataUri: state.customLogoDataUri || '',
    logoPosition: $('#opt-logo-pos').value || 'center',
    logoSizeRatio: Number($('#opt-logo-size').value) / 100,
    frameStyle: $('#opt-frame').value,
    frameText: $('#opt-frame-text').value,
    frameColor: $('#opt-frame-color').value,
    size: Number($('#export-size').value) || 1024,
  };
}

function updatePreview() {
  const text = buildPayloadText();
  const stage = $('#qr-stage');
  if (!text.trim()) {
    stage.innerHTML = '<span class="muted">Enter content to generate QR</span>';
    return;
  }

  try {
    const opts = getDesignOptions();
    const svg = window.QrClient.renderQrSvg(text, opts);
    const contrast = window.QrClient.checkContrast(opts.fgColor, opts.bgColor);

    state.lastSvg = svg;
    stage.innerHTML = svg;

    const badge = $('#contrast-badge');
    const warn = $('#contrast-warning');
    if (contrast?.ratio) {
      badge.textContent = `Contrast ${contrast.ratio}:1 (${contrast.level})`;
      badge.className = `badge ${contrast.level === 'Poor' ? 'warn' : 'ok'}`;
    } else {
      badge.textContent = 'Contrast: Transparent';
      badge.className = 'badge warn';
    }

    const printWarnings = [];
    if (contrast?.warning) printWarnings.push(contrast.warning);
    if (opts.logoDataUri && opts.logoSizeRatio > 0.2 && text.length > 60) {
      printWarnings.push('Dense URL + large logo (>20%) may fail on B&W paper prints. Aim for 16-18% logo or Print-Safe B&W.');
    }
    if (printWarnings.length) {
      warn.textContent = printWarnings.join(' ');
      warn.classList.remove('hidden');
    } else {
      warn.classList.add('hidden');
    }
  } catch (err) {
    stage.innerHTML = `<span class="muted">${escapeHtml(err.message)}</span>`;
  }
}

const debouncedPreview = debounce(updatePreview, 160);

function trackEvent(name, params = {}) {
  if (typeof window.gtag === 'function') {
    window.gtag('event', name, params);
  }
}

function triggerBlobDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

async function downloadFormat(format) {
  const text = buildPayloadText();
  if (!text.trim()) return;
  const opts = getDesignOptions();

  try {
    if (format === 'svg') {
      const svg = window.QrClient.renderQrSvg(text, opts);
      triggerBlobDownload(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }), 'qr-code.svg');
      trackEvent('qr_export', {
        format: 'svg',
        qr_type: state.type,
        has_logo: Boolean(state.customLogoDataUri),
        dot_style: opts.dotStyle,
        frame_style: opts.frameStyle,
      });
      return;
    }
    if (format === 'png' || format === 'jpg') {
      const blob = await window.QrClient.renderQrRasterBlob(text, opts, format);
      triggerBlobDownload(blob, `qr-code.${format}`);
      trackEvent('qr_export', {
        format,
        qr_type: state.type,
        has_logo: Boolean(state.customLogoDataUri),
        dot_style: opts.dotStyle,
        frame_style: opts.frameStyle,
      });
      return;
    }
    if (format === 'pdf') {
      const blob = await window.QrClient.renderQrPdfBlob(text, { ...opts, title: 'QR Code' });
      triggerBlobDownload(blob, 'qr-code.pdf');
      trackEvent('qr_export', {
        format: 'pdf',
        qr_type: state.type,
        has_logo: Boolean(state.customLogoDataUri),
        dot_style: opts.dotStyle,
        frame_style: opts.frameStyle,
      });
    }
  } catch (err) {
    alert(err.message || 'Export failed');
  }
}

// Presets (localStorage)
function loadPresets() {
  const list = JSON.parse(localStorage.getItem('qr_presets') || '[]');
  const el = $('#saved-presets-list');
  el.innerHTML = list.map((p, i) => `
    <button class="theme-chip" data-preset-idx="${i}">${escapeHtml(p.name)}</button>
  `).join('');
}

function applyTheme(opts) {
  if (opts.fgColor) $('#opt-fg').value = opts.fgColor;
  if (opts.fgColor2) $('#opt-fg2').value = opts.fgColor2;
  if (opts.bgColor && opts.bgColor !== 'transparent') {
    $('#opt-bg').value = opts.bgColor;
    $('#opt-bg-trans').checked = false;
  } else if (opts.bgColor === 'transparent') {
    $('#opt-bg-trans').checked = true;
  }
  if (opts.useGradient !== undefined) $('#opt-grad').checked = opts.useGradient;
  if (opts.dotStyle) $('#opt-dot').value = opts.dotStyle;
  if (opts.eyeStyle) $('#opt-eye').value = opts.eyeStyle;
  if (opts.errorCorrectionLevel) $('#opt-ecl').value = opts.errorCorrectionLevel;
  if (opts.eyeColor === '') $('#opt-eye-custom').checked = false;
  if (opts.frameStyle) $('#opt-frame').value = opts.frameStyle;
  if (opts.frameColor) $('#opt-frame-color').value = opts.frameColor;
  if (opts.frameText) $('#opt-frame-text').value = opts.frameText;
  debouncedPreview();
}

function activateType(type) {
  const pill = $(`.type-pill[data-type="${type}"]`);
  const form = $(`.type-form[data-form="${type}"]`);
  if (!pill || !form) return;
  $$('.type-pill').forEach((p) => p.classList.remove('active'));
  $$('.type-form').forEach((f) => f.classList.remove('active'));
  pill.classList.add('active');
  form.classList.add('active');
  state.type = type;
}

function activateView(view) {
  const tab = $(`.nav-tab[data-view="${view}"]`);
  const section = $(`#view-${view}`);
  if (!tab || !section) return;
  $$('.nav-tab').forEach((b) => b.classList.remove('active'));
  $$('.view').forEach((v) => v.classList.remove('active'));
  tab.classList.add('active');
  section.classList.add('active');
}

function init() {
  $('#url-target').value = 'https://example.com';

  const params = new URLSearchParams(window.location.search);
  const initialType = params.get('type') || document.body.dataset.defaultType || 'url';
  const initialView = params.get('view') || document.body.dataset.defaultView || 'studio';
  activateType(initialType);
  activateView(initialView);

  // Phone mockup preview toggle
  $('#phone-toggle-btn').addEventListener('click', () => {
    const on = $('#qr-stage').classList.toggle('phone-mockup');
    $('#phone-toggle-btn').textContent = on ? 'QR Only' : 'Phone Mockup';
  });

  // Top nav
  $$('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activateView(btn.dataset.view);
    });
  });

  // QR Type pills
  $$('.type-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      activateType(pill.dataset.type);
      debouncedPreview();
    });
  });

  // Design sub-tabs
  $$('.sub-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      $$('.sub-tab').forEach((t) => t.classList.remove('active'));
      $$('.design-pane').forEach((p) => p.classList.remove('active'));
      tab.classList.add('active');
      $(`.design-pane[data-dpane="${tab.dataset.dtab}"]`).classList.add('active');
    });
  });

  // Logo upload & clear
  $('#opt-logo-file').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.customLogoDataUri = reader.result;
      $('#opt-ecl').value = 'H';
      $('#clear-logo-btn').classList.remove('hidden');
      debouncedPreview();
    };
    reader.readAsDataURL(file);
  });

  $('#clear-logo-btn').addEventListener('click', () => {
    state.customLogoDataUri = '';
    $('#opt-logo-file').value = '';
    $('#clear-logo-btn').classList.add('hidden');
    debouncedPreview();
  });

  $('#opt-logo-size').addEventListener('input', (e) => {
    $('#logo-size-val').textContent = e.target.value;
    debouncedPreview();
  });

  // Live preview listeners
  $$('#view-studio input, #view-studio select, #view-studio textarea').forEach((el) => {
    el.addEventListener('input', debouncedPreview);
    el.addEventListener('change', debouncedPreview);
  });

  // Export buttons
  $$('[data-export]').forEach((btn) => {
    btn.addEventListener('click', () => downloadFormat(btn.dataset.export));
  });

  $('#copy-svg-btn').addEventListener('click', async () => {
    if (!state.lastSvg) return;
    await navigator.clipboard.writeText(state.lastSvg);
    trackEvent('qr_export', { format: 'copy_svg', qr_type: state.type });
    $('#copy-svg-btn').textContent = 'Copied!';
    setTimeout(() => { $('#copy-svg-btn').textContent = 'Copy SVG'; }, 1500);
  });

  // Quick themes
  $$('.theme-chip[data-theme]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const themes = {
        print: { fgColor: '#000000', bgColor: '#ffffff', useGradient: false, dotStyle: 'square', eyeStyle: 'square', eyeColor: '', errorCorrectionLevel: 'H', frameStyle: 'none' },
        ink: { fgColor: '#1c1917', bgColor: '#ffffff', useGradient: false, dotStyle: 'square', eyeStyle: 'square', frameStyle: 'none' },
        forest: { fgColor: '#0f4c45', fgColor2: '#0d9488', useGradient: true, dotStyle: 'rounded', eyeStyle: 'rounded', frameStyle: 'banner-bottom', frameColor: '#0f4c45', frameText: 'SCAN ME' },
        amber: { fgColor: '#1c1917', fgColor2: '#c2410c', useGradient: true, dotStyle: 'dots', eyeStyle: 'circle', frameStyle: 'polaroid', frameColor: '#c2410c', frameText: 'EXPLORE' },
      };
      applyTheme(themes[chip.dataset.theme]);
    });
  });

  // Presets
  $('#save-preset-btn').addEventListener('click', () => {
    const name = $('#preset-name').value.trim();
    if (!name) return;
    const list = JSON.parse(localStorage.getItem('qr_presets') || '[]');
    list.push({ name, options: getDesignOptions() });
    localStorage.setItem('qr_presets', JSON.stringify(list));
    $('#preset-name').value = '';
    loadPresets();
  });

  $('#saved-presets-list').addEventListener('click', (e) => {
    const idx = e.target.dataset.presetIdx;
    if (idx === undefined) return;
    const list = JSON.parse(localStorage.getItem('qr_presets') || '[]');
    if (list[idx]) applyTheme(list[idx].options);
  });

  // Batch generator (client-side)
  $('#run-batch-btn').addEventListener('click', () => {
    const lines = $('#batch-input').value.split('\n').map((l) => l.trim()).filter(Boolean);
    const grid = $('#batch-grid');
    grid.innerHTML = '';
    const opts = getDesignOptions();

    for (const line of lines) {
      const parts = line.split(',');
      const label = parts.length > 1 ? parts[0].trim() : line;
      const text = parts.length > 1 ? parts.slice(1).join(',').trim() : line;
      let svg = '';
      try {
        svg = window.QrClient.renderQrSvg(text, opts);
      } catch {
        continue;
      }
      const card = document.createElement('div');
      card.className = 'batch-card';
      card.innerHTML = `
        ${svg}
        <div class="title">${escapeHtml(label)}</div>
        <button class="btn sm primary">Download PNG</button>
      `;
      card.querySelector('button').addEventListener('click', async () => {
        const blob = await window.QrClient.renderQrRasterBlob(text, opts, 'png');
        triggerBlobDownload(blob, `${label.replace(/[^a-z0-9_-]/gi, '_')}.png`);
      });
      grid.appendChild(card);
    }
    if (lines.length) {
      trackEvent('qr_batch_generate', { count: lines.length });
    }
  });

  loadPresets();
  updatePreview();
}

init();

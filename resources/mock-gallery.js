// mock-gallery.js — <mock-gallery> web component
// Reusable in vanilla HTML and React/Vite output from gallery-output skills.
// No build required. Drop this file + mock-gallery.css alongside any HTML page.
// For React/Vite: import './mock-gallery.js' in your entry file.

class MockGallery extends HTMLElement {
  constructor() {
    super();
    this._vars = null;
    this._tabOpen = false;
    this._openPickerVi = null;
    this._onHash = this._onHash.bind(this);
    this._onDocClick = this._onDocClick.bind(this);
  }

  connectedCallback() {
    // If the parser is still filling this element, wait: the <template>
    // children may not exist yet (script loaded in <head> without defer).
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this._start(), {
        once: true
      });
    } else {
      this._start();
    }
  }

  _start() {
    // Each variation is a <template data-label="...">. A template's content
    // is inert and parsed on its own, so a variation may contain <script>,
    // <style>, or any other markup without ending the block early (a
    // <script> wrapper is cut at the first </script> inside it).
    // Cache variation content before any DOM manipulation clears the
    // children. innerHTML round-trips scripts as written. The parser drops
    // <html>/<head>/<body> wrapper tags inside a template but keeps their
    // contents in order, so write each variation as a fragment (style,
    // markup, script) and let the frame supply the document shell.
    if (!this._vars) {
      this._vars = Array.from(this.querySelectorAll('template')).map(el => ({
        label: el.dataset.label || '',
        src: '<!DOCTYPE html><html><head><meta charset="utf-8">' +
          '<meta name="viewport" content="width=device-width, ' +
          'initial-scale=1"></head><body>' + el.innerHTML + '</body></html>'
      }));
    }

    window.addEventListener('hashchange', this._onHash);
    document.addEventListener('click', this._onDocClick, true);
    this._render();
  }

  disconnectedCallback() {
    window.removeEventListener('hashchange', this._onHash);
    document.removeEventListener('click', this._onDocClick, true);
  }

  // Read-only view of the parsed variations: [{ label, src }]. Used by
  // check-render.js to compare what was authored with what rendered.
  get variations() {
    return (this._vars || []).map(v => ({ label: v.label, src: v.src }));
  }

  // Current variation number (1-based from hash), or null for gallery.
  get _current() {
    const m = location.hash.match(/^#v(\d+)$/);
    return m ? parseInt(m[1], 10) : null;
  }

  _render() {
    this._tabOpen = false;
    this._openPickerVi = null;
    const v = this._current;
    if (v !== null) {
      this._renderFullscreen(v);
    } else {
      this._renderGallery();
    }
  }

  _onHash() { this._render(); }

  _onDocClick(e) {
    // Close any open picker when clicking outside it.
    if (!e.target.closest('.mg-pick-btn') && !e.target.closest('.mg-picker')) {
      this.querySelectorAll('.mg-picker').forEach(p => p.remove());
      if (!e.target.closest('.mg-pick-btn')) this._openPickerVi = null;
    }
    // Close nav panel when clicking in the fullscreen backdrop.
    if (
      this._tabOpen &&
      !e.target.closest('#mg-tab') &&
      !e.target.closest('#mg-tab-panel')
    ) {
      this._closeTab();
    }
  }

  // ── Gallery ────────────────────────────────────────────────────────────────

  _renderGallery() {
    const gallery = document.createElement('div');
    gallery.className = 'mg-gallery';
    this._vars.forEach((v, i) => gallery.appendChild(this._buildRow(v, i)));
    this.innerHTML = '';
    this.appendChild(gallery);
  }

  _buildRow(v, i) {
    const row = document.createElement('div');
    row.className = 'mg-row';

    const label = document.createElement('div');
    label.className = 'mg-row-label';
    label.textContent = `v${i + 1} — ${v.label}`;
    row.appendChild(label);

    const frames = document.createElement('div');
    frames.className = 'mg-frames';
    frames.appendChild(this._buildFrameCol(v.src, i, 'desktop'));
    frames.appendChild(this._buildFrameCol(v.src, i, 'mobile'));
    row.appendChild(frames);
    return row;
  }

  _buildFrameCol(src, varIdx, type) {
    const col = document.createElement('div');
    col.className = 'mg-frame-col';

    const colLabel = document.createElement('div');
    colLabel.className = 'mg-frame-col-label';
    colLabel.textContent =
      type === 'desktop' ? 'Desktop 1280×800' : 'Mobile 390×844';
    col.appendChild(colLabel);

    const wrap = document.createElement('div');
    wrap.className = `mg-frame-wrap mg-frame-${type}`;
    wrap.dataset.vi = varIdx;

    const iframe = document.createElement('iframe');
    iframe.srcdoc = src;
    iframe.title = `v${varIdx + 1} ${type}`;
    iframe.setAttribute('scrolling', 'no');
    wrap.appendChild(iframe);

    const btn = document.createElement('button');
    btn.className = 'mg-pick-btn';
    btn.setAttribute('aria-label', 'Pick variation');
    btn.dataset.vi = varIdx;
    btn.innerHTML = this._iconGrid();
    wrap.appendChild(btn);

    wrap.addEventListener('click', e => {
      if (e.target.closest('.mg-pick-btn') || e.target.closest('.mg-picker'))
        return;
      location.hash = `#v${varIdx + 1}`;
    });

    btn.addEventListener('click', e => {
      e.stopPropagation();
      this._togglePicker(varIdx, wrap);
    });

    col.appendChild(wrap);
    return col;
  }

  _togglePicker(varIdx, anchorWrap) {
    const existing = this.querySelector('.mg-picker');
    if (existing) {
      existing.remove();
      if (this._openPickerVi === varIdx) {
        this._openPickerVi = null;
        return;
      }
    }
    this._openPickerVi = varIdx;

    const picker = document.createElement('div');
    picker.className = 'mg-picker';

    this._vars.forEach((v, i) => {
      const item = document.createElement('div');
      item.className =
        'mg-picker-item' + (i === varIdx ? ' mg-active' : '');
      item.textContent = `v${i + 1} — ${v.label}`;
      item.addEventListener('click', e => {
        e.stopPropagation();
        location.hash = `#v${i + 1}`;
      });
      picker.appendChild(item);
    });

    anchorWrap.appendChild(picker);
  }

  // ── Fullscreen ─────────────────────────────────────────────────────────────

  _renderFullscreen(varNum) {
    const idx = varNum - 1;
    if (idx < 0 || idx >= this._vars.length) {
      location.hash = '#';
      return;
    }
    const v = this._vars[idx];

    const fs = document.createElement('div');
    fs.className = 'mg-fullscreen';

    const iframe = document.createElement('iframe');
    iframe.className = 'mg-fullscreen-iframe';
    iframe.srcdoc = v.src;
    iframe.title = `v${varNum} fullscreen`;
    fs.appendChild(iframe);

    // Tucked tab trigger
    const tab = document.createElement('div');
    tab.className = 'mg-tab tucked';
    tab.id = 'mg-tab';
    tab.innerHTML = `<div class="mg-tab-pill">${this._iconMenu()}</div>`;
    tab.addEventListener('click', () =>
      this._tabOpen ? this._closeTab() : this._openTab()
    );
    fs.appendChild(tab);

    // Navigation panel (slides from right)
    const panel = document.createElement('div');
    panel.className = 'mg-tab-panel';
    panel.id = 'mg-tab-panel';

    const galleryBtn = this._navBtn(this._iconBack(), 'Gallery');
    galleryBtn.addEventListener('click', () => { location.hash = '#'; });
    panel.appendChild(galleryBtn);

    if (idx > 0) {
      const prevBtn = this._navBtn(
        this._iconPrev(),
        `v${varNum - 1} — ${this._vars[idx - 1].label}`
      );
      prevBtn.addEventListener('click', () => {
        location.hash = `#v${varNum - 1}`;
      });
      panel.appendChild(prevBtn);
    }

    if (idx < this._vars.length - 1) {
      const nextBtn = this._navBtn(
        this._iconNext(),
        `v${varNum + 1} — ${this._vars[idx + 1].label}`
      );
      nextBtn.addEventListener('click', () => {
        location.hash = `#v${varNum + 1}`;
      });
      panel.appendChild(nextBtn);
    }

    const varLabel = document.createElement('div');
    varLabel.className = 'mg-var-label';
    varLabel.textContent = 'All variations';
    panel.appendChild(varLabel);

    const varList = document.createElement('div');
    varList.className = 'mg-var-list';
    this._vars.forEach((vv, i) => {
      const item = document.createElement('div');
      item.className = 'mg-var-item' + (i === idx ? ' active' : '');
      item.textContent = `v${i + 1} — ${vv.label}`;
      item.addEventListener('click', () => { location.hash = `#v${i + 1}`; });
      varList.appendChild(item);
    });
    panel.appendChild(varList);

    fs.appendChild(panel);

    this.innerHTML = '';
    this.appendChild(fs);
  }

  _navBtn(iconHTML, text) {
    const btn = document.createElement('button');
    btn.className = 'mg-nav-btn';
    const icon = document.createElement('span');
    icon.innerHTML = iconHTML;
    icon.setAttribute('aria-hidden', 'true');
    btn.appendChild(icon);
    btn.appendChild(document.createTextNode(text));
    return btn;
  }

  _openTab() {
    this._tabOpen = true;
    const tab = this.querySelector('#mg-tab');
    const panel = this.querySelector('#mg-tab-panel');
    tab?.classList.replace('tucked', 'open');
    panel?.classList.add('open');
  }

  _closeTab() {
    this._tabOpen = false;
    const tab = this.querySelector('#mg-tab');
    const panel = this.querySelector('#mg-tab-panel');
    tab?.classList.replace('open', 'tucked');
    panel?.classList.remove('open');
  }

  // ── Icons (inline SVG) ─────────────────────────────────────────────────────

  _iconGrid() {
    return `<svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
      <rect x="0" y="0" width="6" height="6" rx="1"/>
      <rect x="8" y="0" width="6" height="6" rx="1"/>
      <rect x="0" y="8" width="6" height="6" rx="1"/>
      <rect x="8" y="8" width="6" height="6" rx="1"/>
    </svg>`;
  }

  _iconMenu() {
    return `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"
      stroke="currentColor" stroke-width="1.5" stroke-linecap="round"
      aria-hidden="true">
      <line x1="3" y1="4"  x2="13" y2="4"/>
      <line x1="3" y1="8"  x2="13" y2="8"/>
      <line x1="3" y1="12" x2="13" y2="12"/>
    </svg>`;
  }

  _iconBack() {
    return `<svg width="14" height="14" viewBox="0 0 14 14" fill="none"
      stroke="currentColor" stroke-width="1.5" stroke-linecap="round"
      stroke-linejoin="round" aria-hidden="true">
      <polyline points="9,2 4,7 9,12"/>
    </svg>`;
  }

  _iconPrev() { return this._iconBack(); }

  _iconNext() {
    return `<svg width="14" height="14" viewBox="0 0 14 14" fill="none"
      stroke="currentColor" stroke-width="1.5" stroke-linecap="round"
      stroke-linejoin="round" aria-hidden="true">
      <polyline points="5,2 10,7 5,12"/>
    </svg>`;
  }
}

customElements.define('mock-gallery', MockGallery);

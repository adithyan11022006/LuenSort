/* ==========================================================================
   Luensort — Flagship Frontend Application (Vanilla JS)
   Persists workspace state in localStorage (never stores ID images or cards).
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.LUENSORT_DATA || window.PATENT_CONNECT_DATA;
  const STORAGE_KEY = 'luensort_workspace_v1';

  if (!DATA) {
    document.getElementById('app-root').innerHTML =
      '<div class="container page-section"><div class="error-box">Could not load marketplace data from data.js.</div></div>';
    return;
  }

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */
  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function esc(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function money(amount) {
    const num = Number(amount) || 0;
    return '$' + num.toLocaleString('en-US', { maximumFractionDigits: 0 });
  }

  function moneyExact(amount) {
    const num = Number(amount) || 0;
    return '$' + num.toLocaleString('en-US', { minimumFractionDigits: num % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 });
  }

  function formatDate(iso) {
    if (!iso) return '—';
    const d = new Date(iso + (iso.length === 10 ? 'T00:00:00' : ''));
    if (isNaN(d.getTime())) return esc(iso);
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  }

  function todayIso() {
    return new Date().toISOString().slice(0, 10);
  }

  function initials(name) {
    if (!name) return '?';
    const parts = name.replace(/^(Dr\.|Mr\.|Ms\.|Mrs\.)\s*/i, '').trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function uid(prefix) {
    return prefix + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
  }

  function getCategoryTheme(catId) {
    const map = {
      'Waste Management and Recycling': 'thumb-waste',
      'Clean Energy': 'thumb-energy',
      'Water and Sanitation': 'thumb-water',
      'Smart Cities and Transport': 'thumb-cities',
      'Healthcare': 'thumb-health',
      'Agriculture and Food': 'thumb-agri',
      'Software and AI': 'thumb-ai',
      'Other': 'thumb-other'
    };
    return map[catId] || 'thumb-other';
  }

  /* ------------------------------------------------------------------------
     Inline SVG Icon Library
     ------------------------------------------------------------------------ */
  const ICONS = {
    search: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    leaf: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
    info: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>',
    warn: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/></svg>',
    check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    checkCircle: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>',
    lock: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    unlock: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>',
    shield: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 4 6v6c0 5.25 3.4 9.74 8 11 4.6-1.26 8-5.75 8-11V6l-8-4z"/><path d="m9 12 2 2 4-4"/></svg>',
    flag: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/></svg>',
    bookmark: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>',
    bookmarkFill: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>',
    plus: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    arrowRight: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',
    xCircle: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/></svg>',
    clock: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
    sparkles: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>',
    globe: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    folder: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>',
    share: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98"/></svg>',
    award: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
    layers: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>',
    inbox: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>',
    briefcase: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
    user: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    logout: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>',
    creditCard: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>'
  };

  /* ------------------------------------------------------------------------
     State Management with safe localStorage persistence
     (NEVER stores ID images, file contents, or payment card info)
     ------------------------------------------------------------------------ */
  function createInitialState() {
    return {
      users: clone(DATA.INITIAL_USERS),
      patents: clone(DATA.INITIAL_PATENTS),
      historicalSales: clone(DATA.INITIAL_HISTORICAL_SALES),
      historicalLicenses: clone(DATA.INITIAL_HISTORICAL_LICENSES),
      saved: clone(DATA.INITIAL_SAVED),
      requests: clone(DATA.INITIAL_REQUESTS),
      deals: clone(DATA.INITIAL_DEALS),
      currentUserId: null,
      simulateFailure: false,
      busy: false,
      browse: { q: '', category: '', minPrice: '', maxPrice: '', greenOnly: false, sort: 'newest' },
      topInventorsCountry: '',
      profileTab: 'listed',
      soldSort: 'date-desc',
      soldCategoryFilter: '',
      lastProfileId: null,
      pricingCalc: { dealType: 'sale', amount: 50000, isGreen: true },
      // Ephemeral in-memory only (never persisted!)
      registerDraft: {
        name: '', email: '', country: '', role: 'inventor',
        idType: 'Passport', sampleIdSelected: false, fileName: '', demoOutcome: 'Demo Verified'
      },
      registerResult: null,
      loginEmailDraft: ''
    };
  }

  function loadState() {
    const base = createInitialState();
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      const saved = JSON.parse(raw);
      if (!saved || !Array.isArray(saved.users) || !Array.isArray(saved.patents)) return base;
      base.users = saved.users;
      base.patents = saved.patents;
      base.historicalSales = Array.isArray(saved.historicalSales) ? saved.historicalSales : base.historicalSales;
      base.historicalLicenses = Array.isArray(saved.historicalLicenses) ? saved.historicalLicenses : base.historicalLicenses;
      base.saved = saved.saved || base.saved;
      base.requests = Array.isArray(saved.requests) ? saved.requests : base.requests;
      base.deals = Array.isArray(saved.deals) ? saved.deals : base.deals;
      base.currentUserId = saved.currentUserId || null;
      return base;
    } catch (_) {
      return base;
    }
  }

  function saveState() {
    try {
      const payload = {
        users: state.users,
        patents: state.patents,
        historicalSales: state.historicalSales,
        historicalLicenses: state.historicalLicenses,
        saved: state.saved,
        requests: state.requests,
        deals: state.deals,
        currentUserId: state.currentUserId
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (_) {
      // ignore storage quota errors gracefully
    }
  }

  let state = loadState();
  let lastPath = '';

  /* ------------------------------------------------------------------------
     Selectors & Domain Logic
     ------------------------------------------------------------------------ */
  function getCurrentUser() {
    if (!state.currentUserId) return null;
    return state.users.find(u => u.id === state.currentUserId) || null;
  }

  function getUserById(id) { return state.users.find(u => u.id === id) || null; }
  function getPatentById(id) { return state.patents.find(p => p.id === id) || null; }
  function getDealById(id) { return state.deals.find(d => d.id === id) || null; }
  function getCategoryMeta(catId) { return DATA.CATEGORIES.find(c => c.id === catId) || DATA.CATEGORIES[DATA.CATEGORIES.length - 1]; }
  function isUserVerified(user) { return Boolean(user && user.verificationStatus === 'Demo Verified'); }

  // Never display the word "Verified" on Pending or Rejected states!
  function renderVerificationBadge(status) {
    if (status === 'Demo Verified') {
      return '<span class="badge badge-green">' + ICONS.shield + ' Verified</span>';
    }
    if (status === 'Pending') {
      return '<span class="badge badge-warn">' + ICONS.clock + ' Pending Review</span>';
    }
    return '<span class="badge badge-danger">' + ICONS.xCircle + ' Rejected</span>';
  }

  function getLevelInfo(soldCount) {
    if (soldCount >= 10) return { name: 'Gold', css: 'badge-gold', pct: 100, caption: 'Top tier unlocked (10+ sales)' };
    if (soldCount >= 5) return { name: 'Silver', css: 'badge-silver', pct: Math.max(15, Math.round(((soldCount - 5) / 5) * 100)), caption: (10 - soldCount) + ' more sale' + (10 - soldCount === 1 ? '' : 's') + ' to Gold' };
    if (soldCount >= 1) return { name: 'Bronze', css: 'badge-bronze', pct: Math.max(20, Math.round((soldCount / 5) * 100)), caption: (5 - soldCount) + ' more sale' + (5 - soldCount === 1 ? '' : 's') + ' to Silver' };
    return { name: 'New', css: 'badge-neutral', pct: 5, caption: '1 completed sale to reach Bronze' };
  }

  function getUserSoldRecords(userId) { return state.historicalSales.filter(s => s.inventorId === userId); }
  function getUserListedPatents(userId) { return state.patents.filter(p => p.holderId === userId && p.status === 'Available' && !p.reported); }
  function getUserLicensedRecords(userId) { return state.historicalLicenses.filter(l => l.inventorId === userId || l.licenseeId === userId); }
  function getUserBoughtPatents(userId) { return state.patents.filter(p => p.holderId === userId && p.inventorId !== userId); }

  function getSavedIds(userId) {
    if (!userId) return [];
    if (!state.saved[userId]) state.saved[userId] = [];
    return state.saved[userId];
  }

  function isNdaAcceptedForPatent(patentId, userId) {
    if (!userId) return false;
    const patent = getPatentById(patentId);
    if (!patent) return false;
    if (patent.holderId === userId || patent.inventorId === userId) return true;
    return state.deals.some(d => d.patentId === patentId && (d.buyerId === userId || d.inventorId === userId) && d.ndaAccepted && d.status !== 'Cancelled');
  }

  function calculateFees(amount, dealType, isGreen) {
    const base = Math.max(0, Number(amount) || 0);
    if (dealType === 'license') {
      const rate = isGreen ? DATA.FEES.greenRoyaltyRate : DATA.FEES.standardRoyaltyRate;
      const stdRate = DATA.FEES.standardRoyaltyRate;
      const annualFee = base * rate;
      const total2Yr = annualFee * DATA.FEES.royaltyYears;
      const std2Yr = base * stdRate * DATA.FEES.royaltyYears;
      return {
        label: (rate * 100).toFixed(rate * 100 % 1 === 0 ? 0 : 1) + '% / yr for ' + DATA.FEES.royaltyYears + ' years',
        rate, feeAmount: annualFee, totalFeeOverTerm: total2Yr,
        savings: isGreen ? std2Yr - total2Yr : 0, buyerTotal: base + annualFee
      };
    }
    const rate = isGreen ? DATA.FEES.greenSaleRate : DATA.FEES.standardSaleRate;
    const stdFee = base * DATA.FEES.standardSaleRate;
    const fee = base * rate;
    return {
      label: (rate * 100).toFixed(rate * 100 % 1 === 0 ? 0 : 1) + '% sale fee',
      rate, feeAmount: fee, totalFeeOverTerm: fee,
      savings: isGreen ? stdFee - fee : 0, buyerTotal: base + fee
    };
  }

  function suggestCategory(text) {
    const lower = (text || '').toLowerCase();
    if (!lower.trim()) return { category: 'Other', score: 0, matched: [] };
    let best = { category: 'Other', score: 0, matched: [] };
    DATA.CATEGORIES.forEach(cat => {
      if (cat.id === 'Other') return;
      const matched = cat.keywords.filter(kw => lower.includes(kw));
      if (matched.length > best.score) best = { category: cat.id, score: matched.length, matched };
    });
    return best;
  }

  function getCategoryCount(catId) {
    return state.patents.filter(p => !p.reported && p.status === 'Available' && p.category === catId).length;
  }

  /* ------------------------------------------------------------------------
     Toasts, Accessible Modals & Loading Wrapper
     ------------------------------------------------------------------------ */
  function showToast(message, type) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'toast ' + (type || 'info');
    const icon = type === 'success' ? ICONS.checkCircle : type === 'error' ? ICONS.xCircle : type === 'warning' ? ICONS.warn : ICONS.info;
    el.innerHTML = icon + '<span>' + esc(message) + '</span>';
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'all 180ms ease';
      setTimeout(() => el.remove(), 200);
    }, 3600);
  }

  let lastFocusedEl = null;

  function openModal({ title, bodyHtml, footerHtml, size, onMount }) {
    lastFocusedEl = document.activeElement;
    const backdrop = document.getElementById('modal-backdrop');
    const dialog = document.getElementById('modal-dialog');
    dialog.className = 'modal-dialog' + (size === 'lg' ? ' modal-lg' : '');
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = bodyHtml;
    document.getElementById('modal-footer').innerHTML = footerHtml || '';
    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    if (typeof onMount === 'function') onMount(dialog, closeModal);
    setTimeout(() => {
      const f = dialog.querySelector('input, select, textarea, button:not(.icon-close-btn)');
      if (f) f.focus(); else dialog.focus();
    }, 20);
  }

  function closeModal() {
    const backdrop = document.getElementById('modal-backdrop');
    if (!backdrop || backdrop.hidden) return;
    backdrop.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') lastFocusedEl.focus();
  }

  function confirmAction({ title, message, confirmLabel, danger, onConfirm }) {
    openModal({
      title: title || 'Please confirm',
      bodyHtml: '<p class="mb-0" style="color:var(--text-secondary)">' + esc(message) + '</p>',
      footerHtml:
        '<button type="button" class="btn btn-secondary" data-modal-cancel>Cancel</button>' +
        '<button type="button" class="btn ' + (danger ? 'btn-danger' : 'btn-primary') + '" data-modal-confirm>' + esc(confirmLabel || 'Confirm') + '</button>',
      onMount(dialog, close) {
        dialog.querySelector('[data-modal-cancel]').addEventListener('click', close);
        dialog.querySelector('[data-modal-confirm]').addEventListener('click', () => {
          close();
          if (typeof onConfirm === 'function') onConfirm();
        });
      }
    });
  }

  function runAction(btn, fn, delayMs) {
    if (state.busy) return;
    state.busy = true;
    const origHtml = btn ? btn.innerHTML : '';
    if (btn) {
      btn.disabled = true;
      btn.setAttribute('aria-busy', 'true');
      btn.innerHTML = '<span class="spinner" aria-hidden="true"></span><span>Processing…</span>';
    }
    setTimeout(() => {
      try {
        fn();
      } finally {
        state.busy = false;
        if (btn && btn.isConnected) {
          btn.disabled = false;
          btn.removeAttribute('aria-busy');
          btn.innerHTML = origHtml;
        }
      }
    }, delayMs || 480);
  }

  /* ------------------------------------------------------------------------
     Header & Persistent Chrome
     ------------------------------------------------------------------------ */
  function syncHeader(routeName) {
    const user = getCurrentUser();
    const failToggle = document.getElementById('simulate-failure-toggle');
    const simBar = document.getElementById('sim-active-bar');
    if (failToggle) failToggle.checked = state.simulateFailure;
    if (simBar) simBar.hidden = !state.simulateFailure;

    document.querySelectorAll('[data-nav]').forEach(a => {
      a.classList.toggle('active', a.getAttribute('data-nav') === routeName);
    });

    const dashSlot = document.getElementById('nav-dashboard-slot');
    const mDashSlot = document.getElementById('mobile-nav-dashboard-slot');
    let dashHtml = '';
    if (user) {
      const target = user.role === 'inventor' ? '#/inventor' : '#/buyer';
      const label = user.role === 'inventor' ? 'Dashboard' : 'Dashboard';
      const active = (user.role === 'inventor' && routeName === 'inventor') || (user.role === 'buyer' && routeName === 'buyer');
      dashHtml = '<a href="' + target + '" class="' + (active ? 'active' : '') + '">' + label + '</a>';
    }
    if (dashSlot) dashSlot.innerHTML = dashHtml;
    if (mDashSlot) mDashSlot.innerHTML = dashHtml;

    const authSlot = document.getElementById('header-auth-slot');
    const mAuthSlot = document.getElementById('mobile-auth-slot');
    if (!user) {
      authSlot.innerHTML =
        '<div class="flex-gap">' +
          '<a href="#/auth" class="btn btn-sm btn-ghost">Sign in</a>' +
          '<a href="#/register" class="btn btn-sm btn-primary">Get Started</a>' +
        '</div>';
      mAuthSlot.innerHTML =
        '<div class="flex-gap" style="margin-top:0.65rem;padding-top:0.65rem;border-top:1px solid var(--border)">' +
          '<a href="#/auth" class="btn btn-sm btn-secondary" style="flex:1">Sign in</a>' +
          '<a href="#/register" class="btn btn-sm btn-primary" style="flex:1">Get Started</a>' +
        '</div>';
      return;
    }

    const avatarCls = user.role === 'inventor' ? 'avatar-sm green' : 'avatar-sm';
    const dotCls = user.verificationStatus === 'Demo Verified' ? '' : user.verificationStatus === 'Pending' ? 'pending' : 'rejected';
    const statusLabel = user.verificationStatus === 'Demo Verified' ? 'Verified' : user.verificationStatus === 'Pending' ? 'Pending' : 'Rejected';

    authSlot.innerHTML =
      '<div class="user-menu-wrap">' +
        '<button type="button" class="user-pill-btn" id="user-menu-trigger" aria-haspopup="menu" aria-expanded="false">' +
          '<span class="' + avatarCls + '">' + esc(initials(user.name)) + '</span>' +
          '<span>' + esc(user.name.split(' ')[0]) + '</span>' +
          '<span class="avatar-dot ' + dotCls + '" title="' + statusLabel + '"></span>' +
        '</button>' +
        '<div class="user-dropdown" id="user-dropdown" role="menu" hidden>' +
          '<div class="user-dropdown-head">' +
            '<strong>' + esc(user.name) + '</strong>' +
            '<small>' + esc(user.role === 'inventor' ? 'Inventor' : 'Buyer') + ' · ' + esc(user.country) + ' · ' + statusLabel + '</small>' +
          '</div>' +
          '<a href="#/profile/' + esc(user.id) + '" role="menuitem">' + ICONS.user + ' My Profile</a>' +
          '<a href="' + (user.role === 'inventor' ? '#/inventor' : '#/buyer') + '" role="menuitem">' + ICONS.briefcase + ' ' + (user.role === 'inventor' ? 'Inventor Dashboard' : 'Buyer Dashboard') + '</a>' +
          '<a href="#/pricing" role="menuitem">' + ICONS.creditCard + ' Plan (' + esc(user.plan || 'Free') + ')</a>' +
          '<button type="button" class="logout-btn" id="logout-btn" role="menuitem">' + ICONS.logout + ' Sign out</button>' +
        '</div>' +
      '</div>';

    mAuthSlot.innerHTML =
      '<div class="card-soft" style="margin-top:0.6rem">' +
        '<div class="flex-between mb-1"><strong>' + esc(user.name) + '</strong>' + renderVerificationBadge(user.verificationStatus) + '</div>' +
        '<div class="flex-gap">' +
          '<a href="#/profile/' + esc(user.id) + '" class="btn btn-sm btn-secondary">Profile</a>' +
          '<button type="button" class="btn btn-sm btn-danger-outline" id="mobile-logout-btn">Sign out</button>' +
        '</div>' +
      '</div>';

    const trigger = document.getElementById('user-menu-trigger');
    const dropdown = document.getElementById('user-dropdown');
    if (trigger && dropdown) {
      trigger.addEventListener('click', e => {
        e.stopPropagation();
        const open = dropdown.hidden;
        dropdown.hidden = !open;
        trigger.setAttribute('aria-expanded', String(open));
      });
      dropdown.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { dropdown.hidden = true; }));
    }
    const lb = document.getElementById('logout-btn');
    if (lb) lb.addEventListener('click', handleLogout);
    const mlb = document.getElementById('mobile-logout-btn');
    if (mlb) mlb.addEventListener('click', handleLogout);
  }

  function handleLogout() {
    state.currentUserId = null;
    saveState();
    showToast('You have been signed out.', 'info');
    navigate('#/');
  }

  /* ------------------------------------------------------------------------
     Visual Patent Card Component (with category gradient thumbnail)
     ------------------------------------------------------------------------ */
  function renderPatentCard(p) {
    const holder = getUserById(p.holderId);
    const inventor = getUserById(p.inventorId);
    const wasSold = p.holderId !== p.inventorId;
    const cat = getCategoryMeta(p.category);
    const theme = getCategoryTheme(p.category);
    const user = getCurrentUser();
    const isSaved = user && getSavedIds(user.id).includes(p.id);

    return (
      '<article class="patent-card">' +
        '<div class="patent-card-thumb ' + theme + '">' +
          '<div class="thumb-top">' +
            '<span class="thumb-cat-label">' + esc(cat.shortName) + '</span>' +
            (user && user.role === 'buyer'
              ? '<button type="button" class="thumb-save-btn ' + (isSaved ? 'is-saved' : '') + '" data-toggle-save="' + esc(p.id) + '" aria-label="' + (isSaved ? 'Remove from saved' : 'Save patent') + '" aria-pressed="' + (isSaved ? 'true' : 'false') + '">' +
                  (isSaved ? ICONS.bookmarkFill : ICONS.bookmark) +
                '</button>'
              : '') +
          '</div>' +
          '<div class="thumb-bottom">' +
            '<span class="thumb-icon-wrap" aria-hidden="true"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + cat.icon + '</svg></span>' +
            '<div class="thumb-badges">' +
              (p.isGreen ? '<span class="thumb-pill eco">' + ICONS.leaf + ' Green</span>' : '') +
              (p.status === 'Sold' ? '<span class="thumb-pill sold">Sold</span>' : '<span class="thumb-pill">Available</span>') +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="patent-card-body">' +
          '<h3><a href="#/patent/' + esc(p.id) + '">' + esc(p.title) + '</a></h3>' +
          '<p class="patent-summary">' + esc(p.summary) + '</p>' +
          '<div class="patent-card-price-row">' +
            '<div>' +
              '<div class="price-main">' + money(p.price) + '</div>' +
              '<div class="price-sub">License from ' + money(p.licensePrice) + '/yr</div>' +
            '</div>' +
            (p.isGreen ? '<span class="badge badge-green">50% off fees</span>' : '') +
          '</div>' +
          '<div class="patent-holder-line">' +
            '<span>Holder: <a href="#/profile/' + esc(p.holderId) + '">' + esc(holder ? holder.name : 'Unknown') + '</a> · ' + esc(holder ? holder.country : '—') + '</span>' +
            (wasSold ? '<span>Invented by: <a href="#/profile/' + esc(p.inventorId) + '">' + esc(inventor ? inventor.name : 'Unknown') + '</a> · ' + esc(inventor ? inventor.country : '—') + '</span>' : '') +
          '</div>' +
          '<div class="patent-card-actions">' +
            '<a href="#/patent/' + esc(p.id) + '" class="btn btn-sm btn-primary">View details ' + ICONS.arrowRight + '</a>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function bindSaveButtons(root) {
    root.querySelectorAll('[data-toggle-save]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        const user = getCurrentUser();
        if (!user) {
          showToast('Sign in as a Buyer to save patents.', 'warning');
          navigate('#/auth');
          return;
        }
        const pid = btn.getAttribute('data-toggle-save');
        const list = getSavedIds(user.id);
        const idx = list.indexOf(pid);
        if (idx >= 0) {
          list.splice(idx, 1);
          showToast('Removed from saved patents.', 'info');
        } else {
          list.push(pid);
          showToast('Saved to your Buyer Dashboard.', 'success');
        }
        saveState();
        renderCurrentRoute();
      });
    });
  }

  /* ------------------------------------------------------------------------
     VIEW 1: Home
     ------------------------------------------------------------------------ */
  function renderHome(root) {
    const activePatents = state.patents.filter(p => !p.reported && p.status === 'Available');
    const greenCount = activePatents.filter(p => p.isGreen).length;
    const countriesSet = new Set(state.users.filter(u => u.role === 'inventor').map(u => u.country));
    const featured = activePatents.filter(p => p.isGreen).slice(0, 3);
    const totalSold = state.historicalSales.length;

    root.innerHTML =
      '<div class="view-enter">' +
      '<section class="hero">' +
        '<div class="container hero-grid">' +
          '<div>' +
            '<div class="hero-eyebrow">' + ICONS.leaf + ' Global Green-Tech &amp; Clean City Marketplace</div>' +
            '<h1>License or buy patent ideas built for <span class="hero-highlight">cleaner cities.</span></h1>' +
            '<p class="hero-lead">Connect directly with verified inventors solving waste management, recycling, clean energy, and urban water challenges — with NDA-protected privacy and halved fees for green patents.</p>' +
            '<form class="hero-search" id="home-search-form" role="search">' +
              '<span class="hero-search-icon" aria-hidden="true">' + ICONS.search + '</span>' +
              '<label for="home-search-input" class="sr-only">Search patents by keyword</label>' +
              '<input type="search" id="home-search-input" placeholder="Search compost, waste sorter, solar, greywater…" />' +
              '<button type="submit" class="btn btn-primary">Search</button>' +
            '</form>' +
            '<div class="popular-chips">' +
              '<span>Popular:</span>' +
              ['Waste', 'Compost', 'Solar', 'Greywater', 'Plastic'].map(term =>
                '<button type="button" class="chip-btn" data-quick-search="' + term + '">' + term + '</button>'
              ).join('') +
            '</div>' +
            '<div class="hero-ctas">' +
              '<button type="button" class="btn btn-green btn-lg" id="home-list-btn">' + ICONS.plus + ' List a Patent</button>' +
              '<a href="#/browse" class="btn btn-outline-white btn-lg">Find Patents ' + ICONS.arrowRight + '</a>' +
            '</div>' +
          '</div>' +

          '<aside class="hero-panel" aria-label="Marketplace snapshot">' +
            '<div class="hero-panel-head">' +
              '<h2>Marketplace Snapshot</h2>' +
              '<span class="live-pill"><span class="live-dot"></span> Live</span>' +
            '</div>' +
            '<div class="hero-stats-grid">' +
              '<div class="hero-stat"><strong>' + activePatents.length + '</strong><span>Active patents</span></div>' +
              '<div class="hero-stat"><strong>' + greenCount + '</strong><span>Green tech ideas</span></div>' +
              '<div class="hero-stat"><strong>' + totalSold + '</strong><span>Completed sales</span></div>' +
              '<div class="hero-stat"><strong>50% off</strong><span>Eco patent fees</span></div>' +
            '</div>' +
            '<div class="hero-trust-row">' +
              '<span>' + ICONS.shield + ' ID-checked accounts</span>' +
              '<span>' + ICONS.globe + ' ' + countriesSet.size + '+ inventor countries</span>' +
            '</div>' +
          '</aside>' +
        '</div>' +
      '</section>' +

      '<section class="section-block">' +
        '<div class="container">' +
          '<div class="section-heading">' +
            '<div><h2>Explore Categories</h2><p>Every patent belongs to one clear category. Select any card to browse listings.</p></div>' +
            '<a href="#/browse" class="btn btn-secondary btn-sm">View all patents ' + ICONS.arrowRight + '</a>' +
          '</div>' +
          '<div class="category-grid">' +
            DATA.CATEGORIES.map(cat => {
              const count = getCategoryCount(cat.id);
              return (
                '<a href="#/browse?category=' + encodeURIComponent(cat.id) + '" class="category-card ' + (cat.isEcoDefault ? 'is-eco' : '') + '">' +
                  '<div class="category-card-top">' +
                    '<span class="cat-icon" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + cat.icon + '</svg></span>' +
                    '<span class="cat-count">' + count + (count === 1 ? ' idea' : ' ideas') + '</span>' +
                  '</div>' +
                  '<h3>' + esc(cat.id) + '</h3>' +
                  '<p>' + esc(cat.description) + '</p>' +
                '</a>'
              );
            }).join('') +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section-block section-alt">' +
        '<div class="container">' +
          '<div class="section-heading">' +
            '<div><h2>Featured Green Patents</h2><p>Ready-to-deploy waste management and sustainability ideas with halved transaction fees.</p></div>' +
            '<a href="#/browse?green=1" class="btn btn-secondary btn-sm">' + ICONS.leaf + ' Browse green tech</a>' +
          '</div>' +
          '<div class="patent-grid">' + featured.map(renderPatentCard).join('') + '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section-block">' +
        '<div class="container">' +
          '<div class="section-heading">' +
            '<div><h2>How Luensort Works</h2><p>From discovery to transfer in four transparent, privacy-first steps.</p></div>' +
          '</div>' +
          '<div class="steps-grid">' +
            '<div class="how-card"><div class="step-num">1</div><h3>Verify Identity</h3><p>Inventors and buyers from every country complete identity verification before listing or acquiring IP.</p></div>' +
            '<div class="how-card"><div class="step-num">2</div><h3>Find &amp; Request</h3><p>Filter by category, budget, and green tech, then send a structured access request to buy or license.</p></div>' +
            '<div class="how-card"><div class="step-num">3</div><h3>NDA &amp; Terms</h3><p>Contact details stay hidden until the NDA is accepted, followed by technical review and clear fee terms.</p></div>' +
            '<div class="how-card"><div class="step-num">4</div><h3>Escrow &amp; Transfer</h3><p>Finalize through protected escrow. Buyers become the new holder; inventors remain credited as “Invented by”.</p></div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section-block" style="padding-top:0">' +
        '<div class="container">' +
          '<div class="eco-banner">' +
            '<div>' +
              '<h2>Half fees for verified green patents</h2>' +
              '<p>Standard sales carry a 5% fee and licences a 2% royalty for 2 years. Verified green patents drop to <strong>2.5% sale fee</strong> and <strong>1% royalty for 2 years</strong>.</p>' +
            '</div>' +
            '<a href="#/pricing" class="btn btn-white btn-lg">Explore Pricing &amp; Calculator</a>' +
          '</div>' +
        '</div>' +
      '</section>' +
      '</div>';

    document.getElementById('home-search-form').addEventListener('submit', e => {
      e.preventDefault();
      const q = document.getElementById('home-search-input').value.trim();
      state.browse.q = q;
      state.browse.category = '';
      navigate('#/browse' + (q ? '?q=' + encodeURIComponent(q) : ''));
    });

    root.querySelectorAll('[data-quick-search]').forEach(btn => {
      btn.addEventListener('click', () => {
        const term = btn.getAttribute('data-quick-search');
        state.browse.q = term;
        state.browse.category = '';
        navigate('#/browse?q=' + encodeURIComponent(term));
      });
    });

    document.getElementById('home-list-btn').addEventListener('click', () => {
      const user = getCurrentUser();
      if (!user) {
        showToast('Sign in or create an Inventor account to list a patent.', 'info');
        navigate('#/auth');
      } else if (user.role !== 'inventor') {
        showToast('Switch to an Inventor account to list a patent.', 'warning');
        navigate('#/auth');
      } else {
        navigate('#/inventor');
      }
    });

    bindSaveButtons(root);
  }

  /* ------------------------------------------------------------------------
     VIEW 2A: Sign In (#/auth)
     ------------------------------------------------------------------------ */
  function renderAuth(root) {
    const current = getCurrentUser();
    const featuredInventor = getUserById('inv-1');
    const featuredBuyer = getUserById('buyer-1');
    const others = state.users.filter(u => u.id !== 'inv-1' && u.id !== 'buyer-1');

    root.innerHTML =
      '<div class="view-enter"><section class="page-section"><div class="container">' +
        '<div class="page-header">' +
          '<div><h1>Sign in to Luensort</h1><p>Access your workspace to manage patents, respond to requests, or track active deals.</p></div>' +
          '<a href="#/register" class="btn btn-secondary">Create an account</a>' +
        '</div>' +

        (current
          ? '<div class="success-box">' + ICONS.checkCircle + '<span>Signed in as <strong>' + esc(current.name) + '</strong> (' + esc(current.role) + '). You can switch accounts below or open your dashboard.</span></div>'
          : '') +

        '<div class="auth-grid">' +
          '<div class="card">' +
            '<h2 class="mb-1">Sign in with Email</h2>' +
            '<p class="text-muted text-sm mb-2">Enter your registered email address to access your account.</p>' +
            '<form id="email-login-form" novalidate>' +
              '<div class="form-field mb-2" id="login-email-wrap">' +
                '<label for="login-email">Email address</label>' +
                '<input type="email" id="login-email" value="' + esc(state.loginEmailDraft) + '" placeholder="name@example.com" required />' +
                '<span class="field-error hidden" id="login-email-error"></span>' +
              '</div>' +
              '<button type="submit" class="btn btn-primary btn-lg btn-block" id="email-login-submit">Sign In</button>' +
            '</form>' +
            '<hr class="divider" />' +
            '<div class="card-soft">' +
              '<h3 class="mb-1">New to Luensort?</h3>' +
              '<p class="text-sm text-muted mb-2">Join as an Inventor or Buyer from any country and complete quick identity verification.</p>' +
              '<a href="#/register" class="btn btn-secondary btn-block">Create Free Account</a>' +
            '</div>' +
          '</div>' +

          '<div class="card">' +
            '<h2 class="mb-1">Quick Sample Accounts</h2>' +
            '<p class="text-muted text-sm mb-2">Jump straight into a populated Inventor or Buyer workspace.</p>' +

            '<div class="account-card">' +
              '<div class="account-card-left">' +
                '<div class="avatar-md" style="background:linear-gradient(135deg,var(--green-800),var(--green-500))">' + esc(initials(featuredInventor.name)) + '</div>' +
                '<div>' +
                  '<div class="flex-gap"><strong>' + esc(featuredInventor.name) + '</strong>' + renderVerificationBadge(featuredInventor.verificationStatus) + '</div>' +
                  '<div class="text-sm text-muted">Inventor · ' + esc(featuredInventor.country) + ' · Gold Tier</div>' +
                '</div>' +
              '</div>' +
              '<button type="button" class="btn btn-green btn-sm" data-quick-login="inv-1">Continue</button>' +
            '</div>' +

            '<div class="account-card">' +
              '<div class="account-card-left">' +
                '<div class="avatar-md">' + esc(initials(featuredBuyer.name)) + '</div>' +
                '<div>' +
                  '<div class="flex-gap"><strong>' + esc(featuredBuyer.name) + '</strong>' + renderVerificationBadge(featuredBuyer.verificationStatus) + '</div>' +
                  '<div class="text-sm text-muted">Buyer · ' + esc(featuredBuyer.country) + ' · Active Deal</div>' +
                '</div>' +
              '</div>' +
              '<button type="button" class="btn btn-primary btn-sm" data-quick-login="buyer-1">Continue</button>' +
            '</div>' +

            '<hr class="divider" />' +
            '<div class="text-sm text-muted mb-1"><strong>More accounts</strong></div>' +
            '<div class="stack-sm">' +
              others.map(u => (
                '<div class="account-card" style="padding:0.7rem 0.9rem;margin-bottom:0">' +
                  '<div class="text-sm"><strong>' + esc(u.name) + '</strong> · ' + esc(u.country) + ' · ' + esc(u.role === 'inventor' ? 'Inventor' : 'Buyer') + ' ' + renderVerificationBadge(u.verificationStatus) + '</div>' +
                  '<button type="button" class="btn btn-secondary btn-sm" data-quick-login="' + esc(u.id) + '">Use</button>' +
                '</div>'
              )).join('') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div></section></div>';

    root.querySelectorAll('[data-quick-login]').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-quick-login');
        runAction(btn, () => {
          if (state.simulateFailure) {
            showToast('Sign-in failed (Simulate failure is ON). Turn it off in the footer and retry.', 'error');
            return;
          }
          const user = getUserById(targetId);
          if (!user) return;
          state.currentUserId = user.id;
          saveState();
          showToast('Welcome back, ' + user.name + '!', 'success');
          navigate(user.role === 'inventor' ? '#/inventor' : '#/buyer');
        }, 380);
      });
    });

    const input = document.getElementById('login-email');
    const wrap = document.getElementById('login-email-wrap');
    const err = document.getElementById('login-email-error');
    input.addEventListener('input', () => {
      state.loginEmailDraft = input.value;
      wrap.classList.remove('has-error');
      err.classList.add('hidden');
    });

    document.getElementById('email-login-form').addEventListener('submit', e => {
      e.preventDefault();
      const val = input.value.trim();
      state.loginEmailDraft = val;

      if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        wrap.classList.add('has-error');
        err.textContent = 'Please enter a valid email address.';
        err.classList.remove('hidden');
        input.focus();
        return;
      }

      const submitBtn = document.getElementById('email-login-submit');
      runAction(submitBtn, () => {
        if (state.simulateFailure) {
          wrap.classList.add('has-error');
          err.textContent = 'Sign-in failed (Simulate failure is ON). Please retry.';
          err.classList.remove('hidden');
          showToast('Sign-in failed.', 'error');
          return;
        }
        const match = state.users.find(u => u.email.toLowerCase() === val.toLowerCase());
        if (!match) {
          wrap.classList.add('has-error');
          err.textContent = 'No account found with that email. Try a quick account or register first.';
          err.classList.remove('hidden');
          return;
        }
        state.currentUserId = match.id;
        saveState();
        showToast('Welcome back, ' + match.name + '!', 'success');
        navigate(match.role === 'inventor' ? '#/inventor' : '#/buyer');
      }, 420);
    });
  }

  /* ------------------------------------------------------------------------
     VIEW 2B: Register & Identity Verification (#/register)
     ------------------------------------------------------------------------ */
  function renderRegister(root) {
    const d = state.registerDraft;
    const res = state.registerResult;

    let resultBanner = '';
    if (res) {
      const user = getUserById(res.userId);
      if (res.status === 'Demo Verified') {
        resultBanner =
          '<div class="success-box" role="alert">' + ICONS.checkCircle +
            '<div style="flex:1"><strong>Identity Verified!</strong> Welcome, <strong>' + esc(user ? user.name : d.name) + '</strong> (' + esc(user ? user.country : d.country) + '). You can now list or acquire patents.' +
              '<div class="flex-gap" style="margin-top:0.65rem">' +
                '<a href="' + (user && user.role === 'inventor' ? '#/inventor' : '#/buyer') + '" class="btn btn-green btn-sm">Open Dashboard</a>' +
                '<a href="#/profile/' + esc(res.userId) + '" class="btn btn-secondary btn-sm">View Profile</a>' +
              '</div></div></div>';
      } else if (res.status === 'Pending') {
        resultBanner =
          '<div class="warn-box" role="alert">' + ICONS.clock +
            '<div style="flex:1"><strong>Status: Pending Review</strong> — Your account is saved, but listing and buying stay locked until approved.' +
              '<div class="flex-gap" style="margin-top:0.65rem">' +
                '<button type="button" class="btn btn-primary btn-sm" id="retry-reg-verify-btn">Retry Verification</button>' +
                '<a href="#/profile/' + esc(res.userId) + '" class="btn btn-secondary btn-sm">View Profile</a>' +
              '</div></div></div>';
      } else {
        resultBanner =
          '<div class="error-box" role="alert">' + ICONS.xCircle +
            '<div style="flex:1"><strong>Status: Rejected</strong> — ' + esc(res.reason || 'Verification did not pass. Listing and buying remain locked.') +
              '<div class="flex-gap" style="margin-top:0.65rem">' +
                '<button type="button" class="btn btn-danger btn-sm" id="retry-reg-verify-btn">Retry Verification</button>' +
                '<a href="#/profile/' + esc(res.userId) + '" class="btn btn-secondary btn-sm">View Profile</a>' +
              '</div></div></div>';
      }
    }

    root.innerHTML =
      '<div class="view-enter"><section class="page-section"><div class="container">' +
        '<div class="page-header">' +
          '<div><h1>Create your Luensort account</h1><p>Open to inventors and entrepreneurs from every country. Your ID is never saved or shown on your profile.</p></div>' +
          '<a href="#/auth" class="btn btn-secondary">Already registered? Sign in</a>' +
        '</div>' +

        '<div class="reg-steps">' +
          '<div class="reg-step-pill"><span class="reg-step-num">1</span><span>Account Details</span></div>' +
          '<div class="reg-step-pill"><span class="reg-step-num">2</span><span>Role &amp; Country</span></div>' +
          '<div class="reg-step-pill"><span class="reg-step-num">3</span><span>Sample ID Verification</span></div>' +
        '</div>' +

        resultBanner +

        '<div class="card">' +
          '<div class="warn-box">' + ICONS.warn +
            '<span><strong>Privacy notice — Do not upload a real ID.</strong> This frontend runs in your browser only. Use the built-in <strong>Sample ID image</strong> below; uploaded files are never saved or sent.</span>' +
          '</div>' +

          '<form id="register-form" novalidate>' +
            '<div class="form-grid">' +
              '<div class="form-field" id="rf-name">' +
                '<label for="reg-name">Full name *</label>' +
                '<input type="text" id="reg-name" value="' + esc(d.name) + '" placeholder="e.g. Priya Nair" />' +
                '<span class="field-error hidden" id="err-name"></span>' +
              '</div>' +

              '<div class="form-field" id="rf-email">' +
                '<label for="reg-email">Email address *</label>' +
                '<input type="email" id="reg-email" value="' + esc(d.email) + '" placeholder="e.g. priya@example.com" />' +
                '<span class="field-error hidden" id="err-email"></span>' +
              '</div>' +

              '<div class="form-field" id="rf-country">' +
                '<label for="reg-country">Country (all 195 countries) *</label>' +
                '<select id="reg-country">' +
                  '<option value="">Select your country…</option>' +
                  DATA.COUNTRIES.map(c => '<option value="' + esc(c) + '"' + (d.country === c ? ' selected' : '') + '>' + esc(c) + '</option>').join('') +
                '</select>' +
                '<span class="field-error hidden" id="err-country"></span>' +
              '</div>' +

              '<div class="form-field" id="rf-idtype">' +
                '<label for="reg-idtype">ID document type *</label>' +
                '<select id="reg-idtype">' +
                  ['Passport', 'National ID', 'Driving Licence'].map(t => '<option value="' + esc(t) + '"' + (d.idType === t ? ' selected' : '') + '>' + esc(t) + '</option>').join('') +
                '</select>' +
                '<span class="field-hint">Never shown on your public profile.</span>' +
                '<span class="field-error hidden" id="err-idtype"></span>' +
              '</div>' +

              '<div class="form-field full">' +
                '<label>Choose your role *</label>' +
                '<div class="role-picker">' +
                  '<label class="role-option">' +
                    '<input type="radio" name="reg-role" value="inventor"' + (d.role === 'inventor' ? ' checked' : '') + ' />' +
                    '<span><strong>Inventor</strong><br /><span class="text-sm text-muted">List patent ideas, accept NDAs, sell or license IP.</span></span>' +
                  '</label>' +
                  '<label class="role-option">' +
                    '<input type="radio" name="reg-role" value="buyer"' + (d.role === 'buyer' ? ' checked' : '') + ' />' +
                    '<span><strong>Buyer / Entrepreneur</strong><br /><span class="text-sm text-muted">Discover, save, license or purchase patents.</span></span>' +
                  '</label>' +
                '</div>' +
              '</div>' +

              '<div class="form-field full" id="rf-idfile">' +
                '<label for="reg-idfile">ID card upload (Sample only — Do not upload a real ID) *</label>' +
                '<div class="id-upload-box">' +
                  '<div class="flex-between">' +
                    '<span class="text-sm">' + ICONS.lock + ' <strong>Never saved or transmitted.</strong> Click below to use the safe sample specimen.</span>' +
                    '<button type="button" class="btn btn-green btn-sm" id="use-sample-id-btn">' + (d.sampleIdSelected ? ICONS.check + ' Sample ID Selected' : 'Use Sample ID') + '</button>' +
                  '</div>' +
                  '<div class="sample-id-grid">' +
                    '<div>' +
                      '<input type="file" id="reg-idfile" accept="image/*" style="width:100%;font-size:0.86rem" />' +
                      '<p class="field-hint" style="margin:0.45rem 0 0" id="id-selected-status">' +
                        (d.sampleIdSelected
                          ? 'Selected: <strong>Sample Specimen ID</strong> (safe fictional image).'
                          : d.fileName
                            ? 'Selected filename (not stored): <strong>' + esc(d.fileName) + '</strong>'
                            : 'No file selected yet — click “Use Sample ID” for instant verification.') +
                      '</p>' +
                      '<a href="' + DATA.SAMPLE_ID_DATA_URI + '" download="luensort-sample-id.svg" class="text-sm" style="display:inline-block;margin-top:0.35rem;font-weight:600">Download sample ID image</a>' +
                    '</div>' +
                    '<div class="sample-id-preview">' +
                      '<img src="' + DATA.SAMPLE_ID_DATA_URI + '" alt="Fictional sample specimen ID card for testing only" />' +
                    '</div>' +
                  '</div>' +
                '</div>' +
                '<span class="field-error hidden" id="err-idfile"></span>' +
              '</div>' +

              '<div class="form-field full">' +
                '<label for="reg-demo-outcome">Verification result preview (simulated check)</label>' +
                '<select id="reg-demo-outcome">' +
                  '<option value="Demo Verified"' + (d.demoOutcome === 'Demo Verified' ? ' selected' : '') + '>Verified — Approve account (can list or buy)</option>' +
                  '<option value="Pending"' + (d.demoOutcome === 'Pending' ? ' selected' : '') + '>Pending — Under review (actions locked)</option>' +
                  '<option value="Rejected"' + (d.demoOutcome === 'Rejected' ? ' selected' : '') + '>Rejected — Failed check with retry (actions locked)</option>' +
                '</select>' +
                '<span class="field-hint">Tip: If “Simulate failure” is enabled in the footer, verification will automatically return Rejected.</span>' +
              '</div>' +
            '</div>' +

            '<div class="flex-between" style="margin-top:1.5rem">' +
              '<span class="text-sm text-muted">Only verified accounts can list or purchase patents.</span>' +
              '<button type="submit" class="btn btn-primary btn-lg" id="reg-submit-btn">Create Account &amp; Verify</button>' +
            '</div>' +
          '</form>' +
        '</div>' +
      '</div></section></div>';

    const syncDraft = () => {
      d.name = document.getElementById('reg-name').value;
      d.email = document.getElementById('reg-email').value;
      d.country = document.getElementById('reg-country').value;
      d.idType = document.getElementById('reg-idtype').value;
      const checked = document.querySelector('input[name="reg-role"]:checked');
      d.role = checked ? checked.value : 'inventor';
      d.demoOutcome = document.getElementById('reg-demo-outcome').value;
    };

    const clearFieldErr = (wrapId, errId) => {
      const w = document.getElementById(wrapId);
      const e = document.getElementById(errId);
      if (w) w.classList.remove('has-error');
      if (e) e.classList.add('hidden');
    };

    document.getElementById('reg-name').addEventListener('input', () => clearFieldErr('rf-name', 'err-name'));
    document.getElementById('reg-email').addEventListener('input', () => clearFieldErr('rf-email', 'err-email'));
    document.getElementById('reg-country').addEventListener('change', () => clearFieldErr('rf-country', 'err-country'));
    document.getElementById('register-form').addEventListener('input', syncDraft);
    document.getElementById('register-form').addEventListener('change', syncDraft);

    document.getElementById('use-sample-id-btn').addEventListener('click', () => {
      syncDraft();
      d.sampleIdSelected = true;
      d.fileName = '';
      document.getElementById('reg-idfile').value = '';
      document.getElementById('id-selected-status').innerHTML = 'Selected: <strong>Sample Specimen ID</strong> (safe fictional image).';
      document.getElementById('use-sample-id-btn').innerHTML = ICONS.check + ' Sample ID Selected';
      clearFieldErr('rf-idfile', 'err-idfile');
      showToast('Sample ID selected.', 'success');
    });

    document.getElementById('reg-idfile').addEventListener('change', e => {
      syncDraft();
      const file = e.target.files && e.target.files[0];
      if (file) {
        d.sampleIdSelected = false;
        d.fileName = file.name; // filename only; file bytes never read or saved
        document.getElementById('id-selected-status').innerHTML = 'Selected filename (not stored): <strong>' + esc(file.name) + '</strong>';
        document.getElementById('use-sample-id-btn').textContent = 'Use Sample ID';
        clearFieldErr('rf-idfile', 'err-idfile');
      }
    });

    const retryBtn = document.getElementById('retry-reg-verify-btn');
    if (retryBtn && res) {
      retryBtn.addEventListener('click', () => {
        runAction(retryBtn, () => {
          const user = getUserById(res.userId);
          if (!user) return;
          if (state.simulateFailure) {
            user.verificationStatus = 'Rejected';
            state.registerResult = { status: 'Rejected', userId: user.id, reason: 'Retry failed because Simulate failure is ON. Turn it off in the footer and retry.' };
            showToast('Verification failed again.', 'error');
          } else {
            user.verificationStatus = 'Demo Verified';
            state.registerResult = { status: 'Demo Verified', userId: user.id, reason: '' };
            showToast('Verification passed! Your account is now Verified.', 'success');
          }
          saveState();
          renderCurrentRoute();
        }, 550);
      });
    }

    document.getElementById('register-form').addEventListener('submit', e => {
      e.preventDefault();
      syncDraft();
      [['rf-name', 'err-name'], ['rf-email', 'err-email'], ['rf-country', 'err-country'], ['rf-idtype', 'err-idtype'], ['rf-idfile', 'err-idfile']].forEach(([w, err]) => clearFieldErr(w, err));

      const errors = [];
      if (!d.name.trim() || d.name.trim().length < 2) errors.push(['rf-name', 'err-name', 'Enter your full name (at least 2 characters).', 'reg-name']);
      if (!d.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) errors.push(['rf-email', 'err-email', 'Enter a valid email address.', 'reg-email']);
      if (!d.country) errors.push(['rf-country', 'err-country', 'Please select your country.', 'reg-country']);
      if (!d.idType) errors.push(['rf-idtype', 'err-idtype', 'Choose an ID document type.', 'reg-idtype']);
      if (!d.sampleIdSelected && !d.fileName) errors.push(['rf-idfile', 'err-idfile', 'Click “Use Sample ID” (recommended) or select a sample image.', 'use-sample-id-btn']);

      if (errors.length > 0) {
        errors.forEach(([wId, eId, msg]) => {
          document.getElementById(wId).classList.add('has-error');
          const el = document.getElementById(eId);
          el.textContent = msg;
          el.classList.remove('hidden');
        });
        const first = document.getElementById(errors[0][3]);
        if (first) first.focus();
        showToast('Please review the highlighted fields.', 'warning');
        return;
      }

      runAction(document.getElementById('reg-submit-btn'), () => {
        const finalStatus = state.simulateFailure ? 'Rejected' : d.demoOutcome;
        const emailLower = d.email.trim().toLowerCase();
        let existing = state.users.find(u => u.email.toLowerCase() === emailLower);
        if (existing) {
          existing.name = d.name.trim();
          existing.country = d.country;
          existing.role = d.role;
          existing.verificationStatus = finalStatus;
        } else {
          existing = {
            id: uid(d.role === 'inventor' ? 'inv' : 'buyer'),
            name: d.name.trim(),
            email: d.email.trim(),
            phone: '+00 000 000 0000',
            country: d.country,
            role: d.role,
            verificationStatus: finalStatus,
            joinedDate: todayIso(),
            plan: d.role === 'inventor' ? 'Free' : '$49/month',
            bio: (d.role === 'inventor' ? 'Independent inventor' : 'Entrepreneur & IP buyer') + ' from ' + d.country + '.'
          };
          state.users.push(existing);
        }
        state.currentUserId = existing.id;
        state.registerResult = {
          status: finalStatus,
          userId: existing.id,
          reason: state.simulateFailure
            ? 'Simulated verification failure triggered. Turn off Simulate failure and retry.'
            : 'Document check did not pass. Click Retry Verification to try again.'
        };
        saveState();
        if (finalStatus === 'Demo Verified') showToast('Account created and Verified!', 'success');
        else if (finalStatus === 'Pending') showToast('Account created — status Pending Review.', 'warning');
        else showToast('Verification Rejected — please retry.', 'error');
        renderCurrentRoute();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 600);
    });
  }

  /* ------------------------------------------------------------------------
     VIEW 3: Browse (#/browse)
     ------------------------------------------------------------------------ */
  function renderBrowse(root, params) {
    if (params.has('category')) state.browse.category = params.get('category') || '';
    if (params.has('q')) state.browse.q = params.get('q') || '';
    if (params.has('green')) state.browse.greenOnly = params.get('green') === '1';

    const f = state.browse;
    const allVisible = state.patents.filter(p => !p.reported);
    const reportedCount = state.patents.filter(p => p.reported).length;
    const categoryOnlyEmpty = Boolean(f.category) && allVisible.filter(p => p.category === f.category).length === 0;

    let filtered = allVisible.filter(p => {
      if (f.category && p.category !== f.category) return false;
      if (f.greenOnly && !p.isGreen) return false;
      if (f.minPrice !== '' && p.price < Number(f.minPrice)) return false;
      if (f.maxPrice !== '' && p.price > Number(f.maxPrice)) return false;
      if (f.q.trim()) {
        const needle = f.q.trim().toLowerCase();
        const holder = getUserById(p.holderId);
        const hay = [p.title, p.summary, p.description, p.category, holder ? holder.name : '', holder ? holder.country : ''].join(' ').toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });

    if (f.sort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
    else if (f.sort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
    else if (f.sort === 'title') filtered.sort((a, b) => a.title.localeCompare(b.title));
    else filtered.sort((a, b) => (b.filedDate || '').localeCompare(a.filedDate || ''));

    let gridHtml = '';
    if (categoryOnlyEmpty) {
      gridHtml =
        '<div class="empty-state">' +
          '<div class="empty-state-icon">' + ICONS.folder + '</div>' +
          '<h3>No ideas here yet</h3>' +
          '<p>There are currently no patents in <strong>' + esc(f.category) + '</strong>. Explore another category or browse all listings.</p>' +
          '<button type="button" class="btn btn-primary" id="browse-all-btn">Browse all</button>' +
        '</div>';
    } else if (filtered.length === 0) {
      gridHtml =
        '<div class="empty-state">' +
          '<div class="empty-state-icon">' + ICONS.search + '</div>' +
          '<h3>No matching patents found</h3>' +
          '<p>Try broadening your keywords, adjusting the price range, or clearing your filters.</p>' +
          '<button type="button" class="btn btn-primary" id="empty-clear-filters-btn">Clear filters</button>' +
        '</div>';
    } else {
      gridHtml = '<div class="patent-grid">' + filtered.map(renderPatentCard).join('') + '</div>';
    }

    root.innerHTML =
      '<div class="view-enter"><section class="page-section"><div class="container">' +
        '<div class="page-header">' +
          '<div><h1>Browse Patents</h1><p>Discover practical innovations for cleaner cities, waste reduction, energy, and more.</p></div>' +
          '<a href="#/inventor" class="btn btn-green btn-sm">' + ICONS.plus + ' List a Patent</a>' +
        '</div>' +

        (reportedCount > 0
          ? '<div class="warn-box">' + ICONS.flag + '<span><strong>' + reportedCount + ' listing' + (reportedCount > 1 ? 's' : '') + ' hidden for review</strong> after being flagged. (Use Reset Sample Data in the footer to restore.)</span></div>'
          : '') +

        '<div class="filter-bar">' +
          '<form id="browse-filter-form" class="filter-grid">' +
            '<div class="form-field">' +
              '<label for="bf-q">Search</label>' +
              '<input type="search" id="bf-q" value="' + esc(f.q) + '" placeholder="Keyword, inventor, or country…" />' +
            '</div>' +
            '<div class="form-field">' +
              '<label for="bf-category">Category</label>' +
              '<select id="bf-category">' +
                '<option value="">All categories</option>' +
                DATA.CATEGORIES.map(c => '<option value="' + esc(c.id) + '"' + (f.category === c.id ? ' selected' : '') + '>' + esc(c.id) + ' (' + getCategoryCount(c.id) + ')</option>').join('') +
              '</select>' +
            '</div>' +
            '<div class="form-field">' +
              '<label for="bf-min">Min price ($)</label>' +
              '<input type="number" id="bf-min" min="0" step="1000" value="' + esc(f.minPrice) + '" placeholder="0" />' +
            '</div>' +
            '<div class="form-field">' +
              '<label for="bf-max">Max price ($)</label>' +
              '<input type="number" id="bf-max" min="0" step="1000" value="' + esc(f.maxPrice) + '" placeholder="Any" />' +
            '</div>' +
            '<button type="submit" class="btn btn-primary">Apply</button>' +
          '</form>' +
          '<div class="filter-footer">' +
            '<div class="flex-gap">' +
              '<label class="checkbox-label">' +
                '<input type="checkbox" id="bf-green"' + (f.greenOnly ? ' checked' : '') + ' />' +
                '<span>' + ICONS.leaf + ' Green tech only (50% off fees)</span>' +
              '</label>' +
              '<span class="text-sm text-muted" aria-live="polite">· Showing <strong>' + filtered.length + '</strong> of ' + allVisible.length + '</span>' +
            '</div>' +
            '<div class="flex-gap">' +
              '<label for="bf-sort" class="text-sm text-muted">Sort:</label>' +
              '<select id="bf-sort" class="styled-select">' +
                '<option value="newest"' + (f.sort === 'newest' ? ' selected' : '') + '>Newest</option>' +
                '<option value="price-asc"' + (f.sort === 'price-asc' ? ' selected' : '') + '>Price: Low to High</option>' +
                '<option value="price-desc"' + (f.sort === 'price-desc' ? ' selected' : '') + '>Price: High to Low</option>' +
                '<option value="title"' + (f.sort === 'title' ? ' selected' : '') + '>Title A–Z</option>' +
              '</select>' +
              '<button type="button" class="btn btn-ghost btn-sm" id="clear-filters-btn">Clear filters</button>' +
            '</div>' +
          '</div>' +
        '</div>' +

        gridHtml +
      '</div></section></div>';

    const clearFilters = () => {
      state.browse = { q: '', category: '', minPrice: '', maxPrice: '', greenOnly: false, sort: 'newest' };
      navigate('#/browse');
    };
    const applyFilters = () => {
      state.browse.q = document.getElementById('bf-q').value;
      state.browse.category = document.getElementById('bf-category').value;
      state.browse.minPrice = document.getElementById('bf-min').value;
      state.browse.maxPrice = document.getElementById('bf-max').value;
      state.browse.greenOnly = document.getElementById('bf-green').checked;
      state.browse.sort = document.getElementById('bf-sort').value;
      renderBrowse(root, new URLSearchParams());
    };

    document.getElementById('browse-filter-form').addEventListener('submit', e => { e.preventDefault(); applyFilters(); });
    document.getElementById('bf-category').addEventListener('change', applyFilters);
    document.getElementById('bf-green').addEventListener('change', applyFilters);
    document.getElementById('bf-sort').addEventListener('change', applyFilters);
    document.getElementById('clear-filters-btn').addEventListener('click', clearFilters);
    const ba = document.getElementById('browse-all-btn');
    if (ba) ba.addEventListener('click', clearFilters);
    const ec = document.getElementById('empty-clear-filters-btn');
    if (ec) ec.addEventListener('click', clearFilters);
    bindSaveButtons(root);
  }

  /* ------------------------------------------------------------------------
     VIEW 4: Patent Details (#/patent/:id)
     ------------------------------------------------------------------------ */
  function renderPatentDetail(root, patentId) {
    const p = getPatentById(patentId);
    if (!p) {
      root.innerHTML =
        '<div class="view-enter"><section class="page-section"><div class="container">' +
          '<div class="empty-state"><h3>Patent not found</h3><p>This listing may have been removed.</p><a href="#/browse" class="btn btn-primary">Browse all</a></div>' +
        '</div></section></div>';
      return;
    }

    if (p.reported) {
      root.innerHTML =
        '<div class="view-enter"><section class="page-section"><div class="container">' +
          '<div class="warn-box">' + ICONS.flag + '<span><strong>Listing Under Review:</strong> This patent was flagged (' + esc(p.reportReason || 'review requested') + ') and is temporarily hidden from Browse.</span></div>' +
          '<a href="#/browse" class="btn btn-secondary">Back to Browse</a>' +
        '</div></section></div>';
      return;
    }

    const holder = getUserById(p.holderId);
    const inventor = getUserById(p.inventorId);
    const user = getCurrentUser();
    const theme = getCategoryTheme(p.category);
    const isSaved = user && getSavedIds(user.id).includes(p.id);
    const wasSold = p.holderId !== p.inventorId;
    const isOwnerOrInventor = user && (user.id === p.holderId || user.id === p.inventorId);
    const contactUnlocked = user && isNdaAcceptedForPatent(p.id, user.id);
    const existingDeal = user ? state.deals.find(d => d.patentId === p.id && d.buyerId === user.id && d.status !== 'Cancelled') : null;
    const existingReq = user ? state.requests.find(r => r.patentId === p.id && r.buyerId === user.id && r.status === 'Pending') : null;

    const saleFee = calculateFees(p.price, 'sale', p.isGreen);
    const licFee = calculateFees(p.licensePrice, 'license', p.isGreen);

    root.innerHTML =
      '<div class="view-enter"><section class="page-section"><div class="container">' +
        '<nav class="breadcrumb" aria-label="Breadcrumb">' +
          '<a href="#/">Home</a><span>/</span>' +
          '<a href="#/browse?category=' + encodeURIComponent(p.category) + '">' + esc(p.category) + '</a><span>/</span>' +
          '<span aria-current="page">' + esc(p.title) + '</span>' +
        '</nav>' +

        '<div class="detail-hero ' + theme + '">' +
          '<div class="detail-hero-inner">' +
            '<div class="flex-gap">' +
              '<span class="thumb-pill">' + esc(p.category) + '</span>' +
              (p.isGreen ? '<span class="thumb-pill eco">' + ICONS.leaf + ' Green Tech · 50% off fees</span>' : '') +
              '<span class="thumb-pill ' + (p.status === 'Sold' ? 'sold' : '') + '">' + esc(p.status) + '</span>' +
            '</div>' +
            '<h1>' + esc(p.title) + '</h1>' +
            '<p>' + esc(p.summary) + '</p>' +
            '<div class="detail-hero-meta">' +
              '<span>Ref: <strong>' + esc(p.patentNumber) + '</strong></span>' +
              '<span>Filed: <strong>' + formatDate(p.filedDate) + '</strong></span>' +
              '<span>Holder: <strong>' + esc(holder ? holder.name + ' (' + holder.country + ')' : '—') + '</strong></span>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="detail-grid">' +
          '<div class="stack-lg">' +
            '<div class="card">' +
              '<h2>Overview &amp; Technical Description</h2>' +
              '<p style="color:var(--text-secondary);line-height:1.7;margin-bottom:0">' + esc(p.description) + '</p>' +
              '<hr class="divider" />' +
              '<h3>Key Uses &amp; Applications</h3>' +
              '<ul class="detail-uses-list">' +
                p.uses.map(u => '<li>' + ICONS.checkCircle + '<span>' + esc(u) + '</span></li>').join('') +
              '</ul>' +
            '</div>' +

            '<div class="card">' +
              '<h3 class="mb-2">Ownership &amp; Contact Privacy</h3>' +
              '<div class="card-soft mb-2">' +
                '<div class="flex-between">' +
                  '<div class="flex-gap">' +
                    '<div class="avatar-md">' + esc(initials(holder ? holder.name : '?')) + '</div>' +
                    '<div>' +
                      '<div class="text-sm text-muted">Current Holder</div>' +
                      '<strong style="font-size:1.05rem"><a href="#/profile/' + esc(p.holderId) + '">' + esc(holder ? holder.name : 'Unknown') + '</a></strong>' +
                      '<span class="text-muted"> · ' + esc(holder ? holder.country : '—') + '</span>' +
                    '</div>' +
                  '</div>' +
                  (holder ? renderVerificationBadge(holder.verificationStatus) : '') +
                '</div>' +
                (wasSold
                  ? '<div style="margin-top:0.85rem;padding-top:0.8rem;border-top:1px solid var(--border)" class="text-sm">' +
                      '<strong>Invented by:</strong> <a href="#/profile/' + esc(p.inventorId) + '">' + esc(inventor ? inventor.name : 'Unknown') + '</a> · ' + esc(inventor ? inventor.country : '—') +
                      ' <span class="badge badge-neutral" style="margin-left:0.35rem">Original Inventor</span>' +
                    '</div>'
                  : '') +
              '</div>' +

              (contactUnlocked
                ? '<div class="contact-unlocked">' +
                    '<div class="flex-gap mb-1">' + ICONS.unlock + '<strong>Contact Details Unlocked (' + (isOwnerOrInventor ? 'Your Listing' : 'NDA Accepted') + ')</strong></div>' +
                    '<div class="text-sm">Email: <strong>' + esc(holder ? holder.email : '—') + '</strong></div>' +
                    '<div class="text-sm">Phone: <strong>' + esc(holder ? holder.phone : '—') + '</strong></div>' +
                  '</div>'
                : '<div class="contact-locked">' +
                    ICONS.lock +
                    '<div><strong>Contact details hidden until the NDA is accepted.</strong><br />' +
                    '<span class="text-sm">Send an access request and accept the NDA to unlock email and phone details directly.</span></div>' +
                  '</div>') +
            '</div>' +
          '</div>' +

          '<aside class="detail-sticky stack-md">' +
            '<div class="card">' +
              '<div class="text-sm text-muted">Buyout Price</div>' +
              '<div class="price-main" style="font-size:2.15rem;margin-bottom:0.15rem">' + money(p.price) + '</div>' +
              '<div class="text-sm text-muted mb-2">Or license from <strong>' + money(p.licensePrice) + '/year</strong> (holder stays unchanged)</div>' +

              '<div class="fee-breakdown">' +
                '<div class="fee-row"><span>Buyout fee (' + esc(saleFee.label) + ')</span><span class="' + (p.isGreen ? 'fee-discount-pill' : '') + '">' + moneyExact(saleFee.feeAmount) + '</span></div>' +
                '<div class="fee-row"><span>Licence royalty (' + esc(licFee.label) + ')</span><span class="' + (p.isGreen ? 'fee-discount-pill' : '') + '">' + moneyExact(licFee.feeAmount) + '/yr</span></div>' +
                (p.isGreen
                  ? '<div class="fee-row total"><span>Green tech savings (sale)</span><span class="fee-discount-pill">−' + moneyExact(saleFee.savings) + '</span></div>'
                  : '<div class="fee-row total"><span>Fee tier</span><span>Standard</span></div>') +
              '</div>' +

              '<div class="stack-sm">' +
                (existingDeal
                  ? '<a href="#/deal/' + esc(existingDeal.id) + '" class="btn btn-green btn-block btn-lg">Open Active Deal Room</a>'
                  : p.status !== 'Available'
                    ? '<button type="button" class="btn btn-secondary btn-block" disabled>Already Sold</button>'
                    : isOwnerOrInventor
                      ? '<a href="#/inventor" class="btn btn-secondary btn-block">Manage in Dashboard</a>'
                      : existingReq
                        ? '<button type="button" class="btn btn-secondary btn-block" disabled>' + ICONS.clock + ' Access Request Pending</button>'
                        : '<button type="button" class="btn btn-primary btn-block btn-lg" id="request-access-btn">Request Access</button>') +

                '<div class="flex-gap">' +
                  (user && user.role === 'buyer'
                    ? '<button type="button" class="btn btn-secondary" style="flex:1" data-toggle-save="' + esc(p.id) + '">' + (isSaved ? ICONS.bookmarkFill + ' Saved' : ICONS.bookmark + ' Save') + '</button>'
                    : '') +
                  '<button type="button" class="btn btn-secondary" id="copy-patent-link-btn" style="flex:1">' + ICONS.share + ' Copy link</button>' +
                '</div>' +
              '</div>' +

              '<div class="hint-box" style="margin-top:1.1rem;margin-bottom:0">' + ICONS.info +
                '<span class="text-sm">Guided workflow: <strong>NDA → Review → Agreement → Escrow → Transfer</strong>.</span>' +
              '</div>' +
            '</div>' +

            '<div class="card-soft">' +
              '<div class="flex-between">' +
                '<span class="text-sm text-muted">Suspicious listing?</span>' +
                '<button type="button" class="btn btn-danger-outline btn-sm" id="report-patent-btn">' + ICONS.flag + ' Report</button>' +
              '</div>' +
            '</div>' +
          '</aside>' +
        '</div>' +
      '</div></section></div>';

    bindSaveButtons(root);

    document.getElementById('copy-patent-link-btn').addEventListener('click', () => {
      const url = window.location.href;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(() => showToast('Link copied to clipboard.', 'success')).catch(() => showToast('Copy the URL from your address bar.', 'info'));
      } else {
        showToast('Copy the URL from your address bar.', 'info');
      }
    });

    const reqBtn = document.getElementById('request-access-btn');
    if (reqBtn) {
      reqBtn.addEventListener('click', () => {
        if (!user) { showToast('Sign in as a Buyer to request access.', 'warning'); navigate('#/auth'); return; }
        if (user.role !== 'buyer') { showToast('Switch to a Buyer account to request access.', 'warning'); return; }
        if (!isUserVerified(user)) { showToast('Only Verified accounts can buy or request access.', 'error'); return; }
        openRequestAccessModal(p, user);
      });
    }

    document.getElementById('report-patent-btn').addEventListener('click', () => openReportModal(p));
  }

  function openRequestAccessModal(patent, buyer) {
    openModal({
      title: 'Request Access — ' + patent.title,
      bodyHtml:
        '<div class="hint-box">' + ICONS.info + '<span>Once accepted, a Deal Room opens at step 1 (<strong>NDA</strong>). Contact details stay hidden until the NDA is accepted.</span></div>' +
        '<div class="form-field mb-2">' +
          '<label for="req-type">Transaction type</label>' +
          '<select id="req-type">' +
            '<option value="buy">Purchase (Full Ownership) — ' + money(patent.price) + '</option>' +
            '<option value="license">License (2-year term) — ' + money(patent.licensePrice) + '/year</option>' +
          '</select>' +
        '</div>' +
        '<div class="form-field" id="req-msg-wrap">' +
          '<label for="req-message">Message to the holder *</label>' +
          '<textarea id="req-message" placeholder="Share your organization, city pilot, or intended use of this patent…"></textarea>' +
          '<span class="field-error hidden" id="req-msg-err"></span>' +
        '</div>',
      footerHtml:
        '<button type="button" class="btn btn-secondary" data-modal-cancel>Cancel</button>' +
        '<button type="button" class="btn btn-primary" data-modal-send>Send Request</button>',
      onMount(dialog, close) {
        const msgEl = dialog.querySelector('#req-message');
        const msgWrap = dialog.querySelector('#req-msg-wrap');
        const msgErr = dialog.querySelector('#req-msg-err');
        msgEl.addEventListener('input', () => { msgWrap.classList.remove('has-error'); msgErr.classList.add('hidden'); });
        dialog.querySelector('[data-modal-cancel]').addEventListener('click', close);
        const sendBtn = dialog.querySelector('[data-modal-send]');
        sendBtn.addEventListener('click', () => {
          const dealType = dialog.querySelector('#req-type').value;
          const msg = msgEl.value.trim();
          if (msg.length < 10) {
            msgWrap.classList.add('has-error');
            msgErr.textContent = 'Please write at least 10 characters explaining your interest.';
            msgErr.classList.remove('hidden');
            msgEl.focus();
            return;
          }
          runAction(sendBtn, () => {
            if (state.simulateFailure) {
              msgWrap.classList.add('has-error');
              msgErr.textContent = 'Could not send request (Simulate failure is ON).';
              msgErr.classList.remove('hidden');
              showToast('Request failed.', 'error');
              return;
            }
            state.requests.unshift({ id: uid('req'), patentId: patent.id, buyerId: buyer.id, inventorId: patent.holderId, dealType, message: msg, status: 'Pending', createdAt: todayIso() });
            saveState();
            close();
            showToast('Access request sent! Track progress in your dashboard.', 'success');
            renderCurrentRoute();
          }, 450);
        });
      }
    });
  }

  function openReportModal(patent) {
    openModal({
      title: 'Report Listing',
      bodyHtml:
        '<p class="text-sm text-muted">Reporting hides this listing from public Browse immediately pending review.</p>' +
        '<div class="form-field">' +
          '<label for="report-reason">Reason</label>' +
          '<select id="report-reason">' +
            '<option value="Duplicate or copied claims">Duplicate or copied claims</option>' +
            '<option value="Misleading green-tech claim">Misleading green-tech claim</option>' +
            '<option value="Suspicious pricing or scam">Suspicious pricing or scam</option>' +
            '<option value="Other policy concern">Other policy concern</option>' +
          '</select>' +
        '</div>',
      footerHtml:
        '<button type="button" class="btn btn-secondary" data-modal-cancel>Cancel</button>' +
        '<button type="button" class="btn btn-danger" data-modal-confirm>Report &amp; Hide</button>',
      onMount(dialog, close) {
        dialog.querySelector('[data-modal-cancel]').addEventListener('click', close);
        const btn = dialog.querySelector('[data-modal-confirm]');
        btn.addEventListener('click', () => {
          const reason = dialog.querySelector('#report-reason').value;
          runAction(btn, () => {
            patent.reported = true;
            patent.reportReason = reason;
            saveState();
            close();
            showToast('Listing hidden for review.', 'warning');
            navigate('#/browse');
          }, 400);
        });
      }
    });
  }

  /* ------------------------------------------------------------------------
     VIEW 5: Inventor Dashboard (#/inventor)
     ------------------------------------------------------------------------ */
  function renderInventorDashboard(root) {
    const user = getCurrentUser();
    if (!user) {
      root.innerHTML =
        '<div class="view-enter"><section class="page-section"><div class="container">' +
          '<div class="empty-state"><div class="empty-state-icon">' + ICONS.layers + '</div><h1 style="font-size:1.65rem">Inventor Workspace</h1><p>Sign in with an Inventor account or register to list patents, edit claims, and respond to buyer requests.</p>' +
          '<div class="flex-gap" style="justify-content:center"><a href="#/auth" class="btn btn-primary">Sign In</a><a href="#/register" class="btn btn-secondary">Create Account</a></div></div>' +
        '</div></section></div>';
      return;
    }

    if (user.role !== 'inventor') {
      root.innerHTML =
        '<div class="view-enter"><section class="page-section"><div class="container">' +
          '<div class="warn-box">' + ICONS.warn + '<span>You are signed in as a <strong>Buyer</strong>. Switch to an Inventor account to manage patent listings.</span></div>' +
          '<div class="flex-gap"><a href="#/buyer" class="btn btn-primary">Open Buyer Dashboard</a><a href="#/auth" class="btn btn-secondary">Switch Account</a></div>' +
        '</div></section></div>';
      return;
    }

    const verified = isUserVerified(user);
    const myPatents = state.patents.filter(p => p.holderId === user.id);
    const incomingReqs = state.requests.filter(r => r.inventorId === user.id);
    const pendingReqs = incomingReqs.filter(r => r.status === 'Pending');
    const myDeals = state.deals.filter(d => d.inventorId === user.id);
    const soldRecords = getUserSoldRecords(user.id);
    const level = getLevelInfo(soldRecords.length);

    root.innerHTML =
      '<div class="view-enter"><section class="page-section"><div class="container">' +
        '<div class="page-header">' +
          '<div>' +
            '<div class="flex-gap mb-1"><h1>Inventor Dashboard</h1>' + renderVerificationBadge(user.verificationStatus) + '</div>' +
            '<p>Welcome back, ' + esc(user.name) + ' · ' + esc(user.country) + '. Manage listings, requests, and active deals.</p>' +
          '</div>' +
          '<div class="flex-gap">' +
            '<a href="#/profile/' + esc(user.id) + '" class="btn btn-secondary">Public Profile</a>' +
            '<button type="button" class="btn btn-green" id="add-patent-btn"' + (verified ? '' : ' disabled title="Verification required"') + '>' + ICONS.plus + ' Add Patent</button>' +
          '</div>' +
        '</div>' +

        (!verified
          ? '<div class="error-box">' + ICONS.xCircle +
              '<div style="flex:1"><strong>Listing Locked — Verification Required:</strong> Your account status is <strong>' + esc(user.verificationStatus === 'Pending' ? 'Pending Review' : 'Rejected') + '</strong>. Only Verified accounts can list patents or accept deals.' +
              '<div style="margin-top:0.55rem"><button type="button" class="btn btn-primary btn-sm" id="dash-retry-verify-btn">Retry Verification</button></div></div>' +
            '</div>'
          : '') +

        '<div class="kpi-grid">' +
          '<div class="kpi-card"><div><span class="kpi-label">Active Listings</span><strong>' + myPatents.filter(p => p.status === 'Available' && !p.reported).length + '</strong></div><div class="kpi-icon">' + ICONS.layers + '</div></div>' +
          '<div class="kpi-card"><div><span class="kpi-label">Pending Requests</span><strong>' + pendingReqs.length + '</strong></div><div class="kpi-icon">' + ICONS.inbox + '</div></div>' +
          '<div class="kpi-card"><div><span class="kpi-label">Completed Sales</span><strong>' + soldRecords.length + '</strong></div><div class="kpi-icon green">' + ICONS.award + '</div></div>' +
          '<div class="kpi-card"><div><span class="kpi-label">Seller Level</span><strong><span class="badge ' + level.css + '" style="font-size:0.95rem;padding:0.32rem 0.8rem">' + level.name + '</span></strong></div><div class="kpi-icon green">' + ICONS.sparkles + '</div></div>' +
        '</div>' +

        '<div class="card mb-3">' +
          '<div class="flex-between mb-2"><h2 class="mb-0">My Patent Listings</h2><span class="text-sm text-muted">Deleting asks for confirmation first.</span></div>' +
          (myPatents.length === 0
            ? '<div class="empty-state" style="padding:2rem"><h3>No patents listed yet</h3><p>Publish your first idea to connect with entrepreneurs and municipalities.</p></div>'
            : '<div class="table-wrap"><table class="data-table">' +
                '<thead><tr><th>Patent</th><th>Category</th><th>Price</th><th>Status</th><th>Actions</th></tr></thead>' +
                '<tbody>' +
                  myPatents.map(p => (
                    '<tr>' +
                      '<td><strong><a href="#/patent/' + esc(p.id) + '">' + esc(p.title) + '</a></strong><div class="flex-gap" style="margin-top:0.25rem">' +
                        (p.isGreen ? '<span class="badge badge-green">' + ICONS.leaf + ' Green</span>' : '') +
                        (p.reported ? '<span class="badge badge-danger">Under Review</span>' : '') +
                      '</div></td>' +
                      '<td>' + esc(p.category) + '</td>' +
                      '<td><strong>' + money(p.price) + '</strong><br /><span class="text-sm text-muted">' + money(p.licensePrice) + '/yr</span></td>' +
                      '<td><span class="badge ' + (p.status === 'Available' ? 'badge-green' : 'badge-navy') + '">' + esc(p.status) + '</span></td>' +
                      '<td><div class="table-actions">' +
                        '<button type="button" class="btn btn-secondary btn-sm" data-edit-patent="' + esc(p.id) + '">Edit</button>' +
                        '<button type="button" class="btn btn-danger-outline btn-sm" data-delete-patent="' + esc(p.id) + '">Remove</button>' +
                      '</div></td>' +
                    '</tr>'
                  )).join('') +
                '</tbody></table></div>') +
        '</div>' +

        '<div class="card mb-3">' +
          '<div class="flex-between mb-2"><h2 class="mb-0">Incoming Access Requests</h2><span class="text-sm text-muted">Accepting opens a Deal Room at Step 1 (NDA).</span></div>' +
          (incomingReqs.length === 0
            ? '<p class="text-muted mb-0">No incoming buyer requests right now.</p>'
            : '<div class="table-wrap"><table class="data-table">' +
                '<thead><tr><th>Patent</th><th>Buyer</th><th>Type</th><th>Message</th><th>Status</th><th>Action</th></tr></thead>' +
                '<tbody>' +
                  incomingReqs.map(r => {
                    const pat = getPatentById(r.patentId);
                    const buyer = getUserById(r.buyerId);
                    return (
                      '<tr>' +
                        '<td><strong>' + (pat ? '<a href="#/patent/' + esc(pat.id) + '">' + esc(pat.title) + '</a>' : 'Removed') + '</strong></td>' +
                        '<td>' + (buyer ? '<a href="#/profile/' + esc(buyer.id) + '">' + esc(buyer.name) + '</a><br /><span class="text-sm text-muted">' + esc(buyer.country) + '</span>' : '—') + '</td>' +
                        '<td><span class="badge badge-navy">' + (r.dealType === 'buy' ? 'Purchase' : 'License') + '</span></td>' +
                        '<td style="max-width:260px" class="text-sm text-muted">' + esc(r.message) + '</td>' +
                        '<td><span class="badge ' + (r.status === 'Accepted' ? 'badge-green' : r.status === 'Rejected' ? 'badge-danger' : 'badge-warn') + '">' + esc(r.status) + '</span></td>' +
                        '<td><div class="table-actions">' +
                          (r.status === 'Pending'
                            ? '<button type="button" class="btn btn-green btn-sm" data-accept-req="' + esc(r.id) + '"' + (verified ? '' : ' disabled') + '>Accept</button>' +
                              '<button type="button" class="btn btn-danger-outline btn-sm" data-reject-req="' + esc(r.id) + '">Reject</button>'
                            : r.dealId ? '<a href="#/deal/' + esc(r.dealId) + '" class="btn btn-primary btn-sm">Open Deal</a>' : '—') +
                        '</div></td>' +
                      '</tr>'
                    );
                  }).join('') +
                '</tbody></table></div>') +
        '</div>' +

        (myDeals.length > 0
          ? '<div class="card"><h2 class="mb-2">Deals in Progress</h2><div class="stack-sm">' + myDeals.map(renderDealSummaryCard).join('') + '</div></div>'
          : '') +
      '</div></section></div>';

    const retryBtn = document.getElementById('dash-retry-verify-btn');
    if (retryBtn) retryBtn.addEventListener('click', () => retryVerificationForUser(user, retryBtn));
    const addBtn = document.getElementById('add-patent-btn');
    if (addBtn) addBtn.addEventListener('click', () => openPatentFormModal(null));

    root.querySelectorAll('[data-edit-patent]').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = getPatentById(btn.getAttribute('data-edit-patent'));
        if (p) openPatentFormModal(p);
      });
    });
    root.querySelectorAll('[data-delete-patent]').forEach(btn => {
      btn.addEventListener('click', () => {
        const pid = btn.getAttribute('data-delete-patent');
        const p = getPatentById(pid);
        if (!p) return;
        confirmAction({
          title: 'Remove patent listing?',
          message: 'Remove "' + p.title + '" from your listings?',
          confirmLabel: 'Remove Patent',
          danger: true,
          onConfirm() {
            state.patents = state.patents.filter(x => x.id !== pid);
            saveState();
            showToast('Removed "' + p.title + '".', 'info');
            renderCurrentRoute();
          }
        });
      });
    });
    root.querySelectorAll('[data-accept-req]').forEach(btn => {
      btn.addEventListener('click', () => {
        const req = state.requests.find(r => r.id === btn.getAttribute('data-accept-req'));
        if (!req) return;
        const pat = getPatentById(req.patentId);
        if (!pat) return;
        runAction(btn, () => {
          if (state.simulateFailure) { showToast('Could not accept request (Simulate failure is ON).', 'error'); return; }
          const dealId = uid('deal');
          state.deals.unshift({
            id: dealId, requestId: req.id, patentId: pat.id, buyerId: req.buyerId, inventorId: user.id,
            dealType: req.dealType, amount: req.dealType === 'buy' ? pat.price : pat.licensePrice, isGreen: pat.isGreen,
            currentStep: 0, ndaAccepted: false, ndaAcceptedAt: null, reviewConfirmed: false, agreementConfirmed: false,
            escrowPaid: false, escrowFailed: false, transferCompleted: false, transferFailed: false,
            status: 'Active', createdAt: todayIso(), completedAt: null
          });
          req.status = 'Accepted';
          req.dealId = dealId;
          saveState();
          showToast('Request accepted — Deal Room opened at NDA step.', 'success');
          renderCurrentRoute();
        }, 450);
      });
    });
    root.querySelectorAll('[data-reject-req]').forEach(btn => {
      btn.addEventListener('click', () => {
        const req = state.requests.find(r => r.id === btn.getAttribute('data-reject-req'));
        if (!req) return;
        confirmAction({
          title: 'Reject access request?',
          message: 'Decline this request? Your contact details will stay hidden.',
          confirmLabel: 'Reject Request',
          danger: true,
          onConfirm() { req.status = 'Rejected'; saveState(); showToast('Request rejected.', 'info'); renderCurrentRoute(); }
        });
      });
    });
  }

  function openPatentFormModal(existing) {
    const isEdit = Boolean(existing);
    const val = existing || { title: '', category: 'Waste Management and Recycling', isGreen: true, price: '', licensePrice: '', summary: '', description: '', uses: [] };

    openModal({
      title: isEdit ? 'Edit Patent Listing' : 'Add New Patent',
      size: 'lg',
      bodyHtml:
        '<div class="hint-box">' + ICONS.sparkles + '<span>As you type, we suggest the best category from keywords. You can change it anytime — use <strong>Other</strong> only when nothing else fits.</span></div>' +
        '<div class="form-grid">' +
          '<div class="form-field full" id="pf-title"><label for="pm-title">Patent title *</label><input type="text" id="pm-title" value="' + esc(val.title) + '" placeholder="e.g. Solar-Powered Compost Bin Shredder" /><span class="field-error hidden" id="pe-title"></span></div>' +
          '<div class="form-field"><label for="pm-cat">Category *</label><select id="pm-cat">' + DATA.CATEGORIES.map(c => '<option value="' + esc(c.id) + '"' + (val.category === c.id ? ' selected' : '') + '>' + esc(c.id) + '</option>').join('') + '</select></div>' +
          '<div class="form-field" style="justify-content:center;padding-top:1.35rem"><label class="checkbox-label"><input type="checkbox" id="pm-green"' + (val.isGreen ? ' checked' : '') + ' /><span>' + ICONS.leaf + ' Green tech (halves fees)</span></label></div>' +
          '<div class="form-field full" id="pm-suggestion-slot"></div>' +
          '<div class="form-field" id="pf-price"><label for="pm-price">Sale buyout price (USD) *</label><input type="number" id="pm-price" min="1000" step="500" value="' + esc(val.price) + '" placeholder="e.g. 45000" /><span class="field-error hidden" id="pe-price"></span></div>' +
          '<div class="form-field" id="pf-lic"><label for="pm-lic">Annual licence fee (USD) *</label><input type="number" id="pm-lic" min="500" step="250" value="' + esc(val.licensePrice) + '" placeholder="e.g. 8000" /><span class="field-error hidden" id="pe-lic"></span></div>' +
          '<div class="form-field full" id="pf-summary"><label for="pm-summary">Short summary *</label><textarea id="pm-summary" style="min-height:68px" placeholder="One or two crisp sentences shown on browse cards…">' + esc(val.summary) + '</textarea><span class="field-error hidden" id="pe-summary"></span></div>' +
          '<div class="form-field full" id="pf-desc"><label for="pm-desc">Full description *</label><textarea id="pm-desc" placeholder="How it works and what problem it solves…">' + esc(val.description) + '</textarea><span class="field-error hidden" id="pe-desc"></span></div>' +
          '<div class="form-field full"><label for="pm-uses">Practical uses (one per line)</label><textarea id="pm-uses" style="min-height:74px" placeholder="Municipal recycling stations&#10;University campuses&#10;Apartment complexes">' + esc((val.uses || []).join('\n')) + '</textarea></div>' +
        '</div>',
      footerHtml:
        '<button type="button" class="btn btn-secondary" data-modal-cancel>Cancel</button>' +
        '<button type="button" class="btn btn-green" data-modal-save>' + (isEdit ? 'Save Changes' : 'Publish Patent') + '</button>',
      onMount(dialog, close) {
        const titleIn = dialog.querySelector('#pm-title');
        const catIn = dialog.querySelector('#pm-cat');
        const sumIn = dialog.querySelector('#pm-summary');
        const descIn = dialog.querySelector('#pm-desc');
        const usesIn = dialog.querySelector('#pm-uses');
        const sugSlot = dialog.querySelector('#pm-suggestion-slot');

        const clearErr = (w, e) => { dialog.querySelector('#' + w).classList.remove('has-error'); dialog.querySelector('#' + e).classList.add('hidden'); };
        titleIn.addEventListener('input', () => clearErr('pf-title', 'pe-title'));
        dialog.querySelector('#pm-price').addEventListener('input', () => clearErr('pf-price', 'pe-price'));
        dialog.querySelector('#pm-lic').addEventListener('input', () => clearErr('pf-lic', 'pe-lic'));
        sumIn.addEventListener('input', () => clearErr('pf-summary', 'pe-summary'));
        descIn.addEventListener('input', () => clearErr('pf-desc', 'pe-desc'));

        const updateSuggestion = () => {
          const combined = [titleIn.value, sumIn.value, descIn.value, usesIn.value].join(' ');
          if (combined.trim().length < 3) { sugSlot.innerHTML = ''; return; }
          const sug = suggestCategory(combined);
          if (sug.category === catIn.value && sug.score > 0) {
            sugSlot.innerHTML = '<div class="suggestion-banner"><span>' + ICONS.sparkles + ' Matches suggested category: <strong>' + esc(sug.category) + '</strong> (' + esc(sug.matched.slice(0, 3).join(', ')) + ')</span></div>';
          } else if (sug.score > 0) {
            sugSlot.innerHTML = '<div class="suggestion-banner"><span>' + ICONS.sparkles + ' Suggested: <strong>' + esc(sug.category) + '</strong> (keywords: ' + esc(sug.matched.slice(0, 3).join(', ')) + ')</span><button type="button" class="btn btn-green btn-sm" id="apply-cat-sug">Apply suggestion</button></div>';
            dialog.querySelector('#apply-cat-sug').addEventListener('click', () => { catIn.value = sug.category; updateSuggestion(); });
          } else {
            sugSlot.innerHTML = '<div class="suggestion-banner" style="background:var(--surface-alt);border-color:var(--border);color:var(--text-secondary)"><span>No strong keyword match. Use <strong>Other</strong> only when nothing else fits.</span>' + (catIn.value !== 'Other' ? '<button type="button" class="btn btn-secondary btn-sm" id="apply-other-sug">Use Other</button>' : '') + '</div>';
            const ob = dialog.querySelector('#apply-other-sug');
            if (ob) ob.addEventListener('click', () => { catIn.value = 'Other'; updateSuggestion(); });
          }
        };

        [titleIn, sumIn, descIn, usesIn, catIn].forEach(el => el.addEventListener('input', updateSuggestion));
        catIn.addEventListener('change', updateSuggestion);
        updateSuggestion();

        dialog.querySelector('[data-modal-cancel]').addEventListener('click', close);
        const saveBtn = dialog.querySelector('[data-modal-save]');
        saveBtn.addEventListener('click', () => {
          const title = titleIn.value.trim();
          const price = Number(dialog.querySelector('#pm-price').value);
          const lic = Number(dialog.querySelector('#pm-lic').value);
          const summary = sumIn.value.trim();
          const description = descIn.value.trim();
          const uses = usesIn.value.split('\n').map(s => s.trim()).filter(Boolean);
          const category = catIn.value;
          const isGreen = dialog.querySelector('#pm-green').checked;

          const errs = [];
          if (title.length < 4) errs.push(['pf-title', 'pe-title', 'Enter a clear title (at least 4 characters).']);
          if (!price || price < 1000) errs.push(['pf-price', 'pe-price', 'Enter a valid buyout price ($1,000 minimum).']);
          if (!lic || lic < 500) errs.push(['pf-lic', 'pe-lic', 'Enter a valid annual licence fee ($500 minimum).']);
          if (summary.length < 15) errs.push(['pf-summary', 'pe-summary', 'Write a short summary (at least 15 characters).']);
          if (description.length < 20) errs.push(['pf-desc', 'pe-desc', 'Write a fuller description (at least 20 characters).']);

          if (errs.length > 0) {
            errs.forEach(([w, eId, msg]) => {
              dialog.querySelector('#' + w).classList.add('has-error');
              const el = dialog.querySelector('#' + eId);
              el.textContent = msg;
              el.classList.remove('hidden');
            });
            return;
          }

          runAction(saveBtn, () => {
            if (state.simulateFailure) {
              showToast('Could not save patent (Simulate failure is ON). Your text is preserved.', 'error');
              return;
            }
            const user = getCurrentUser();
            if (isEdit) {
              existing.title = title; existing.category = category; existing.isGreen = isGreen;
              existing.price = price; existing.licensePrice = lic; existing.summary = summary;
              existing.description = description; existing.uses = uses.length ? uses : ['General urban application'];
              showToast('Patent updated!', 'success');
            } else {
              state.patents.unshift({
                id: uid('pat'), title, category, isGreen, price, licensePrice: lic, status: 'Available',
                inventorId: user.id, holderId: user.id, patentNumber: 'PC-' + Math.floor(1000 + Math.random() * 9000),
                filedDate: todayIso(), summary, description, uses: uses.length ? uses : ['General urban application'],
                reported: false, reportReason: ''
              });
              showToast('Patent published to Browse!', 'success');
            }
            saveState();
            close();
            renderCurrentRoute();
          }, 480);
        });
      }
    });
  }

  function retryVerificationForUser(user, btn) {
    runAction(btn, () => {
      if (state.simulateFailure) {
        user.verificationStatus = 'Rejected';
        showToast('Verification failed again (Simulate failure is ON).', 'error');
      } else {
        user.verificationStatus = 'Demo Verified';
        showToast('Account verified! Full access unlocked.', 'success');
      }
      saveState();
      renderCurrentRoute();
    }, 520);
  }

  /* ------------------------------------------------------------------------
     VIEW 6: Buyer Dashboard (#/buyer)
     ------------------------------------------------------------------------ */
  function renderBuyerDashboard(root) {
    const user = getCurrentUser();
    if (!user) {
      root.innerHTML =
        '<div class="view-enter"><section class="page-section"><div class="container">' +
          '<div class="empty-state"><div class="empty-state-icon">' + ICONS.briefcase + '</div><h1 style="font-size:1.65rem">Buyer Workspace</h1><p>Sign in as a Buyer or register to save patents, request NDAs, and manage acquisitions.</p>' +
          '<div class="flex-gap" style="justify-content:center"><a href="#/auth" class="btn btn-primary">Sign In</a><a href="#/register" class="btn btn-secondary">Create Account</a></div></div>' +
        '</div></section></div>';
      return;
    }

    if (user.role !== 'buyer') {
      root.innerHTML =
        '<div class="view-enter"><section class="page-section"><div class="container">' +
          '<div class="warn-box">' + ICONS.warn + '<span>You are signed in as an <strong>Inventor</strong>. Switch to a Buyer account to open the Buyer Dashboard.</span></div>' +
          '<div class="flex-gap"><a href="#/inventor" class="btn btn-primary">Open Inventor Dashboard</a><a href="#/auth" class="btn btn-secondary">Switch Account</a></div>' +
        '</div></section></div>';
      return;
    }

    const verified = isUserVerified(user);
    const savedPatents = getSavedIds(user.id).map(getPatentById).filter(p => p && !p.reported);
    const myRequests = state.requests.filter(r => r.buyerId === user.id);
    const myDeals = state.deals.filter(d => d.buyerId === user.id);
    const bought = getUserBoughtPatents(user.id);

    root.innerHTML =
      '<div class="view-enter"><section class="page-section"><div class="container">' +
        '<div class="page-header">' +
          '<div><div class="flex-gap mb-1"><h1>Buyer Dashboard</h1>' + renderVerificationBadge(user.verificationStatus) + '</div>' +
            '<p>Welcome back, ' + esc(user.name) + ' · ' + esc(user.country) + '. Track saved patents, requests, and deal milestones.</p></div>' +
          '<div class="flex-gap"><a href="#/profile/' + esc(user.id) + '" class="btn btn-secondary">My Profile</a><a href="#/browse" class="btn btn-primary">' + ICONS.search + ' Browse Patents</a></div>' +
        '</div>' +

        (!verified
          ? '<div class="error-box">' + ICONS.xCircle + '<div style="flex:1"><strong>Action Locked — Verification Required:</strong> Your status is <strong>' + esc(user.verificationStatus === 'Pending' ? 'Pending Review' : 'Rejected') + '</strong>. Only Verified buyers can buy or request access.' +
              '<div style="margin-top:0.55rem"><button type="button" class="btn btn-primary btn-sm" id="buyer-retry-verify-btn">Retry Verification</button></div></div></div>'
          : '') +

        '<div class="kpi-grid">' +
          '<div class="kpi-card"><div><span class="kpi-label">Saved Patents</span><strong>' + savedPatents.length + '</strong></div><div class="kpi-icon">' + ICONS.bookmark + '</div></div>' +
          '<div class="kpi-card"><div><span class="kpi-label">Requests Sent</span><strong>' + myRequests.length + '</strong></div><div class="kpi-icon">' + ICONS.inbox + '</div></div>' +
          '<div class="kpi-card"><div><span class="kpi-label">Active Deals</span><strong>' + myDeals.filter(d => d.status === 'Active').length + '</strong></div><div class="kpi-icon green">' + ICONS.briefcase + '</div></div>' +
          '<div class="kpi-card"><div><span class="kpi-label">Patents Bought</span><strong>' + bought.length + '</strong></div><div class="kpi-icon green">' + ICONS.award + '</div></div>' +
        '</div>' +

        '<div class="card mb-3">' +
          '<div class="flex-between mb-2"><h2 class="mb-0">Deal Progress</h2><span class="text-sm text-muted">Open a Deal Room to complete NDA, Escrow, and Transfer.</span></div>' +
          (myDeals.length === 0 ? '<p class="text-muted mb-0">No active deals yet. Request access on any patent to get started.</p>' : '<div class="stack-sm">' + myDeals.map(renderDealSummaryCard).join('') + '</div>') +
        '</div>' +

        '<div class="card mb-3">' +
          '<h2 class="mb-2">Saved Patents</h2>' +
          (savedPatents.length === 0
            ? '<div class="empty-state" style="padding:2rem"><h3>No saved patents</h3><p>Bookmark ideas while browsing to compare them side by side.</p><a href="#/browse" class="btn btn-primary btn-sm">Browse patents</a></div>'
            : '<div class="patent-grid">' + savedPatents.map(renderPatentCard).join('') + '</div>') +
        '</div>' +

        '<div class="card">' +
          '<h2 class="mb-2">Access Requests</h2>' +
          (myRequests.length === 0
            ? '<p class="text-muted mb-0">You have not sent any access requests yet.</p>'
            : '<div class="table-wrap"><table class="data-table"><thead><tr><th>Patent</th><th>Type</th><th>Sent</th><th>Status</th><th>Action</th></tr></thead><tbody>' +
                myRequests.map(r => {
                  const pat = getPatentById(r.patentId);
                  return '<tr><td><strong>' + (pat ? '<a href="#/patent/' + esc(pat.id) + '">' + esc(pat.title) + '</a>' : 'Removed') + '</strong></td>' +
                    '<td><span class="badge badge-navy">' + (r.dealType === 'buy' ? 'Purchase' : 'License') + '</span></td>' +
                    '<td>' + formatDate(r.createdAt) + '</td>' +
                    '<td><span class="badge ' + (r.status === 'Accepted' ? 'badge-green' : r.status === 'Rejected' ? 'badge-danger' : 'badge-warn') + '">' + esc(r.status) + '</span></td>' +
                    '<td>' + (r.dealId ? '<a href="#/deal/' + esc(r.dealId) + '" class="btn btn-primary btn-sm">Open Deal</a>' : '—') + '</td></tr>';
                }).join('') +
              '</tbody></table></div>') +
        '</div>' +
      '</div></section></div>';

    const retryBtn = document.getElementById('buyer-retry-verify-btn');
    if (retryBtn) retryBtn.addEventListener('click', () => retryVerificationForUser(user, retryBtn));
    bindSaveButtons(root);
  }

  function renderDealSummaryCard(deal) {
    const pat = getPatentById(deal.patentId);
    const otherUser = getCurrentUser() && getCurrentUser().id === deal.buyerId ? getUserById(deal.inventorId) : getUserById(deal.buyerId);
    const pct = deal.status === 'Completed' ? 100 : deal.status === 'Cancelled' ? 0 : Math.round((deal.currentStep / 5) * 100);
    const stepName = deal.status === 'Completed' ? 'Completed' : deal.status === 'Cancelled' ? 'Cancelled & Refunded' : 'Step ' + (deal.currentStep + 1) + ' of 5: ' + DATA.DEAL_STEPS[deal.currentStep].label;

    return (
      '<div class="card-soft">' +
        '<div class="flex-between mb-1">' +
          '<div class="flex-gap"><strong>' + esc(pat ? pat.title : 'Patent') + '</strong>' +
            '<span class="badge badge-navy">' + (deal.dealType === 'buy' ? 'Sale' : 'License') + '</span>' +
            (deal.isGreen ? '<span class="badge badge-green">' + ICONS.leaf + ' Green</span>' : '') +
            '<span class="badge ' + (deal.status === 'Completed' ? 'badge-green' : deal.status === 'Cancelled' ? 'badge-danger' : 'badge-warn') + '">' + esc(stepName) + '</span></div>' +
          '<a href="#/deal/' + esc(deal.id) + '" class="btn btn-primary btn-sm">Open Deal Room</a>' +
        '</div>' +
        '<div class="progress-bar-bg" style="height:8px;margin-bottom:0.45rem"><div class="progress-bar-fill" style="width:' + pct + '%"></div></div>' +
        '<div class="flex-between text-sm text-muted"><span>With: ' + esc(otherUser ? otherUser.name + ' (' + otherUser.country + ')' : '—') + '</span><span>Amount: <strong>' + money(deal.amount) + (deal.dealType === 'license' ? '/yr' : '') + '</strong></span></div>' +
      '</div>'
    );
  }

  /* ------------------------------------------------------------------------
     VIEW 7: Deal Room (#/deal/:id)
     ------------------------------------------------------------------------ */
  function renderDealRoom(root, dealId) {
    const deal = getDealById(dealId);
    if (!deal) {
      root.innerHTML = '<div class="view-enter"><section class="page-section"><div class="container"><div class="empty-state"><h3>Deal not found</h3><p>This deal does not exist.</p><a href="#/browse" class="btn btn-primary">Browse Patents</a></div></div></section></div>';
      return;
    }

    const pat = getPatentById(deal.patentId);
    const buyer = getUserById(deal.buyerId);
    const inventor = getUserById(deal.inventorId);
    const user = getCurrentUser();
    const fees = calculateFees(deal.amount, deal.dealType === 'buy' ? 'sale' : 'license', deal.isGreen);
    const progressPct = deal.status === 'Completed' ? 100 : deal.status === 'Cancelled' ? 0 : Math.round((deal.currentStep / 5) * 100);
    const stepMeta = DATA.DEAL_STEPS[Math.min(deal.currentStep, 4)];
    const canAct = user && isUserVerified(user) && (user.id === deal.buyerId || user.id === deal.inventorId);

    const stepperHtml = DATA.DEAL_STEPS.map((s, idx) => {
      let cls = 'step-node';
      if (deal.status === 'Cancelled') cls += ' cancelled';
      else if (deal.status === 'Completed' || idx < deal.currentStep) cls += ' done';
      else if (idx === deal.currentStep) cls += ' active';
      return '<div class="' + cls + '"><span class="step-circle">' + (deal.status === 'Completed' || idx < deal.currentStep ? ICONS.check : (idx + 1)) + '</span><span>' + esc(s.label) + '</span></div>';
    }).join('');

    let stepBodyHtml = '';
    if (deal.status === 'Cancelled') {
      stepBodyHtml =
        '<div class="error-box">' + ICONS.xCircle + '<span><strong>Deal Cancelled &amp; Refunded:</strong> Escrow funds have been returned and no ownership or licence was transferred.</span></div>' +
        '<a href="#/browse" class="btn btn-primary">Browse other patents</a>';
    } else if (deal.status === 'Completed') {
      stepBodyHtml =
        '<div class="success-box">' + ICONS.checkCircle + '<span><strong>Deal Completed!</strong> ' +
        (deal.dealType === 'buy'
          ? 'Ownership transferred! <strong>' + esc(buyer ? buyer.name : 'Buyer') + '</strong> is now the holder; <strong>' + esc(inventor ? inventor.name : 'Inventor') + '</strong> stays credited as “Invented by”.'
          : '2-year licence activated! The holder remains <strong>' + esc(inventor ? inventor.name : 'Inventor') + '</strong>.') + '</span></div>' +
        '<div class="flex-gap">' +
          '<a href="#/patent/' + esc(deal.patentId) + '" class="btn btn-primary">View Patent</a>' +
          (inventor ? '<a href="#/profile/' + esc(inventor.id) + '" class="btn btn-secondary">Inventor Profile</a>' : '') +
          (buyer ? '<a href="#/profile/' + esc(buyer.id) + '" class="btn btn-secondary">Buyer Profile</a>' : '') +
        '</div>';
    } else if (deal.currentStep === 0) {
      stepBodyHtml =
        '<h3>Step 1: Non-Disclosure Agreement (NDA)</h3>' +
        '<p class="text-sm text-muted">Review and accept the NDA to keep unpublished patent schematics confidential. <strong>Contact details remain hidden until accepted.</strong></p>' +
        '<div class="card-soft mb-2 text-sm"><strong>Summary:</strong> Shared technical details for <em>' + esc(pat ? pat.title : 'this patent') + '</em> may only be used to evaluate this transaction. (Simulated NDA — no real legal filing.)</div>' +
        '<label class="checkbox-label mb-2"><input type="checkbox" id="nda-agree-check" /><span>I agree to the Non-Disclosure Agreement</span></label>' +
        '<div id="nda-err" class="field-error hidden mb-1"></div>' +
        '<div class="flex-gap"><button type="button" class="btn btn-green" id="deal-nda-btn"' + (canAct ? '' : ' disabled') + '>Accept NDA &amp; Unlock Contact</button><button type="button" class="btn btn-danger-outline" id="deal-cancel-btn">Cancel Deal</button></div>';
    } else if (deal.currentStep === 1) {
      stepBodyHtml =
        '<h3>Step 2: Technical Review</h3>' +
        '<p class="text-sm text-muted">The NDA is active and contact details are unlocked. Confirm both parties are satisfied with the technical scope.</p>' +
        (pat ? '<div class="card-soft mb-2"><strong>' + esc(pat.title) + '</strong><p class="text-sm text-muted mb-1" style="margin-top:0.35rem">' + esc(pat.description) + '</p><div class="text-sm"><strong>Uses:</strong> ' + esc(pat.uses.join(' · ')) + '</div></div>' : '') +
        '<div class="flex-gap"><button type="button" class="btn btn-primary" id="deal-review-btn"' + (canAct ? '' : ' disabled') + '>Confirm Review Complete</button><button type="button" class="btn btn-danger-outline" id="deal-cancel-btn">Cancel Deal</button></div>';
    } else if (deal.currentStep === 2) {
      stepBodyHtml =
        '<h3>Step 3: Agreement &amp; Fee Terms</h3>' +
        '<p class="text-sm text-muted">Review final pricing and platform fees before entering escrow.</p>' +
        '<div class="fee-breakdown">' +
          '<div class="fee-row"><span>Deal Type</span><strong>' + (deal.dealType === 'buy' ? 'Full Sale (holder changes)' : '2-Year Licence (holder unchanged)') + '</strong></div>' +
          '<div class="fee-row"><span>Agreed Price</span><strong>' + money(deal.amount) + (deal.dealType === 'license' ? '/year' : '') + '</strong></div>' +
          '<div class="fee-row"><span>Platform Fee (' + esc(fees.label) + ')</span><span class="' + (deal.isGreen ? 'fee-discount-pill' : '') + '">' + moneyExact(fees.feeAmount) + (deal.dealType === 'license' ? '/yr' : '') + '</span></div>' +
          (deal.isGreen ? '<div class="fee-row"><span>Green Patent Savings</span><span class="fee-discount-pill">−' + moneyExact(fees.savings) + '</span></div>' : '') +
          '<div class="fee-row total"><span>Escrow Total</span><span>' + moneyExact(fees.buyerTotal) + '</span></div>' +
        '</div>' +
        '<div class="flex-gap"><button type="button" class="btn btn-primary" id="deal-agree-btn"' + (canAct ? '' : ' disabled') + '>Sign Agreement</button><button type="button" class="btn btn-danger-outline" id="deal-cancel-btn">Cancel Deal</button></div>';
    } else if (deal.currentStep === 3) {
      stepBodyHtml =
        '<h3>Step 4: Protected Escrow Deposit</h3>' +
        '<div class="warn-box">' + ICONS.shield + '<span><strong>Simulated Escrow — No card details collected.</strong> Confirm below to simulate depositing <strong>' + moneyExact(fees.buyerTotal) + '</strong> safely into escrow.</span></div>' +
        (deal.escrowFailed ? '<div class="error-box">' + ICONS.xCircle + '<span><strong>Payment Failed:</strong> Escrow deposit could not be completed. Choose <strong>Retry</strong> or <strong>Cancel and refund</strong>.</span></div>' : '') +
        '<div class="flex-gap"><button type="button" class="btn btn-green" id="deal-escrow-btn"' + (canAct ? '' : ' disabled') + '>' + (deal.escrowFailed ? 'Retry Payment' : 'Deposit to Escrow') + '</button><button type="button" class="btn btn-danger-outline" id="deal-cancel-btn">Cancel and refund</button></div>';
    } else {
      stepBodyHtml =
        '<h3>Step 5: ' + (deal.dealType === 'buy' ? 'Ownership Transfer' : 'Licence Issuance') + '</h3>' +
        '<p class="text-sm text-muted">' +
          (deal.dealType === 'buy'
            ? 'Finalizing transfers holder ownership to <strong>' + esc(buyer ? buyer.name : 'Buyer') + '</strong> while keeping <strong>' + esc(inventor ? inventor.name : 'Inventor') + '</strong> credited as “Invented by”.'
            : 'Finalizing activates the 2-year licence. <strong>The patent holder does not change.</strong>') + '</p>' +
        (deal.transferFailed ? '<div class="error-box">' + ICONS.xCircle + '<span><strong>Transfer Failed:</strong> Could not finalize transfer. Choose <strong>Retry</strong> or <strong>Cancel and refund</strong>.</span></div>' : '') +
        '<div class="flex-gap"><button type="button" class="btn btn-green btn-lg" id="deal-transfer-btn"' + (canAct ? '' : ' disabled') + '>' + (deal.transferFailed ? 'Retry Transfer' : 'Complete Transfer') + '</button><button type="button" class="btn btn-danger-outline" id="deal-cancel-btn">Cancel and refund</button></div>';
    }

    root.innerHTML =
      '<div class="view-enter"><section class="page-section"><div class="container">' +
        '<nav class="breadcrumb"><a href="#/">Home</a><span>/</span><a href="' + (user && user.role === 'inventor' ? '#/inventor' : '#/buyer') + '">Dashboard</a><span>/</span><span>Deal Room</span></nav>' +
        '<div class="page-header"><div><div class="flex-gap mb-1"><h1>Deal Room</h1><span class="badge badge-navy">' + (deal.dealType === 'buy' ? 'Ownership Sale' : '2-Year License') + '</span>' + (deal.isGreen ? '<span class="badge badge-green">' + ICONS.leaf + ' Green · Half fees</span>' : '') + '</div>' +
          '<p>Patent: <a href="#/patent/' + esc(deal.patentId) + '"><strong>' + esc(pat ? pat.title : '—') + '</strong></a></p></div></div>' +

        (!canAct && deal.status === 'Active'
          ? '<div class="warn-box">' + ICONS.warn + '<span>Sign in as <strong>' + esc(buyer ? buyer.name : '') + '</strong> or <strong>' + esc(inventor ? inventor.name : '') + '</strong> (with Verified status) to advance this deal.</span></div>'
          : '') +

        '<div class="card mb-3">' +
          '<div class="progress-track-wrap">' +
            '<div class="flex-between mb-1"><strong class="text-sm">Progress: ' + progressPct + '%</strong><span class="text-sm text-muted">NDA &gt; Review &gt; Agreement &gt; Escrow &gt; Transfer</span></div>' +
            '<div class="progress-bar-bg"><div class="progress-bar-fill" style="width:' + progressPct + '%"></div></div>' +
            '<div class="deal-stepper">' + stepperHtml + '</div>' +
          '</div>' +
          (deal.status === 'Active' ? '<div class="hint-box" style="margin-bottom:0">' + ICONS.info + '<span>' + esc(stepMeta.hint) + '</span></div>' : '') +
        '</div>' +

        '<div class="deal-layout">' +
          '<div class="card">' + stepBodyHtml + '</div>' +
          '<aside class="card">' +
            '<h3 class="mb-2">Participants &amp; Privacy</h3>' +
            '<div class="card-soft mb-2"><div class="text-sm text-muted">Inventor / Seller</div><strong>' + (inventor ? '<a href="#/profile/' + esc(inventor.id) + '">' + esc(inventor.name) + '</a>' : '—') + '</strong> · ' + esc(inventor ? inventor.country : '—') + '</div>' +
            '<div class="card-soft mb-2"><div class="text-sm text-muted">Buyer / Licensee</div><strong>' + (buyer ? '<a href="#/profile/' + esc(buyer.id) + '">' + esc(buyer.name) + '</a>' : '—') + '</strong> · ' + esc(buyer ? buyer.country : '—') + '</div>' +
            (deal.ndaAccepted
              ? '<div class="contact-unlocked"><div class="flex-gap mb-1">' + ICONS.unlock + '<strong>Contact Details Unlocked</strong></div><div class="text-sm"><strong>Inventor:</strong> ' + esc(inventor ? inventor.email : '—') + '</div><div class="text-sm"><strong>Buyer:</strong> ' + esc(buyer ? buyer.email : '—') + '</div></div>'
              : '<div class="contact-locked">' + ICONS.lock + '<span><strong>Contact details hidden until the NDA is accepted.</strong></span></div>') +
          '</aside>' +
        '</div>' +
      '</div></section></div>';

    const cancelBtn = document.getElementById('deal-cancel-btn');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', () => confirmAction({
        title: 'Cancel deal and refund escrow?',
        message: 'This cancels the deal immediately and refunds any escrow deposit. No ownership or licence changes.',
        confirmLabel: 'Cancel and refund',
        danger: true,
        onConfirm() { deal.status = 'Cancelled'; saveState(); showToast('Deal cancelled and refunded.', 'warning'); renderCurrentRoute(); }
      }));
    }

    const ndaBtn = document.getElementById('deal-nda-btn');
    if (ndaBtn) {
      ndaBtn.addEventListener('click', () => {
        const chk = document.getElementById('nda-agree-check');
        const err = document.getElementById('nda-err');
        if (!chk.checked) { err.textContent = 'Please agree to the NDA before continuing.'; err.classList.remove('hidden'); chk.focus(); return; }
        err.classList.add('hidden');
        runAction(ndaBtn, () => {
          if (state.simulateFailure) { showToast('NDA confirmation failed (Simulate failure is ON).', 'error'); return; }
          deal.ndaAccepted = true; deal.ndaAcceptedAt = todayIso(); deal.currentStep = 1;
          saveState(); showToast('NDA accepted! Contact details are now unlocked.', 'success'); renderCurrentRoute();
        }, 460);
      });
    }

    const reviewBtn = document.getElementById('deal-review-btn');
    if (reviewBtn) reviewBtn.addEventListener('click', () => runAction(reviewBtn, () => { deal.reviewConfirmed = true; deal.currentStep = 2; saveState(); showToast('Review complete.', 'success'); renderCurrentRoute(); }, 420));

    const agreeBtn = document.getElementById('deal-agree-btn');
    if (agreeBtn) agreeBtn.addEventListener('click', () => runAction(agreeBtn, () => { deal.agreementConfirmed = true; deal.currentStep = 3; saveState(); showToast('Agreement signed. Ready for escrow.', 'success'); renderCurrentRoute(); }, 450));

    const escrowBtn = document.getElementById('deal-escrow-btn');
    if (escrowBtn) {
      escrowBtn.addEventListener('click', () => runAction(escrowBtn, () => {
        if (state.simulateFailure) { deal.escrowFailed = true; saveState(); showToast('Payment failed! Retry or Cancel and refund.', 'error'); renderCurrentRoute(); return; }
        deal.escrowFailed = false; deal.escrowPaid = true; deal.currentStep = 4;
        saveState(); showToast('Escrow funded! Ready for final transfer.', 'success'); renderCurrentRoute();
      }, 560));
    }

    const transferBtn = document.getElementById('deal-transfer-btn');
    if (transferBtn) {
      transferBtn.addEventListener('click', () => runAction(transferBtn, () => {
        if (state.simulateFailure) { deal.transferFailed = true; saveState(); showToast('Transfer failed! Retry or Cancel and refund.', 'error'); renderCurrentRoute(); return; }
        deal.transferFailed = false; deal.transferCompleted = true; deal.status = 'Completed'; deal.completedAt = todayIso();
        if (pat && buyer && inventor) {
          if (deal.dealType === 'buy') {
            pat.holderId = buyer.id; pat.status = 'Sold';
            state.historicalSales.unshift({ id: uid('sale'), title: pat.title, category: pat.category, isGreen: pat.isGreen, price: deal.amount, soldDate: todayIso(), inventorId: inventor.id, buyerName: buyer.name, buyerCountry: buyer.country });
            showToast('Ownership transferred to ' + buyer.name + '!', 'success');
          } else {
            state.historicalLicenses.unshift({ id: uid('lic'), title: pat.title, category: pat.category, isGreen: pat.isGreen, price: deal.amount, licensedDate: todayIso(), inventorId: inventor.id, licenseeId: buyer.id, licenseeName: buyer.name, licenseeCountry: buyer.country });
            showToast('Licence activated! Holder remains ' + inventor.name + '.', 'success');
          }
        }
        saveState(); renderCurrentRoute();
      }, 600));
    }
  }

  /* ------------------------------------------------------------------------
     VIEW 8A: Profile (#/profile/:id)
     ------------------------------------------------------------------------ */
  function renderProfile(root, profileId) {
    const profile = getUserById(profileId);
    if (!profile) {
      root.innerHTML = '<div class="view-enter"><section class="page-section"><div class="container"><div class="empty-state"><h3>Profile not found</h3><a href="#/top-inventors" class="btn btn-primary">Top Inventors</a></div></div></section></div>';
      return;
    }

    const current = getCurrentUser();
    const isSelf = current && current.id === profile.id;
    const listed = getUserListedPatents(profile.id);
    const soldRaw = getUserSoldRecords(profile.id);
    const licensed = getUserLicensedRecords(profile.id);
    const bought = getUserBoughtPatents(profile.id);
    const listedTotal = listed.reduce((s, p) => s + p.price, 0);
    const soldTotal = soldRaw.reduce((s, p) => s + p.price, 0);
    const licensedTotal = licensed.reduce((s, p) => s + p.price, 0);
    const boughtTotal = bought.reduce((s, p) => s + p.price, 0);
    const level = getLevelInfo(soldRaw.length);

    let soldList = soldRaw.slice();
    if (state.soldCategoryFilter) soldList = soldList.filter(s => s.category === state.soldCategoryFilter);
    if (state.soldSort === 'date-asc') soldList.sort((a, b) => a.soldDate.localeCompare(b.soldDate));
    else if (state.soldSort === 'cat-asc') soldList.sort((a, b) => a.category.localeCompare(b.category) || b.soldDate.localeCompare(a.soldDate));
    else if (state.soldSort === 'cat-desc') soldList.sort((a, b) => b.category.localeCompare(a.category) || b.soldDate.localeCompare(a.soldDate));
    else soldList.sort((a, b) => b.soldDate.localeCompare(a.soldDate));

    let tabContent = '';
    if (state.profileTab === 'listed') {
      tabContent = listed.length === 0
        ? '<div class="empty-state" style="padding:2rem"><h3>No active listings</h3><p>' + esc(profile.name) + ' currently has no active patents for sale.</p></div>'
        : '<div class="patent-grid">' + listed.map(renderPatentCard).join('') + '</div>';
    } else if (state.profileTab === 'sold') {
      const soldCats = Array.from(new Set(soldRaw.map(s => s.category))).sort();
      tabContent =
        '<div class="flex-between mb-2">' +
          '<div class="text-sm text-muted">Total sold: <strong>' + soldRaw.length + '</strong> · Value: <strong>' + money(soldTotal) + '</strong></div>' +
          '<div class="flex-gap">' +
            '<label for="sold-cat-filter" class="text-sm text-muted">Category:</label>' +
            '<select id="sold-cat-filter" class="styled-select"><option value="">All</option>' + soldCats.map(c => '<option value="' + esc(c) + '"' + (state.soldCategoryFilter === c ? ' selected' : '') + '>' + esc(c) + '</option>').join('') + '</select>' +
            '<label for="sold-sort" class="text-sm text-muted">Sort:</label>' +
            '<select id="sold-sort" class="styled-select">' +
              '<option value="date-desc"' + (state.soldSort === 'date-desc' ? ' selected' : '') + '>Date: Newest</option>' +
              '<option value="date-asc"' + (state.soldSort === 'date-asc' ? ' selected' : '') + '>Date: Oldest</option>' +
              '<option value="cat-asc"' + (state.soldSort === 'cat-asc' ? ' selected' : '') + '>Category: A–Z</option>' +
              '<option value="cat-desc"' + (state.soldSort === 'cat-desc' ? ' selected' : '') + '>Category: Z–A</option>' +
            '</select>' +
          '</div>' +
        '</div>' +
        (soldList.length === 0
          ? '<div class="empty-state" style="padding:2rem"><h3>No sold patents in this view</h3></div>'
          : '<div class="card" style="padding:0;overflow:hidden"><div class="table-wrap"><table class="data-table"><thead><tr><th>Patent</th><th>Category</th><th>Sold Date</th><th>Buyer</th><th>Price</th></tr></thead><tbody>' +
              soldList.map(s => '<tr><td><strong>' + esc(s.title) + '</strong> ' + (s.isGreen ? '<span class="badge badge-green">' + ICONS.leaf + ' Green</span>' : '') + '</td><td>' + esc(s.category) + '</td><td>' + formatDate(s.soldDate) + '</td><td>' + esc(s.buyerName) + '<br /><span class="text-sm text-muted">' + esc(s.buyerCountry) + '</span></td><td><strong>' + money(s.price) + '</strong></td></tr>').join('') +
            '</tbody></table></div></div>');
    } else if (state.profileTab === 'licensed') {
      tabContent = licensed.length === 0
        ? '<div class="empty-state" style="padding:2rem"><h3>No licensed patents yet</h3><p>Licences do not transfer patent ownership.</p></div>'
        : '<div class="card" style="padding:0;overflow:hidden"><div class="table-wrap"><table class="data-table"><thead><tr><th>Patent</th><th>Category</th><th>Date</th><th>Licensee</th><th>Annual Fee</th></tr></thead><tbody>' +
            licensed.map(l => '<tr><td><strong>' + esc(l.title) + '</strong> ' + (l.isGreen ? '<span class="badge badge-green">' + ICONS.leaf + ' Green</span>' : '') + '</td><td>' + esc(l.category) + '</td><td>' + formatDate(l.licensedDate) + '</td><td>' + esc(l.licenseeName) + '<br /><span class="text-sm text-muted">' + esc(l.licenseeCountry) + '</span></td><td><strong>' + money(l.price) + '/yr</strong></td></tr>').join('') +
          '</tbody></table></div></div>';
    } else {
      tabContent = bought.length === 0
        ? '<div class="empty-state" style="padding:2rem"><h3>No bought patents yet</h3><p>Completed patent acquisitions appear here.</p></div>'
        : '<div class="patent-grid">' + bought.map(renderPatentCard).join('') + '</div>';
    }

    root.innerHTML =
      '<div class="view-enter"><section class="page-section"><div class="container">' +
        '<nav class="breadcrumb"><a href="#/">Home</a><span>/</span><a href="#/top-inventors">Top Inventors</a><span>/</span><span>' + esc(profile.name) + '</span></nav>' +
        '<div class="profile-hero">' +
          '<div class="avatar-lg">' + esc(initials(profile.name)) + '</div>' +
          '<div>' +
            '<div class="flex-gap"><h1 style="font-size:clamp(1.55rem,2.8vw,2.15rem);margin:0">' + esc(profile.name) + '</h1>' + renderVerificationBadge(profile.verificationStatus) + '</div>' +
            '<div class="profile-meta">' +
              '<span>' + ICONS.globe + ' ' + esc(profile.country) + '</span>' +
              '<span>Role: <strong>' + (profile.role === 'inventor' ? 'Inventor' : 'Buyer') + '</strong></span>' +
              '<span>Joined ' + formatDate(profile.joinedDate) + '</span>' +
            '</div>' +
            '<p class="text-sm text-muted mb-1">' + esc(profile.bio || '') + '</p>' +
            '<div class="text-sm text-muted">' + ICONS.lock + ' ID card and document number are never displayed on profiles.</div>' +
            (isSelf && !isUserVerified(profile) ? '<div style="margin-top:0.75rem"><button type="button" class="btn btn-primary btn-sm" id="profile-retry-verify-btn">Retry Verification</button></div>' : '') +
          '</div>' +
          '<div class="level-box">' +
            '<div class="flex-between"><span class="text-sm text-muted">Seller Level</span><span class="badge ' + level.css + '">' + level.name + '</span></div>' +
            '<div style="font-size:1.65rem;font-weight:800;color:var(--navy-900);margin-top:0.2rem">' + soldRaw.length + ' sold</div>' +
            '<div class="level-bar-bg"><div class="level-bar-fill" style="width:' + level.pct + '%"></div></div>' +
            '<div class="text-sm text-muted">' + esc(level.caption) + '</div>' +
            '<div class="text-sm text-muted" style="margin-top:0.25rem;font-size:0.74rem">New (0) · Bronze (1–4) · Silver (5–9) · Gold (10+)</div>' +
          '</div>' +
        '</div>' +

        '<div class="tabs-bar" role="tablist" aria-label="Profile tabs">' +
          renderProfileTabBtn('listed', 'Listed', listed.length, listedTotal) +
          renderProfileTabBtn('sold', 'Sold', soldRaw.length, soldTotal) +
          renderProfileTabBtn('licensed', 'Licensed', licensed.length, licensedTotal) +
          renderProfileTabBtn('bought', 'Bought', bought.length, boughtTotal) +
        '</div>' +
        tabContent +
      '</div></section></div>';

    root.querySelectorAll('[data-profile-tab]').forEach(btn => btn.addEventListener('click', () => { state.profileTab = btn.getAttribute('data-profile-tab'); renderProfile(root, profileId); }));
    const ss = document.getElementById('sold-sort');
    if (ss) ss.addEventListener('change', e => { state.soldSort = e.target.value; renderProfile(root, profileId); });
    const sc = document.getElementById('sold-cat-filter');
    if (sc) sc.addEventListener('change', e => { state.soldCategoryFilter = e.target.value; renderProfile(root, profileId); });
    const rb = document.getElementById('profile-retry-verify-btn');
    if (rb) rb.addEventListener('click', () => retryVerificationForUser(profile, rb));
    bindSaveButtons(root);
  }

  function renderProfileTabBtn(key, label, count, totalVal) {
    const active = state.profileTab === key;
    return '<button type="button" role="tab" aria-selected="' + (active ? 'true' : 'false') + '" class="tab-btn ' + (active ? 'active' : '') + '" data-profile-tab="' + key + '">' +
      label + ' <span class="tab-count">' + count + '</span> <span class="text-sm text-muted" style="font-weight:500">(' + money(totalVal) + ')</span></button>';
  }

  /* ------------------------------------------------------------------------
     VIEW 8B: Top Inventors (#/top-inventors) with Podium
     ------------------------------------------------------------------------ */
  function renderTopInventors(root) {
    const inventors = state.users.filter(u => u.role === 'inventor');
    const countries = Array.from(new Set(inventors.map(i => i.country))).sort();

    let ranked = inventors.map(inv => {
      const sold = getUserSoldRecords(inv.id);
      const listed = getUserListedPatents(inv.id);
      return { user: inv, soldCount: sold.length, soldValue: sold.reduce((s, r) => s + r.price, 0), listedCount: listed.length, level: getLevelInfo(sold.length) };
    });

    if (state.topInventorsCountry) ranked = ranked.filter(r => r.user.country === state.topInventorsCountry);
    ranked.sort((a, b) => b.soldCount - a.soldCount || b.soldValue - a.soldValue || a.user.name.localeCompare(b.user.name));

    const showPodium = !state.topInventorsCountry && ranked.length >= 3;
    const podiumHtml = showPodium
      ? '<div class="podium-grid">' +
          ranked.slice(0, 3).map((r, i) => (
            '<article class="podium-card pos-' + (i + 1) + '">' +
              '<span class="badge ' + (i === 0 ? 'badge-gold' : i === 1 ? 'badge-silver' : 'badge-bronze') + '">#' + (i + 1) + ' · ' + r.level.name + '</span>' +
              '<div class="avatar-lg" style="width:66px;height:66px;font-size:1.35rem">' + esc(initials(r.user.name)) + '</div>' +
              '<h3 style="margin:0.15rem 0 0"><a href="#/profile/' + esc(r.user.id) + '">' + esc(r.user.name) + '</a></h3>' +
              '<div class="text-sm text-muted">' + ICONS.globe + ' ' + esc(r.user.country) + '</div>' +
              renderVerificationBadge(r.user.verificationStatus) +
              '<div style="font-size:1.8rem;font-weight:800;color:var(--navy-900);line-height:1.1;margin-top:0.25rem">' + r.soldCount + ' <span style="font-size:0.86rem;font-weight:600;color:var(--muted)">sold</span></div>' +
              '<div class="text-sm text-muted">Value: <strong>' + money(r.soldValue) + '</strong></div>' +
              '<a href="#/profile/' + esc(r.user.id) + '" class="btn btn-secondary btn-sm" style="margin-top:0.35rem">View Profile</a>' +
            '</article>'
          )).join('') +
        '</div>'
      : '';

    const listItems = showPodium ? ranked.slice(3) : ranked;
    const rankOffset = showPodium ? 3 : 0;

    root.innerHTML =
      '<div class="view-enter"><section class="page-section"><div class="container">' +
        '<div class="page-header">' +
          '<div><h1>Top Inventors</h1><p>Ranked by completed patents sold. Tiers: New (0), Bronze (1–4), Silver (5–9), Gold (10+).</p></div>' +
          '<div class="flex-gap">' +
            '<label for="top-country-filter" class="text-sm text-muted"><strong>Country:</strong></label>' +
            '<select id="top-country-filter" class="styled-select" style="padding:0.5rem 0.8rem">' +
              '<option value="">All countries</option>' +
              countries.map(c => '<option value="' + esc(c) + '"' + (state.topInventorsCountry === c ? ' selected' : '') + '>' + esc(c) + '</option>').join('') +
            '</select>' +
          '</div>' +
        '</div>' +

        podiumHtml +

        (ranked.length === 0
          ? '<div class="empty-state"><h3>No inventors found for that country</h3><button type="button" class="btn btn-primary" id="reset-country-btn">Show all countries</button></div>'
          : (listItems.length > 0
              ? (showPodium ? '<h2 class="mb-2" style="font-size:1.18rem">Full Rankings</h2>' : '') +
                '<div class="leaderboard-list">' +
                  listItems.map((r, i) => {
                    const idx = i + rankOffset;
                    return (
                      '<article class="leader-card">' +
                        '<div class="rank-badge ' + (idx < 3 ? 'rank-' + (idx + 1) : '') + '">#' + (idx + 1) + '</div>' +
                        '<div class="avatar-md">' + esc(initials(r.user.name)) + '</div>' +
                        '<div>' +
                          '<div class="flex-gap mb-1"><strong style="font-size:1.06rem"><a href="#/profile/' + esc(r.user.id) + '">' + esc(r.user.name) + '</a></strong>' +
                            '<span class="badge ' + r.level.css + '">' + r.level.name + '</span>' + renderVerificationBadge(r.user.verificationStatus) + '</div>' +
                          '<div class="text-sm text-muted">' + ICONS.globe + ' ' + esc(r.user.country) + ' · ' + r.listedCount + ' active · Sold value: <strong>' + money(r.soldValue) + '</strong></div>' +
                          '<div class="level-bar-bg" style="max-width:260px;height:7px"><div class="level-bar-fill" style="width:' + r.level.pct + '%"></div></div>' +
                        '</div>' +
                        '<div class="leader-stats" style="text-align:right">' +
                          '<div style="font-size:1.55rem;font-weight:800;color:var(--navy-900);line-height:1">' + r.soldCount + '</div>' +
                          '<div class="text-sm text-muted mb-1">patents sold</div>' +
                          '<a href="#/profile/' + esc(r.user.id) + '" class="btn btn-secondary btn-sm">Profile</a>' +
                        '</div>' +
                      '</article>'
                    );
                  }).join('') +
                '</div>'
              : '')) +
      '</div></section></div>';

    document.getElementById('top-country-filter').addEventListener('change', e => { state.topInventorsCountry = e.target.value; renderTopInventors(root); });
    const rb = document.getElementById('reset-country-btn');
    if (rb) rb.addEventListener('click', () => { state.topInventorsCountry = ''; renderTopInventors(root); });
  }

  /* ------------------------------------------------------------------------
     VIEW 9: Pricing & Interactive Fee Calculator (#/pricing)
     ------------------------------------------------------------------------ */
  function renderPricing(root) {
    const calc = state.pricingCalc;
    const feeInfo = calculateFees(calc.amount, calc.dealType, calc.isGreen);

    const renderPlanCard = plan => (
      '<article class="plan-card ' + (plan.featured ? 'featured' : '') + '">' +
        (plan.featured ? '<span class="badge badge-navy" style="align-self:flex-start">Most Popular</span>' : '') +
        '<h3 style="font-size:1.25rem;margin-bottom:0">' + esc(plan.name) + '</h3>' +
        '<div class="plan-price"><strong>' + esc(plan.price) + '</strong><span>' + esc(plan.period) + '</span></div>' +
        '<p class="text-sm text-muted mb-0">' + esc(plan.description) + '</p>' +
        '<ul class="plan-features">' + plan.features.map(ft => '<li>' + ICONS.check + '<span>' + esc(ft) + '</span></li>').join('') + '</ul>' +
        '<button type="button" class="btn ' + (plan.featured ? 'btn-primary' : 'btn-secondary') + ' btn-block" data-select-plan="' + esc(plan.price === '$0' ? 'Free' : plan.price + plan.period) + '">' + esc(plan.cta) + '</button>' +
      '</article>'
    );

    const outputHtml = info =>
      '<div class="fee-row"><span>Applied rate</span><strong>' + esc(info.label) + '</strong></div>' +
      '<div class="fee-row"><span>' + (calc.dealType === 'sale' ? 'Sale fee' : 'Annual royalty fee') + '</span><strong>' + moneyExact(info.feeAmount) + '</strong></div>' +
      (calc.dealType === 'license' ? '<div class="fee-row"><span>Total royalty over 2 years</span><strong>' + moneyExact(info.totalFeeOverTerm) + '</strong></div>' : '') +
      '<div class="fee-row total"><span>Green tech savings</span><span class="fee-discount-pill">' + (calc.isGreen ? '−' + moneyExact(info.savings) : '$0 (toggle green patent)') + '</span></div>';

    root.innerHTML =
      '<div class="view-enter"><section class="page-section"><div class="container">' +
        '<div class="page-header"><div><h1>Simple, Transparent Pricing</h1><p>Choose a plan that matches your portfolio. Green patents automatically receive <strong>50% off</strong> transaction fees.</p></div></div>' +

        '<h2 class="mb-2">Inventor Plans</h2>' +
        '<div class="pricing-grid">' + DATA.PRICING_PLANS.inventor.map(renderPlanCard).join('') + '</div>' +

        '<h2 class="mb-2">Buyer Plans</h2>' +
        '<div class="pricing-grid">' + DATA.PRICING_PLANS.buyer.map(renderPlanCard).join('') + '</div>' +

        '<div class="card mb-3">' +
          '<h2 class="mb-1">Transaction Fee Schedule</h2>' +
          '<p class="text-sm text-muted mb-2">Fees apply only when a sale or licence completes through escrow.</p>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th>Fee Type</th><th>Standard Patent</th><th>Green Patent (50% Off)</th><th>Duration</th></tr></thead><tbody>' +
            '<tr><td><strong>Patent Sale Fee</strong></td><td>5%</td><td><span class="badge badge-green">' + ICONS.leaf + ' 2.5%</span></td><td>One-time on transfer</td></tr>' +
            '<tr><td><strong>Licence Royalty Fee</strong></td><td>2%</td><td><span class="badge badge-green">' + ICONS.leaf + ' 1%</span></td><td>For 2 years</td></tr>' +
          '</tbody></table></div>' +
        '</div>' +

        '<div class="card">' +
          '<h2 class="mb-1">Live Fee Calculator</h2>' +
          '<p class="text-sm text-muted mb-2">Adjust the deal value and toggle green tech to see exact fees and savings instantly.</p>' +
          '<div class="form-grid">' +
            '<div class="form-field"><label for="calc-type">Transaction type</label><select id="calc-type"><option value="sale"' + (calc.dealType === 'sale' ? ' selected' : '') + '>Patent Sale (one-time)</option><option value="license"' + (calc.dealType === 'license' ? ' selected' : '') + '>Licence Royalty (2 years)</option></select></div>' +
            '<div class="form-field"><label for="calc-amount" id="calc-amount-label">' + (calc.dealType === 'sale' ? 'Sale price (USD)' : 'Annual licence revenue (USD)') + '</label>' +
              '<input type="number" id="calc-amount" min="0" step="1000" value="' + esc(calc.amount) + '" />' +
              '<input type="range" id="calc-slider" class="range-slider" min="5000" max="200000" step="5000" value="' + Math.min(200000, Math.max(5000, calc.amount)) + '" aria-label="Deal amount slider" /></div>' +
            '<div class="form-field full"><label class="checkbox-label"><input type="checkbox" id="calc-green"' + (calc.isGreen ? ' checked' : '') + ' /><span>' + ICONS.leaf + ' Verified green patent (halve fees)</span></label></div>' +
          '</div>' +
          '<div class="fee-breakdown" id="calc-output" style="margin-bottom:0">' + outputHtml(feeInfo) + '</div>' +
        '</div>' +
      '</div></section></div>';

    root.querySelectorAll('[data-select-plan]').forEach(btn => {
      btn.addEventListener('click', () => {
        const planName = btn.getAttribute('data-select-plan');
        const user = getCurrentUser();
        if (!user) { showToast('Sign in or create an account to select the ' + planName + ' plan.', 'info'); navigate('#/register'); return; }
        user.plan = planName; saveState();
        showToast('Plan updated to ' + planName + ' (no charge in browser edition).', 'success');
        syncHeader('pricing');
      });
    });

    const amountIn = document.getElementById('calc-amount');
    const sliderIn = document.getElementById('calc-slider');
    const updateCalc = () => {
      calc.dealType = document.getElementById('calc-type').value;
      calc.amount = Math.max(0, Number(amountIn.value) || 0);
      calc.isGreen = document.getElementById('calc-green').checked;
      document.getElementById('calc-amount-label').textContent = calc.dealType === 'sale' ? 'Sale price (USD)' : 'Annual licence revenue (USD)';
      document.getElementById('calc-output').innerHTML = outputHtml(calculateFees(calc.amount, calc.dealType, calc.isGreen));
    };
    amountIn.addEventListener('input', () => { sliderIn.value = Math.min(200000, Math.max(5000, Number(amountIn.value) || 5000)); updateCalc(); });
    sliderIn.addEventListener('input', () => { amountIn.value = sliderIn.value; updateCalc(); });
    document.getElementById('calc-type').addEventListener('change', updateCalc);
    document.getElementById('calc-green').addEventListener('change', updateCalc);
  }

  /* ------------------------------------------------------------------------
     Hash Router & Boot
     ------------------------------------------------------------------------ */
  function navigate(hash) {
    if (window.location.hash === hash) renderCurrentRoute();
    else window.location.hash = hash;
  }

  function renderCurrentRoute() {
    const raw = window.location.hash || '#/';
    const clean = raw.startsWith('#') ? raw.slice(1) : raw;
    const [pathPart, queryPart] = clean.split('?');
    const path = pathPart || '/';
    const params = new URLSearchParams(queryPart || '');
    const root = document.getElementById('app-root');

    const mNav = document.getElementById('mobile-nav');
    const mBtn = document.getElementById('mobile-menu-btn');
    if (mNav && !mNav.hidden) { mNav.hidden = true; if (mBtn) mBtn.setAttribute('aria-expanded', 'false'); }

    let routeName = 'home';
    if (path === '/' || path === '') { routeName = 'home'; renderHome(root); }
    else if (path === '/browse') { routeName = 'browse'; renderBrowse(root, params); }
    else if (path.startsWith('/patent/')) { routeName = 'browse'; renderPatentDetail(root, decodeURIComponent(path.slice('/patent/'.length))); }
    else if (path === '/auth' || path === '/login') { routeName = 'auth'; renderAuth(root); }
    else if (path === '/register') { routeName = 'register'; renderRegister(root); }
    else if (path === '/inventor') { routeName = 'inventor'; renderInventorDashboard(root); }
    else if (path === '/buyer') { routeName = 'buyer'; renderBuyerDashboard(root); }
    else if (path.startsWith('/deal/')) { routeName = 'deal'; renderDealRoom(root, decodeURIComponent(path.slice('/deal/'.length))); }
    else if (path.startsWith('/profile/')) {
      routeName = 'profile';
      const targetId = decodeURIComponent(path.slice('/profile/'.length));
      if (state.lastProfileId !== targetId) { state.profileTab = 'listed'; state.soldCategoryFilter = ''; state.lastProfileId = targetId; }
      renderProfile(root, targetId);
    }
    else if (path === '/top-inventors') { routeName = 'top-inventors'; renderTopInventors(root); }
    else if (path === '/pricing') { routeName = 'pricing'; renderPricing(root); }
    else { routeName = 'home'; renderHome(root); }

    syncHeader(routeName);
    if (path !== lastPath) {
      lastPath = path;
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  function init() {
    const currentRouteName = () => {
      const p = (window.location.hash || '#/').slice(1).split('?')[0];
      if (p.startsWith('/browse') || p.startsWith('/patent')) return 'browse';
      if (p.startsWith('/top-inventors')) return 'top-inventors';
      if (p.startsWith('/pricing')) return 'pricing';
      if (p.startsWith('/inventor')) return 'inventor';
      if (p.startsWith('/buyer')) return 'buyer';
      return 'home';
    };

    const failToggle = document.getElementById('simulate-failure-toggle');
    failToggle.addEventListener('change', e => {
      state.simulateFailure = Boolean(e.target.checked);
      syncHeader(currentRouteName());
      showToast(state.simulateFailure ? 'Simulate failure ON — actions will return errors for testing.' : 'Simulate failure OFF.', state.simulateFailure ? 'warning' : 'success');
    });

    const simDisableBtn = document.getElementById('sim-disable-btn');
    if (simDisableBtn) {
      simDisableBtn.addEventListener('click', () => {
        state.simulateFailure = false;
        syncHeader(currentRouteName());
        showToast('Simulate failure turned off.', 'success');
      });
    }

    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileNav = document.getElementById('mobile-nav');
    mobileBtn.addEventListener('click', () => {
      const open = mobileNav.hidden;
      mobileNav.hidden = !open;
      mobileBtn.setAttribute('aria-expanded', String(open));
    });

    document.getElementById('reset-demo-btn').addEventListener('click', () => confirmAction({
      title: 'Reset sample data?',
      message: 'This restores the original 10 patents, sample inventors, buyer account, requests, and active deal.',
      confirmLabel: 'Reset Data',
      danger: true,
      onConfirm() {
        try { window.localStorage.removeItem(STORAGE_KEY); } catch (_) {}
        state = createInitialState();
        showToast('Sample data restored.', 'success');
        navigate('#/');
      }
    }));

    document.getElementById('modal-close-btn').addEventListener('click', closeModal);
    document.getElementById('modal-backdrop').addEventListener('click', e => { if (e.target.id === 'modal-backdrop') closeModal(); });
    document.addEventListener('click', () => {
      const dd = document.getElementById('user-dropdown');
      const trig = document.getElementById('user-menu-trigger');
      if (dd && !dd.hidden) { dd.hidden = true; if (trig) trig.setAttribute('aria-expanded', 'false'); }
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        const backdrop = document.getElementById('modal-backdrop');
        if (backdrop && !backdrop.hidden) closeModal();
        const dd = document.getElementById('user-dropdown');
        if (dd && !dd.hidden) dd.hidden = true;
      }
    });

    window.addEventListener('hashchange', renderCurrentRoute);
    renderCurrentRoute();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

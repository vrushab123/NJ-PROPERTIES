/* ========================================
   NJ PROPERTIES — MAIN JAVASCRIPT
   ======================================== */

(function () {
  'use strict';

  /* ---- SVG Icon Helper ---- */
  const icons = {
    chevronLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>`,
    chevronRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`,
    chevronDown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`,
    mapPin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
    bed: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4v16M2 8h20v12H2M22 8V4M6 8v4M18 8a2 2 0 100-4 2 2 0 000 4z"/></svg>`,
    ruler: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 6L7 20m0 0H3v-4L7 20zM21 6H17l4 0V2l-4 4z"/><line x1="11" y1="16" x2="13" y2="14"/><line x1="15" y1="12" x2="17" y2="10"/></svg>`,
    arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.67 19.79 19.79 0 016.11 2a2 2 0 012 .56l2.72 2.72a2 2 0 01.44 2.18L9.91 9.91a16 16 0 006.29 6.29l2.45-1.37a2 2 0 012.18.44l2.72 2.72a2 2 0 01.56 2.01z"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
    building: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="18"/><path d="M9 3v18M15 3v18M2 9h20M2 15h20"/></svg>`,
    villa: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 22V9l10-7 10 7v13H2z"/><rect x="8" y="14" width="8" height="8"/><path d="M8 14v-2a4 4 0 018 0v2"/></svg>`,
    house: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    plot: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="1"/><path d="M9 3v18M3 9h18M3 15h18"/></svg>`,
    shop: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2H20l2 6H2L4 2z"/><path d="M2 8v14h20V8"/><rect x="8" y="14" width="8" height="8"/></svg>`,
    showroom: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="16"/><path d="M2 6l3-4h14l3 4"/><line x1="2" y1="12" x2="22" y2="12"/></svg>`,
    office: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="2" width="18" height="20"/><path d="M9 2v20M3 7h6M3 12h6M3 17h6M15 7h3M15 12h3M15 17h3"/></svg>`,
    calculator: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="10" x2="10" y2="10"/><line x1="14" y1="10" x2="16" y2="10"/><line x1="8" y1="14" x2="10" y2="14"/><line x1="14" y1="14" x2="16" y2="14"/><line x1="8" y1="18" x2="10" y2="18"/><line x1="14" y1="18" x2="16" y2="18"/></svg>`,
    percent: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>`,
    document: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>`,
    facebook: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
    twitter: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>`,
    youtube: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.96A29 29 0 0023 12a29 29 0 00-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/></svg>`,
    tag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>`,
  };

  /* ---- City Data ---- */
  const cities = ['Mumbai', 'Pune', 'Delhi', 'Bengaluru', 'Hyderabad', 'Chennai', 'Ahmedabad', 'Kolkata'];
  let currentCity = 'Mumbai';

  /* ---- Property Data ---- */
  const resaleProperties = [
    { id: 1, location: 'Bolinj, Virar West', config: '2 BHK Apartment', type: 'for-sale', bhk: 2, area: '985 sq.ft', price: '₹48.5 L', time: '3 Hours ago', verified: true },
    { id: 2, location: 'Orlem, Malad West', config: '3 BHK Apartment', type: 'for-sale', bhk: 3, area: '1,250 sq.ft', price: '₹1.85 Cr', time: '7 Hours ago', verified: true },
    { id: 3, location: 'Andheri West', config: '2 BHK Apartment', type: 'for-sale', bhk: 2, area: '870 sq.ft', price: '₹1.45 Cr', time: '12 Hours ago', verified: false, isMap: true },
    { id: 4, location: 'Bandra West', config: '4 BHK Apartment', type: 'for-sale', bhk: 4, area: '2,100 sq.ft', price: '₹4.45 Cr', time: '1 Day ago', verified: true },
    { id: 5, location: 'Powai', config: '2 BHK Apartment', type: 'for-sale', bhk: 2, area: '1,050 sq.ft', price: '₹1.25 Cr', time: '2 Days ago', verified: true },
  ];

  const trendingProperties = [
    { id: 6, location: 'Thane West', config: '2 BHK Apartment', type: 'for-sale', bhk: 2, area: '910 sq.ft', price: '₹82.5 L', time: '8/2/2026', verified: true, trending: true },
    { id: 7, location: 'Kandivali East', config: '1 BHK Apartment', type: 'for-rent', bhk: 1, area: '560 sq.ft', price: '₹28,000/mo', time: '7/2/2026', verified: false },
    { id: 8, location: 'Goregaon West', config: '3 BHK Apartment', type: 'for-sale', bhk: 3, area: '1,480 sq.ft', price: '₹2.1 Cr', time: '5/2/2026', verified: true, trending: true },
    { id: 9, location: 'Navi Mumbai', config: '2 BHK Apartment', type: 'for-sale', bhk: 2, area: '1,020 sq.ft', price: '₹75 L', time: '4/2/2026', verified: true },
    { id: 10, location: 'Mira Road', config: '1 RK Studio', type: 'for-sale', bhk: 1, area: '420 sq.ft', price: '₹32 L', time: '3/2/2026', verified: false },
  ];

  const localities = [
    { name: 'Thane West', rate: '₹2.31 Cr', listings: '4,277' },
    { name: 'Andheri', rate: '₹1.95 Cr', listings: '3,840' },
    { name: 'Bandra', rate: '₹4.8 Cr', listings: '1,920' },
    { name: 'Powai', rate: '₹1.68 Cr', listings: '2,556' },
    { name: 'Kandivali', rate: '₹1.12 Cr', listings: '5,112' },
    { name: 'Navi Mumbai', rate: '₹89 L', listings: '6,430' },
    { name: 'Mira Road', rate: '₹72 L', listings: '3,280' },
    { name: 'Malad', rate: '₹1.25 Cr', listings: '2,890' },
  ];

  const propTypes = [
    { name: 'Apartment', count: '30,282+', icon: 'building' },
    { name: 'Villa', count: '2,840+', icon: 'villa' },
    { name: 'Independent House', count: '5,190+', icon: 'house' },
    { name: 'Plot / Land', count: '8,640+', icon: 'plot' },
    { name: 'Shop', count: '4,320+', icon: 'shop' },
    { name: 'Showroom', count: '1,280+', icon: 'showroom' },
    { name: 'Office', count: '3,950+', icon: 'office' },
  ];

  const developers = [
    'Godrej Properties', 'Lodha Group', 'Hiranandani', 'Oberoi Realty',
    'Rustomjee', 'Mahindra Lifespaces', 'Shapoorji Pallonji', 'Kalpataru',
    'Piramal Realty', 'L&T Realty', 'Prestige Group', 'Brigade Group',
  ];

  const tools = [
    { icon: 'ruler', name: 'Area Converter', desc: 'Convert sq.ft, sq.m, acres, hectares instantly.' },
    { icon: 'calculator', name: 'EMI Calculator', desc: 'Calculate your monthly home loan EMI with ease.' },
    { icon: 'percent', name: 'Stamp Duty Calculator', desc: 'Estimate stamp duty & registration charges for Maharashtra.' },
    { icon: 'document', name: 'Legal Checklist', desc: 'Checklist of documents required for property purchase.' },
  ];

  /* ---- Build Property Card HTML ---- */
  function buildPropertyCard(prop) {
    const typeBadge = prop.type === 'for-sale'
      ? `<span class="prop-badge for-sale">For Sale</span>`
      : `<span class="prop-badge for-rent">For Rent</span>`;
    const verifiedBadge = prop.verified ? `<span class="prop-badge verified">✓ Verified</span>` : '';
    const trendingBadge = prop.trending ? `<span class="prop-badge trending">Trending</span>` : '';

    const imgContent = prop.isMap
      ? `<div class="map-placeholder">
           <div class="map-grid"></div>
           <div class="map-pins">
             <div class="map-pin-cluster" style="position:relative;width:80px;height:80px;">
               <div class="map-pin" style="top:20px;left:25px;"></div>
               <div class="map-pin" style="top:45px;left:50px;width:8px;height:8px;opacity:0.6;"></div>
               <div class="map-pin" style="top:55px;left:15px;width:6px;height:6px;opacity:0.4;"></div>
             </div>
           </div>
         </div>`
      : `<div class="property-img-placeholder">
           ${icons.building}
           <span>Image Expected Shortly</span>
         </div>`;

    return `
      <div class="property-card">
        <div class="property-img">
          ${imgContent}
          <div class="prop-tag">
            ${typeBadge}
            ${verifiedBadge}
            ${trendingBadge}
          </div>
        </div>
        <div class="property-body">
          <div>
            <div class="property-location">${icons.mapPin} ${prop.location}</div>
            <div class="property-config">${prop.config}</div>
          </div>
          <div class="property-meta">
            <div class="property-meta-item">${icons.bed} ${prop.bhk} BHK</div>
            <div class="property-meta-item">${icons.ruler} ${prop.area}</div>
          </div>
          <div class="property-price-row">
            <div>
              <div class="property-price-label">Quoted Price</div>
              <div class="property-price">${prop.price}</div>
            </div>
            <div class="property-timestamp">${prop.time}</div>
          </div>
          <button class="property-enquire" onclick="handleEnquire(${prop.id})">
            Enquire Now
            <span class="enquire-icon">${icons.arrowRight}</span>
          </button>
        </div>
      </div>`;
  }

  /* ---- Build Locality Card ---- */
  function buildLocalityCard(loc) {
    return `
      <div class="locality-card">
        <div class="locality-map">
          <div class="locality-map-bg"></div>
          <div class="locality-map-pin">
            ${icons.mapPin}
            <span>${loc.name}</span>
          </div>
        </div>
        <div class="locality-body">
          <div class="locality-name">${loc.name}</div>
          <div class="locality-rate-label">Avg. Price</div>
          <div class="locality-rate">${loc.rate}</div>
          <div class="locality-listings">
            ${icons.home} ${loc.listings} Listings
          </div>
        </div>
      </div>`;
  }

  /* ---- Build Property Type Card ---- */
  function buildPropTypeCard(pt) {
    return `
      <div class="prop-type-card">
        <div class="prop-type-icon">${icons[pt.icon] || icons.building}</div>
        <div class="prop-type-count">${pt.count}</div>
        <div class="prop-type-name">${pt.name}</div>
      </div>`;
  }

  /* ---- Build Developer Card ---- */
  function buildDeveloperCard(name) {
    return `
      <div class="developer-card">
        <div class="developer-logo">${name}</div>
      </div>`;
  }

  /* ---- Build Tool Card ---- */
  function buildToolCard(tool) {
    return `
      <div class="tool-card">
        <div class="tool-icon-badge">${icons[tool.icon] || icons.ruler}</div>
        <div class="tool-name">${tool.name}</div>
        <div class="tool-desc">${tool.desc}</div>
        <button class="btn-primary" style="width:fit-content">
          Open Tool
          <span class="btn-icon">${icons.arrowRight}</span>
        </button>
      </div>`;
  }

  /* ---- Carousel Setup ---- */
  function setupCarousel(trackId, prevBtnId, nextBtnId, step = 300) {
    const track = document.getElementById(trackId);
    const prev = document.getElementById(prevBtnId);
    const next = document.getElementById(nextBtnId);
    if (!track || !prev || !next) return;
    prev.addEventListener('click', () => track.scrollBy({ left: -step, behavior: 'smooth' }));
    next.addEventListener('click', () => track.scrollBy({ left: step, behavior: 'smooth' }));
  }

  /* ---- City Switcher ---- */
  function initCitySwitcher() {
    const selector = document.getElementById('city-selector');
    const dropdown = document.getElementById('city-dropdown');
    const cityLabel = document.getElementById('city-label');

    if (!selector || !dropdown) return;

    const opts = cities.map(c =>
      `<div class="city-option${c === currentCity ? ' active' : ''}" data-city="${c}">${c}</div>`
    ).join('');
    dropdown.innerHTML = opts;

    selector.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('open');
    });
    document.addEventListener('click', () => dropdown.classList.remove('open'));
    dropdown.addEventListener('click', (e) => {
      const opt = e.target.closest('.city-option');
      if (!opt) return;
      currentCity = opt.dataset.city;
      cityLabel.textContent = currentCity;
      dropdown.querySelectorAll('.city-option').forEach(o => o.classList.toggle('active', o.dataset.city === currentCity));
      dropdown.classList.remove('open');
      updateCityText();
    });
  }

  function updateCityText() {
    document.querySelectorAll('[data-city-name]').forEach(el => {
      el.textContent = currentCity.toUpperCase();
    });
    document.querySelectorAll('[data-city-name-normal]').forEach(el => {
      el.textContent = currentCity;
    });
  }

  /* ---- Hamburger Menu ---- */
  function initHamburger() {
    const btn = document.getElementById('hamburger');
    const nav = document.getElementById('mobile-nav');
    if (!btn || !nav) return;
    btn.addEventListener('click', () => {
      nav.classList.toggle('open');
      document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
    });
  }

  /* ---- Hero Tab ---- */
  function initHeroTabs() {
    document.querySelectorAll('.hero-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.hero-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
      });
    });
  }

  /* ---- Config Pills ---- */
  function initConfigPills() {
    document.querySelectorAll('.config-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('.config-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
      });
    });
  }

  /* ---- Footer Accordion ---- */
  function initAccordion() {
    document.querySelectorAll('.accordion-header').forEach(header => {
      header.addEventListener('click', () => {
        const body = header.nextElementSibling;
        const icon = header.querySelector('.accordion-icon');
        body.classList.toggle('open');
        icon.classList.toggle('open');
      });
    });
  }

  /* ---- Scroll Reveal ---- */
  function initScrollReveal() {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
  }

  /* ---- Sticky Header Shadow ---- */
  function initHeaderScroll() {
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        header.style.boxShadow = '0 2px 24px rgba(0,0,0,0.1)';
      } else {
        header.style.boxShadow = '0 1px 12px rgba(0,0,0,0.05)';
      }
    });
  }

  /* ---- Enquire Handler ---- */
  window.handleEnquire = function (id) {
    const modal = document.getElementById('enquire-modal');
    if (modal) {
      modal.classList.add('open');
      document.getElementById('modal-prop-id').textContent = 'Property #' + id;
    }
  };

  window.closeModal = function () {
    const modal = document.getElementById('enquire-modal');
    if (modal) modal.classList.remove('open');
  };

  /* ---- EMI Calculator Tool ---- */
  window.openEMICalc = function () {
    const modal = document.getElementById('emi-modal');
    if (modal) modal.classList.add('open');
  };
  window.closeEMIModal = function () {
    const modal = document.getElementById('emi-modal');
    if (modal) modal.classList.remove('open');
  };
  window.calcEMI = function () {
    const P = parseFloat(document.getElementById('emi-principal').value) * 100000;
    const r = parseFloat(document.getElementById('emi-rate').value) / 100 / 12;
    const n = parseFloat(document.getElementById('emi-tenure').value) * 12;
    if (!P || !r || !n) return;
    const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const total = emi * n;
    const interest = total - P;
    document.getElementById('emi-result').innerHTML = `
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:12px">
        <div style="text-align:center;padding:14px;background:var(--nj-light-gray);border-radius:12px">
          <div style="font-size:11px;color:var(--nj-gray);margin-bottom:4px">Monthly EMI</div>
          <div style="font-family:var(--font-serif);font-size:18px;font-weight:700;color:var(--nj-gold)">₹${Math.round(emi).toLocaleString('en-IN')}</div>
        </div>
        <div style="text-align:center;padding:14px;background:var(--nj-light-gray);border-radius:12px">
          <div style="font-size:11px;color:var(--nj-gray);margin-bottom:4px">Total Interest</div>
          <div style="font-family:var(--font-serif);font-size:18px;font-weight:700;color:var(--nj-black)">₹${Math.round(interest).toLocaleString('en-IN')}</div>
        </div>
        <div style="text-align:center;padding:14px;background:var(--nj-light-gray);border-radius:12px">
          <div style="font-size:11px;color:var(--nj-gray);margin-bottom:4px">Total Amount</div>
          <div style="font-family:var(--font-serif);font-size:18px;font-weight:700;color:var(--nj-black)">₹${Math.round(total).toLocaleString('en-IN')}</div>
        </div>
      </div>`;
  };

  /* ---- Area Converter ---- */
  window.convertArea = function () {
    const val = parseFloat(document.getElementById('area-val').value);
    const from = document.getElementById('area-from').value;
    const to = document.getElementById('area-to').value;
    const toSqFt = { sqft: 1, sqm: 10.7639, acre: 43560, hectare: 107639, gaj: 9 };
    if (!val || !toSqFt[from] || !toSqFt[to]) return;
    const result = (val * toSqFt[from]) / toSqFt[to];
    document.getElementById('area-result').textContent = `${val} ${from} = ${result.toFixed(4)} ${to}`;
  };

  /* ---- INIT ---- */
  document.addEventListener('DOMContentLoaded', () => {
    // Populate carousels
    const resaleTrack = document.getElementById('resale-track');
    if (resaleTrack) resaleTrack.innerHTML = resaleProperties.map(buildPropertyCard).join('');

    const trendingTrack = document.getElementById('trending-track');
    if (trendingTrack) trendingTrack.innerHTML = trendingProperties.map(buildPropertyCard).join('');

    const localitiesTrack = document.getElementById('localities-track');
    if (localitiesTrack) localitiesTrack.innerHTML = localities.map(buildLocalityCard).join('');

    const developerTrack = document.getElementById('developer-track');
    if (developerTrack) developerTrack.innerHTML = developers.map(buildDeveloperCard).join('');

    const propTypeGrid = document.getElementById('prop-type-grid');
    if (propTypeGrid) propTypeGrid.innerHTML = propTypes.map(buildPropTypeCard).join('');

    const toolsGrid = document.getElementById('tools-grid');
    if (toolsGrid) toolsGrid.innerHTML = tools.map(buildToolCard).join('');

    // Setup carousels
    setupCarousel('resale-track', 'resale-prev', 'resale-next', 306);
    setupCarousel('trending-track', 'trending-prev', 'trending-next', 306);
    setupCarousel('localities-track', 'localities-prev', 'localities-next', 240);
    setupCarousel('developer-track', 'developer-prev', 'developer-next', 190);

    // Init interactive features
    initCitySwitcher();
    initHamburger();
    initHeroTabs();
    initConfigPills();
    initAccordion();
    initScrollReveal();
    initHeaderScroll();
  });

})();

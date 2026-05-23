/* ============================================
   NUOVA VITA – icons.js
   Librería de íconos SVG (reemplaza emojis)
   Uso: Icons.product['peanut']  → string SVG
        Icons.get('peanut')      → string SVG (alias)
   ============================================ */

const Icons = (() => {

  /* ── SVG WRAPPER HELPER ────────────────── */
  const svg = (content, vb = '0 0 24 24') =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${content}</svg>`;

  /* ── ÍCONOS DE PRODUCTO ─────────────────
     Cada fruto / sabor representado con trazos
     geométricos que evocan el ingrediente.
  ─────────────────────────────────────────── */
  const product = {
    peanut: svg(
      `<ellipse cx="9" cy="12" rx="5" ry="7"/>
       <ellipse cx="15" cy="12" rx="5" ry="7"/>
       <path d="M14 12c0 0-2-3-2-5s1-4 3-4" opacity=".4"/>
       <line x1="9" y1="5" x2="15" y2="5"/>`
    ),
    'peanut-crunchy': svg(
      `<ellipse cx="9" cy="12" rx="5" ry="7"/>
       <ellipse cx="15" cy="12" rx="5" ry="7"/>
       <line x1="9" y1="5" x2="15" y2="5"/>
       <circle cx="7.5" cy="11" r="1" fill="currentColor" stroke="none"/>
       <circle cx="11" cy="14" r="1" fill="currentColor" stroke="none"/>
       <circle cx="14.5" cy="10" r="1" fill="currentColor" stroke="none"/>`
    ),
    almond: svg(
      `<path d="M12 3c3.5 2 6 5.5 6 9a6 6 0 0 1-12 0c0-3.5 2.5-7 6-9z"/>`
    ),
    cashew: svg(
      `<path d="M5 14c0-4 2-8 5-10 1 3 4 5 6 8a6 6 0 0 1-11 2z"/>`
    ),
    pistachio: svg(
      `<path d="M12 4c2 0 4 1.5 5 4a5 5 0 0 1-10 0c1-2.5 3-4 5-4z"/>
       <path d="M12 9v11M9 20h6" stroke-width="1.4"/>`
    ),
    macadamia: svg(
      `<circle cx="12" cy="12" r="7"/>
       <circle cx="12" cy="12" r="3.5"/>
       <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/>`
    ),
    caramel: svg(
      `<path d="M6 8h12l-1.5 10H7.5z"/>
       <path d="M9 8c0-2 1.3-4 3-4s3 2 3 4"/>
       <path d="M9 13c1 1.5 5 1.5 6 0" stroke-width="1.2"/>`
    ),
    coconut: svg(
      `<circle cx="12" cy="13" r="7"/>
       <path d="M8 6c0-3 2-5 4-5 0 3-2 5-4 5z"/>
       <path d="M9 9l3 4M15 9l-3 4" stroke-width="1.2"/>`
    ),
    'dark-choc': svg(
      `<rect x="4" y="6" width="16" height="12" rx="2"/>
       <line x1="4" y1="10" x2="20" y2="10"/>
       <line x1="4" y1="14" x2="20" y2="14"/>
       <line x1="10" y1="6" x2="10" y2="18"/>
       <line x1="16" y1="6" x2="16" y2="18"/>`
    ),
    'white-choc': svg(
      `<rect x="4" y="6" width="16" height="12" rx="2"/>
       <line x1="4" y1="10" x2="20" y2="10"/>
       <line x1="4" y1="14" x2="20" y2="14"/>
       <line x1="10" y1="6" x2="10" y2="18"/>
       <line x1="16" y1="6" x2="16" y2="18"/>
       <circle cx="7" cy="8" r="0.8" fill="currentColor" stroke="none" opacity=".5"/>
       <circle cx="13" cy="8" r="0.8" fill="currentColor" stroke="none" opacity=".5"/>`
    ),
    cinnamon: svg(
      `<path d="M5 20c3-8 9-14 14-16"/>
       <path d="M5 20c8-3 14-9 16-14"/>
       <circle cx="12" cy="12" r="2"/>`
    ),
    'almond-caramel': svg(
      `<path d="M12 4c2 0 4 1.5 5 4a5 5 0 0 1-10 0c1-2.5 3-4 5-4z"/>
       <path d="M8 14h8l-1 6H9z"/>`
    ),
    tropical: svg(
      `<path d="M12 21V9M12 9C10 5 6 4 4 6c3 0 5 2 8 3zM12 9c2-4 6-5 8-3-3 0-5 2-8 3z"/>
       <circle cx="12" cy="21" r="2"/>`
    ),
    coffee: svg(
      `<path d="M5 8h11v9a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V8z"/>
       <path d="M16 9h2a2 2 0 0 1 0 4h-2"/>
       <path d="M8 4c0 0 .5 2-.5 3M12 4c0 0 .5 2-.5 3" stroke-width="1.3"/>`
    ),
    vanilla: svg(
      `<path d="M5 8h11v9a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V8z"/>
       <path d="M16 9h2a2 2 0 0 1 0 4h-2"/>
       <path d="M10 2c0 0 0 3 2 4 2-1 2-4 2-4" stroke-width="1.3"/>`
    ),
    mocha: svg(
      `<path d="M5 8h11v9a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V8z"/>
       <path d="M16 9h2a2 2 0 0 1 0 4h-2"/>
       <path d="M8 4c0 0 .5 2-.5 3M12 4c0 0 .5 2-.5 3" stroke-width="1.3"/>
       <path d="M9 13h5" stroke-width="1.5"/>`
    ),
    institutional: svg(
      `<rect x="3" y="10" width="18" height="11" rx="1"/>
       <path d="M9 10V7a3 3 0 0 1 6 0v3"/>
       <line x1="12" y1="14" x2="12" y2="17"/>
       <circle cx="12" cy="15" r="1.2" fill="currentColor" stroke="none"/>`
    ),
    'institutional-choc': svg(
      `<rect x="3" y="10" width="18" height="11" rx="1"/>
       <path d="M9 10V7a3 3 0 0 1 6 0v3"/>
       <rect x="9" y="13" width="6" height="4" rx="1" fill="currentColor" stroke="none" opacity=".3"/>
       <line x1="12" y1="13" x2="12" y2="17"/>
       <line x1="9" y1="15" x2="15" y2="15"/>`
    ),
  };

  /* ── ÍCONOS DE BENEFICIOS ───────────────── */
  const benefit = {
    energy: svg(
      `<path d="M13 2L4 14h7l-1 8 9-12h-7z" fill="currentColor" stroke="none" opacity=".15"/>
       <path d="M13 2L4 14h7l-1 8 9-12h-7z"/>`
    ),
    nosugar: svg(
      `<circle cx="12" cy="12" r="8"/>
       <line x1="5.6" y1="5.6" x2="18.4" y2="18.4"/>
       <path d="M10 9h4M12 7v4" stroke-width="1.8"/>`
    ),
    family: svg(
      `<circle cx="9" cy="6" r="3"/>
       <circle cx="15" cy="6" r="3"/>
       <path d="M3 20c0-4 2.7-7 6-7M21 20c0-4-2.7-7-6-7M9 13c0 4-1 7 3 7s3-3 3-7"/>`
    ),
    clean: svg(
      `<path d="M9 12l2 2 4-4"/>
       <path d="M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0z"/>`
    ),
    vegan: svg(
      `<path d="M12 21C7 17 3 12 3 8a9 9 0 0 1 18 0c0 4-4 9-9 13z"/>
       <path d="M12 8v6M9 11l3-3 3 3" stroke-width="1.3"/>`
    ),
    certified: svg(
      `<path d="M12 2l2.8 5.7 6.2.9-4.5 4.4 1.1 6.3L12 16.6l-5.6 2.7 1.1-6.3L3 8.6l6.2-.9z"/>
       <path d="M9 12l2 2 4-4" stroke-width="1.8"/>`
    ),
  };

  /* ── ÍCONOS DE ALMACENAMIENTO ──────────── */
  const storage = {
    temp: svg(
      `<path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/>`
    ),
    jar: svg(
      `<path d="M8 6h8l1 3H7z"/>
       <rect x="6" y="9" width="12" height="12" rx="2"/>
       <path d="M9 14h6M9 17h4" stroke-width="1.3"/>`
    ),
    clock: svg(
      `<circle cx="12" cy="12" r="9"/>
       <polyline points="12 7 12 12 16 14"/>`
    ),
  };

  /* ── ÍCONOS DE USOS ─────────────────────── */
  const use = {
    pancake: svg(
      `<ellipse cx="12" cy="15" rx="8" ry="3"/>
       <ellipse cx="12" cy="11" rx="7" ry="2.5"/>
       <ellipse cx="12" cy="7.5" rx="6" ry="2"/>
       <path d="M6 18c1.5 2 9.5 2 12 0" stroke-width="1.2"/>`
    ),
    fruit: svg(
      `<path d="M12 2C8 2 5 5 5 9c0 5 7 13 7 13s7-8 7-13c0-4-3-7-7-7z"/>
       <circle cx="12" cy="9" r="2.5" fill="currentColor" stroke="none" opacity=".2"/>
       <circle cx="12" cy="9" r="2.5"/>`
    ),
    toast: svg(
      `<rect x="4" y="8" width="16" height="12" rx="2"/>
       <path d="M4 8c0-3 3-5 8-5s8 2 8 5"/>
       <line x1="8" y1="14" x2="16" y2="14" stroke-width="1.3"/>`
    ),
    cookie: svg(
      `<circle cx="12" cy="12" r="8"/>
       <circle cx="9" cy="10" r="1.2" fill="currentColor" stroke="none"/>
       <circle cx="14" cy="9" r="1" fill="currentColor" stroke="none"/>
       <circle cx="10" cy="14" r="1" fill="currentColor" stroke="none"/>
       <circle cx="14.5" cy="13.5" r="1.2" fill="currentColor" stroke="none"/>`
    ),
    smoothie: svg(
      `<path d="M8 2h8l-1 6h-6z"/>
       <path d="M7 8l1 13h8l1-13"/>
       <path d="M10 14h4" stroke-width="1.3"/>`
    ),
    icecream: svg(
      `<path d="M12 22V12"/>
       <path d="M8 12a4 4 0 0 1 8 0"/>
       <circle cx="12" cy="8" r="4"/>`
    ),
  };

  /* ── ÍCONOS DE POLÍTICA ─────────────────── */
  const policy = {
    chat: svg(
      `<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>`
    ),
    truck: svg(
      `<rect x="1" y="3" width="15" height="13" rx="1"/>
       <path d="M16 8h5l2 5v4h-7V8z"/>
       <circle cx="5.5" cy="18.5" r="2.5"/>
       <circle cx="18.5" cy="18.5" r="2.5"/>`
    ),
    support: svg(
      `<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
       <circle cx="9" cy="7" r="4"/>
       <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
       <path d="M16 3.13a4 4 0 0 1 0 7.75"/>`
    ),
    handshake: svg(
      `<path d="M9 12l-3 3 5 5 9-9-5-5-3 3"/>
       <path d="M7 15l-4 4M17 5l2-2"/>
       <path d="M3 9l3 3" stroke-width="1.2"/>`
    ),
  };

  /* ── ÍCONOS DE CONTACTO ─────────────────── */
  const contact = {
    instagram: svg(
      `<rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
       <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
       <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>`
    ),
    email: svg(
      `<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
       <polyline points="22,6 12,13 2,6"/>`
    ),
    phone: svg(
      `<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.72 12a19.79 19.79 0 0 1-3-8.59A2 2 0 0 1 3.82 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>`
    ),
  };

  /* ── ÍCONOS DE BADGES ───────────────────── */
  const badge = {
    glutenfree: svg(
      `<circle cx="12" cy="12" r="9"/>
       <path d="M9 12l2 2 4-4"/>`,
      '0 0 24 24'
    ),
    nopreservatives: svg(
      `<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>`,
      '0 0 24 24'
    ),
    nocolorantes: svg(
      `<path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z"/>
       <path d="M8.5 8.5l7 7M15.5 8.5l-7 7"/>`,
      '0 0 24 24'
    ),
    vegan: svg(
      `<path d="M12 22C6 16 2 10 2 7a10 10 0 0 1 20 0c0 3-4 9-10 15z"/>
       <path d="M12 7v6M9 10l3-3 3 3"/>`,
      '0 0 24 24'
    ),
    nosugar: svg(
      `<circle cx="12" cy="12" r="9"/>
       <line x1="6" y1="6" x2="18" y2="18"/>`,
      '0 0 24 24'
    ),
    diabetic: svg(
      `<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>`,
      '0 0 24 24'
    ),
  };

  /* ── ÍCONOS DE MISIÓN / VISIÓN ──────────── */
  const mv = {
    mission: svg(
      `<circle cx="12" cy="12" r="10"/>
       <circle cx="12" cy="12" r="6"/>
       <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/>`
    ),
    vision: svg(
      `<circle cx="12" cy="12" r="10"/>
       <path d="M12 8v4l4 2"/>
       <line x1="2" y1="2" x2="6" y2="6" opacity=".4"/>
       <line x1="18" y1="2" x2="22" y2="6" opacity=".4"/>`
    ),
  };

  /* ── ÍCONOS DE HISTORIA (MINI-CARDS) ──────*/
  const historia = {
    family: svg(
      `<circle cx="9" cy="6" r="3"/>
       <path d="M3 20c0-4 3-7 6-7s6 3 6 7"/>
       <circle cx="17" cy="8" r="2"/>
       <path d="M14 20c0-3 1.5-5 3-5s3 2 3 5"/>`
    ),
    honest: svg(
      `<path d="M12 22V12M12 12l-4-4M12 12l4-4M5 19l7-7 7 7"/>`,
      '0 0 24 24'
    ),
    glass: svg(
      `<path d="M8 6h8l1 3H7z"/>
       <rect x="7" y="9" width="10" height="10" rx="2"/>
       <line x1="9" y1="13" x2="15" y2="13"/>
       <line x1="9" y1="16" x2="13" y2="16"/>`,
      '0 0 24 24'
    ),
  };

  /* ── ÍCONOS UI ──────────────────────────── */
  const ui = {
    arrowUp: svg(
      `<line x1="12" y1="19" x2="12" y2="5"/>
       <polyline points="5 12 12 5 19 12"/>`,
      '0 0 24 24'
    ),
    close: svg(
      `<line x1="18" y1="6" x2="6" y2="18"/>
       <line x1="6" y1="6" x2="18" y2="18"/>`,
      '0 0 24 24'
    ),
    leaf1: svg(
      `<path d="M6 20C6 12 10 6 20 4c0 10-4 16-14 16z"/>
       <path d="M6 20L20 4" stroke-width="1.2" opacity=".6"/>`,
      '0 0 24 24'
    ),
    leaf2: svg(
      `<path d="M18 20C18 12 14 6 4 4c0 10 4 16 14 16z"/>
       <path d="M18 20L4 4" stroke-width="1.2" opacity=".6"/>`,
      '0 0 24 24'
    ),
  };

  /* ── API PÚBLICA ────────────────────────── */
  const get = (key) => {
    return product[key] || benefit[key] || storage[key] ||
           use[key] || policy[key] || contact[key] ||
           badge[key] || mv[key] || historia[key] || ui[key] || '';
  };

  return { product, benefit, storage, use, policy, contact, badge, mv, historia, ui, get };

})();

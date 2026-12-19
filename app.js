const app = document.querySelector('#app');
const modalRoot = document.querySelector('#modal-root');
const toast = document.querySelector('.toast');
const navLinks = [...document.querySelectorAll('.desktop-nav a')];
const siteHeader = document.querySelector('.site-header');
const customCursor = document.querySelector('.custom-cursor');
let revealObserver;

window.addEventListener('scroll', () => {
  siteHeader.classList.toggle('is-scrolled', window.scrollY > 24);
}, { passive: true });

if (customCursor && window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.body.classList.add('has-custom-cursor');
  document.addEventListener('pointermove', event => {
    customCursor.style.left = `${event.clientX}px`;
    customCursor.style.top = `${event.clientY}px`;
  }, { passive: true });
  document.addEventListener('pointerover', event => {
    customCursor.classList.toggle('is-hovering', Boolean(event.target.closest('a, button, input, select, [role="button"]')));
  });
}

const products = [
  { name: 'Milk 2L', category: 'Dairy & Eggs', icon: '🥛', pak: 4.65, wool: 5.10, newworld: 5.29 },
  { name: 'Milk 3L', category: 'Dairy & Eggs', icon: '🥛', pak: 6.45, wool: 6.99, newworld: 7.19 },
  { name: 'Butter 500g', category: 'Dairy & Eggs', icon: '🧈', pak: 6.99, wool: 7.50, newworld: 7.99 },
  { name: 'Cheese block 1kg (Edam / Colby)', category: 'Dairy & Eggs', icon: '🧀', pak: 12.99, wool: 14.49, newworld: 15.49 },
  { name: 'Eggs 12-pack', category: 'Dairy & Eggs', icon: '🥚', pak: 8.49, wool: 9.20, newworld: 9.49 },
  { name: 'Yoghurt 1kg', category: 'Dairy & Eggs', icon: '🥣', pak: 5.99, wool: 6.49, newworld: 6.99 },
  { name: 'Cream 500ml', category: 'Dairy & Eggs', icon: '🥛', pak: 4.29, wool: 4.79, newworld: 4.99 },
  { name: 'Chicken breast 1kg', category: 'Meat & Protein', icon: '🍗', pak: 13.99, wool: 15.99, newworld: 16.49 },
  { name: 'Chicken thighs 1kg', category: 'Meat & Protein', icon: '🍗', pak: 11.99, wool: 13.49, newworld: 13.99 },
  { name: 'Mince beef 500g', category: 'Meat & Protein', icon: '🥩', pak: 9.49, wool: 10.49, newworld: 10.99 },
  { name: 'Sausages 1kg', category: 'Meat & Protein', icon: '🌭', pak: 8.99, wool: 10.49, newworld: 11.49 },
  { name: 'Bacon 500g', category: 'Meat & Protein', icon: '🥓', pak: 9.99, wool: 11.49, newworld: 11.99 },
  { name: 'Salmon fillets 500g', category: 'Meat & Protein', icon: '🐟', pak: 16.99, wool: 19.99, newworld: 21.99 },
  { name: 'Tofu 300g', category: 'Meat & Protein', icon: '🍱', pak: 3.99, wool: 4.49, newworld: 4.99 },
  { name: 'White bread loaf', category: 'Bread & Pantry', icon: '🍞', pak: 2.19, wool: 2.50, newworld: 2.69 },
  { name: 'Wholemeal bread loaf', category: 'Bread & Pantry', icon: '🍞', pak: 2.50, wool: 2.80, newworld: 2.99 },
  { name: 'Rice 5kg', category: 'Bread & Pantry', icon: '🍚', pak: 14.99, wool: 17.99, newworld: 19.99 },
  { name: 'Pasta 500g', category: 'Bread & Pantry', icon: '🍝', pak: 1.89, wool: 2.20, newworld: 2.39 },
  { name: 'Pasta sauce jar', category: 'Bread & Pantry', icon: '🍅', pak: 2.49, wool: 2.99, newworld: 3.49 },
  { name: 'Canned tomatoes 400g', category: 'Bread & Pantry', icon: '🥫', pak: 1.29, wool: 1.50, newworld: 1.69 },
  { name: 'Baked beans 420g', category: 'Bread & Pantry', icon: '🥫', pak: 1.59, wool: 1.90, newworld: 1.99 },
  { name: 'Cooking oil 1L', category: 'Bread & Pantry', icon: '🫒', pak: 6.99, wool: 7.99, newworld: 8.49 },
  { name: 'Flour 1.5kg', category: 'Bread & Pantry', icon: '🌾', pak: 3.49, wool: 3.99, newworld: 4.29 },
  { name: 'Sugar 1.5kg', category: 'Bread & Pantry', icon: '🍚', pak: 3.29, wool: 3.69, newworld: 3.99 },
  { name: 'Bananas 1kg', category: 'Fruit & Veg', icon: '🍌', pak: 3.49, wool: 3.99, newworld: 4.29 },
  { name: 'Apples 1kg', category: 'Fruit & Veg', icon: '🍎', pak: 4.99, wool: 5.49, newworld: 5.99 },
  { name: 'Oranges 1kg', category: 'Fruit & Veg', icon: '🍊', pak: 4.99, wool: 5.49, newworld: 5.99 },
  { name: 'Potatoes 5kg', category: 'Fruit & Veg', icon: '🥔', pak: 9.99, wool: 11.99, newworld: 12.99 },
  { name: 'Onions 2kg', category: 'Fruit & Veg', icon: '🧅', pak: 4.49, wool: 5.49, newworld: 5.99 },
  { name: 'Carrots 1kg', category: 'Fruit & Veg', icon: '🥕', pak: 2.49, wool: 2.99, newworld: 3.29 },
  { name: 'Broccoli 1 head', category: 'Fruit & Veg', icon: '🥦', pak: 2.49, wool: 2.99, newworld: 3.49 },
  { name: 'Lettuce / salad mix', category: 'Fruit & Veg', icon: '🥬', pak: 3.99, wool: 4.49, newworld: 4.99 },
  { name: 'Tomatoes 500g', category: 'Fruit & Veg', icon: '🍅', pak: 4.49, wool: 4.99, newworld: 5.49 },
  { name: 'Avocado 1x', category: 'Fruit & Veg', icon: '🥑', pak: 1.99, wool: 2.49, newworld: 2.69 },
  { name: 'Kumara 1kg', category: 'Fruit & Veg', icon: '🍠', pak: 4.99, wool: 5.99, newworld: 6.49 },
  { name: 'Frozen mixed veg 1kg', category: 'Freezer & Snacks', icon: '🫛', pak: 3.99, wool: 4.79, newworld: 4.99 },
  { name: 'Frozen chips 1kg', category: 'Freezer & Snacks', icon: '🍟', pak: 3.99, wool: 4.49, newworld: 4.99 },
  { name: 'Ice cream 2L', category: 'Freezer & Snacks', icon: '🍦', pak: 6.99, wool: 8.49, newworld: 8.99 },
  { name: 'Biscuits (Tim Tam / Toffee Pop)', category: 'Freezer & Snacks', icon: '🍪', pak: 4.49, wool: 4.99, newworld: 5.49 },
  { name: 'Chips 150g', category: 'Freezer & Snacks', icon: '🥔', pak: 2.99, wool: 3.49, newworld: 3.69 },
  { name: 'Toilet paper 12-pack', category: 'Household & Basics', icon: '🧻', pak: 9.99, wool: 11.49, newworld: 12.99 },
  { name: 'Laundry powder 2kg', category: 'Household & Basics', icon: '🧺', pak: 15.99, wool: 18.99, newworld: 19.99 },
  { name: 'Dishwashing liquid', category: 'Household & Basics', icon: '🧴', pak: 3.99, wool: 4.49, newworld: 4.99 },
  { name: 'Milk powder / Milo / coffee 200g', category: 'Household & Basics', icon: '☕', pak: 8.99, wool: 10.49, newworld: 11.99 },
  { name: 'Tea bags 100-pack', category: 'Household & Basics', icon: '🫖', pak: 5.99, wool: 6.99, newworld: 7.49 },
  { name: 'Baby wipes / nappies (optional)', category: 'Household & Basics', icon: '🧸', pak: 8.99, wool: 10.49, newworld: 11.99 },
  { name: 'Dog food 3kg', category: 'Household & Basics', icon: '🐕', pak: 11.99, wool: 13.99, newworld: 15.99 },
  { name: 'Noodles 5-pack', category: 'Household & Basics', icon: '🍜', pak: 2.49, wool: 2.99, newworld: 3.49 },
  { name: 'Peanut butter 1kg', category: 'Household & Basics', icon: '🥜', pak: 6.99, wool: 7.99, newworld: 8.49 },
  { name: 'Jam / honey 500g', category: 'Household & Basics', icon: '🍯', pak: 4.99, wool: 5.99, newworld: 6.99 }
];

const providers = [
  { name: 'Tidy Kiwi Co.', type: 'Cleaning', icon: '👩🏽‍🔧', rating: '4.9', reviews: 86, price: '$45', areas: 'Mt Eden · Grey Lynn · CBD', note: 'A thoughtful clean, every time.' },
  { name: 'Good Move Auckland', type: 'Moving', icon: '👨🏻‍🔧', rating: '5.0', reviews: 42, price: '$85', areas: 'Central Auckland · North Shore', note: 'Small moves, handled with care.' },
  { name: 'Handy Alex', type: 'Handyman', icon: '🧑🏽‍🔧', rating: '4.8', reviews: 57, price: '$55', areas: 'Kingsland · Sandringham · CBD', note: 'The little jobs on your list, done.' },
  { name: 'Leaf & Lawn', type: 'Gardening', icon: '👩🏼‍🌾', rating: '4.9', reviews: 31, price: '$50', areas: 'Mt Albert · Epsom · Onehunga', note: 'A fresh start for your outdoor space.' },
  { name: 'Flatpack Friends', type: 'Assembly', icon: '👨🏾‍🔧', rating: '4.9', reviews: 64, price: '$40', areas: 'Auckland Central · Newmarket', note: 'From box to built before dinner.' },
  { name: 'Brightside Painters', type: 'Painting', icon: '👩🏻‍🎨', rating: '4.7', reviews: 28, price: '$180', areas: 'Central Auckland · West Auckland', note: 'Friendly touch-ups and room refreshes.' }
];

const guides = [
  { slug: 'ird', icon: '🧾', title: 'Get your IRD number', description: 'What you need, where to apply, and what happens next.' },
  { slug: 'bank', icon: '🏦', title: 'Set up a NZ bank account', description: 'A simple guide to getting your money sorted.' },
  { slug: 'flatting', icon: '🏠', title: 'Find a flat & know your rights', description: 'Bonds, agreements, bills, and avoiding rental scams.' },
  { slug: 'transport', icon: '🚌', title: 'Get around Auckland', description: 'AT HOP, buses, trains, and getting around the city.' },
  { slug: 'jobs', icon: '💼', title: 'Find work in New Zealand', description: 'Where to look and how to shape your NZ CV.' },
  { slug: 'doctor', icon: '🩺', title: 'Find a doctor', description: 'How to enrol with a GP and get the care you need.' }
];

const checklistItems = [
  'Sort a local SIM card',
  'Apply for your IRD number',
  'Open a New Zealand bank account',
  'Get an AT HOP card',
  'Find a place to live',
  'Enrol with a local GP'
];

const basketPresets = {
  student: { label: 'Student Basket · $75 weekly guide', items: [0, 4, 14, 16, 20, 24, 29, 47, 48] },
  family: { label: 'Standard Family Basket · $180 guide · 50 items', items: products.map((_, index) => index) },
  keto: { label: 'Keto Basket', items: [0, 2, 3, 7, 8, 9, 12, 13, 30, 31, 33] }
};

function money(value) { return `$${value.toFixed(2)}`; }
function basketTotals(key) {
  const preset = basketPresets[key] || basketPresets.student;
  return preset.items.reduce((totals, index) => {
    const item = products[index];
    totals.pak += item.pak;
    totals.wool += item.wool;
    totals.newworld += item.newworld;
    return totals;
  }, { pak: 0, wool: 0, newworld: 0 });
}
function basketSummary(key) {
  const totals = basketTotals(key);
  return `<div class="basket-summary"><span>${basketPresets[key].items.length} items · demo price comparison</span><div><strong>Pak'nSave ${money(totals.pak)}</strong><strong>Woolworths ${money(totals.wool)}</strong><strong>New World ${money(totals.newworld)}</strong></div></div>`;
}
function getPath() { return location.hash.replace('#', '') || 'home'; }
function navigate(path) {
  location.hash = path;
  window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}
function scrollToElement(element) {
  element.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}
function svgIcon(name) {
  const icons = {
    basket: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 19h32l-3 22H11L8 19Z"/><path d="m16 19 8-12 8 12M18 25v10m12-10v10"/></svg>',
    tools: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><path d="m29 9 10 10-19 19a6 6 0 0 1-8-8L31 11"/><path d="M28 10a10 10 0 0 0 12 12M14 30l4 4"/></svg>',
    home: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 22 18-15 18 15v20H9V22"/><path d="M19 42V27h10v15m-4-25h.1"/></svg>',
    search: '<svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg>'
  };
  return icons[name];
}

function homePage() {
  return `<section class="home-hero">
    <div class="contour-art" aria-hidden="true"><svg viewBox="0 0 1200 700" fill="none" preserveAspectRatio="xMidYMid slice">
      <path pathLength="1" d="M75 98c52-62 137-58 187-22 39 28 20 86 66 111 57 31 122-11 164 30 39 38 11 88 47 127 43 47 131 15 153 72 22 58-54 93-47 152 6 62 81 83 126 116 49 37 66 114 29 164-39 52-126 31-162 85-37 55 3 143-44 184-48 43-121 2-172 35-45 30-52 103-101 127-57 28-132-7-150-70-18-62 20-142-12-198-31-54-116-59-140-116-23-54 29-109 19-167-11-59-89-79-97-139-9-56 46-105 36-161-9-53-52-93-57-145-5-49 14-99 52-130Z" stroke="#dedbd3" stroke-width="1.3"/>
      <path pathLength="1" d="M292 50c44 38 18 105 57 141 41 37 108 7 151 43 47 40 25 109 64 155 37 43 104 55 120 108 15 51-32 108-16 159 19 61 103 77 129 135 26 57-6 133-58 169-51 37-121 38-169 77-50 40-71 111-126 145-56 34-132 28-178-17-42-42-49-107-84-159-36-57-102-102-109-169-6-61 41-121 34-183-9-67-74-117-62-183 11-62 89-97 105-158 14-52-15-111 9-157 20-37 71-55 117-42Z" stroke="#e4e0d9" stroke-width="1.2"/>
      <path pathLength="1" d="M746 61c49-24 117-20 158 16 40 37 32 102 64 148 41 57 129 68 157 132 26 59 3 137-48 174-47 35-119 34-157 79-43 52-25 134-63 190-36 53-109 79-171 59-64-21-103-89-166-119-55-26-129-19-172-63-44-45-37-126 9-169 38-36 103-49 120-96 16-49-15-118 20-161 37-44 112-28 156-66 39-35 42-94 90-124Z" stroke="#e1ded6" stroke-width="1.2"/>
    </svg></div>
    <div class="home-hero-inner">
      <div class="hero-copy">
        <div class="eyebrow"><span class="eyebrow-dot"></span> My Auckland · Made for everyday life</div>
        <h1><span class="hero-line">Living in Auckland</span><span class="hero-line"><em>shouldn’t be this hard.</em></span></h1>
        <p>Compare grocery prices, book trusted local help, and get settled — all in one place.</p>
        <div class="hero-actions">
          <a class="button button-orange" href="#save">Compare Groceries <span aria-hidden="true">↗</span></a>
          <a class="button button-light" href="#fix">Find Help <span aria-hidden="true">↗</span></a>
          <a class="hero-text-link" href="#settle">New to NZ? Start Here <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <a class="hero-scroll" href="#discover"><span>SCROLL TO DISCOVER</span><i aria-hidden="true"></i></a>
      <div class="hero-caption"><span>TĀMAKI MAKAURAU, NEW ZEALAND</span><span>LIVE A LITTLE EASIER</span></div>
    </div>
  </section>
  <div class="search-wrap" id="discover">
    <form class="search-panel" id="global-search">
      <label class="search-field">${svgIcon('search')}<input name="query" type="search" placeholder="What do you need today?" aria-label="Search My Auckland"></label>
      <div class="search-location"><span>⌖</span> Auckland, NZ</div>
      <button class="button button-orange" type="submit">Find it <span aria-hidden="true">→</span></button>
    </form>
    <div class="search-hint"><span>TRY &nbsp; <strong>GROCERIES</strong> &nbsp; · &nbsp; <strong>A CLEANER</strong> &nbsp; · &nbsp; <strong>IRD NUMBER</strong></span><span>LOCAL KNOW-HOW, ALL IN ONE PLACE</span></div>
  </div>
  <div class="city-ticker" aria-label="Save well, find local help, and settle into Auckland">
    <div class="ticker-track" aria-hidden="true"><span>SAVE WELL</span><i>✳</i><span>FIND GOOD PEOPLE</span><i>✳</i><span>SETTLE IN</span><i>✳</i><span>TĀMAKI MAKAURAU</span><i>✳</i><span>SAVE WELL</span><i>✳</i><span>FIND GOOD PEOPLE</span><i>✳</i><span>SETTLE IN</span><i>✳</i><span>TĀMAKI MAKAURAU</span><i>✳</i></div>
  </div>
  <section class="section-wrap intro-section">
    <div class="section-head"><div><div class="section-kicker">One city · Three essentials</div><h2>Everyday Auckland,<br><em>made easier.</em></h2></div><p>Useful tools for wherever you are in your Auckland story — new in town or finding a smarter way to do the weekly shop.</p></div>
    <nav class="intro-actions" aria-label="Explore My Auckland">
      <a class="button button-dark" href="#save">Explore Save <span aria-hidden="true">↗</span></a>
      <a class="button button-light" href="#fix">Explore Fix <span aria-hidden="true">↗</span></a>
      <a class="button button-light" href="#settle">Explore Settle <span aria-hidden="true">↗</span></a>
    </nav>
  </section>
  <section class="section-wrap directory-section">
    <div class="section-head"><div><div class="section-kicker">Save · Fix · Settle</div><h2>Pick what you need.</h2></div><p>Three good places to start, wherever life in Auckland finds you.</p></div>
    <div class="directory-grid">
      <a class="directory-card" href="#save"><span class="card-icon">${svgIcon('basket')}</span><span class="card-number">01 / SAVE</span><h3>SAVE - Grocery<br>Compare</h3><p>Pak'nSave vs Woolworths vs New World — this week.</p><p class="card-detail">See the cheapest basket before you shop. Potential to save $30–$50 a week.*</p><span class="card-link">Compare all 50 grocery staples <span>↗</span></span></a>
      <a class="directory-card" href="#fix"><span class="card-icon">${svgIcon('tools')}</span><span class="card-number">02 / FIX</span><h3>FIX - Local<br>Services</h3><p>Vetted cleaners, movers, handymen &amp; gardeners in Auckland.</p><p class="card-detail">ID-checked. Reviewed. No Facebook drama.</p><span class="card-link">Meet local providers <span>↗</span></span></a>
      <a class="directory-card" href="#settle"><span class="card-icon">${svgIcon('home')}</span><span class="card-number">03 / SETTLE</span><h3>SETTLE - Newcomer<br>Hub</h3><p>Just landed? Your first 14 days in Auckland, step-by-step.</p><p class="card-detail">IRD, bank, AT HOP, flatting, jobs — sorted.</p><span class="card-link">Start your arrival checklist <span>↗</span></span></a>
    </div>
    <p class="savings-note">*Savings vary with your basket and current store prices. Sample prices in this prototype are illustrative, not live supermarket pricing.</p>
  </section>
  <section class="trust-strip" aria-label="Our commitments">
    <div><span class="trust-icon">✓</span><strong>100% Free for Users</strong></div>
    <span class="trust-divider" aria-hidden="true"></span>
    <div><span class="trust-icon">⌖</span><strong>Auckland-Based</strong></div>
    <span class="trust-divider" aria-hidden="true"></span>
    <div><span class="trust-icon">⌂</span><strong>Verified Providers Only</strong></div>
    <p>Provider cards shown are sample profiles; checks are required before real listings or bookings.</p>
    <a class="button button-dark trust-action" href="#fix">Find local help <span aria-hidden="true">↗</span></a>
  </section>
  <section class="section-wrap trend-section">
    <div class="section-head"><div><div class="section-kicker">A good place to start</div><h2>Local life, in three steps.</h2></div><p>From the weekly shop to your first week in town, find what you need and take it one step at a time.</p></div>
    <div class="trend-grid">
      <a class="trend-card" href="#save"><div class="trend-meta"><span class="tag">01 · COMPARE</span><span>✳</span></div><h3>Build your 50-item<br>family basket.</h3><div class="trend-foot"><span>Check store totals side by side</span><span>↗</span></div></a>
      <a class="trend-card" href="#fix"><div class="trend-meta"><span class="tag">02 · FIND HELP</span><span>✳</span></div><h3>Meet local people<br>for the jobs at home.</h3><div class="trend-foot"><span>Sample profiles · checks required</span><span>↗</span></div></a>
      <a class="trend-card" href="#settle"><div class="trend-meta"><span class="tag">03 · GET SETTLED</span><span>✳</span></div><h3>Your first 14 days,<br>made more manageable.</h3><div class="trend-foot"><span>Start with the free checklist</span><span>↗</span></div></a>
    </div>
  </section>
  <section class="how-strip" id="about"><div class="how-inner">
    <div class="how-copy"><div class="section-kicker">A little more local</div><h2>One place.<br>More room to live.</h2><p>From your first flat to your Friday shop, find the details, people and places that make a city your own.</p></div>
    <div class="steps">
      <a class="step" href="#save"><span class="step-num">01 — FIND</span><h3>Start with what you need</h3><p>Search a shop, a service, or a step to get settled.</p><span class="step-link">Explore groceries <span aria-hidden="true">↗</span></span></a>
      <a class="step" href="#fix"><span class="step-num">02 — FEEL GOOD</span><h3>Get the local picture</h3><p>Compare prices, check reviews, and know what to expect.</p><span class="step-link">Find local help <span aria-hidden="true">↗</span></span></a>
      <a class="step" href="#settle"><span class="step-num">03 — GET ON WITH IT</span><h3>Make it happen</h3><p>Make a plan that feels right for your Auckland life.</p><span class="step-link">Start settling in <span aria-hidden="true">↗</span></span></a>
    </div>
  </div></section>
  <section class="cta-band arrival-cta"><div><div class="section-kicker">Your first 14 days</div><h2>New to Auckland? Get the Free 14-Day Arrival Checklist.</h2><p>Six practical steps to help you get started.</p></div><div class="arrival-actions"><a class="button button-dark" href="#settle">Get your free checklist <span aria-hidden="true">↗</span></a></div></section>`;
}

function savePage() {
  return `<section class="page-hero save-hero"><div class="hero-backdrop" aria-hidden="true"></div>  <div class="page-hero-inner">
    <div class="eyebrow"><span class="eyebrow-dot"></span> SAVE / Grocery compare</div>
    <h1>Know your basket.<br><em>Shop with a plan.</em></h1>
    <p>Compare 50 everyday essentials across Pak'nSave, Woolworths and New World. This is a Week 1 tracker with illustrative sample prices — not live store data.</p>
    <div class="hero-actions"><button class="button button-dark" data-action="open-compare">Compare all 50 items <span>→</span></button><button class="button button-light" data-action="show-deals">Browse the 50-item tracker</button></div>
  </div></section>
  <section class="page-content" id="save-content">
    <div class="content-heading"><div><div class="section-kicker">Week 1 · Monday price-tracking list</div><h2>50 everyday basket-makers.</h2><p class="tracker-note">A practical list of staples to check each Monday. Sample prices are for interface demonstration only and do not represent current supermarket offers.</p></div><div class="tabs grocery-filters" role="group" aria-label="Filter grocery items"><button class="tab active" data-save-filter="All">All 50</button><button class="tab" data-save-filter="Dairy & Eggs">Dairy &amp; Eggs</button><button class="tab" data-save-filter="Meat & Protein">Meat &amp; Protein</button><button class="tab" data-save-filter="Bread & Pantry">Bread &amp; Pantry</button><button class="tab" data-save-filter="Fruit & Veg">Fruit &amp; Veg</button><button class="tab" data-save-filter="Freezer & Snacks">Freezer &amp; Snacks</button><button class="tab" data-save-filter="Household & Basics">Household &amp; Basics</button></div></div>
    <div class="product-list" id="product-list"></div>
    <div class="cross-promo"><div><h3>Start with the Standard Family Basket.</h3><p>Compare all 50 tracked items, or use one of the smaller sample baskets.</p></div><button class="button button-dark button-small" data-action="show-baskets">Explore sample baskets <span>↗</span></button></div>
  </section>
  <section class="page-content" id="compare-section" hidden></section>`;
}

function productCards(filter = 'All') {
  const filtered = filter === 'All' ? products : products.filter(item => item.category === filter);
  return filtered.map(item => {
    const best = Math.min(item.pak, item.wool, item.newworld);
    const store = best === item.pak ? "PAK'nSAVE" : best === item.wool ? 'Woolworths' : 'New World';
    const itemNumber = String(products.indexOf(item) + 1).padStart(2, '0');
    return `<article class="product-card"><div class="product-art"><span class="deal-label">Sample</span><span class="tracker-number">${itemNumber} / 50</span><span class="food-icon" aria-hidden="true">${item.icon}</span></div><div class="product-info"><h3>${item.name}</h3><p>${item.category} · demo price</p><div class="price-row"><strong>${money(best)}</strong><span>${store} · sample</span></div></div></article>`;
  }).join('');
}

function compareBasket(selectedIndices = products.map((_, index) => index)) {
  const sample = products.filter((_, index) => selectedIndices.includes(index));
  const totals = {
    "PAK'nSAVE": sample.reduce((sum, item) => sum + item.pak, 0),
    Woolworths: sample.reduce((sum, item) => sum + item.wool, 0),
    'New World': sample.reduce((sum, item) => sum + item.newworld, 0)
  };
  const best = Math.min(...Object.values(totals));
  const rows = products.map((item, index) => `<label class="compare-row"><span class="item-meta"><input type="checkbox" data-basket-item="${index}" ${selectedIndices.includes(index) ? 'checked' : ''}><span class="item-emoji">${item.icon}</span><span>${item.name}<small>${item.category}</small></span></span><strong class="${item.pak === Math.min(item.pak,item.wool,item.newworld) ? 'price-best' : ''}">${money(item.pak)}</strong><strong class="${item.wool === Math.min(item.pak,item.wool,item.newworld) ? 'price-best' : ''}">${money(item.wool)}</strong><strong class="${item.newworld === Math.min(item.pak,item.wool,item.newworld) ? 'price-best' : ''}">${money(item.newworld)}</strong></label>`).join('');
  return `<div class="content-heading"><div><div class="section-kicker">Week 1 · illustrative sample prices</div><h2>Compare your basket.</h2></div><p>Select any of the 50 tracked staples to compare totals. All figures below are mock data, not current store prices.</p></div>
    <div class="compare-layout"><div class="compare-items"><div class="compare-row compare-header"><span>Choose items · 50 tracked</span><strong>Pak'nSave</strong><strong>Woolworths</strong><strong>New World</strong></div>${rows}</div>
    <aside class="compare-aside"><div class="section-kicker">Your basket total · ${sample.length} items</div><h3>Every dollar counts.</h3><p>${sample.length ? 'Illustrative sample prices only. Check current prices directly with each store before shopping.' : 'Choose at least one item to see a basket total.'}</p>${Object.entries(totals).map(([store, total]) => `<div class="store-total ${total === best ? 'best' : ''}"><span>${store}${total === best && sample.length ? ' · lowest sample total' : ''}</span><strong>${money(total)}</strong></div>`).join('')}<button class="button button-orange" data-action="toast" data-message="This is a demo comparison. No basket was saved." ${sample.length ? '' : 'disabled'}>Save this basket <span>↗</span></button></aside></div>`;
}

function fixPage() {
  const categories = ['All services', 'Cleaning', 'Moving', 'Handyman', 'Gardening', 'Assembly', 'Painting'];
  return `<section class="page-hero fix-hero"><div class="hero-backdrop" aria-hidden="true"></div><div class="page-hero-inner">
    <div class="eyebrow"><span class="eyebrow-dot"></span> FIX / Auckland local services</div>
    <h1>Good help is<br><em>closer than you think.</em></h1>
    <p>Meet local cleaners, movers, gardeners and handy people. Browse profiles, see starting prices, and find someone who feels right for the job.</p>
    <div class="hero-actions"><button class="button button-dark" data-action="show-providers">Meet local providers <span>→</span></button><button class="button button-light" data-action="list-service">List your service</button></div>
  </div></section>
  <section class="page-content" id="provider-directory"><div class="content-heading"><div><div class="section-kicker">A good place to start</div><h2>A few Auckland favourites.</h2></div><p>Demo provider profiles: review details and credentials directly before making a booking.</p></div>
    <div class="filters" role="group" aria-label="Filter by service">${categories.map((category, i) => `<button class="filter-chip${i === 0 ? ' active' : ''}" data-provider-filter="${category}">${category}</button>`).join('')}</div>
    <div class="provider-grid" id="provider-grid"></div>
    <div class="cross-promo"><div><h3>Know a great local tradie?</h3><p>Help more Aucklanders find good people in their neighbourhood.</p></div><button class="button button-dark button-small" data-action="list-service">List your service <span>↗</span></button></div>
  </section>`;
}

function providerCards(filter = 'All services') {
  const filtered = filter === 'All services' ? providers : providers.filter(person => person.type === filter);
  return filtered.map(person => `<article class="provider-card"><div class="provider-visual"><span class="avatar" aria-hidden="true">${person.icon}</span><span class="verified">Demo profile</span></div><div class="provider-body"><div class="provider-title"><h3>${person.name}</h3><span class="rating">★ ${person.rating} <span style="color:#85847f;font-weight:400">(sample)</span></span></div><p>${person.note}<br>${person.areas}</p><div class="provider-bottom"><span><strong>${person.price}</strong><small> / hour</small></span><button class="button button-light button-small" data-action="book" data-provider="${person.name}">View & book <span>↗</span></button></div></div></article>`).join('');
}

function settlePage() {
  return `<section class="page-hero settle-hero"><div class="hero-backdrop" aria-hidden="true"></div><div class="page-hero-inner">
    <div class="eyebrow"><span class="eyebrow-dot"></span> SETTLE / Your newcomer hub</div>
    <h1>New city.<br><em>You’ve got this.</em></h1>
    <p>Your first days can feel like a lot. Get the practical bits sorted, one small step at a time, with friendly guides made for finding your feet in Auckland.</p>
    <div class="hero-actions"><button class="button button-dark" data-action="start-checklist">Start your 14-day checklist <span>↓</span></button><button class="button button-light" data-action="toast" data-message="Your arrival pack is coming soon.">Get the arrival pack · $19</button></div>
  </div></section>
  <section class="page-content" id="settle-checklist"><div class="content-heading"><div><div class="section-kicker">One thing at a time</div><h2>Your first 14 days in Auckland.</h2></div><p>There’s no perfect order. Check off the essentials at your own pace.</p></div>
    <div class="guide-layout"><div class="checklist"><div class="checklist-top"><div><h3>Your little checklist.</h3><p>Pick a first step. We’ll keep your progress on this device.</p></div><span class="progress-count" id="progress-count">0 / 6</span></div><div class="progress-track"><div class="progress-fill" id="progress-fill"></div></div><div>${checklistItems.map((item, index) => `<label class="check-row" data-check-row><input type="checkbox" data-check="${index}"><span>${item}</span></label>`).join('')}</div></div>
    <div><div class="section-kicker" style="margin:3px 0 14px">Useful guides to get you going</div><div class="guide-grid">${guides.map(guide => `<a class="guide-card" href="#settle/${guide.slug}"><span class="guide-icon">${guide.icon}</span><div><h3>${guide.title}</h3><p>${guide.description}</p></div><span aria-hidden="true">↗</span></a>`).join('')}</div></div></div>
    <div class="cross-promo"><div><h3>New home, new routine?</h3><p>Make your first grocery shop a little easier on the budget.</p></div><a class="button button-dark button-small" href="#save">Compare grocery prices <span>↗</span></a></div>
  </section>`;
}

const articleContent = {
  ird: ['Getting your IRD number', 'An IRD number is your unique tax number in New Zealand. You’ll need it when you start work, open some accounts, or receive income. Apply through Inland Revenue’s official website and have your identity and visa details ready.', ['Have your passport and visa information handy.', 'Use the official Inland Revenue online application.', 'Keep your IRD number somewhere secure once it arrives.']],
  bank: ['Opening a New Zealand bank account', 'A local bank account makes everyday life simpler — from getting paid to setting up bills. Many banks let you begin an application online before you arrive, then verify your identity in person.', ['Compare account fees and everyday banking features.', 'Check what identity and address documents are accepted.', 'Never share your PIN or online banking password.']],
  flatting: ['Finding a flat and understanding the basics', 'Flatting is a common way to find a home in Auckland. Before you pay anything, make sure you understand whether you are a tenant or a flatmate, and get the key terms in writing.', ['See the Tenancy Services website for current bond guidance.', 'Get a written agreement and a receipt for any payment.', 'Be cautious if someone asks for money before a viewing.']],
  transport: ['Getting around Auckland', 'Auckland’s public transport network includes buses, trains and ferries. An AT HOP card can make travel easy, and journey planning tools help you check routes and service updates.', ['Get an AT HOP card from an official retailer or online.', 'Check current fares and service notices with Auckland Transport.', 'Plan your trip before you head out, especially on weekends.']],
  jobs: ['Finding work in New Zealand', 'Start with roles that fit your experience and check that your work eligibility matches the job. A clear, tailored CV and a short cover note make it easier for employers to see how you fit.', ['Use reputable job boards and employer career pages.', 'Tailor your CV to the role and keep it easy to scan.', 'Check your visa conditions before accepting work.']],
  doctor: ['Finding a doctor (GP)', 'A general practice is often your first stop for everyday healthcare. You can contact clinics in your area to ask about enrolment, fees and whether they are accepting new patients.', ['Search for practices near your home or work.', 'Ask about enrolment eligibility and consultation fees.', 'For urgent care, use official Health New Zealand guidance.']]
};

function articlePage(slug) {
  const article = articleContent[slug];
  if (!article) return settlePage();
  return `<section class="page-hero settle-hero"><div class="hero-backdrop" aria-hidden="true"></div><div class="page-hero-inner"><div class="eyebrow"><span class="eyebrow-dot"></span> SETTLE / GUIDE</div><h1>${article[0]}</h1><p>${article[1]}</p><div class="hero-actions"><a class="button button-dark" href="#settle">All newcomer guides <span>↗</span></a></div></div></section>
  <section class="page-content"><div class="content-heading"><div><div class="section-kicker">Your next steps</div><h2>A few things to keep in mind.</h2></div></div><div class="guide-grid">${article[2].map((tip, index) => `<article class="guide-card"><span class="guide-icon">${['01','02','03'][index]}</span><div><h3>${tip}</h3></div><span>✳</span></article>`).join('')}</div><div class="cross-promo"><div><h3>Take care of the everyday stuff, too.</h3><p>Compare your grocery shop or find helpful people around Auckland.</p></div><a class="button button-dark button-small" href="#save">Compare groceries <span>↗</span></a></div></section>`;
}

function searchPage(query) {
  const q = query.toLowerCase();
  const sections = [
    { type: 'Save', title: 'Compare grocery prices', description: 'Compare 50 everyday essentials across Auckland supermarkets.', href: '#save', terms: 'grocery groceries cheap milk bread eggs chicken rice supermarket deals basket price dairy meat vegetables fruit freezer household' },
    { type: 'Fix', title: 'Find a local cleaner', description: 'Browse local cleaners and trusted home services.', href: '#fix', terms: 'cleaner cleaning house clean handyman mover moving gardening provider' },
    { type: 'Settle', title: 'Get your IRD number', description: 'A straightforward guide to getting started in New Zealand.', href: '#settle/ird', terms: 'ird tax number newcomer new arrival settle immigrant visa' },
    { type: 'Settle', title: 'Find a flat & know your rights', description: 'A friendly guide to flatting, bonds, and rental basics.', href: '#settle/flatting', terms: 'flatting flat housing rent bond tenancy rental' },
    { type: 'Settle', title: 'Get around Auckland', description: 'AT HOP, buses, trains, and getting around the city.', href: '#settle/transport', terms: 'at hop transport bus train ferry travel' },
    { type: 'Settle', title: 'Open a New Zealand bank account', description: 'A simple guide to getting your money sorted.', href: '#settle/bank', terms: 'bank banking account money' }
  ];
  const results = sections.filter(item => (item.title + ' ' + item.description + ' ' + item.terms).toLowerCase().includes(q));
  const shown = results.length ? results : sections.slice(0, 3);
  return `<section class="page-hero search-hero"><div class="page-hero-inner"><div class="eyebrow"><span class="eyebrow-dot"></span> MY AUCKLAND / SEARCH</div><h1>${results.length ? 'Here’s what we found.' : 'Let’s try a different search.'}</h1><p>Results for “${escapeHTML(query)}” · ${results.length} ${results.length === 1 ? 'match' : 'matches'}</p><div class="hero-actions"><a class="button button-dark" href="#home">Back to home <span>↗</span></a></div></div></section><section class="page-content search-results"><div class="search-results-grid">${shown.map(item => `<a class="search-result" href="${item.href}"><span>${item.type}</span><h3>${item.title}</h3><p>${item.description}</p></a>`).join('')}</div></section>`;
}

function escapeHTML(value) { return value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]); }

function render() {
  const path = getPath();
  const section = path.split('/')[0];
  revealObserver?.disconnect();
  revealObserver = null;
  app.classList.remove('page-enter');
  modalRoot.innerHTML = '';
  if (section === 'save') app.innerHTML = savePage();
  else if (section === 'fix') app.innerHTML = fixPage();
  else if (section === 'settle' && path.includes('/')) app.innerHTML = articlePage(path.split('/')[1]);
  else if (section === 'settle') app.innerHTML = settlePage();
  else if (section === 'search') app.innerHTML = searchPage(decodeURIComponent(path.slice(7)) || '');
  else app.innerHTML = homePage();
  navLinks.forEach(link => link.classList.toggle('active', link.dataset.nav === section));
  document.querySelector('.mobile-nav')?.classList.remove('open');
  document.querySelector('.menu-toggle')?.setAttribute('aria-expanded', 'false');
  document.querySelector('.menu-toggle')?.setAttribute('aria-label', 'Open menu');
  document.title = section === 'home' ? 'My Auckland — Save money. Fix your place. Settle in faster.' : `${section[0].toUpperCase()}${section.slice(1)} — My Auckland`;
  if (section === 'save') document.querySelector('#product-list').innerHTML = productCards();
  if (section === 'fix') document.querySelector('#provider-grid').innerHTML = providerCards();
  if (section === 'settle') restoreChecklist();
  void app.offsetWidth;
  app.classList.add('page-enter');
  window.scrollTo({ top: 0, behavior: 'auto' });
  siteHeader.classList.remove('is-scrolled');
  initializeScrollMotion();
}

function initializeScrollMotion() {
  const targets = app.querySelectorAll('.section-head, .directory-card, .trend-card, .step, .cta-band, .page-hero-inner, .content-heading, .product-card, .provider-card, .guide-card, .checklist, .cross-promo, .search-result, .compare-layout');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    document.body.classList.remove('motion-ready');
    return;
  }

  document.body.classList.add('motion-ready');
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  }
  [...targets].filter(element => !element.classList.contains('reveal')).forEach((element, index) => {
    element.classList.add('reveal');
    element.style.setProperty('--reveal-delay', `${index % 4 * 75}ms`);
    revealObserver.observe(element);
  });
}

function restoreChecklist() {
  let saved = [];
  try { saved = JSON.parse(localStorage.getItem('auckland-life-checklist') || '[]'); } catch { saved = []; }
  document.querySelectorAll('[data-check]').forEach(input => { input.checked = saved.includes(Number(input.dataset.check)); });
  updateProgress();
}

function updateProgress() {
  const inputs = [...document.querySelectorAll('[data-check]')];
  if (!inputs.length) return;
  const checked = inputs.filter(input => input.checked).length;
  document.querySelector('#progress-count').textContent = `${checked} / ${inputs.length}`;
  document.querySelector('#progress-fill').style.width = `${checked / inputs.length * 100}%`;
  inputs.forEach(input => input.closest('.check-row').classList.toggle('done', input.checked));
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => toast.classList.remove('show'), 2800);
}

function openModal({ title, description, fields, submit, eyebrow = 'AUCKLAND LIFE' }) {
  modalRoot.innerHTML = `<div class="modal-backdrop" data-modal-backdrop><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button class="modal-close" type="button" aria-label="Close dialog">×</button><div class="section-kicker">${eyebrow}</div><h2 id="modal-title">${title}</h2><p>${description}</p><form class="modal-form">${fields}<button class="button button-orange" type="submit">${submit} <span>→</span></button></form></section></div>`;
  modalRoot.querySelector('input, select')?.focus();
}

function bookingModal(provider) {
  openModal({
    eyebrow: 'FIX / BOOK A LOCAL',
    title: `Say hello to ${provider}.`,
    description: 'This is a demo booking request. Add a few details and we’ll show you what a smooth next step could look like.',
    fields: '<label>Your name<input name="name" autocomplete="name" required placeholder="e.g. Alex Taylor"></label><label>Email address<input name="email" type="email" autocomplete="email" required placeholder="you@example.com"></label><label>What do you need help with?<input name="details" required placeholder="Tell them a little about the job"></label>',
    submit: 'Send booking enquiry'
  });
}

document.addEventListener('click', event => {
  const target = event.target.closest('[data-action], [data-save-filter], [data-provider-filter]');
  if (!target) return;
  if (target.matches('[data-save-filter]')) {
    document.querySelectorAll('[data-save-filter]').forEach(button => button.classList.toggle('active', button === target));
    document.querySelector('#product-list').innerHTML = productCards(target.dataset.saveFilter);
    initializeScrollMotion();
  }
  if (target.matches('[data-provider-filter]')) {
    document.querySelectorAll('[data-provider-filter]').forEach(button => button.classList.toggle('active', button === target));
    document.querySelector('#provider-grid').innerHTML = providerCards(target.dataset.providerFilter);
    initializeScrollMotion();
  }
  const action = target.dataset.action;
  if (action === 'sign-in') openModal({ title: 'Good to have you back.', description: 'Sign in to keep your saved baskets and helpful local guides together.', fields: '<label>Email address<input name="email" type="email" required placeholder="you@example.com"></label><label>Password<input name="password" type="password" required placeholder="Your password"></label>', submit: 'Sign in' });
  if (action === 'contact') openModal({ eyebrow: 'MY AUCKLAND / CONTACT', title: 'Say hello.', description: 'Send a note or question. This prototype does not send or store form details yet.', fields: '<label>Email address<input name="email" type="email" required placeholder="you@example.com"></label><label>Your message<textarea name="message" rows="4" required placeholder="What would you like to ask?"></textarea></label>', submit: 'Send message' });
  if (action === 'about') {
    if (getPath() === 'home') scrollToElement(document.querySelector('#about'));
    else {
      window.addEventListener('hashchange', () => scrollToElement(document.querySelector('#about')), { once: true });
      navigate('home');
    }
  }
  if (action === 'list-service') openModal({ eyebrow: 'FIX / FOR LOCAL BUSINESSES', title: 'Let Auckland find you.', description: 'Tell us a little about your service and we’ll be in touch about joining the local directory.', fields: '<label>Business name<input name="business" required placeholder="Your business"></label><label>What service do you offer?<select name="service"><option>Cleaning</option><option>Moving</option><option>Handyman</option><option>Gardening</option><option>Assembly</option><option>Painting</option></select></label><label>Email address<input name="email" type="email" required placeholder="you@example.com"></label>', submit: 'Request a listing' });
  if (action === 'book') bookingModal(target.dataset.provider);
  if (action === 'show-providers') scrollToElement(document.querySelector('#provider-directory'));
  if (action === 'start-checklist') scrollToElement(document.querySelector('#settle-checklist'));
  if (action === 'show-deals') { document.querySelectorAll('[data-save-filter]').forEach(button => button.classList.toggle('active', button.dataset.saveFilter === 'All')); document.querySelector('#product-list').innerHTML = productCards(); initializeScrollMotion(); scrollToElement(document.querySelector('#save-content')); }
  if (action === 'show-baskets') {
    const options = Object.entries(basketPresets).map(([key, preset]) => `<option value="${key}">${preset.label}</option>`).join('');
    openModal({ eyebrow: 'SAVE / QUICK BASKETS', title: 'A little plan for the shop.', description: 'The $75 student and $180 family figures are guide budgets, not current prices. This demo compares illustrative sample data only.', fields: `<label>Pick a basket<select name="basket" data-basket-select>${options}</select></label><div id="basket-summary">${basketSummary('student')}</div><label>Email address<input name="email" type="email" required placeholder="Send me the basket"></label>`, submit: 'Send me this basket' });
  }
  if (action === 'open-compare') { const section = document.querySelector('#compare-section'); section.hidden = false; section.innerHTML = compareBasket(); initializeScrollMotion(); scrollToElement(section); }
  if (action === 'toast') showToast(target.dataset.message);
});

document.addEventListener('submit', event => {
  if (event.target.id === 'global-search') {
    event.preventDefault();
    const query = new FormData(event.target).get('query').trim();
    if (!query) { event.target.querySelector('input').focus(); return; }
    navigate(`search/${encodeURIComponent(query)}`);
    return;
  }
  if (event.target.id === 'arrival-signup') {
    event.preventDefault();
    event.target.reset();
    showToast('Thanks for your interest! Email signup is not connected in this prototype.');
    return;
  }
  if (event.target.matches('.modal-form')) {
    event.preventDefault();
    modalRoot.innerHTML = '';
    showToast('Thanks! This prototype does not send or store form details yet.');
  }
});

document.addEventListener('change', event => {
  if (event.target.matches('[data-check]')) {
    const checked = [...document.querySelectorAll('[data-check]:checked')].map(input => Number(input.dataset.check));
    localStorage.setItem('auckland-life-checklist', JSON.stringify(checked));
    updateProgress();
  }
  if (event.target.matches('[data-basket-item]')) {
    const selected = [...document.querySelectorAll('[data-basket-item]:checked')].map(input => Number(input.dataset.basketItem));
    document.querySelector('#compare-section').innerHTML = compareBasket(selected);
  }
  if (event.target.matches('[data-basket-select]')) {
    document.querySelector('#basket-summary').innerHTML = basketSummary(event.target.value);
  }
});

document.addEventListener('click', event => {
  if (event.target.matches('[data-modal-backdrop], .modal-close')) modalRoot.innerHTML = '';
  if (event.target.matches('.menu-toggle') || event.target.closest('.menu-toggle')) {
    const nav = document.querySelector('.mobile-nav');
    const open = nav.classList.toggle('open');
    document.querySelector('.menu-toggle').setAttribute('aria-expanded', String(open));
    document.querySelector('.menu-toggle').setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  } else if (!event.target.closest('.mobile-nav')) {
    document.querySelector('.mobile-nav').classList.remove('open');
    document.querySelector('.menu-toggle').setAttribute('aria-expanded', 'false');
    document.querySelector('.menu-toggle').setAttribute('aria-label', 'Open menu');
  }
});

document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  modalRoot.innerHTML = '';
  const menuToggle = document.querySelector('.menu-toggle');
  if (document.querySelector('.mobile-nav').classList.contains('open')) {
    document.querySelector('.mobile-nav').classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
    menuToggle.focus();
  }
});

window.addEventListener('hashchange', render);
render();

const app = document.querySelector('#app');
const modalRoot = document.querySelector('#modal-root');
const toast = document.querySelector('.toast');
const navLinks = [...document.querySelectorAll('.desktop-nav a')];

const products = [
  { name: 'Standard milk, 2L', category: 'Dairy', icon: '🥛', pak: 4.65, wool: 5.10, newworld: 5.29, deal: 'Weekly essential' },
  { name: 'Free range eggs, 12', category: 'Dairy', icon: '🥚', pak: 8.49, wool: 9.20, newworld: 9.49, deal: 'Save 70c' },
  { name: 'White sandwich bread', category: 'Bakery', icon: '🍞', pak: 2.19, wool: 2.50, newworld: 2.69, deal: 'Everyday low' },
  { name: 'Chicken breast, 1kg', category: 'Meat', icon: '🍗', pak: 13.99, wool: 15.99, newworld: 16.49, deal: 'Best price' },
  { name: 'Jasmine rice, 1kg', category: 'Pantry', icon: '🍚', pak: 3.99, wool: 4.50, newworld: 4.79, deal: 'Save 51c' },
  { name: 'Bananas, 1kg', category: 'Produce', icon: '🍌', pak: 3.49, wool: 3.99, newworld: 4.29, deal: 'In season' },
  { name: 'Butter, 500g', category: 'Dairy', icon: '🧈', pak: 6.99, wool: 7.50, newworld: 7.99, deal: 'Weekly essential' },
  { name: 'Pasta, 500g', category: 'Pantry', icon: '🍝', pak: 1.89, wool: 2.20, newworld: 2.39, deal: 'Pantry pick' },
  { name: 'Avocados, each', category: 'Produce', icon: '🥑', pak: 1.99, wool: 2.49, newworld: 2.69, deal: 'Seasonal pick' },
  { name: 'Rolled oats, 1kg', category: 'Pantry', icon: '🥣', pak: 3.79, wool: 4.20, newworld: 4.49, deal: 'Breakfast staple' }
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
  student: { label: 'Student staples', items: [0, 2, 4, 5, 7, 9] },
  family: { label: 'Family of four', items: products.map((_, index) => index) },
  keto: { label: 'Keto basket', items: [0, 1, 3, 6, 8] }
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
function navigate(path) { location.hash = path; window.scrollTo({ top: 0, behavior: 'smooth' }); }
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
    <div class="home-hero-inner">
      <div class="hero-copy">
        <div class="eyebrow"><span class="eyebrow-dot"></span> Tāmaki Makaurau · 36°50′S</div>
        <h1>Life in Auckland.<br><em>On your terms.</em></h1>
        <p>Make the everyday feel easier. Find a better shop, a good local, or your next step in a new city.</p>
        <div class="hero-actions"><a class="button button-orange" href="#save">Explore Auckland Life <span aria-hidden="true">↗</span></a><span class="hero-note">A local guide to living well.</span></div>
      </div>
      <a class="hero-scroll" href="#discover"><span>SCROLL TO DISCOVER</span><i aria-hidden="true"></i></a>
      <div class="hero-caption"><span>AUCKLAND, NEW ZEALAND</span><span>36°50′S &nbsp; 174°45′E</span></div>
    </div>
  </section>
  <div class="search-wrap" id="discover">
    <form class="search-panel" id="global-search">
      <label class="search-field">${svgIcon('search')}<input name="query" type="search" placeholder="What do you need today?" aria-label="Search Auckland Life"></label>
      <div class="search-location"><span>⌖</span> Auckland, NZ</div>
      <button class="button button-orange" type="submit">Find it <span aria-hidden="true">→</span></button>
    </form>
    <div class="search-hint"><span>TRY &nbsp; <strong>GROCERIES</strong> &nbsp; · &nbsp; <strong>A CLEANER</strong> &nbsp; · &nbsp; <strong>IRD NUMBER</strong></span><span>LOCAL KNOW-HOW, ALL IN ONE PLACE</span></div>
  </div>
  <section class="section-wrap intro-section">
    <div class="section-head"><div><div class="section-kicker">One city · Three essentials</div><h2>The everyday,<br><em>well considered.</em></h2></div><p>Thoughtful tools for the things that make Auckland feel like home — from the weekly shop to your very first day.</p></div>
  </section>
  <section class="section-wrap directory-section">
    <div class="section-head"><div><div class="section-kicker">Auckland Life / The collection</div><h2>Find your footing.</h2></div><p>Three good places to start, wherever life in Auckland finds you.</p></div>
    <div class="directory-grid">
      <a class="directory-card" href="#save"><span class="card-number">01 / SAVE</span><span class="card-icon">${svgIcon('basket')}</span><h3>Spend well.<br>Live more.</h3><p>Compare the weekly shop and find the good deals around town.</p><span class="card-link">Explore grocery savings <span>↗</span></span></a>
      <a class="directory-card" href="#fix"><span class="card-number">02 / FIX</span><span class="card-icon">${svgIcon('tools')}</span><h3>Good people.<br>Good work.</h3><p>Find trusted local help for the home you’re making your own.</p><span class="card-link">Meet local providers <span>↗</span></span></a>
      <a class="directory-card" href="#settle"><span class="card-number">03 / SETTLE</span><span class="card-icon">${svgIcon('home')}</span><h3>Arrive well.<br>Belong sooner.</h3><p>Friendly, practical guides for your first days and beyond.</p><span class="card-link">Explore the newcomer hub <span>↗</span></span></a>
    </div>
  </section>
  <section class="section-wrap trend-section">
    <div class="section-head"><div><div class="section-kicker">The local edit / This week</div><h2>Worth knowing.</h2></div><p>A few useful finds from around your city.</p></div>
    <div class="trend-grid">
      <a class="trend-card" href="#save"><div class="trend-meta"><span class="tag">SAVE · THIS WEEK</span><span>✳</span></div><h3>The everyday basket<br>for less.</h3><div class="trend-foot"><span>10 everyday essentials · demo prices</span><span>↗</span></div></a>
      <a class="trend-card" href="#fix"><div class="trend-meta"><span class="tag">FIX · LOCAL FAVOURITE</span><span>✳</span></div><h3>Find a cleaner who<br>gets the little things.</h3><div class="trend-foot"><span>Tidy Kiwi Co. · 4.9 ★</span><span>↗</span></div></a>
      <a class="trend-card" href="#settle"><div class="trend-meta"><span class="tag">SETTLE · GOOD TO KNOW</span><span>✳</span></div><h3>Your IRD number,<br>without the guesswork.</h3><div class="trend-foot"><span>A simple 5-minute read</span><span>↗</span></div></a>
    </div>
  </section>
  <section class="how-strip"><div class="how-inner">
    <div class="how-copy"><div class="section-kicker">A little more local</div><h2>One place.<br>More room to live.</h2><p>From your first flat to your Friday shop, find the details, people and places that make a city your own.</p></div>
    <div class="steps"><div class="step"><span class="step-num">01 — FIND</span><h3>Start with what you need</h3><p>Search a shop, a service, or a step to get settled.</p></div><div class="step"><span class="step-num">02 — FEEL GOOD</span><h3>Get the local picture</h3><p>Compare prices, check reviews, and know what to expect.</p></div><div class="step"><span class="step-num">03 — GET ON WITH IT</span><h3>Make it happen</h3><p>Make a plan that feels right for your Auckland life.</p></div></div>
  </div></section>
  <section class="cta-band"><div><div class="section-kicker">Your next chapter</div><h2>Make a little more room for living.</h2><p>A good place to begin, whatever brings you to the city.</p></div><a class="button" href="#settle">Find your next step <span>→</span></a></section>`;
}

function savePage() {
  return `<section class="page-hero save-hero"><div class="hero-backdrop" aria-hidden="true"></div>  <div class="page-hero-inner">
    <div class="eyebrow"><span class="eyebrow-dot"></span> SAVE / Grocery compare</div>
    <h1>Your weekly shop,<br><em>minus the guesswork.</em></h1>
    <p>Compare everyday essentials across Auckland supermarkets. Prices are a sample snapshot for this demo — always check with the store before you shop.</p>
    <div class="hero-actions"><button class="button button-dark" data-action="open-compare">Compare my basket <span>→</span></button><button class="button button-light" data-action="show-deals">Browse this week’s deals</button></div>
  </div></section>
  <section class="page-content" id="save-content">
    <div class="content-heading"><div><div class="section-kicker">The weekly essentials</div><h2>Good staples. Better prices.</h2></div><div class="tabs" role="tablist" aria-label="Grocery filters"><button class="tab active" data-save-filter="All">All items</button><button class="tab" data-save-filter="Dairy">Dairy</button><button class="tab" data-save-filter="Produce">Produce</button><button class="tab" data-save-filter="Pantry">Pantry</button></div></div>
    <div class="product-list" id="product-list"></div>
    <div class="cross-promo"><div><h3>Shopping for a family, or flying solo?</h3><p>Pick a ready-made basket and see what your shop could cost.</p></div><button class="button button-dark button-small" data-action="show-baskets">Explore sample baskets <span>↗</span></button></div>
  </section>
  <section class="page-content" id="compare-section" hidden></section>`;
}

function productCards(filter = 'All') {
  const filtered = filter === 'All' ? products : products.filter(item => item.category === filter);
  return filtered.map(item => {
    const best = Math.min(item.pak, item.wool, item.newworld);
    const store = best === item.pak ? "PAK'nSAVE" : best === item.wool ? 'Woolworths' : 'New World';
    return `<article class="product-card"><div class="product-art"><span class="deal-label">${item.deal}</span><span class="food-icon" aria-hidden="true">${item.icon}</span></div><div class="product-info"><h3>${item.name}</h3><p>${item.category} · Auckland average</p><div class="price-row"><strong>${money(best)}</strong><span>${store}</span></div></div></article>`;
  }).join('');
}

function compareBasket(selectedIndices = [0, 1, 2, 3, 4, 5]) {
  const sample = products.filter((_, index) => selectedIndices.includes(index));
  const totals = {
    "PAK'nSAVE": sample.reduce((sum, item) => sum + item.pak, 0),
    Woolworths: sample.reduce((sum, item) => sum + item.wool, 0),
    'New World': sample.reduce((sum, item) => sum + item.newworld, 0)
  };
  const best = Math.min(...Object.values(totals));
  const rows = products.map((item, index) => `<label class="compare-row"><span class="item-meta"><input type="checkbox" data-basket-item="${index}" ${selectedIndices.includes(index) ? 'checked' : ''}><span class="item-emoji">${item.icon}</span><span>${item.name}<small>${item.category}</small></span></span><strong class="${item.pak === Math.min(item.pak,item.wool,item.newworld) ? 'price-best' : ''}">${money(item.pak)}</strong><strong class="${item.wool === Math.min(item.pak,item.wool,item.newworld) ? 'price-best' : ''}">${money(item.wool)}</strong><strong class="${item.newworld === Math.min(item.pak,item.wool,item.newworld) ? 'price-best' : ''}">${money(item.newworld)}</strong></label>`).join('');
  return `<div class="content-heading"><div><div class="section-kicker">Build your shopping list</div><h2>Compare a basket of basics.</h2></div><p>Choose up to 10 everyday items and compare your total across three Auckland supermarkets.</p></div>
    <div class="compare-layout"><div class="compare-items"><div class="compare-row compare-header"><span>Choose your items</span><strong>Pak'nSave</strong><strong>Woolworths</strong><strong>New World</strong></div>${rows}</div>
    <aside class="compare-aside"><div class="section-kicker">Your basket total · ${sample.length} items</div><h3>Every dollar counts.</h3><p>${sample.length ? 'Sample prices only. Store prices can change — double-check before heading out.' : 'Choose at least one item to see a basket total.'}</p>${Object.entries(totals).map(([store, total]) => `<div class="store-total ${total === best ? 'best' : ''}"><span>${store}${total === best && sample.length ? ' · lowest' : ''}</span><strong>${money(total)}</strong></div>`).join('')}<button class="button button-orange" data-action="toast" data-message="Nice! Your sample basket is ready to compare." ${sample.length ? '' : 'disabled'}>Save this basket <span>↗</span></button></aside></div>`;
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
  <section class="page-content"><div class="content-heading"><div><div class="section-kicker">Your next steps</div><h2>A few things to keep in mind.</h2></div></div><div class="guide-grid">${article[2].map((tip, index) => `<article class="guide-card"><span class="guide-icon">${['01','02','03'][index]}</span><div><h3>${tip}</h3></div><span>✳</span></article>`).join('')}</div><div class="cross-promo"><div><h3>Take care of the everyday stuff, too.</h3><p>Compare your grocery shop or find helpful people around Auckland.</p></div><a class="button button-dark button-small" href="#save">See Auckland Life <span>↗</span></a></div></section>`;
}

function searchPage(query) {
  const q = query.toLowerCase();
  const sections = [
    { type: 'Save', title: 'Compare grocery prices', description: 'Shop everyday essentials across Auckland supermarkets.', href: '#save', terms: 'grocery groceries cheap milk bread eggs chicken rice supermarket deals basket price' },
    { type: 'Fix', title: 'Find a local cleaner', description: 'Browse local cleaners and trusted home services.', href: '#fix', terms: 'cleaner cleaning house clean handyman mover moving gardening provider' },
    { type: 'Settle', title: 'Get your IRD number', description: 'A straightforward guide to getting started in New Zealand.', href: '#settle/ird', terms: 'ird tax number newcomer new arrival settle immigrant visa' },
    { type: 'Settle', title: 'Find a flat & know your rights', description: 'A friendly guide to flatting, bonds, and rental basics.', href: '#settle/flatting', terms: 'flatting flat housing rent bond tenancy rental' },
    { type: 'Settle', title: 'Get around Auckland', description: 'AT HOP, buses, trains, and getting around the city.', href: '#settle/transport', terms: 'at hop transport bus train ferry travel' },
    { type: 'Settle', title: 'Open a New Zealand bank account', description: 'A simple guide to getting your money sorted.', href: '#settle/bank', terms: 'bank banking account money' }
  ];
  const results = sections.filter(item => (item.title + ' ' + item.description + ' ' + item.terms).toLowerCase().includes(q));
  const shown = results.length ? results : sections.slice(0, 3);
  return `<section class="page-hero search-hero"><div class="page-hero-inner"><div class="eyebrow"><span class="eyebrow-dot"></span> AUCKLAND LIFE / SEARCH</div><h1>${results.length ? 'Here’s what we found.' : 'Let’s try a different search.'}</h1><p>Results for “${escapeHTML(query)}” · ${results.length} ${results.length === 1 ? 'match' : 'matches'}</p><div class="hero-actions"><a class="button button-dark" href="#home">Back to home <span>↗</span></a></div></div></section><section class="page-content search-results"><div class="search-results-grid">${shown.map(item => `<a class="search-result" href="${item.href}"><span>${item.type}</span><h3>${item.title}</h3><p>${item.description}</p></a>`).join('')}</div></section>`;
}

function escapeHTML(value) { return value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]); }

function render() {
  const path = getPath();
  const section = path.split('/')[0];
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
  document.title = section === 'home' ? 'Auckland Life — Make the most of your everyday' : `${section[0].toUpperCase()}${section.slice(1)} — Auckland Life`;
  if (section === 'save') document.querySelector('#product-list').innerHTML = productCards();
  if (section === 'fix') document.querySelector('#provider-grid').innerHTML = providerCards();
  if (section === 'settle') restoreChecklist();
  window.scrollTo({ top: 0, behavior: 'auto' });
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
  }
  if (target.matches('[data-provider-filter]')) {
    document.querySelectorAll('[data-provider-filter]').forEach(button => button.classList.toggle('active', button === target));
    document.querySelector('#provider-grid').innerHTML = providerCards(target.dataset.providerFilter);
  }
  const action = target.dataset.action;
  if (action === 'sign-in') openModal({ title: 'Good to have you back.', description: 'Sign in to keep your saved baskets and helpful local guides together.', fields: '<label>Email address<input name="email" type="email" required placeholder="you@example.com"></label><label>Password<input name="password" type="password" required placeholder="Your password"></label>', submit: 'Sign in' });
  if (action === 'list-service') openModal({ eyebrow: 'FIX / FOR LOCAL BUSINESSES', title: 'Let Auckland find you.', description: 'Tell us a little about your service and we’ll be in touch about joining the local directory.', fields: '<label>Business name<input name="business" required placeholder="Your business"></label><label>What service do you offer?<select name="service"><option>Cleaning</option><option>Moving</option><option>Handyman</option><option>Gardening</option><option>Assembly</option><option>Painting</option></select></label><label>Email address<input name="email" type="email" required placeholder="you@example.com"></label>', submit: 'Request a listing' });
  if (action === 'book') bookingModal(target.dataset.provider);
  if (action === 'show-providers') document.querySelector('#provider-directory').scrollIntoView({ behavior: 'smooth' });
  if (action === 'start-checklist') document.querySelector('#settle-checklist').scrollIntoView({ behavior: 'smooth' });
  if (action === 'show-deals') { document.querySelectorAll('[data-save-filter]').forEach(button => button.classList.toggle('active', button.dataset.saveFilter === 'All')); document.querySelector('#product-list').innerHTML = productCards(); document.querySelector('#save-content').scrollIntoView({ behavior: 'smooth' }); }
  if (action === 'show-baskets') {
    const options = Object.entries(basketPresets).map(([key, preset]) => `<option value="${key}">${preset.label}</option>`).join('');
    openModal({ eyebrow: 'SAVE / QUICK BASKETS', title: 'A little plan for the shop.', description: 'Choose a starting basket and compare its sample total across three supermarkets.', fields: `<label>Pick a basket<select name="basket" data-basket-select>${options}</select></label><div id="basket-summary">${basketSummary('student')}</div><label>Email address<input name="email" type="email" required placeholder="Send me the basket"></label>`, submit: 'Send me this basket' });
  }
  if (action === 'open-compare') { const section = document.querySelector('#compare-section'); section.hidden = false; section.innerHTML = compareBasket(); section.scrollIntoView({ behavior: 'smooth' }); }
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
  if (event.target.matches('.modal-form')) {
    event.preventDefault();
    const title = event.target.closest('.modal').querySelector('#modal-title').textContent;
    modalRoot.innerHTML = '';
    showToast(title.startsWith('Say hello') ? 'Thanks! Your enquiry is ready for the next step.' : 'Thanks! We’ve saved your details for this demo.');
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
  } else if (!event.target.closest('.mobile-nav')) {
    document.querySelector('.mobile-nav').classList.remove('open');
    document.querySelector('.menu-toggle').setAttribute('aria-expanded', 'false');
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') modalRoot.innerHTML = '';
});

window.addEventListener('hashchange', render);
render();

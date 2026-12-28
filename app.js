const app = document.querySelector('#app');
const modalRoot = document.querySelector('#modal-root');
const toast = document.querySelector('.toast');
const navLinks = [...document.querySelectorAll('[data-nav]')];
const siteHeader = document.querySelector('.site-header');
const customCursor = document.querySelector('.custom-cursor');
let revealObserver;
let heroSlideshowTimer;
let storeLocatorMap = null;
let storeLocatorState = {
  filter: 'All',
  userPoint: null,
  searchPoint: null,
  searchLabel: '',
  nearbyPlaces: [],
  activeId: null,
  tileFallbackUsed: false,
  markersById: new Map(),
  pinLayer: null,
  userLayer: null
};

const aucklandStores = [
  { id: 'pak-mt-albert', name: "PAK'nSAVE Mt Albert", chain: "PAK'nSAVE", suburb: 'Mt Albert', address: '1167–1177 New North Rd, Mt Albert', lat: -36.8927, lng: 174.7061 },
  { id: 'pak-sylvia-park', name: "PAK'nSAVE Sylvia Park", chain: "PAK'nSAVE", suburb: 'Mt Wellington', address: '286 Mt Wellington Hwy, Mt Wellington', lat: -36.9133, lng: 174.8401 },
  { id: 'pak-royal-oak', name: "PAK'nSAVE Royal Oak", chain: "PAK'nSAVE", suburb: 'Royal Oak', address: '691 Manukau Rd, Royal Oak', lat: -36.9100, lng: 174.7746 },
  { id: 'pak-wairau', name: "PAK'nSAVE Wairau Road", chain: "PAK'nSAVE", suburb: 'Wairau Valley', address: '30–60 Wairau Rd, Wairau Valley', lat: -36.7789, lng: 174.7440 },
  { id: 'pak-albany', name: "PAK'nSAVE Albany", chain: "PAK'nSAVE", suburb: 'Albany', address: 'Don McKinnon Dr, Albany', lat: -36.7302, lng: 174.7065 },
  { id: 'pak-henderson', name: "PAK'nSAVE Henderson", chain: "PAK'nSAVE", suburb: 'Henderson', address: 'Alderman Dr, Henderson', lat: -36.8778, lng: 174.6353 },
  { id: 'pak-manukau', name: "PAK'nSAVE Manukau", chain: "PAK'nSAVE", suburb: 'Manukau', address: '6 Cavendish Dr, Manukau', lat: -36.9883, lng: 174.8804 },
  { id: 'wool-quay', name: 'Woolworths Quay Street', chain: 'Woolworths', suburb: 'Auckland CBD', address: '76 Quay St, Auckland CBD', lat: -36.8443, lng: 174.7705 },
  { id: 'wool-ponsonby', name: 'Woolworths Ponsonby', chain: 'Woolworths', suburb: 'Ponsonby', address: '4 Williamson Ave, Grey Lynn', lat: -36.8532, lng: 174.7451 },
  { id: 'wool-mt-eden', name: 'Woolworths Mt Eden', chain: 'Woolworths', suburb: 'Mt Eden', address: 'Cnr Valley Rd & Dominion Rd, Mt Eden', lat: -36.8798, lng: 174.7562 },
  { id: 'wool-greenlane', name: 'Woolworths Greenlane', chain: 'Woolworths', suburb: 'Greenlane', address: '326 Great South Rd, Greenlane', lat: -36.8895, lng: 174.7933 },
  { id: 'wool-three-kings', name: 'Woolworths Three Kings', chain: 'Woolworths', suburb: 'Three Kings', address: '532 Mt Albert Rd, Three Kings', lat: -36.9087, lng: 174.7551 },
  { id: 'wool-henderson', name: 'Woolworths Henderson', chain: 'Woolworths', suburb: 'Henderson', address: '7 Catherine St, Henderson', lat: -36.8810, lng: 174.6328 },
  { id: 'nw-queen', name: 'New World Metro Queen Street', chain: 'New World', suburb: 'Auckland CBD', address: '125 Queen St, Auckland CBD', lat: -36.8465, lng: 174.7658 },
  { id: 'nw-vic-park', name: 'New World Victoria Park', chain: 'New World', suburb: 'Freemans Bay', address: '2 College Hill, Freemans Bay', lat: -36.8487, lng: 174.7513 },
  { id: 'nw-newmarket', name: 'New World Newmarket', chain: 'New World', suburb: 'Newmarket', address: '42 Nuffield St, Newmarket', lat: -36.8680, lng: 174.7780 },
  { id: 'nw-remuera', name: 'New World Remuera', chain: 'New World', suburb: 'Remuera', address: '10 Clonbern Rd, Remuera', lat: -36.8741, lng: 174.7865 },
  { id: 'nw-mt-roskill', name: 'New World Mt Roskill', chain: 'New World', suburb: 'Mt Roskill', address: '53 May Rd, Mt Roskill', lat: -36.9086, lng: 174.7344 },
  { id: 'nw-birkenhead', name: 'New World Birkenhead', chain: 'New World', suburb: 'Birkenhead', address: '180 Mokoia Rd, Birkenhead', lat: -36.8114, lng: 174.7115 }
];

const aucklandSuburbs = {
  'cbd': { label: 'Auckland CBD', lat: -36.8485, lng: 174.7633 },
  'city': { label: 'Auckland CBD', lat: -36.8485, lng: 174.7633 },
  'queen street': { label: 'Queen Street, CBD', lat: -36.8485, lng: 174.7647 },
  'auckland': { label: 'Auckland Central', lat: -36.8485, lng: 174.7633 },
  'mt eden': { label: 'Mt Eden', lat: -36.8782, lng: 174.7556 },
  'mount eden': { label: 'Mt Eden', lat: -36.8782, lng: 174.7556 },
  'ponsonby': { label: 'Ponsonby', lat: -36.8548, lng: 174.7458 },
  'grey lynn': { label: 'Grey Lynn', lat: -36.8602, lng: 174.7348 },
  'newmarket': { label: 'Newmarket', lat: -36.8693, lng: 174.7779 },
  'parnell': { label: 'Parnell', lat: -36.8569, lng: 174.7824 },
  'remuera': { label: 'Remuera', lat: -36.8768, lng: 174.7981 },
  'epsom': { label: 'Epsom', lat: -36.8902, lng: 174.7745 },
  'mt albert': { label: 'Mt Albert', lat: -36.8856, lng: 174.7155 },
  'mount albert': { label: 'Mt Albert', lat: -36.8856, lng: 174.7155 },
  'mt roskill': { label: 'Mt Roskill', lat: -36.9094, lng: 174.7344 },
  'mount roskill': { label: 'Mt Roskill', lat: -36.9094, lng: 174.7344 },
  'royal oak': { label: 'Royal Oak', lat: -36.9102, lng: 174.7748 },
  'onehunga': { label: 'Onehunga', lat: -36.9195, lng: 174.7845 },
  'greenlane': { label: 'Greenlane', lat: -36.8899, lng: 174.7931 },
  'three kings': { label: 'Three Kings', lat: -36.9082, lng: 174.7553 },
  'sylvia park': { label: 'Sylvia Park', lat: -36.9145, lng: 174.8414 },
  'mt wellington': { label: 'Mt Wellington', lat: -36.9108, lng: 174.8384 },
  'mount wellington': { label: 'Mt Wellington', lat: -36.9108, lng: 174.8384 },
  'takapuna': { label: 'Takapuna', lat: -36.7878, lng: 174.7736 },
  'devonport': { label: 'Devonport', lat: -36.8286, lng: 174.7958 },
  'birkenhead': { label: 'Birkenhead', lat: -36.8126, lng: 174.7219 },
  'glenfield': { label: 'Glenfield', lat: -36.7805, lng: 174.7224 },
  'wairau': { label: 'Wairau Valley', lat: -36.7791, lng: 174.7440 },
  'albany': { label: 'Albany', lat: -36.7279, lng: 174.7003 },
  'henderson': { label: 'Henderson', lat: -36.8794, lng: 174.6331 },
  'new lynn': { label: 'New Lynn', lat: -36.9088, lng: 174.6845 },
  'manukau': { label: 'Manukau', lat: -36.9922, lng: 174.8795 },
  'botany': { label: 'Botany Downs', lat: -36.9324, lng: 174.9129 },
  'howick': { label: 'Howick', lat: -36.8942, lng: 174.9296 },
  'st lukes': { label: 'St Lukes', lat: -36.8834, lng: 174.7343 },
  'freemans bay': { label: 'Freemans Bay', lat: -36.8511, lng: 174.7501 }
};

window.addEventListener('scroll', () => {
  siteHeader.classList.toggle('is-scrolled', window.scrollY > 24);
}, { passive: true });

if (customCursor && window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.body.classList.add('has-custom-cursor');
  let cursorX = 0;
  let cursorY = 0;
  let targetX = 0;
  let targetY = 0;
  let cursorFrame = 0;
  let cursorPositioned = false;
  const cursorLabel = customCursor.querySelector('span');

  const animateCursor = () => {
    cursorX += (targetX - cursorX) * 0.22;
    cursorY += (targetY - cursorY) * 0.22;
    customCursor.style.left = `${cursorX}px`;
    customCursor.style.top = `${cursorY}px`;

    if (Math.abs(targetX - cursorX) + Math.abs(targetY - cursorY) < 0.2) {
      cursorX = targetX;
      cursorY = targetY;
      cursorFrame = 0;
      return;
    }
    cursorFrame = requestAnimationFrame(animateCursor);
  };

  document.addEventListener('pointermove', event => {
    targetX = event.clientX;
    targetY = event.clientY;
    if (!cursorPositioned) {
      cursorX = targetX;
      cursorY = targetY;
      customCursor.style.left = `${cursorX}px`;
      customCursor.style.top = `${cursorY}px`;
      cursorPositioned = true;
      customCursor.classList.add('is-visible');
      return;
    }
    if (!cursorFrame) cursorFrame = requestAnimationFrame(animateCursor);
  }, { passive: true });
  document.addEventListener('pointerover', event => {
    const target = event.target;
    const isView = Boolean(target.closest('[data-cursor="view"]'));
    const isInteractive = Boolean(target.closest('a, button, input, select, [role="button"]'));
    customCursor.classList.toggle('is-view', isView);
    customCursor.classList.toggle('is-link', !isView && isInteractive);
    customCursor.classList.add('is-visible');
    cursorLabel.textContent = isView ? 'Peek' : '';
  });
  document.addEventListener('pointerout', event => {
    if (event.relatedTarget) return;
    customCursor.classList.remove('is-visible', 'is-link', 'is-view');
    cursorLabel.textContent = '';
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
    <div class="home-hero-background" aria-hidden="true"><img class="hero-slide is-active" src="auckland-cover.png" alt="" fetchpriority="high"><img class="hero-slide" alt=""></div>
    <div class="home-hero-shade" aria-hidden="true"></div>
    <div class="contour-art" aria-hidden="true"><svg viewBox="0 0 1200 700" fill="none" preserveAspectRatio="xMidYMid slice">
      <path pathLength="1" d="M75 98c52-62 137-58 187-22 39 28 20 86 66 111 57 31 122-11 164 30 39 38 11 88 47 127 43 47 131 15 153 72 22 58-54 93-47 152 6 62 81 83 126 116 49 37 66 114 29 164-39 52-126 31-162 85-37 55 3 143-44 184-48 43-121 2-172 35-45 30-52 103-101 127-57 28-132-7-150-70-18-62 20-142-12-198-31-54-116-59-140-116-23-54 29-109 19-167-11-59-89-79-97-139-9-56 46-105 36-161-9-53-52-93-57-145-5-49 14-99 52-130Z" stroke="#dedbd3" stroke-width="1.3"/>
      <path pathLength="1" d="M292 50c44 38 18 105 57 141 41 37 108 7 151 43 47 40 25 109 64 155 37 43 104 55 120 108 15 51-32 108-16 159 19 61 103 77 129 135 26 57-6 133-58 169-51 37-121 38-169 77-50 40-71 111-126 145-56 34-132 28-178-17-42-42-49-107-84-159-36-57-102-102-109-169-6-61 41-121 34-183-9-67-74-117-62-183 11-62 89-97 105-158 14-52-15-111 9-157 20-37 71-55 117-42Z" stroke="#e4e0d9" stroke-width="1.2"/>
      <path pathLength="1" d="M746 61c49-24 117-20 158 16 40 37 32 102 64 148 41 57 129 68 157 132 26 59 3 137-48 174-47 35-119 34-157 79-43 52-25 134-63 190-36 53-109 79-171 59-64-21-103-89-166-119-55-26-129-19-172-63-44-45-37-126 9-169 38-36 103-49 120-96 16-49-15-118 20-161 37-44 112-28 156-66 39-35 42-94 90-124Z" stroke="#e1ded6" stroke-width="1.2"/>
    </svg></div>
    <div class="home-hero-inner">
      <div class="hero-copy">
        <div class="eyebrow"><span class="eyebrow-dot"></span> My Auckland · Made for everyday life</div>
        <h1><span class="hero-line">Living in Auckland</span><span class="hero-line"><em>shouldn’t be this hard.</em></span></h1>
        <p>A local starting point for the practical side of living in Auckland.</p>
        <div class="hero-actions">
          <button class="button button-orange" type="button" data-action="about">Explore My Auckland <span aria-hidden="true">↗</span></button>
        </div>
      </div>
      <div class="search-wrap" id="discover">
        <form class="search-panel" id="global-search">
          <label class="search-field">${svgIcon('search')}<input name="query" type="search" placeholder="What do you need today?" aria-label="Search My Auckland"></label>
          <a class="search-location" href="#store-locator" data-action="scroll-to-locator" title="Find nearest store on the map" aria-label="Find nearest store on the embedded map"><span aria-hidden="true">⌖</span><span class="search-location-label">Find nearest store</span><span class="search-location-mobile-label" aria-hidden="true">Map</span></a>
          <button class="button button-orange" type="submit">Find it <span aria-hidden="true">→</span></button>
        </form>
        <div class="search-hint"><span>POPULAR &nbsp; <strong>GROCERIES</strong> &nbsp; · &nbsp; <strong>A CLEANER</strong> &nbsp; · &nbsp; <strong>IRD NUMBER</strong></span></div>
      </div>
      <div class="hero-caption"><span>TĀMAKI MAKAURAU, NEW ZEALAND</span><span>LIVE A LITTLE EASIER</span></div>
    </div>
  </section>
  <div class="city-ticker" aria-label="Auckland life, at your pace">
    <div class="ticker-track" aria-hidden="true"><span>GOOD TO FEEL AT HOME</span><i>✳</i><span>TĀMAKI MAKAURAU</span><i>✳</i><span>LOCAL KNOW-HOW</span><i>✳</i><span>GOOD TO FEEL AT HOME</span><i>✳</i><span>TĀMAKI MAKAURAU</span><i>✳</i><span>LOCAL KNOW-HOW</span><i>✳</i></div>
  </div>
  <section class="section-wrap directory-section" id="about">
    <div class="section-head"><div><div class="section-kicker">MY AUCKLAND</div><h2>Choose where to start.</h2></div></div>
    <div class="directory-grid">
      <a class="directory-card" href="#save" data-cursor="view"><span class="card-icon">${svgIcon('basket')}</span><span class="card-number">01 / SAVE</span><h3>Grocery<br>compare</h3><p>Pak'nSave vs Woolworths vs New World — this week.</p><p class="card-detail">See the cheapest basket before you shop. Potential to save $30–$50 a week.*</p><span class="card-link">Compare all 50 grocery staples <span>↗</span></span></a>
      <a class="directory-card" href="#fix" data-cursor="view"><span class="card-icon">${svgIcon('tools')}</span><span class="card-number">02 / FIX</span><h3>Local<br>services</h3><p>Vetted cleaners, movers, handymen &amp; gardeners in Auckland.</p><p class="card-detail">ID-checked. Reviewed. No Facebook drama.</p><span class="card-link">Meet local providers <span>↗</span></span></a>
      <a class="directory-card" href="#settle" data-cursor="view"><span class="card-icon">${svgIcon('home')}</span><span class="card-number">03 / SETTLE</span><h3>Newcomer<br>guides</h3><p>Clear answers for the things you need to get sorted.</p><p class="card-detail">IRD, banking, transport, flatting, and work — explained simply.</p><span class="card-link">Browse newcomer guides <span>↗</span></span></a>
    </div>
    <p class="savings-note">*Savings vary with your basket and current store prices. Sample prices in this prototype are illustrative, not live supermarket pricing.</p>
  </section>
  <section id="store-locator" class="section-wrap store-locator-section scroll-mt-24" aria-labelledby="store-locator-title">
    <div class="section-head store-locator-head">
      <div>
        <div class="section-kicker">LIVE MAP · AUCKLAND</div>
        <h2 id="store-locator-title">What’s near me.</h2>
      </div>
      <p>Locate supermarkets and everyday essentials near you, compare distances, and open directions right from the homepage.</p>
    </div>
    <div class="store-locator-shell">
      <div class="store-locator-toolbar">
        <form class="locator-search-form" id="locator-search-form">
          ${svgIcon('search')}
          <input id="locator-search-input" type="search" placeholder="Search a suburb or street (e.g. Mt Eden, Takapuna, Henderson)…" aria-label="Search an Auckland suburb or address">
          <button class="button button-dark button-small" type="submit">Go</button>
        </form>
        <div class="locator-actions">
          <button class="button button-orange button-small locator-gps-btn" type="button" id="locator-gps-btn">
            <span aria-hidden="true">⌖</span>
            <span class="locator-gps-label">Use my location</span>
          </button>
          <button class="button button-light button-small locator-nearby-btn" type="button" id="locator-nearby-btn" title="Scan live nearby places around the map using OpenStreetMap">
            <span aria-hidden="true">◎</span>
            <span>Scan area</span>
          </button>
        </div>
      </div>
      <div class="locator-filters" role="group" aria-label="Filter map locations">
        <button class="filter-chip active" type="button" data-map-filter="All">All stores</button>
        <button class="filter-chip" type="button" data-map-filter="PAK'nSAVE">PAK'nSAVE</button>
        <button class="filter-chip" type="button" data-map-filter="Woolworths">Woolworths</button>
        <button class="filter-chip" type="button" data-map-filter="New World">New World</button>
        <button class="filter-chip" type="button" data-map-filter="Nearby">Live nearby</button>
      </div>
      <div class="locator-status" id="locator-status" aria-live="polite">Showing ${aucklandStores.length} Auckland supermarkets · Tap a pin or use your location to sort by distance.</div>
      <div class="store-locator-grid">
        <div class="locator-map-wrap">
          <div id="store-locator-map" class="locator-map" role="region" aria-label="Interactive map of Auckland supermarkets and nearby places"></div>
          <div class="locator-map-legend" aria-label="Map marker legend">
            <span><i class="legend-dot legend-pak"></i>PAK'nSAVE</span>
            <span><i class="legend-dot legend-wool"></i>Woolworths</span>
            <span><i class="legend-dot legend-nw"></i>New World</span>
            <span><i class="legend-dot legend-nearby"></i>Nearby place</span>
            <span><i class="legend-dot legend-user"></i>You</span>
          </div>
        </div>
        <aside class="locator-sidebar" aria-label="Nearby places list">
          <div class="locator-list-head">
            <span id="locator-list-heading">Auckland supermarkets</span>
            <span id="locator-list-count" class="locator-count-badge">${aucklandStores.length}</span>
          </div>
          <div class="locator-list" id="locator-list"></div>
        </aside>
      </div>
      <p class="locator-footnote">Map tiles © Esri · Nearby places © OpenStreetMap contributors · Distances are straight-line estimates; verify live hours and prices directly with each store.</p>
    </div>
  </section>
  <section class="trust-strip" aria-label="Our commitments">
    <div><span class="trust-icon">✓</span><strong>100% Free for Users</strong></div>
    <span class="trust-divider" aria-hidden="true"></span>
    <div><span class="trust-icon">⌖</span><strong>Auckland-Based</strong></div>
    <span class="trust-divider" aria-hidden="true"></span>
    <div><span class="trust-icon">⌂</span><strong>Verified Providers Only</strong></div>
    <p>Provider cards shown are sample profiles; checks are required before real listings or bookings.</p>
  </section>
  <section class="cta-band arrival-cta"><div><div class="section-kicker">FREE ARRIVAL CHECKLIST</div><h2>Start your Auckland life with a clear plan.</h2><p>Six practical steps to help you get started.</p></div><div class="arrival-actions"><a class="button button-dark" href="#settle">Get your free checklist <span aria-hidden="true">↗</span></a></div></section>`;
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
  clearInterval(heroSlideshowTimer);
  heroSlideshowTimer = null;
  destroyStoreLocator();
  const path = getPath();
  const section = path.split('/')[0];
  const isHomeRoute = !['save', 'fix', 'settle', 'search'].includes(section);
  document.body.classList.toggle('home-view', isHomeRoute);
  revealObserver?.disconnect();
  revealObserver = null;
  app.classList.remove('page-enter');
  closeModal();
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
  siteHeader.classList.remove('menu-open');
  document.body.classList.remove('menu-open');
  document.title = isHomeRoute ? 'My Auckland — Save money. Fix your place. Settle in faster.' : `${section[0].toUpperCase()}${section.slice(1)} — My Auckland`;
  if (section === 'save') document.querySelector('#product-list').innerHTML = productCards();
  if (section === 'fix') document.querySelector('#provider-grid').innerHTML = providerCards();
  if (section === 'settle') restoreChecklist();
  void app.offsetWidth;
  app.classList.add('page-enter');
  if (section === 'store-locator') {
    const locatorEl = document.querySelector('#store-locator');
    if (locatorEl) requestAnimationFrame(() => scrollToElement(locatorEl));
  } else {
    window.scrollTo({ top: 0, behavior: 'auto' });
    siteHeader.classList.remove('is-scrolled');
  }
  initializeHeroSlideshow();
  initializeStoreLocator();
  initializeScrollMotion();
}

function initializeHeroSlideshow() {
  const hero = app.querySelector('.home-hero');
  if (!hero) return;

  const slides = [
    'auckland-cover.png',
    'images/auckland-clocktower.png',
    'images/auckland-harbour.png',
    'images/auckland-night-lights.png',
    'images/auckland-artwork.png',
    'images/auckland-skytower-dusk.png',
    'images/auckland-skytower-night.png'
  ];
  const layers = [...hero.querySelectorAll('.hero-slide')];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let currentIndex = 0;
  let activeLayer = 0;

  if (reducedMotion || layers.length < 2) return;

  const showSlide = direction => {
    const nextIndex = (currentIndex + direction + slides.length) % slides.length;
    const image = new Image();
    image.onload = () => {
      const nextLayerIndex = 1 - activeLayer;
      const nextLayer = layers[nextLayerIndex];
      nextLayer.src = slides[nextIndex];
      requestAnimationFrame(() => {
        nextLayer.classList.add('is-active');
        layers[activeLayer].classList.remove('is-active');
        activeLayer = nextLayerIndex;
        currentIndex = nextIndex;
      });
    };
    image.onerror = () => console.error(`Unable to load slideshow image: ${slides[nextIndex]}`);
    image.src = slides[nextIndex];
  };

  heroSlideshowTimer = setInterval(() => showSlide(1), 7000);
}

function initializeScrollMotion() {
  const targets = app.querySelectorAll('.section-head, .directory-card, .cta-band, .page-hero-inner, .content-heading, .product-card, .provider-card, .guide-card, .checklist, .cross-promo, .search-result, .compare-layout, .hero-actions, .trust-strip > *, .arrival-actions, .footer-promises');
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

function destroyStoreLocator() {
  if (storeLocatorMap) {
    storeLocatorMap.remove();
    storeLocatorMap = null;
  }
  storeLocatorState.markersById.clear();
  storeLocatorState.pinLayer = null;
  storeLocatorState.userLayer = null;
}

function distanceKm(a, b) {
  const toRad = value => value * Math.PI / 180;
  const earthKm = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * earthKm * Math.asin(Math.sqrt(h));
}

function formatDistance(km) {
  if (!Number.isFinite(km)) return '';
  return km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1)} km`;
}

function getLocatorReference() {
  return storeLocatorState.userPoint || storeLocatorState.searchPoint || null;
}

function chainMeta(chain) {
  if (chain === "PAK'nSAVE") return { cls: 'pin-pak', short: 'P', badge: 'PAK' };
  if (chain === 'Woolworths') return { cls: 'pin-wool', short: 'W', badge: 'WW' };
  if (chain === 'New World') return { cls: 'pin-nw', short: 'N', badge: 'NW' };
  return { cls: 'pin-nearby', short: '•', badge: 'OSM' };
}

function directionsUrl(item) {
  const ref = getLocatorReference();
  if (ref) {
    return `https://www.google.com/maps/dir/?api=1&origin=${ref.lat},${ref.lng}&destination=${item.lat},${item.lng}`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${item.name} ${item.address || 'Auckland'}`)}`;
}

function getVisibleLocatorItems() {
  const filter = storeLocatorState.filter;
  const source = filter === 'Nearby'
    ? storeLocatorState.nearbyPlaces
    : filter === 'All'
      ? aucklandStores
      : aucklandStores.filter(store => store.chain === filter);
  const ref = getLocatorReference();
  const items = source.map(item => ({
    ...item,
    distance: ref ? distanceKm(ref, item) : null
  }));
  if (ref) items.sort((a, b) => a.distance - b.distance);
  return items;
}

function setLocatorStatus(text, isBusy = false) {
  const status = document.querySelector('#locator-status');
  if (!status) return;
  status.textContent = text;
  status.classList.toggle('is-busy', isBusy);
}

function renderLocatorFallbackMap(mapEl, items) {
  const ref = getLocatorReference() || { lat: -36.875, lng: 174.755 };
  const bbox = `${(ref.lng - 0.08).toFixed(4)},${(ref.lat - 0.055).toFixed(4)},${(ref.lng + 0.08).toFixed(4)},${(ref.lat + 0.055).toFixed(4)}`;
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${encodeURIComponent(`${ref.lat},${ref.lng}`)}`;
  mapEl.innerHTML = `<iframe class="locator-fallback-frame" title="OpenStreetMap view of Auckland" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="${src}"></iframe>`;
  const heading = document.querySelector('#locator-list-heading');
  const count = document.querySelector('#locator-list-count');
  if (heading) heading.textContent = storeLocatorState.filter === 'Nearby' ? 'Live nearby places' : 'Auckland supermarkets';
  if (count) count.textContent = String(items.length);
}

function renderLocatorView(options = {}) {
  const listEl = document.querySelector('#locator-list');
  const headingEl = document.querySelector('#locator-list-heading');
  const countEl = document.querySelector('#locator-list-count');
  const mapEl = document.querySelector('#store-locator-map');
  if (!listEl || !mapEl) return;

  const items = getVisibleLocatorItems();
  const ref = getLocatorReference();
  if (headingEl) {
    headingEl.textContent = storeLocatorState.filter === 'Nearby'
      ? 'Live nearby places'
      : storeLocatorState.filter === 'All'
        ? (ref ? 'Nearest supermarkets' : 'Auckland supermarkets')
        : storeLocatorState.filter;
  }
  if (countEl) countEl.textContent = String(items.length);

  if (!items.length) {
    listEl.innerHTML = storeLocatorState.filter === 'Nearby'
      ? `<div class="locator-empty"><strong>No live places loaded yet.</strong><p>Click <em>Scan area</em> above to discover supermarkets, pharmacies, cafés, clinics and transit stops around this map view.</p></div>`
      : `<div class="locator-empty"><strong>No locations match this filter.</strong><p>Choose another store chain or tap <em>All stores</em>.</p></div>`;
  } else {
    listEl.innerHTML = items.map((item, index) => {
      const isNearest = Boolean(ref) && index === 0;
      const isActive = storeLocatorState.activeId === item.id;
      const meta = chainMeta(item.chain);
      const subtitle = item.categoryLabel || `${item.address}`;
      return `<article class="locator-item${isActive ? ' is-active' : ''}" data-locator-item="${escapeHTML(item.id)}" tabindex="0" role="button" aria-label="Show ${escapeHTML(item.name)} on the map">
        <span class="locator-item-badge ${meta.cls}" aria-hidden="true">${escapeHTML(item.glyph || meta.short)}</span>
        <div class="locator-item-body">
          <div class="locator-item-top">
            <h3>${escapeHTML(item.name)}</h3>
            ${isNearest ? '<span class="locator-nearest-pill">Nearest</span>' : ''}
          </div>
          <p>${escapeHTML(subtitle)}</p>
          <div class="locator-item-meta">
            <span>${escapeHTML(item.suburb || item.chain)}${item.distance !== null ? ` · <strong>${formatDistance(item.distance)}</strong>` : ''}</span>
            <a class="locator-directions-link" href="${directionsUrl(item)}" target="_blank" rel="noopener noreferrer" data-directions-link>Directions ↗</a>
          </div>
        </div>
      </article>`;
    }).join('');
  }

  if (!storeLocatorMap || !window.L) {
    renderLocatorFallbackMap(mapEl, items);
    return;
  }

  const { pinLayer, userLayer } = storeLocatorState;
  pinLayer.clearLayers();
  userLayer.clearLayers();
  storeLocatorState.markersById.clear();

  if (storeLocatorState.userPoint) {
    L.marker([storeLocatorState.userPoint.lat, storeLocatorState.userPoint.lng], {
      icon: L.divIcon({
        className: 'map-pin-wrapper',
        html: '<span class="map-user-dot" aria-label="Your location"></span>',
        iconSize: [22, 22],
        iconAnchor: [11, 11]
      }),
      zIndexOffset: 1000
    }).addTo(userLayer).bindPopup('<strong>You are here</strong><br>Distances are calculated from this point.');
  } else if (storeLocatorState.searchPoint) {
    L.marker([storeLocatorState.searchPoint.lat, storeLocatorState.searchPoint.lng], {
      icon: L.divIcon({
        className: 'map-pin-wrapper',
        html: '<span class="map-search-dot" aria-label="Searched location"></span>',
        iconSize: [20, 20],
        iconAnchor: [10, 10]
      }),
      zIndexOffset: 900
    }).addTo(userLayer).bindPopup(`<strong>${escapeHTML(storeLocatorState.searchLabel || 'Selected area')}</strong><br>Showing distances from here.`);
  }

  items.forEach((item, index) => {
    const meta = chainMeta(item.chain);
    const isActive = storeLocatorState.activeId === item.id;
    const isNearest = Boolean(ref) && index === 0;
    const marker = L.marker([item.lat, item.lng], {
      icon: L.divIcon({
        className: 'map-pin-wrapper',
        html: `<span class="map-pin ${meta.cls}${isActive ? ' is-active' : ''}${isNearest ? ' is-nearest' : ''}">${escapeHTML(item.glyph || meta.short)}</span>`,
        iconSize: isActive ? [36, 36] : [30, 30],
        iconAnchor: isActive ? [18, 18] : [15, 15],
        popupAnchor: [0, -16]
      }),
      zIndexOffset: isActive ? 800 : isNearest ? 500 : 100
    });
    const distLine = item.distance !== null ? `<div class="popup-dist">${formatDistance(item.distance)} away${isNearest ? ' · Nearest' : ''}</div>` : '';
    marker.bindPopup(`<div class="locator-popup">
      <div class="popup-kicker">${escapeHTML(item.categoryLabel || item.chain)}</div>
      <strong>${escapeHTML(item.name)}</strong>
      <div class="popup-addr">${escapeHTML(item.address || item.suburb || 'Auckland')}</div>
      ${distLine}
      <a class="popup-link" href="${directionsUrl(item)}" target="_blank" rel="noopener noreferrer">Open directions ↗</a>
    </div>`);
    marker.on('click', () => selectLocatorItem(item.id, false));
    marker.addTo(pinLayer);
    storeLocatorState.markersById.set(item.id, marker);
  });

  if (options.fitBounds && items.length) {
    const points = items.slice(0, ref ? 6 : items.length).map(item => [item.lat, item.lng]);
    if (ref) points.push([ref.lat, ref.lng]);
    storeLocatorMap.fitBounds(L.latLngBounds(points), { padding: [38, 38], maxZoom: ref ? 14 : 13 });
  }
}

function selectLocatorItem(id, panMap = true) {
  storeLocatorState.activeId = id;
  const listEl = document.querySelector('#locator-list');
  document.querySelectorAll('[data-locator-item]').forEach(card => {
    const active = card.dataset.locatorItem === id;
    card.classList.toggle('is-active', active);
    if (active && !panMap && listEl) {
      const targetTop = Math.max(0, card.offsetTop - listEl.offsetTop - 12);
      listEl.scrollTo({ top: targetTop, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  });
  if (!storeLocatorMap) return;
  const marker = storeLocatorState.markersById.get(id);
  const allItems = [...aucklandStores, ...storeLocatorState.nearbyPlaces];
  const item = allItems.find(entry => entry.id === id);
  if (!item || !marker) return;
  storeLocatorState.markersById.forEach((m, key) => {
    const el = m.getElement()?.querySelector('.map-pin');
    if (el) el.classList.toggle('is-active', key === id);
    m.setZIndexOffset(key === id ? 800 : 100);
  });
  if (panMap) {
    storeLocatorMap.flyTo([item.lat, item.lng], Math.max(storeLocatorMap.getZoom(), 14), { duration: 0.65 });
  }
  marker.openPopup();
}

function locateUserOnMap() {
  const button = document.querySelector('#locator-gps-btn');
  const label = button?.querySelector('.locator-gps-label');
  if (!navigator.geolocation) {
    showToast('Location services are not available in this browser.');
    setLocatorStatus('Location services are unavailable in this browser. Try searching a suburb instead.');
    return;
  }
  const reset = () => {
    if (button) button.disabled = false;
    if (label) label.textContent = 'Use my location';
  };
  if (button) button.disabled = true;
  if (label) label.textContent = 'Locating…';
  setLocatorStatus('Finding your location…', true);

  navigator.geolocation.getCurrentPosition(position => {
    reset();
    const { latitude, longitude } = position.coords;
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
      setLocatorStatus('Could not read your coordinates. Try searching a suburb instead.');
      return;
    }
    storeLocatorState.userPoint = { lat: latitude, lng: longitude };
    storeLocatorState.searchPoint = null;
    storeLocatorState.searchLabel = '';
    if (storeLocatorState.filter === 'Nearby') storeLocatorState.filter = 'All';
    document.querySelectorAll('[data-map-filter]').forEach(chip => chip.classList.toggle('active', chip.dataset.mapFilter === storeLocatorState.filter));
    renderLocatorView({ fitBounds: true });
    const nearest = getVisibleLocatorItems()[0];
    if (nearest) {
      storeLocatorState.activeId = nearest.id;
      setLocatorStatus(`Sorted by distance from you · Nearest is ${nearest.name} (${formatDistance(nearest.distance)}).`);
      selectLocatorItem(nearest.id, false);
    } else {
      setLocatorStatus('Location pinned. Click "Scan area" to discover nearby places.');
    }
  }, error => {
    reset();
    const message = error.code === 1
      ? 'Location permission was denied. Search a suburb above to check distances.'
      : error.code === 2
        ? 'Your location is unavailable right now. Try searching a suburb.'
        : 'Location timed out. Try again or search a suburb above.';
    setLocatorStatus(message);
    showToast(message);
  }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 });
}

async function searchLocatorSuburb(rawQuery) {
  const query = rawQuery.trim();
  if (!query) return;
  const key = query.toLowerCase();
  const localMatch = Object.entries(aucklandSuburbs).find(([name]) => key === name || key.includes(name));
  let point = localMatch ? { lat: localMatch[1].lat, lng: localMatch[1].lng } : null;
  let label = localMatch ? localMatch[1].label : query;

  setLocatorStatus(`Searching for “${query}”…`, true);
  if (!point) {
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=nz&viewbox=174.4,-36.6,175.1,-37.1&bounded=0&q=${encodeURIComponent(`${query}, Auckland`)}`;
      const response = await fetch(url, { headers: { Accept: 'application/json' } });
      if (response.ok) {
        const data = await response.json();
        if (data.length) {
          point = { lat: Number(data[0].lat), lng: Number(data[0].lon) };
          label = data[0].display_name.split(',').slice(0, 2).join(', ');
        }
      }
    } catch {
      // Fallback handled below
    }
  }

  if (!point) {
    setLocatorStatus(`Couldn’t find “${query}” in Auckland. Try a suburb like Mt Eden, Takapuna or Manukau.`);
    return;
  }

  storeLocatorState.searchPoint = point;
  storeLocatorState.searchLabel = label;
  storeLocatorState.userPoint = null;
  renderLocatorView({ fitBounds: true });
  const nearest = getVisibleLocatorItems()[0];
  if (nearest) {
    setLocatorStatus(`Showing places near ${label} · Nearest is ${nearest.name} (${formatDistance(nearest.distance)}).`);
  } else {
    setLocatorStatus(`Centered on ${label}. Tap "Scan area" to find live nearby places.`);
  }
}

async function scanNearbyPlaces() {
  const button = document.querySelector('#locator-nearby-btn');
  const center = storeLocatorState.userPoint
    || storeLocatorState.searchPoint
    || (storeLocatorMap ? storeLocatorMap.getCenter() : { lat: -36.8485, lng: 174.7633 });
  if (button) button.disabled = true;
  setLocatorStatus('Scanning live OpenStreetMap places within 1.5 km…', true);

  const query = `[out:json][timeout:12];
(
  node["shop"="supermarket"](around:1500,${center.lat},${center.lng});
  node["amenity"="pharmacy"](around:1200,${center.lat},${center.lng});
  node["amenity"="cafe"](around:900,${center.lat},${center.lng});
  node["amenity"="clinic"](around:1500,${center.lat},${center.lng});
  node["amenity"="doctors"](around:1500,${center.lat},${center.lng});
  node["public_transport"="station"](around:1500,${center.lat},${center.lng});
);
out body 28;`;

  const categoryInfo = tags => {
    if (tags.shop === 'supermarket') return { label: 'Supermarket', glyph: 'S' };
    if (tags.amenity === 'pharmacy') return { label: 'Pharmacy', glyph: '+' };
    if (tags.amenity === 'cafe') return { label: 'Café', glyph: 'C' };
    if (tags.amenity === 'clinic' || tags.amenity === 'doctors') return { label: 'Health clinic', glyph: 'H' };
    if (tags.public_transport === 'station') return { label: 'Transit station', glyph: 'T' };
    return { label: 'Nearby place', glyph: '•' };
  };

  try {
    const response = await fetch('https://overpass-api.de/api/interpreter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
      body: `data=${encodeURIComponent(query)}`
    });
    if (!response.ok) throw new Error('Overpass unavailable');
    const data = await response.json();
    const seen = new Set();
    const places = (data.elements || [])
      .filter(el => el.tags && el.tags.name && Number.isFinite(el.lat) && Number.isFinite(el.lon))
      .map(el => {
        const info = categoryInfo(el.tags);
        const street = [el.tags['addr:housenumber'], el.tags['addr:street']].filter(Boolean).join(' ');
        return {
          id: `osm-${el.id}`,
          name: el.tags.name,
          chain: 'Nearby',
          categoryLabel: info.label,
          glyph: info.glyph,
          suburb: el.tags['addr:suburb'] || info.label,
          address: street || `${info.label} · OpenStreetMap`,
          lat: el.lat,
          lng: el.lon
        };
      })
      .filter(place => {
        const key = place.name.toLowerCase();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      })
      .slice(0, 24);

    storeLocatorState.nearbyPlaces = places;
    storeLocatorState.filter = 'Nearby';
    document.querySelectorAll('[data-map-filter]').forEach(chip => chip.classList.toggle('active', chip.dataset.mapFilter === 'Nearby'));
    if (!places.length) {
      setLocatorStatus('No named live places returned in this radius. Try zooming or searching another suburb.');
    } else {
      setLocatorStatus(`Found ${places.length} live nearby places via OpenStreetMap.`);
    }
    renderLocatorView({ fitBounds: places.length > 0 });
  } catch {
    setLocatorStatus('Live OpenStreetMap scan is busy right now. Your Auckland supermarket pins are still ready to browse.');
    showToast('Could not load live nearby places right now. Please try again in a moment.');
  } finally {
    if (button) button.disabled = false;
  }
}

function initializeStoreLocator() {
  const mapEl = document.querySelector('#store-locator-map');
  if (!mapEl) return;

  if (window.L) {
    storeLocatorMap = L.map(mapEl, {
      center: [-36.875, 174.755],
      zoom: 11,
      scrollWheelZoom: false,
      zoomControl: true
    });
    const primaryTiles = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}', {
      attribution: 'Tiles &copy; Esri &middot; Nearby &copy; OpenStreetMap contributors',
      maxZoom: 19
    }).addTo(storeLocatorMap);

    primaryTiles.once('tileerror', () => {
      if (storeLocatorState.tileFallbackUsed || !storeLocatorMap) return;
      storeLocatorState.tileFallbackUsed = true;
      L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri &middot; Nearby &copy; OpenStreetMap contributors',
        maxZoom: 19
      }).addTo(storeLocatorMap);
    });

    storeLocatorState.pinLayer = L.layerGroup().addTo(storeLocatorMap);
    storeLocatorState.userLayer = L.layerGroup().addTo(storeLocatorMap);

    // Enable wheel zoom only after clicking into the map so page scrolling stays smooth
    storeLocatorMap.on('focus', () => storeLocatorMap?.scrollWheelZoom.enable());
    storeLocatorMap.on('blur', () => storeLocatorMap?.scrollWheelZoom.disable());
  }

  document.querySelectorAll('[data-map-filter]').forEach(chip => {
    chip.classList.toggle('active', chip.dataset.mapFilter === storeLocatorState.filter);
    chip.addEventListener('click', () => {
      storeLocatorState.filter = chip.dataset.mapFilter;
      document.querySelectorAll('[data-map-filter]').forEach(btn => btn.classList.toggle('active', btn === chip));
      if (storeLocatorState.filter === 'Nearby' && !storeLocatorState.nearbyPlaces.length) {
        renderLocatorView();
        scanNearbyPlaces();
        return;
      }
      renderLocatorView({ fitBounds: true });
      const items = getVisibleLocatorItems();
      setLocatorStatus(
        storeLocatorState.filter === 'Nearby'
          ? `Showing ${items.length} live nearby places via OpenStreetMap.`
          : `Showing ${items.length} ${storeLocatorState.filter === 'All' ? 'Auckland supermarkets' : `${storeLocatorState.filter} stores`}.`
      );
    });
  });

  document.querySelector('#locator-gps-btn')?.addEventListener('click', locateUserOnMap);
  document.querySelector('#locator-nearby-btn')?.addEventListener('click', scanNearbyPlaces);
  document.querySelector('#locator-search-form')?.addEventListener('submit', event => {
    event.preventDefault();
    const input = document.querySelector('#locator-search-input');
    if (input) searchLocatorSuburb(input.value);
  });
  document.querySelector('#locator-list')?.addEventListener('click', event => {
    if (event.target.closest('[data-directions-link]')) return;
    const card = event.target.closest('[data-locator-item]');
    if (card) selectLocatorItem(card.dataset.locatorItem, true);
  });
  document.querySelector('#locator-list')?.addEventListener('keydown', event => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    if (event.target.closest('[data-directions-link]')) return;
    const card = event.target.closest('[data-locator-item]');
    if (!card) return;
    event.preventDefault();
    selectLocatorItem(card.dataset.locatorItem, true);
  });

  renderLocatorView({ fitBounds: true });
  setTimeout(() => storeLocatorMap?.invalidateSize(), 250);
}

function scrollToStoreLocator() {
  const el = document.querySelector('#store-locator');
  if (el) {
    scrollToElement(el);
    const gpsBtn = document.querySelector('#locator-gps-btn');
    if (gpsBtn) {
      gpsBtn.classList.remove('is-pulsing');
      void gpsBtn.offsetWidth;
      gpsBtn.classList.add('is-pulsing');
      setTimeout(() => gpsBtn.classList.remove('is-pulsing'), 1800);
    }
    return;
  }
  window.addEventListener('hashchange', () => {
    const nextEl = document.querySelector('#store-locator');
    if (nextEl) requestAnimationFrame(() => scrollToElement(nextEl));
  }, { once: true });
  location.hash = 'store-locator';
}

function openModal({ title, description, fields, submit, footer = '', eyebrow = 'AUCKLAND LIFE' }) {
  document.body.classList.add('modal-open');
  modalRoot.innerHTML = `<div class="modal-backdrop" data-modal-backdrop><section class="modal" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button class="modal-close" type="button" aria-label="Close dialog">×</button><div class="section-kicker">${eyebrow}</div><h2 id="modal-title">${title}</h2><p>${description}</p><form class="modal-form">${fields}<button class="button button-orange" type="submit">${submit} <span aria-hidden="true">→</span></button></form>${footer}</section></div>`;
  modalRoot.querySelector('.modal')?.focus({ preventScroll: true });
}

function contactModal() {
  openModal({
    eyebrow: 'MY AUCKLAND / CONTACT',
    title: 'Contact us.',
    description: 'Send us a note or question. This prototype does not send or store form details yet.',
    fields: '<label>Email address<input name="email" type="email" autocomplete="email" required placeholder="you@example.com"></label><label>Message<textarea name="message" rows="4" required placeholder="What would you like to ask?"></textarea></label>',
    submit: 'Send message',
    footer: `<div class="modal-contact-footer">
      <a class="modal-contact-email" href="mailto:wechetich@gmail.com"><span>Email:</span> wechetich@gmail.com</a>
      <div class="modal-social-icons" role="group" aria-label="Social media icons">
        <span class="modal-social-icon" role="img" aria-label="Facebook">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 21v-8h2.8l.4-3H15V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.4-.1-2.6-.1-2.7 0-4.5 1.6-4.5 4.6V10H8.5v3h2.7v8H15Z"/></svg>
        </span>
        <span class="modal-social-icon" role="img" aria-label="TikTok">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3h3c.3 2 1.5 3.4 4 3.8v3.1a8.2 8.2 0 0 1-4-1.6v7.1a6.2 6.2 0 1 1-6.2-6.2c.4 0 .8 0 1.2.1v3.2a3.1 3.1 0 1 0 1.9 2.9V3Z"/></svg>
        </span>
        <span class="modal-social-icon" role="img" aria-label="Instagram">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/></svg>
        </span>
      </div>
    </div>`
  });
}

function closeModal() {
  modalRoot.innerHTML = '';
  document.body.classList.remove('modal-open');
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
  if (action === 'contact') contactModal();
  if (action === 'scroll-to-locator') {
    event.preventDefault();
    scrollToStoreLocator();
    return;
  }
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
    closeModal();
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
  if (event.target.matches('[data-modal-backdrop], .modal-close')) closeModal();
  if (event.target.matches('.menu-toggle') || event.target.closest('.menu-toggle')) {
    const nav = document.querySelector('.mobile-nav');
    const open = nav.classList.toggle('open');
    siteHeader.classList.toggle('menu-open', open);
    document.body.classList.toggle('menu-open', open);
    document.querySelector('.menu-toggle').setAttribute('aria-expanded', String(open));
    document.querySelector('.menu-toggle').setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  } else if (!event.target.closest('.mobile-nav')) {
    document.querySelector('.mobile-nav').classList.remove('open');
    siteHeader.classList.remove('menu-open');
    document.body.classList.remove('menu-open');
    document.querySelector('.menu-toggle').setAttribute('aria-expanded', 'false');
    document.querySelector('.menu-toggle').setAttribute('aria-label', 'Open menu');
  }
});

document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  closeModal();
  const menuToggle = document.querySelector('.menu-toggle');
  if (document.querySelector('.mobile-nav').classList.contains('open')) {
    document.querySelector('.mobile-nav').classList.remove('open');
    siteHeader.classList.remove('menu-open');
    document.body.classList.remove('menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
    menuToggle.focus();
  }
});

window.addEventListener('hashchange', render);
render();

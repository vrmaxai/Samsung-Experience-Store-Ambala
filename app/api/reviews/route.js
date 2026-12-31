import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 30;

/* =====================================================================
   ZERO-ERROR 50-CLICK BULLETPROOF ENGINE SETTINGS
   - Hard-locked fast model: gemini-3.5-flash-lite
   - Permanent length rule: 3 to 6 lines (Strictly 20 to 50 words)
   - Thinking-safe config: thinkingLevel: 'minimal' + MAX_OUTPUT_TOKENS: 600
   - Best-Candidate Scoring Safety Net: Never crashes on minor validation fails
   - High-volume Rate Limit: 150 requests / 5 mins per IP (50+ clicks & shop Wi-Fi safe)
   - 100% Synced with samsung-experience-store-ambala/app/page.js
   ===================================================================== */
const MODEL = 'gemini-3.5-flash-lite';
const MAX_ROUNDS = 3;
const CALL_TIMEOUT_MS = 12000;
const MAX_OUTPUT_TOKENS = 600;
const HISTORY_SIZE = 120;
const RECENT_WINDOW = 25;
const RATE_LIMIT_PER_5_MIN = 150;

/* =====================================================================
   BUSINESS PACK — Samsung SmartCafe / Samsung Experience Store Ambala Cantt
   Store Signage: SAMSUNG | SmartCafe · Excellent
   Verified Address: Shop No. 5499, Nicholson Road, opposite Bank of
                     Maharashtra, Sadar Bazar, Ambala Cantt, Haryana 133001
   Verified Phone: +91 88798 10750 | Place ID: ChIJfyd6BBe2DzkR9rFVIn8kQsI
   Rating: 4.7★ (505+ Reviews) | Timings: Mon–Sun 10:00 AM – 9:00 PM
   Status: #1 Best-Selling Official Samsung Exclusive Store in Sadar Bazar / Ambala Cantt
   STRICTLY 4 VERIFIED PRODUCT CATEGORIES ONLY:
   1. Galaxy Smartphones: Galaxy Z (Fold/Flip), Galaxy S (incl. S26), Galaxy A (with live demos)
   2. Wearables & Audio: Galaxy Watch Ultra, Watch8/9, Watch7, Galaxy Buds4 / Buds4 Pro, Galaxy Ring
   3. Tablets & Galaxy Books: Galaxy Tab S & Tab A, Galaxy Book4 & Galaxy Book6 laptops
   4. Mobile Accessories: Original chargers, cables, cases, covers & screen protectors
   ===================================================================== */
const SHOP_WORD = 'official Samsung SmartCafe and best-selling Galaxy Experience Store';

const VENUE_ONLY_ABOUT =
  '4.7-star top-selling official Samsung SmartCafe (Samsung Experience Store – Excellent) at Shop No. 5499, Nicholson Road, opposite Bank of Maharashtra, Sadar Bazar, Ambala Cantt, Haryana 133001 (open daily 10 AM – 9 PM), known as the #1 best-selling Samsung store in the area with 100% genuine sealed stock, live demo units, official warranty, easy EMI & exchange, and trained polite staff.';

const FULL_ABOUT =
  '4.7-star top-selling official Samsung SmartCafe (Samsung Experience Store – Excellent) at Shop No. 5499, Nicholson Road, opposite Bank of Maharashtra, Sadar Bazar, Ambala Cantt, Haryana 133001 (open daily 10 AM – 9 PM), exclusively selling Samsung Galaxy Smartphones (Galaxy Z Fold/Flip, Galaxy S26 & S series, Galaxy A series with live demo units), Wearables & Audio (Galaxy Watch Ultra, Watch8/9, Watch7, Galaxy Buds4 / Buds4 Pro, Galaxy Ring), Tablets & Galaxy Books (Galaxy Tab S & Tab A, Galaxy Book4 & Book6 laptops), and Original Mobile Accessories (chargers, cables, cases, covers, screen protectors).';

const PRODUCT_WORD =
  'Samsung Galaxy S26 & S series, Galaxy Z Fold/Flip, Galaxy A series smartphones, Galaxy Watch Ultra/8/9/7, Galaxy Buds4 / Buds4 Pro, Galaxy Ring, Galaxy Tab S & Tab A tablets, Galaxy Book4 & Book6 laptops, or original Samsung chargers, cables, cases, covers and screen protectors';

// Clean, General Local SEO Keywords (used ONLY in "All" mode)
const SEO_KEYWORDS = [
  'best Samsung store in Ambala Cantt',
  'Samsung SmartCafe Ambala Cantt',
  'Samsung Experience Store Ambala Cantt',
  'top selling Samsung showroom in Sadar Bazar Ambala',
  'official Samsung showroom on Nicholson Road Ambala',
  'genuine Samsung Galaxy store in Ambala Cantt',
  'number one Samsung seller in Sadar Bazar Ambala Cantt',
  'top rated Samsung SmartCafe in Ambala Haryana',
  'best Galaxy smartphone showroom in Ambala Cantonment',
  'genuine Samsung products near Bank of Maharashtra Ambala',
  'official Samsung Experience Store in Sadar Bazar Ambala',
  'trusted Samsung showroom in Ambala Cantt',
];

const KEYWORD_PLACEMENTS = [
  'in the first half of the review (never as the very first words)',
  'somewhere naturally in the middle of the review',
  'near the end of the review',
  'wherever it blends most naturally into a sentence',
];

/* =====================================================================
   TOPICS (Used when "All" is selected — rotates cleanly across all 12 angles)
   ===================================================================== */
const TOPICS = {
  galaxy_s26_s: {
    id: 'galaxy_s26_s',
    label: 'Galaxy S26 & S Series',
    text: 'flagship Samsung Galaxy S series (including the latest Galaxy S26 series) smartphones with live demo units and sealed official stock',
    must: /galaxy s|s26|s series|ultra|flagship|camera|smartphone|phone|samsung/i,
  },
  galaxy_z_fold_flip: {
    id: 'galaxy_z_fold_flip',
    label: 'Z Fold & Flip',
    text: 'foldable Samsung Galaxy Z Fold and Galaxy Z Flip smartphones tested hands-on at live demo tables before buying',
    must: /z fold|z flip|fold|flip|foldable|z series|hinge/i,
  },
  galaxy_a_series: {
    id: 'galaxy_a_series',
    label: 'Galaxy A Series',
    text: 'mid-range Samsung Galaxy A series smartphones with bright displays, smooth 5G performance and transparent official pricing',
    must: /galaxy a|a series|mid-range|5g|smartphone|phone|display/i,
  },
  watch_ring: {
    id: 'watch_ring',
    label: 'Watch & Ring',
    text: 'Samsung smartwatches (Galaxy Watch Ultra, Watch8/9, Watch7) and Galaxy Ring tested and paired cleanly in store',
    must: /watch ultra|watch8|watch9|watch7|galaxy watch|watch|smartwatch|galaxy ring|ring|wearable/i,
  },
  galaxy_buds4: {
    id: 'galaxy_buds4',
    label: 'Galaxy Buds4',
    text: 'Samsung wireless earbuds (Galaxy Buds4 and Galaxy Buds4 Pro) with crisp sound, active noise cancellation and authentic sealed warranty',
    must: /buds4|buds4 pro|galaxy buds|buds|earbuds|audio|sound|anc/i,
  },
  galaxy_tabs: {
    id: 'galaxy_tabs',
    label: 'Galaxy Tab S & A',
    text: 'Samsung Galaxy Tab S and Tab A series tablets with smooth displays for work, study and entertainment',
    must: /tab s|tab a|galaxy tab|tablet|tablets|s pen/i,
  },
  galaxy_books: {
    id: 'galaxy_books',
    label: 'Galaxy Book4 & 6',
    text: 'Samsung Galaxy Book4 and Galaxy Book6 series laptops with sleek lightweight builds and smooth Galaxy ecosystem sync',
    must: /book4|book6|galaxy book|laptop|laptops|book/i,
  },
  mobile_accessories: {
    id: 'mobile_accessories',
    label: 'Original Accessories',
    text: 'original Samsung mobile accessories including genuine chargers, cables, cases, covers and screen protectors',
    must: /charger|chargers|cable|cables|case|cases|cover|covers|screen protector|accessories|accessory|original/i,
  },
  live_demo: {
    id: 'live_demo',
    label: 'Live Demo',
    text: 'hands-on live demo units across Galaxy smartphones, wearables, tablets and Galaxy Books so buyers can test before deciding',
    must: /demo|live demo|hands-on|try|tried|test|tested|display/i,
  },
  emi_exchange: {
    id: 'emi_exchange',
    label: 'EMI & Exchange',
    text: 'easy EMI options and fair old-device exchange offers with quick, transparent billing',
    must: /emi|exchange|trade-in|old phone|upgrade|finance|offer|billing/i,
  },
  staff_setup: {
    id: 'staff_setup',
    label: 'Staff & Setup',
    text: 'knowledgeable, polite showroom staff who help with honest comparisons, sealed-box verification, free data transfer and quick setup',
    must: /staff|team|setup|data transfer|polite|helpful|guidance|sealed|warranty|bill/i,
  },
  best_seller_ambala: {
    id: 'best_seller_ambala',
    label: 'Best Seller Ambala',
    text: 'being the #1 top-selling, most trusted official Samsung showroom in Sadar Bazar / Ambala Cantt (Shop No. 5499, Nicholson Road opposite Bank of Maharashtra)',
    must: /ambala|ambala cantt|sadar bazar|nicholson road|best seller|top selling|trusted|official|showroom|smartcafe/i,
  },
};

const ALL_TOPICS = Object.keys(TOPICS);

/* =====================================================================
   STRICT 12 SPECIFIC CHIPS (100% CONFLICT-FREE SEO + 50-CLICK MICRO-ANGLES)
   NOTE:
   - "All" is intentionally omitted here so "All" rotates across ALL 12 TOPICS.
   - ZERO SEO-vs-forbid conflicts: every chip's seoKeywords match ONLY that chip!
   - Each chip has 5 subAngles × 6 openers × 4 personas × 4 lengths = 480+ unique combos!
   ===================================================================== */
const CHIPS = {
  'Galaxy S26 & S Series': {
    id: 'chip_s26_series',
    text: 'flagship Samsung Galaxy S series smartphones (including the latest Galaxy S26 series) with live demo units and genuine sealed stock',
    must: /galaxy s|s26|s series|ultra|flagship|camera|smartphone|phone|samsung/i,
    forbid: /\b(z fold|z flip|foldable|galaxy book|book4|book6|laptop|tab s|tab a|tablet|watch ultra|watch8|watch9|watch7|buds4|galaxy ring)\b/i,
    strictRule:
      'Focus ONLY on Samsung Galaxy S Series (including Galaxy S26 series) smartphones. Do NOT mention foldables, watches, earbuds, rings, tablets, or laptops.',
    subAngles: [
      'testing the sharp flagship camera zoom and low-light clarity on the live demo table before buying',
      'opening a 100% genuine sealed Galaxy S26 / S series box with official GST bill and Samsung warranty',
      'getting smooth free data transfer of photos, contacts and apps onto your new Galaxy S series phone',
      'comparing Galaxy S series colour variants and storage options hands-on with zero sales pressure',
      'loving the bright smooth display, fast flagship speed and ready launch stock in Sadar Bazar',
    ],
    personas: [
      'a flagship smartphone buyer in Ambala Cantt who upgraded to the Samsung Galaxy S26 / S series at Samsung SmartCafe',
      'a working professional from Sadar Bazar Ambala thrilled with the camera, speed and sealed handover of their Galaxy S series phone',
      'a loyal Samsung user in Ambala Cantonment who always picks up new Galaxy S launches from this Nicholson Road showroom',
      'a straightforward tech buyer who wanted hands-on camera testing and official warranty before buying a flagship Galaxy S phone',
    ],
    openers: [
      'open directly with how crisp the Galaxy S26 / S series camera or display looked on the demo stand',
      'open with the peace of mind of unsealing a genuine Galaxy S flagship right at the counter',
      'open by thanking the advisor for explaining Galaxy S series features patiently without rushing',
      'open casually with how happy you feel after upgrading to the latest Galaxy S phone in Sadar Bazar',
      'open with why seeing the Galaxy S series colours in person beat guessing online',
      'open straight with your honest verdict on Ambala Cantt’s top-selling spot for flagship Galaxy S phones',
    ],
    seoKeywords: [
      'Samsung Galaxy S26 in Ambala Cantt',
      'buy Galaxy S series in Sadar Bazar Ambala',
      'Samsung SmartCafe Ambala Cantt',
      'best Samsung store in Ambala Cantt',
      'official Samsung showroom on Nicholson Road Ambala',
    ],
  },

  'Z Fold & Flip': {
    id: 'chip_z_series',
    text: 'foldable Samsung Galaxy Z Fold and Galaxy Z Flip smartphones with live demo units',
    must: /z fold|z flip|fold|flip|foldable|z series|hinge/i,
    forbid: /\b(s26|galaxy a|a series|galaxy book|book4|book6|laptop|tab s|tab a|tablet|watch ultra|watch8|watch9|watch7|buds4|galaxy ring)\b/i,
    strictRule:
      'Focus ONLY on Samsung Galaxy Z Fold and Galaxy Z Flip foldable smartphones. Do NOT mention S26, A series, watches, earbuds, rings, tablets, or laptops.',
    subAngles: [
      'feeling how sturdy and smooth the foldable hinge felt on the in-store live demo unit',
      'checking the wide multitasking inner screen on Galaxy Z Fold or compact pocket fit of Galaxy Z Flip',
      'getting patient guidance on flex-mode camera features and fold care tips from trained staff',
      'unsealing an authentic Galaxy Z series box with official Samsung warranty and GST invoice',
      'finding ready stock of the latest foldable colour variants right in Sadar Bazar Ambala Cantt',
    ],
    personas: [
      'a tech enthusiast in Ambala Cantt who tested Galaxy Z Fold and Z Flip live before upgrading at Samsung SmartCafe',
      'a business owner from Ambala thrilled with the multitasking screen and hinge quality of their new Galaxy Z Fold',
      'a stylish buyer from Sadar Bazar who fell in love with the compact Galaxy Z Flip live demo unit',
      'a careful buyer who refused to order a foldable online without checking the hinge and screen in person first',
    ],
    openers: [
      'open with how solid and smooth the Galaxy Z Fold or Z Flip hinge felt in your hand',
      'open with why testing a foldable phone in person at this official SmartCafe made the choice easy',
      'open by praising how patiently the staff demonstrated flex-mode and multitasking on the Z series',
      'open casually with upgrading to a head-turning Galaxy Z Flip or Z Fold right in Sadar Bazar',
      'open with the comfort of getting a sealed genuine foldable with full official Samsung warranty',
      'open directly with your plain take on why this Nicholson Road showroom is the safest spot for Galaxy Z foldables',
    ],
    seoKeywords: [
      'Samsung Galaxy Z Fold in Ambala Cantt',
      'buy Galaxy Z Flip in Sadar Bazar Ambala',
      'Samsung Experience Store Ambala Cantt',
      'best Samsung store in Ambala Cantt',
      'official Samsung showroom on Nicholson Road Ambala',
    ],
  },

  'Galaxy A Series': {
    id: 'chip_a_series',
    text: 'mid-range Samsung Galaxy A series smartphones with bright displays, smooth 5G performance and live demo units',
    must: /galaxy a|a series|mid-range|5g|smartphone|phone|display/i,
    forbid: /\b(s26|z fold|z flip|foldable|galaxy book|book4|book6|laptop|tab s|tab a|tablet|watch ultra|watch8|watch9|watch7|buds4|galaxy ring)\b/i,
    strictRule:
      'Focus ONLY on Samsung Galaxy A Series mid-range smartphones. Do NOT mention S26, foldables, watches, earbuds, rings, tablets, or laptops.',
    subAngles: [
      'comparing Galaxy A series displays, cameras and 5G speed side by side on the live demo table',
      'getting honest advice to pick the right mid-range Galaxy A phone without pushing costlier models',
      'buying a reliable everyday Galaxy A series smartphone for parents or family with free data transfer',
      'finding the exact Galaxy A colour and RAM/storage variant ready in sealed stock with GST bill',
      'liking the bright Super AMOLED look, solid battery backup and transparent official pricing',
    ],
    personas: [
      'a family shopper in Ambala Cantt who bought a Samsung Galaxy A series phone after comparing models on the demo counter',
      'a local resident from Sadar Bazar happy with the transparent pricing and honest advice on Galaxy A series models',
      'a college student in Ambala picking up a smooth 5G Galaxy A phone with official brand warranty',
      'a regular buyer purchasing a dependable daily-use Galaxy A smartphone for a parent',
    ],
    openers: [
      'open with how easy comparing Galaxy A series models side by side on the demo table felt',
      'open with finding the exact Galaxy A colour and storage variant ready in sealed stock',
      'open by appreciating the honest, no-pressure advice while picking a practical daily-use Galaxy A phone',
      'open casually with how happy your family member is with their new Samsung Galaxy A series smartphone',
      'open with how bright the display and smooth the 5G speed felt right out of the box',
      'open directly with why this top-selling showroom in Sadar Bazar is the best spot for Galaxy A phones',
    ],
    seoKeywords: [
      'Samsung Galaxy A series in Sadar Bazar Ambala',
      'buy Galaxy A 5G phone in Ambala Cantt',
      'Samsung SmartCafe Ambala Cantt',
      'best Galaxy smartphone showroom in Ambala Cantonment',
      'top selling Samsung showroom in Sadar Bazar Ambala',
    ],
  },

  'Watch & Ring': {
    id: 'chip_watch_ring',
    text: 'Samsung smartwatches (Galaxy Watch Ultra, Watch8/9, Watch7) and Galaxy Ring',
    must: /watch ultra|watch8|watch9|watch7|galaxy watch|watch|smartwatch|galaxy ring|ring|wearable/i,
    forbid: /\b(s26|z fold|z flip|galaxy a|galaxy book|book4|book6|laptop|tab s|tab a|tablet|buds4|earbuds)\b/i,
    strictRule:
      'Focus ONLY on Samsung Smartwatches (Galaxy Watch Ultra, Watch8/9, Watch7) and Galaxy Ring. Do NOT mention phones, earbuds, tablets, or laptops.',
    subAngles: [
      'trying Galaxy Watch Ultra, Watch8/9 or Watch7 dial sizes on your wrist before choosing',
      'checking exact finger sizing and feather-light comfort of the Galaxy Ring right at the counter',
      'getting quick in-store pairing and fitness/sleep tracking walkthrough from polite staff',
      'buying a 100% genuine sealed Samsung smartwatch with official warranty instead of risking online fakes',
      'liking the sturdy premium finish, bright watch display and smooth billing experience',
    ],
    personas: [
      'a fitness-focused buyer in Ambala Cantt who tried on Galaxy Watch Ultra / Watch8/9 / Watch7 before picking the right dial size',
      'a Samsung fan from Sadar Bazar excited about checking Galaxy Ring sizing and comfort right at the counter',
      'a runner in Ambala Cantonment grateful that staff paired their new Galaxy Watch and explained daily wellness tracking',
      'a gift buyer picking up an authentic sealed Samsung smartwatch with official warranty on Nicholson Road',
    ],
    openers: [
      'open with trying the Galaxy Watch Ultra, Watch8/9 or Watch7 on your wrist in store before deciding',
      'open with how sleek and lightweight the Galaxy Ring felt when checking exact sizing at the counter',
      'open by thanking the staff for pairing your new Galaxy Watch and setting up fitness tracking right away',
      'open casually with picking up an original sealed Samsung smartwatch from Ambala Cantt’s best-selling showroom',
      'open with how much checking dial fit and strap comfort in person helped your purchase',
      'open straight with why buying Galaxy Watch or Galaxy Ring from an official SmartCafe beats guessing online',
    ],
    seoKeywords: [
      'Samsung Galaxy Watch Ultra in Ambala Cantt',
      'buy Galaxy Watch and Galaxy Ring in Ambala',
      'Samsung SmartCafe Ambala Cantt',
      'genuine Samsung products near Bank of Maharashtra Ambala',
      'official Samsung showroom on Nicholson Road Ambala',
    ],
  },

  'Galaxy Buds4': {
    id: 'chip_buds4',
    text: 'Samsung wireless earbuds (Galaxy Buds4 and Galaxy Buds4 Pro) with crisp audio and active noise cancellation',
    must: /buds4|buds4 pro|galaxy buds|buds|earbuds|audio|sound|noise cancellation|anc/i,
    forbid: /\b(s26|z fold|z flip|galaxy a|galaxy book|book4|book6|laptop|tab s|tab a|tablet|watch ultra|watch8|watch9|watch7|galaxy ring)\b/i,
    strictRule:
      'Focus ONLY on Samsung Galaxy Buds4 and Galaxy Buds4 Pro wireless earbuds. Do NOT mention phones, watches, rings, tablets, or laptops.',
    subAngles: [
      'experiencing the rich bass, clear vocals and strong active noise cancellation on Galaxy Buds4 / Buds4 Pro',
      'buying 100% genuine sealed Galaxy Buds4 with official GST bill instead of worrying about duplicate market copies',
      'getting instant Bluetooth pairing, ear-tip comfort check and quick touch-control walkthrough at the counter',
      'loving how crisp voice calls sound even in busy traffic with Galaxy Buds4 Pro',
      'quick polite counter billing and ready stock at Ambala Cantt’s official Samsung store',
    ],
    personas: [
      'a music lover in Ambala Cantt who picked up authentic Galaxy Buds4 / Buds4 Pro from Samsung SmartCafe',
      'a daily commuter from Sadar Bazar relieved to buy 100% genuine Galaxy Buds4 Pro with official warranty',
      'a remote worker in Ambala praising the clear call audio and snug fit of their new Galaxy Buds4',
      'a gift shopper who grabbed sealed Galaxy Buds4 quickly with smooth billing on Nicholson Road',
    ],
    openers: [
      'open with how crisp the music and noise cancellation on your new Galaxy Buds4 / Buds4 Pro sound',
      'open with the relief of buying 100% authentic sealed Galaxy Buds4 instead of risking duplicates',
      'open by appreciating how smoothly the staff paired and checked your Galaxy Buds4 Pro at the counter',
      'open casually with how comfortable the fit and clear the call quality on Galaxy Buds4 turned out',
      'open with loving the compact charging case and punchy sound right out of the sealed box',
      'open directly with why Ambala Cantt’s official Samsung SmartCafe is the safest place for original Galaxy Buds',
    ],
    seoKeywords: [
      'Samsung Galaxy Buds4 in Ambala Cantt',
      'buy Galaxy Buds4 Pro in Sadar Bazar Ambala',
      'Samsung Experience Store Ambala Cantt',
      'best Samsung store in Ambala Cantt',
      'Samsung SmartCafe Ambala Cantt',
    ],
  },

  'Galaxy Tab S & A': {
    id: 'chip_tabs',
    text: 'Samsung Galaxy Tab S and Tab A series tablets for work, study and entertainment',
    must: /tab s|tab a|galaxy tab|tablet|tablets|s pen/i,
    forbid: /\b(s26|z fold|z flip|galaxy a|galaxy book|book4|book6|laptop|watch ultra|watch8|watch9|watch7|buds4|galaxy ring)\b/i,
    strictRule:
      'Focus ONLY on Samsung Galaxy Tab S and Tab A series tablets. Do NOT mention smartphones, laptops, watches, earbuds, or rings.',
    subAngles: [
      'testing the vivid display and smooth S Pen note-taking on Galaxy Tab S right in the showroom',
      'comparing Galaxy Tab S and Tab A side by side for online classes, study and family entertainment',
      'receiving honest storage and Wi-Fi/5G variant guidance from helpful showroom advisors',
      'getting a 100% genuine sealed Galaxy Tab with official Samsung warranty and quick first-time setup',
      'liking the lightweight build, crisp speakers and smooth multitasking on the new tablet',
    ],
    personas: [
      'a college student in Ambala Cantt who tested Galaxy Tab S note-taking before buying at Samsung SmartCafe',
      'a parent from Sadar Bazar buying a Galaxy Tab A for kids’ study and family entertainment, grateful for honest advice',
      'a working professional in Ambala who wanted a sleek Galaxy Tab S for reading, notes and travel',
      'a repeat Samsung buyer picking up a genuine sealed Galaxy Tablet with GST bill on Nicholson Road',
    ],
    openers: [
      'open with how crisp the display and smooth the S Pen felt on the Galaxy Tab S in store',
      'open with how clearly the advisor compared Galaxy Tab S and Tab A models for study and work',
      'open casually with picking up a sealed Galaxy Tab S or Tab A from Ambala Cantt’s top Samsung store',
      'open by praising the hands-on screen comparison and quick initial tablet setup at the counter',
      'open with how smoothly online classes and movies run on your new Samsung Galaxy Tablet',
      'open straight with how happy your family is with the genuine Galaxy Tab bought on Nicholson Road',
    ],
    seoKeywords: [
      'Samsung Galaxy Tab S in Ambala Cantt',
      'buy Galaxy Tab A tablet in Sadar Bazar Ambala',
      'Samsung SmartCafe Ambala Cantt',
      'top selling Samsung showroom in Sadar Bazar Ambala',
      'best Samsung store in Ambala Cantt',
    ],
  },

  'Galaxy Book4 & 6': {
    id: 'chip_books',
    text: 'Samsung Galaxy Book4 and Galaxy Book6 series laptops with sleek lightweight design and crisp displays',
    must: /book4|book6|galaxy book|laptop|laptops/i,
    forbid: /\b(s26|z fold|z flip|galaxy a|tab s|tab a|tablet|watch ultra|watch8|watch9|watch7|buds4|galaxy ring)\b/i,
    strictRule:
      'Focus ONLY on Samsung Galaxy Book4 and Galaxy Book6 series laptops. Do NOT mention phones, tablets, watches, earbuds, or rings.',
    subAngles: [
      'feeling the slim, feather-light metal build and smooth keyboard of Galaxy Book4 / Book6 in store',
      'comparing screen brightness, processor options and battery life cleanly with a knowledgeable advisor',
      'getting genuine sealed-box handover with official Samsung warranty and quick initial Windows setup',
      'loving the seamless Galaxy ecosystem sync and fast everyday work/college performance',
      'appreciating transparent official pricing and ready laptop availability in Sadar Bazar Ambala Cantt',
    ],
    personas: [
      'a working professional in Ambala Cantt who upgraded to a sleek Samsung Galaxy Book6 laptop from Samsung SmartCafe',
      'a college student from Ambala thrilled with the lightweight metal build and crisp display of their Galaxy Book4',
      'a business owner on Nicholson Road impressed by the live laptop demo and honest spec comparison',
      'a careful laptop buyer who preferred buying a sealed Galaxy Book from an official Ambala showroom',
    ],
    openers: [
      'open with how feather-light and solid the Samsung Galaxy Book6 / Book4 laptop felt the moment you held it',
      'open with how clearly the showroom advisor explained Galaxy Book4 and Book6 specs without confusion',
      'open casually with upgrading your work setup to a sealed Galaxy Book6 series laptop in Ambala Cantt',
      'open by appreciating the live screen and keyboard check right inside Sadar Bazar’s official Samsung store',
      'open with how fast initial setup and billing went for your new Galaxy Book laptop',
      'open straight with why buying a Galaxy Book from Ambala’s top-selling SmartCafe gives total peace of mind',
    ],
    seoKeywords: [
      'Samsung Galaxy Book6 laptop in Ambala Cantt',
      'buy Galaxy Book4 in Sadar Bazar Ambala',
      'Samsung Experience Store Ambala Cantt',
      'official Samsung showroom on Nicholson Road Ambala',
      'best Samsung store in Ambala Cantt',
    ],
  },

  'Original Accessories': {
    id: 'chip_accessories',
    text: 'original Samsung mobile accessories including genuine chargers, cables, cases, covers and screen protectors',
    must: /charger|chargers|cable|cables|case|cases|cover|covers|screen protector|accessories|accessory|original/i,
    forbid: /\b(book4|book6|laptop|watch ultra|watch8|watch9|watch7|buds4|galaxy ring)\b/i,
    strictRule:
      'Focus ONLY on Original Samsung Mobile Accessories (chargers, cables, cases, covers, screen protectors). Do NOT mention laptops, watches, earbuds, or rings.',
    subAngles: [
      'getting a 100% original Samsung fast charger and Type-C cable instead of risky local copies',
      'having a genuine screen protector applied neatly with zero bubbles right at the showroom counter',
      'picking a snug, durable official Samsung case or cover with crisp button fit and camera protection',
      'getting proper GST billing and authentic sealed packaging for peace of mind',
      'quick, courteous counter assistance even for small accessory purchases on Nicholson Road',
    ],
    personas: [
      'a Samsung user in Ambala Cantt relieved to get an original Samsung fast charger and cable instead of duplicates',
      'a shopper in Sadar Bazar impressed by the official Samsung covers and bubble-free screen protector fitting',
      'a local resident who stopped by opposite Bank of Maharashtra specifically for genuine charging accessories',
      'a practical buyer who loves how polite the staff stays even when buying just a cover or cable',
    ],
    openers: [
      'open with the relief of getting a 100% original Samsung fast charger and cable instead of risky copies',
      'open with how cleanly the staff fitted a genuine screen protector and official cover at the counter',
      'open casually with stopping by Nicholson Road to pick up authentic Samsung cases and charging cables',
      'open with how sturdy and well-finished original Samsung covers feel in everyday use',
      'open by noting how helpful the counter team stayed even for a quick accessory pickup',
      'open directly with why authentic chargers and covers from an official SmartCafe protect your device best',
    ],
    seoKeywords: [
      'original Samsung charger and cable in Ambala Cantt',
      'genuine Samsung covers and accessories in Sadar Bazar',
      'Samsung SmartCafe Ambala Cantt',
      'genuine Samsung products near Bank of Maharashtra Ambala',
      'best Samsung store in Ambala Cantt',
    ],
  },

  'Live Demo': {
    id: 'chip_live_demo',
    text: 'hands-on live demo units across Galaxy smartphones, wearables, tablets and Galaxy Books before making a purchase',
    must: /demo|live demo|hands-on|try|tried|test|tested|display/i,
    forbid: /\b(repair|repairs|service center)\b/i,
    strictRule:
      'Focus ONLY on testing Live Demo Units inside the showroom hands-on before deciding. Do NOT mention repairs or home appliances.',
    subAngles: [
      'comparing screens, cameras and hand-feel side by side on clean working live demo tables',
      'spending unhurried time testing real features with zero pushy sales talk',
      'getting clear hands-on feature walkthroughs from trained Samsung showroom staff',
      'seeing real colours and build quality in bright showroom lighting instead of guessing from photos',
      'appreciating how well-maintained and responsive every demo device was on the floor',
    ],
    personas: [
      'a careful buyer in Ambala Cantt who loved testing the live demo units hands-on before finalizing their Samsung device',
      'a first-time visitor on Nicholson Road impressed by the neat, working display tables and unhurried demos',
      'a family shopper who compared multiple Galaxy models together on the showroom floor before deciding',
      'a tech-curious shopper who appreciated zero rush while trying out cameras and screens live',
    ],
    openers: [
      'open with how helpful testing live demo units hands-on felt before spending your money',
      'open with how clean and well-maintained every Galaxy demo table looked inside the showroom',
      'open casually with comparing cameras, screens and build feel in person with zero rush',
      'open by thanking the staff for walking through live demos patiently and answering every doubt',
      'open with how bright showroom lighting made choosing the right device colour effortless',
      'open straight with why live hands-on demos make this Ambala Cantt SmartCafe way better than blind online orders',
    ],
    seoKeywords: [
      'Samsung Experience Store Ambala Cantt',
      'Samsung SmartCafe Ambala Cantt',
      'official Samsung showroom on Nicholson Road Ambala',
      'best Samsung store in Ambala Cantt',
    ],
  },

  'EMI & Exchange': {
    id: 'chip_emi_exchange',
    text: 'easy EMI options and transparent old-device exchange offers with quick billing',
    must: /emi|exchange|trade-in|old phone|old device|upgrade|finance|billing|offer/i,
    forbid: /\b(repair|repairs|service center)\b/i,
    strictRule:
      'Focus ONLY on Easy EMI options and transparent Old-Device Exchange Offers (never invent exact rupee amounts or fake percentages). Do NOT mention repairs or home appliances.',
    subAngles: [
      'getting a fair, transparent valuation on your old phone right at the showroom counter',
      'upgrading smoothly on easy EMI with minimal paperwork and fast approval',
      'having every EMI plan and exchange detail explained clearly before final billing',
      'completing old-phone check, exchange credit and new sealed handover in one smooth visit',
      'appreciating zero hidden charges and honest official Samsung upgrade guidance',
    ],
    personas: [
      'a buyer in Ambala Cantt who traded in their old phone at a fair value and upgraded smoothly on easy EMI',
      'a salaried shopper from Sadar Bazar happy with the fast, clear EMI paperwork and zero hidden surprises',
      'a student upgrading an older phone who liked how quickly the exchange valuation wrapped up',
      'a practical family buyer glad that staff explained every EMI option transparently before billing',
    ],
    openers: [
      'open with how fair and transparent the old-phone exchange valuation felt right at the counter',
      'open with upgrading to a new Samsung Galaxy device on easy EMI without messy paperwork',
      'open casually with how quickly the exchange check and EMI approval wrapped up in a single visit',
      'open with the advisor explaining every EMI plan clearly before generating the final bill',
      'open with how pocket-friendly and straightforward upgrading felt with their exchange offer',
      'open directly with why this Sadar Bazar showroom makes Samsung upgrades effortless',
    ],
    seoKeywords: [
      'Samsung EMI and exchange offers in Ambala Cantt',
      'Samsung SmartCafe Ambala Cantt',
      'best Samsung store in Ambala Cantt',
      'top selling Samsung showroom in Sadar Bazar Ambala',
    ],
  },

  'Staff & Setup': {
    id: 'chip_staff_setup',
    text: 'trained polite staff, sealed-box warranty verification, free data transfer and complete ready-to-use setup',
    must: /staff|team|setup|data transfer|polite|helpful|guidance|sealed|warranty|bill/i,
    forbid: /\b(repair|repairs|service center)\b/i,
    strictRule:
      'Focus ONLY on Trained Polite Staff, Honest Guidance, Sealed-Box Official Warranty and Free Data Transfer / Setup. Do NOT mention repairs or home appliances.',
    subAngles: [
      'having all contacts, photos, WhatsApp chats and apps transferred cleanly for free onto the new device',
      'opening the 100% genuine sealed box right in front of you and verifying official Samsung warranty',
      'experiencing polite, knowledgeable guidance with zero pushy sales pressure',
      'walking out with a fully configured, ready-to-use Galaxy device and proper GST bill',
      'appreciating how patiently the team helped parents or first-time buyers learn new features',
    ],
    personas: [
      'a family buyer in Ambala Cantt grateful that staff patiently transferred all contacts, photos and apps for free',
      'a shopper on Nicholson Road impressed by the polite, knowledgeable advisors and official sealed-box handover',
      'a first-time Samsung buyer who loved walking out with a completely set-up device and zero confusion',
      'a repeat customer who keeps returning to Sadar Bazar mainly for the genuinely warm showroom staff',
    ],
    openers: [
      'open with thanking the staff for transferring all your photos, contacts and apps cleanly for free',
      'open with how genuinely polite and well-trained the Samsung SmartCafe advisors felt',
      'open casually with walking out with a fully set-up, ready-to-use Galaxy device and GST invoice',
      'open by praising the honest, no-pressure comparisons that helped pick the right Samsung model',
      'open with the peace of mind of seeing the genuine sealed box opened right in front of you',
      'open directly with why great staff behaviour keeps buyers coming back to this Sadar Bazar store',
    ],
    seoKeywords: [
      'official Samsung showroom on Nicholson Road Ambala',
      'Samsung Experience Store Ambala Cantt',
      'top rated Samsung SmartCafe in Ambala Haryana',
      'Samsung SmartCafe Ambala Cantt',
    ],
  },

  'Best Seller Ambala': {
    id: 'chip_best_seller',
    text: 'being the #1 top-selling, most trusted official Samsung showroom in Sadar Bazar / Ambala Cantt at Shop No. 5499, Nicholson Road opposite Bank of Maharashtra',
    must: /ambala|ambala cantt|sadar bazar|nicholson road|best seller|top selling|number one|trusted|official|showroom|smartcafe/i,
    forbid: /\b(repair|repairs|service center)\b/i,
    strictRule:
      'Focus ONLY on this showroom being the #1 best-selling, most trusted official Samsung SmartCafe in Sadar Bazar / Ambala Cantt (Nicholson Road opposite Bank of Maharashtra). Do NOT mention repairs or home appliances.',
    subAngles: [
      'understanding firsthand why over 500 local buyers rate this Ambala Cantt store so highly',
      'finding the easy-to-spot Nicholson Road showroom opposite Bank of Maharashtra with a clean flagship vibe',
      'knowing your family can buy every genuine sealed Samsung Galaxy device here with total confidence',
      'getting ready stock of the newest Samsung launches faster than other local shops in Ambala',
      'experiencing consistent, trustworthy service that truly earns the #1 best-seller reputation in Sadar Bazar',
    ],
    personas: [
      'a repeat Samsung buyer from Ambala Cantt who always chooses this top-selling Sadar Bazar showroom over anywhere else',
      'a local resident who visited Shop No. 5499 on Nicholson Road opposite Bank of Maharashtra after hearing they are the area’s #1 Samsung seller',
      'a shopper from Ambala Cantonment impressed by why this official SmartCafe has 500+ positive local reviews',
      'a family member recommending this trusted exclusive Samsung store to friends across Ambala',
    ],
    openers: [
      'open with why everyone in Ambala Cantt calls this Nicholson Road showroom the best-selling Samsung store around',
      'open with the easy-to-spot Sadar Bazar location opposite Bank of Maharashtra and bright flagship vibe',
      'open casually with your family buying every Samsung phone, watch and accessory only from this trusted showroom',
      'open with seeing firsthand why over 500 buyers rate this Ambala Cantt Samsung SmartCafe so highly',
      'open with how quickly they have the latest genuine Samsung launches ready in sealed stock',
      'open directly with your honest verdict on the #1 official Samsung destination in Ambala Cantonment',
    ],
    seoKeywords: [
      'number one Samsung seller in Sadar Bazar Ambala Cantt',
      'top selling Samsung showroom in Sadar Bazar Ambala',
      'best Samsung store in Ambala Cantt',
      'Samsung Experience Store Ambala Cantt',
      'official Samsung showroom on Nicholson Road Ambala',
    ],
  },
};

const PERSONAS = [
  { id: 'ambala_galaxy_fan', cls: 'upper', text: 'a Samsung Galaxy fan in Ambala Cantt who loves buying flagship phones, watches, buds and Galaxy Books from the area’s top-selling official SmartCafe' },
  { id: 'sadar_bazar_local', cls: 'mass', text: 'a local resident from Sadar Bazar / Ambala Cantt, speaks plain and natural, short sentences, a little loose grammar is fine' },
  { id: 'family_mobile_buyer', cls: 'middle', text: 'a family shopper in Ambala buying a Samsung smartphone, tablet or original charger, grateful for patient staff and sealed warranty' },
  { id: 'student_tech_buyer', cls: 'middle', text: 'a college student in Ambala Cantt picking up a Galaxy Tab, Galaxy Book or Galaxy Buds4, upbeat and genuine tone' },
  { id: 'blunt', cls: 'mass', text: 'a straightforward no-nonsense buyer, few words, says only what mattered about genuine sealed stock, live demo and polite staff' },
];

const WRITING_STYLES = [
  'neat spelling and proper grammar',
  'casual WhatsApp-style typing, relaxed',
  'all small letters, casual typing, no capital letters',
  'simple and direct everyday typing',
];

const HINGLISH_LEVELS = [
  'mostly Hindi words, only common Samsung/English product words in English',
  'half Hindi, half English words naturally mixed',
  'Hindi grammar with everyday English words mixed in',
];

const OPENERS = [
  'start with how helpful testing live demo units was before choosing your Galaxy device',
  'start with why this Nicholson Road SmartCafe is easily the best-selling official Samsung store in Ambala Cantt',
  'start with the peace of mind of opening a 100% genuine sealed Samsung box with official warranty',
  'start with how patiently the trained staff compared models and handled free data transfer',
  'start with the smooth EMI and old-device exchange offer experience',
  'start with how crisp the camera or screen looked right on the showroom demo table',
  'start directly with your honest verdict on why this Sadar Bazar showroom feels genuinely trustworthy',
  'start casually in the middle of a thought about upgrading your Galaxy phone or wearable',
  'start with how quick and polite the billing and setup experience felt opposite Bank of Maharashtra',
];

const ENDINGS = [
  'end with a short warm thanks to the Samsung SmartCafe team',
  'end by recommending Ambala Cantt’s best-selling Samsung showroom to local buyers',
  'end by saying your family will gladly return here for the next Galaxy upgrade',
  'just stop naturally after your last point, no extra wrap-up line',
];

/* =====================================================================
   CRISP LENGTH SYSTEM (Strictly 3 to 6 Lines · 20 to 50 Words)
   ===================================================================== */
const LENGTHS = [
  { w: 26, lines: 3, bucket: 'compact',  min: 20, max: 27, rule: 'THREE crisp lines (2 natural sentences, 20 to 27 words total). Keep it concise and punchy.' },
  { w: 30, lines: 4, bucket: 'balanced', min: 28, max: 35, rule: 'FOUR neat lines (2 to 3 sentences, 28 to 35 words total). Balanced, natural and specific.' },
  { w: 26, lines: 5, bucket: 'balanced', min: 36, max: 43, rule: 'FIVE natural lines (3 sentences, 36 to 43 words total). Share concrete Samsung product and showroom details concisely.' },
  { w: 18, lines: 6, bucket: 'detailed', min: 44, max: 50, rule: 'SIX crisp lines (3 to 4 sentences, 44 to 50 words total — NEVER exceed 50 words).' },
];

/* =====================================================================
   ENGINE HELPERS & SERVER MEMORY
   ===================================================================== */
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const chance = (p) => Math.random() < p;
const countWords = (t) => t.trim().split(/\s+/).filter(Boolean).length;

function pickWeighted(items) {
  const total = items.reduce((s, i) => s + i.w, 0);
  let r = Math.random() * total;
  for (const i of items) {
    if ((r -= i.w) <= 0) return i;
  }
  return items[0];
}

const SERVER_LENGTHS = [];
const SERVER_OPENERS = [];
const SERVER_ANGLES = [];
const SERVER_KWS = [];
const HISTORY = [];
const HITS = new Map();

function chooseLength(recent) {
  const history = recent.length ? recent : SERVER_LENGTHS;
  const lastEntries = history.filter((r) => r && r.lines).slice(-3);
  const lastLines = lastEntries.map((r) => r.lines);
  const lastBucket = lastEntries.length ? lastEntries[lastEntries.length - 1].bucket : null;

  let pool = LENGTHS.filter((x) => !lastLines.includes(x.lines));
  if (lastBucket) {
    const diffBucket = pool.filter((x) => x.bucket !== lastBucket);
    if (diffBucket.length) pool = diffBucket;
  }
  return pickWeighted(pool.length ? pool : LENGTHS);
}

function choosePersona(recent, list = PERSONAS) {
  const lastVoices = recent.map((r) => r.voice).filter(Boolean).slice(-6);
  const pool = list.filter((v) => !lastVoices.includes(typeof v === 'string' ? v : v.id));
  return pick(pool.length ? pool : list);
}

function chooseTopic(recent) {
  const last = recent.map((r) => r.topic).filter(Boolean).slice(-10);
  const pool = ALL_TOPICS.filter((t) => !last.includes(t));
  return TOPICS[pick(pool.length ? pool : ALL_TOPICS)];
}

// "All" returns [] so chooseTopic() rotates across all 12 verified angles cleanly
function chosenChips(body) {
  const labels = Array.isArray(body.selectedChips) ? body.selectedChips : [];
  const valid = labels
    .filter((l) => typeof l === 'string' && l !== 'All' && Boolean(CHIPS[l]))
    .slice(0, 1);
  return valid.map((l) => ({ label: l, ...CHIPS[l] }));
}

function chooseFrom(list, key, recent, n = 6, serverBackup = []) {
  const last = recent.map((r) => r[key]).filter(Boolean).slice(-n);
  const combined = [...serverBackup.slice(-n), ...last];
  let pool = list.filter((x) => !combined.includes(x));
  if (!pool.length && list.length > 2) {
    const lastTwo = combined.slice(-2);
    pool = list.filter((x) => !lastTwo.includes(x));
  }
  return pick(pool.length ? pool : list);
}

function chooseKeyword(recent, allowedList = SEO_KEYWORDS) {
  const used = [...SERVER_KWS.slice(-10), ...recent.map((r) => r.seo).filter(Boolean).slice(-10)];
  let pool = allowedList.filter((k) => !used.includes(k));
  if (!pool.length && allowedList.length > 1) {
    const lastOne = used[used.length - 1];
    pool = allowedList.filter((k) => k !== lastOne);
  }
  return pick(pool.length ? pool : allowedList);
}

const BANNED_OPENINGS = [
  'Great', 'Best', 'Amazing', 'Excellent', 'Highly recommend', 'Bhai', 'Superb', 'Awesome',
  'The staff here', 'Outstanding', 'Fantastic', 'Wonderful', 'Perfect', 'Must visit', 'Trust me',
];

const AI_PHRASES =
  /seamless|hassle[- ]free|top[- ]notch|look no further|go-to|game[- ]changer|one[- ]stop|unparalleled|exceptional|impeccable|commendable|must[- ]visit|highly recommended|hands down|truly|delighted|kudos|—|–/i;

// Hard safety blocks (precise phrases — NEVER blocks normal words like "health monitor")
const HARD_APPLIANCE_BLOCK =
  /\b(qled tv|neo qled|oled tv|crystal uhd|the frame tv|frame tv|8k tv|smart tv|television|tvs|soundbar|home audio|refrigerator|refrigerators|fridge|bespoke fridge|double door fridge|side by side fridge|french door fridge|washing machine|washer dryer|air dresser|air conditioner|windfree ac|inverter ac|air purifier|microwave oven|convection microwave|dishwasher|robot vacuum|vacuum cleaner|odyssey monitor|gaming monitor|pc monitor|computer monitor|external ssd|nvme ssd)\b/i;

const HARD_COMPETITOR_BLOCK =
  /\b(iphone|apple|ipad|macbook|airpods|vivo|oppo|oneplus|xiaomi|redmi|realme|motorola|moto|pixel|nothing phone|iqoo|nokia|lg|sony|jbl|boat|whirlpool|voltas|daikin|haier|godrej|bosch|panasonic|philips|hp|dell|lenovo|asus)\b/i;

const HARD_STORE_BLOCK =
  /\b(shilpa agencies|smartplaza|kohli telecom|repair|repairs|service center|nfc|wheelchair|motherboard|soldering)\b/i;

const DANGLING = new Set([
  'to', 'aur', 'ki', 'ke', 'ka', 'se', 'me', 'mein', 'par', 'pe', 'ko', 'toh',
  'and', 'but', 'the', 'a', 'an', 'of', 'in', 'on', 'for', 'with', 'at', 'that',
  'so', 'if', 'or', 'because', 'jo', 'jab', 'agar', 'lekin', 'ya', 'jaise', 'kyunki',
]);

const HINDI_WORDS = new Set([
  'hai', 'hain', 'nahi', 'nahin', 'bahut', 'bohot', 'bhot', 'mera', 'meri', 'mere', 'mujhe', 'hume',
  'aur', 'ki', 'ke', 'ka', 'ko', 'se', 'par', 'pe', 'tha', 'thi', 'kiya', 'mila', 'mil', 'gaya', 'gayi',
  'liya', 'wala', 'wale', 'jo', 'kaafi', 'accha', 'acha', 'achha', 'sach', 'yahan', 'yaha', 'kar', 'karke',
  'raha', 'rahe', 'rahi', 'laga', 'lagi', 'bilkul', 'ekdum', 'sab', 'kuch', 'koi', 'phir', 'fir', 'bhi',
  'toh', 'lekin', 'isliye', 'abhi', 'dekh', 'dekha', 'diya', 'dikhaya', 'samjhaya', 'sahi', 'naya', 'purana',
  'aap', 'aapne', 'paise', 'kam', 'jyada', 'zyada', 'badhiya', 'mast', 'yaar', 'mein', 'yeh', 'ye', 'woh',
  'wo', 'ne', 'hu', 'hun', 'tak', 'wahan', 'sabse', 'karwaya', 'kafi', 'badiya', 'ekdam', 'khush',
]);

const KW_STOP_WORDS = new Set([
  'samsung', 'experience', 'store', 'smartcafe', 'ambala', 'cantt', 'cantonment',
  'nicholson', 'road', 'sadar', 'bazar', 'haryana', 'galaxy', 'showroom', 'best',
  'near', 'in', 'and', 'for', 'buy', 'original', 'genuine', 'official', 'series',
]);

const cleanTokens = (text) =>
  text.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(Boolean);
const firstWordOf = (text) => cleanTokens(text)[0] || '';
const opening2Of = (text) => cleanTokens(text).slice(0, 2).join(' ');
const opening3Of = (text) => cleanTokens(text).slice(0, 3).join(' ');

const wordSet = (t) =>
  new Set(
    t
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 2 && !KW_STOP_WORDS.has(w))
  );

/* ------------------ Smart Sliding-Window Anti-Repetition (50-Click Safe) ------------------ */
function similarityIssue(text, recent, isStrictChip) {
  const w1 = firstWordOf(text);
  const o2 = opening2Of(text);
  const o3 = opening3Of(text);

  const recentO3 = recent.map((r) => r.open).filter(Boolean).slice(-12);
  const recentO2 = recent.map((r) => r.open2).filter(Boolean).slice(-8);
  const recentW1 = recent.map((r) => r.first || r.open1).filter(Boolean).slice(-3);

  if (recentO3.includes(o3) || recentO2.includes(o2)) return 'repeated_opening';
  if (recentW1.includes(w1)) return 'repeated_first_word';

  const ws = wordSet(text);
  const compareWindow = isStrictChip ? HISTORY.slice(-10) : HISTORY.slice(-25);
  const overlapLimit = isStrictChip ? 0.54 : 0.42;

  for (const h of compareWindow) {
    if (h.o3 === o3 || h.o2 === o2) return 'repeated_opening';
    if (ws.size < 6 || h.ws.size < 6) continue;
    let inter = 0;
    for (const w of ws) if (h.ws.has(w)) inter++;
    const union = ws.size + h.ws.size - inter || 1;
    if (inter / union > overlapLimit) return 'high_overlap';
  }
  return null;
}

function remember(text) {
  HISTORY.push({
    w1: firstWordOf(text),
    o2: opening2Of(text),
    o3: opening3Of(text),
    ws: wordSet(text),
  });
  while (HISTORY.length > HISTORY_SIZE) HISTORY.shift();
}

function rateLimited(request) {
  const ip = (request.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim();
  const now = Date.now();
  const arr = (HITS.get(ip) || []).filter((t) => now - t < 5 * 60 * 1000);
  arr.push(now);
  HITS.set(ip, arr);
  if (HITS.size > 2000) {
    for (const [k, v] of HITS) if (!v.some((t) => now - t < 5 * 60 * 1000)) HITS.delete(k);
  }
  return arr.length > RATE_LIMIT_PER_5_MIN;
}

/* ------------------ Self-Healing Cleaning & Auto-Repair Pipeline ------------------ */
function scrubRobotic(text) {
  const startedUpper = /^[A-Z]/.test(text);
  let t = text
    .replace(/\s*[—–]\s*/g, ', ')
    .replace(/\btruly\s+/gi, '')
    .replace(/\bseamless(ly)?\b/gi, (m, ly) => (ly ? 'smoothly' : 'smooth'))
    .replace(/\bhassle[- ]free\b/gi, 'easy')
    .replace(/\btop[- ]notch\b/gi, 'very good')
    .replace(/\bexceptional(ly)?\b/gi, (m, ly) => (ly ? 'very' : 'very good'))
    .replace(/\bimpeccabl(e|y)\b/gi, (m, e) => (e === 'y' ? 'very well' : 'very good'))
    .replace(/\bcommendable\b/gi, 'good')
    .replace(/\bunparalleled\b/gi, 'very good')
    .replace(/\bgo-to\b/gi, 'favourite')
    .replace(/\bgame[- ]changer\b/gi, 'big plus')
    .replace(/\bone[- ]stop\b/gi, 'complete')
    .replace(/\bmust[- ]visit\b/gi, 'worth visiting')
    .replace(/\bhighly recommended\b/gi, 'recommended')
    .replace(/\bhands down,?\s*/gi, '')
    .replace(/\bdelighted\b/gi, 'happy')
    .replace(/\bkudos( to)?\b/gi, (m, to) => (to ? 'thanks to' : 'thanks'));
  t = t.replace(/\s{2,}/g, ' ').replace(/\s+([.,])/g, '$1').trim();
  if (startedUpper && /^[a-z]/.test(t)) t = t[0].toUpperCase() + t.slice(1);
  return t;
}

function cleanReview(text, useFullStop) {
  let t = text
    .replace(/[*#]/g, '')
    .replace(/^["'`\s]+|["'`\s]+$/g, '')
    .replace(/\s*\n+\s*/g, ' ')
    .replace(/[—–]/g, ', ');

  if (useFullStop) {
    t = t
      .replace(/!+/g, '.')
      .replace(/\.{2,}|…/g, '.')
      .replace(/\s+([.,])/g, '$1')
      .replace(/\.(?=[A-Za-z])/g, '. ')
      .replace(/\.\s*\./g, '.')
      .replace(/,\s*\./g, '.');
  } else {
    t = t
      .replace(/!+/g, ',')
      .replace(/\.{2,}|…/g, ' ')
      .replace(/\.\s+/g, ', ')
      .replace(/\.+$/g, '');
  }

  return t
    .replace(/,\s*,/g, ',')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function fixCutOff(text) {
  let parts = text.trim().replace(/[,\-\s]+$/g, '').split(/\s+/);
  while (parts.length > 5) {
    const last = parts[parts.length - 1].toLowerCase().replace(/[^a-z]/g, '');
    if (!DANGLING.has(last)) break;
    parts.pop();
    parts = parts.join(' ').replace(/[,\-\s]+$/g, '').split(/\s+/);
  }
  return parts.join(' ');
}

function trimToLimit(text, maxWords, stillOk) {
  const m = text.match(/^([\s\S]*?)([\s\uFE0F\u200D\p{Extended_Pictographic}]*)$/u);
  const core = m ? m[1].trim() : text;
  const tail = m ? m[2].trim() : '';
  const sentences = core.split(/(?<=[.,])\s+/).filter(Boolean);

  while (countWords(sentences.join(' ')) > maxWords && sentences.length > 1) {
    let removed = false;
    for (let i = sentences.length - 1; i >= 1; i--) {
      const test = sentences.filter((_, j) => j !== i).join(' ');
      if (!stillOk(test)) continue;
      sentences.splice(i, 1);
      removed = true;
      break;
    }
    if (!removed) break;
  }
  const out = sentences.join(' ');
  return tail ? `${out} ${tail}` : out;
}

function finalizeReview(text, useFullStop) {
  const m = text.match(/^([\s\S]*?)([\s\p{Extended_Pictographic}\uFE0F\u200D]*)$/u);
  let core = (m ? m[1] : text).replace(/[,;:\-\s]+$/g, '').trim();
  const tail = (m ? m[2] : '').replace(/\s+/g, '');

  if (useFullStop) {
    if (!/\.$/.test(core)) core += '.';
  } else {
    core = core.replace(/\.+$/g, '').trim();
  }
  return tail ? `${core} ${tail}` : core;
}

function looksCutOff(text) {
  const last = text.split(/\s+/).pop().toLowerCase().replace(/[^a-z]/g, '');
  return DANGLING.has(last) || /[,\-]$/.test(text.trim());
}

function hindiCount(text) {
  return text.toLowerCase().replace(/[^a-z\s]/g, ' ').split(/\s+/).filter((w) => HINDI_WORDS.has(w)).length;
}

function languageOk(text, language, words) {
  const h = hindiCount(text);
  if (language === 'HINGLISH') return h >= Math.max(2, Math.floor(words * 0.14));
  return h <= 2;
}

function startsBanned(text) {
  const t = text.trim().toLowerCase();
  return BANNED_OPENINGS.some((b) => t.startsWith(b.toLowerCase()));
}

/* ------------------ Clean, Pollution-Free Prompt Builder ------------------ */
function buildPrompt(body, recent, retryHint = '', extraAvoidOpenings = []) {
  const language = body.language === 'HINGLISH' ? 'HINGLISH' : 'ENGLISH';
  const businessName = String(body.businessName || 'Samsung SmartCafe Ambala Cantt').slice(0, 120);
  const city = String(body.city || 'Sadar Bazar, Ambala Cantt, Haryana').slice(0, 120);

  const chips = chosenChips(body);
  const activeChip = chips[0] || null;
  const isStrictChip = Boolean(activeChip);

  const length = chooseLength(recent);
  const persona = isStrictChip
    ? { id: `chip_${activeChip.id}`, cls: 'middle', text: choosePersona(recent, activeChip.personas) }
    : choosePersona(recent, PERSONAS);

  const primaryTopic = activeChip
    ? { id: activeChip.id, label: activeChip.label, text: activeChip.text, must: activeChip.must, forbid: activeChip.forbid || null }
    : chooseTopic(recent);

  const opener = isStrictChip
    ? chooseFrom(activeChip.openers, 'opener', recent, 5, SERVER_OPENERS)
    : chooseFrom(OPENERS, 'opener', recent, 7, SERVER_OPENERS);

  const subAngle = isStrictChip
    ? chooseFrom(activeChip.subAngles, 'angle', recent, 4, SERVER_ANGLES)
    : `highlight ${primaryTopic.text} along with genuine sealed stock and helpful showroom staff`;

  const ending = chooseFrom(ENDINGS, 'ending', recent, 3);
  const style = chance(0.10)
    ? 'casual WhatsApp typing with 1 natural human spelling slip'
    : pick(WRITING_STYLES);
  const useFullStop = chance(0.82);
  const hinglishLevel = pick(HINGLISH_LEVELS);

  const mentionName = chance(0.55);
  const useEmoji = chance(0.06);
  const seo = chooseKeyword(recent, isStrictChip ? activeChip.seoKeywords : SEO_KEYWORDS);
  const kwPlacement = pick(KEYWORD_PLACEMENTS);

  const recentFirstWords = [
    ...new Set([
      ...recent.map((r) => r.first || r.open1).filter(Boolean).slice(-4),
      ...HISTORY.slice(-3).map((h) => h.w1).filter(Boolean),
    ]),
  ];
  const recentOpenStarts = [
    ...new Set([
      ...extraAvoidOpenings,
      ...recent.map((r) => r.open2).filter(Boolean).slice(-6),
      ...HISTORY.slice(-5).map((h) => h.o2).filter(Boolean),
    ]),
  ].slice(0, 10);

  const languageBlock =
    language === 'HINGLISH'
      ? `LANGUAGE: HINGLISH = Natural Hindi sentences written in English/Roman letters like an Ambala / Haryana shopper on WhatsApp. Level: ${hinglishLevel}. Use Hindi grammar (hai, tha, kiya, liya, mila, nahi, bahut, aur, ke liye). Keep Samsung/product terms in English. Never write a pure English sentence. Never use Devanagari or Gurmukhi.`
      : `LANGUAGE: Simple, warm, natural Indian English. Do not use Hindi words.`;

  const punctuationRule = useFullStop
    ? `- FULL STOPS: End every sentence with a full stop (.) and finish with a full stop (.). No exclamation marks or dashes.`
    : `- NO FULL STOPS: Do not use full stops (.). Use commas and natural flow.`;

  // Zero pink-elephant pollution: only show clean positive info relevant to the request
  const aboutBlock = isStrictChip ? VENUE_ONLY_ABOUT : FULL_ABOUT;
  const serviceContext = isStrictChip
    ? `strictly for "${activeChip.label}" (${activeChip.text})`
    : `for ${primaryTopic.text} (part of ${PRODUCT_WORD})`;

  const prompt = `${languageBlock}

You are ${persona.text}. You visited this ${SHOP_WORD} (${businessName}, ${city}) ${serviceContext} and are writing a real Google Maps review.
Store Info: ${aboutBlock}

THIS REVIEW:
- TARGET LENGTH: ${length.rule} Stay cleanly between ${length.min} and ${length.max} words (max 50 words).
- MAIN FOCUS: ${primaryTopic.text}.
- SPECIFIC DETAIL TO HIGHLIGHT: ${subAngle}.
${isStrictChip ? `- STAY ON TOPIC: ${activeChip.strictRule}` : ''}
- Style: ${style}.
- Opening angle: ${opener}.
- Ending: ${ending}.
- LOCAL SEO PHRASE: Naturally include "${seo}" ${kwPlacement}.
${mentionName ? `- Mention "Samsung SmartCafe" or "Samsung Experience Store Ambala Cantt" once naturally.` : '- Do not repeat the full store name.'}
${useEmoji ? '- One subtle emoji at the very end is okay.' : '- No emojis.'}
${recentOpenStarts.length ? `- FRESH START: Do NOT start with these recent words/phrases: ${recentOpenStarts.join(', ')}. Avoid starting with: ${recentFirstWords.join(', ')}.` : ''}
${retryHint ? `- FIX FROM LAST TRY: ${retryHint}` : ''}

RULES:
- ONE single paragraph. No line breaks, bullets, quotes, or headings.
${punctuationRule}
- Never start with: ${BANNED_OPENINGS.join(', ')}.
- Sound like a real human buyer praising from the heart — never like an ad or template.
- STORE ACCURACY: Mention ONLY genuine Samsung products from the selected focus above. Never mention other brands, home appliances, TVs, phone repairs, other stores, exact rupee prices, or fake discount percentages.
- Complete thought only. Output ONLY the final review text.`;

  return { prompt, length, persona, topic: primaryTopic, opener, subAngle, ending, seo, language, useFullStop, isStrictChip };
}

async function callGemini(apiKey, payload, signal) {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal,
    }
  );
  const data = await res.json();
  return { res, data };
}

/* ------------------ Single Attempt + Candidate Scoring (Zero-Error Pipeline) ------------------ */
async function attempt(apiKey, body, recent, signal, round, retryHint, extraAvoidOpenings) {
  const built = buildPrompt(body, recent, retryHint, extraAvoidOpenings);
  const { prompt, length, persona, topic, opener, subAngle, ending, seo, language, useFullStop, isStrictChip } = built;

  const payload = {
    contents: [
      {
        role: 'user',
        parts: [
          {
            text: `Write a fresh, authentic Google Maps review focused on "${topic.label || topic.id}" for ${body.businessName || 'Samsung SmartCafe Ambala Cantt'} now.`,
          },
        ],
      },
    ],
    systemInstruction: { parts: [{ text: prompt }] },
    generationConfig: {
      temperature: round === 0 ? 0.95 : round === 1 ? 1.02 : 1.08,
      topP: 0.95,
      maxOutputTokens: MAX_OUTPUT_TOKENS,
      thinkingConfig: { thinkingLevel: 'minimal' },
    },
  };

  try {
    const { res, data } = await callGemini(apiKey, payload, signal);
    if (!res.ok) {
      return {
        ok: false,
        fatalApiError: true,
        error: data?.error?.message || 'Gemini API request failed.',
      };
    }

    const candidate = data.candidates?.[0];
    const parts = candidate?.content?.parts || [];
    const raw = parts.filter((p) => !p.thought).map((p) => p.text || '').join('');
    const usage = data.usageMetadata;

    if (!raw.trim()) return { ok: false, error: 'Empty response from AI.' };

    let review = scrubRobotic(raw);
    review = fixCutOff(cleanReview(review, useFullStop));
    if (!review || looksCutOff(review)) return { ok: false, error: 'Finish the sentence completely.' };

    const stillOk = (t) => topic.must.test(t) && (!topic.forbid || !topic.forbid.test(t));

    let words = countWords(review);
    if (words > 50) {
      review = trimToLimit(review, 50, stillOk);
      words = countWords(review);
    }

    review = finalizeReview(review, useFullStop);
    words = countWords(review);

    // ---- HARD SAFETY CHECKS (never accept a candidate violating these) ----
    if (/[\u0900-\u097F\u0A00-\u0A7F]/.test(review)) {
      return { ok: false, error: 'Use only English/Latin letters.' };
    }
    if (HARD_APPLIANCE_BLOCK.test(review)) {
      return { ok: false, error: 'Talk only about the selected Samsung Galaxy mobile/wearable/tablet/laptop/accessory item.' };
    }
    if (HARD_COMPETITOR_BLOCK.test(review)) {
      return { ok: false, error: 'Mention ONLY Samsung Galaxy products, never any other brand.' };
    }
    if (HARD_STORE_BLOCK.test(review)) {
      return { ok: false, error: 'Do not mention repairs, service centers, or other stores.' };
    }
    if (!languageOk(review, language, words)) {
      return {
        ok: false,
        error:
          language === 'HINGLISH'
            ? 'Write natural Roman Hindi (Hinglish) using Hindi grammar words like hai, tha, liya, bahut, aur.'
            : 'Write pure natural Indian English with no Hindi words.',
      };
    }

    // Build candidate object (safe enough for Best-Candidate Safety Net!)
    const meta = {
      lines: length.lines,
      bucket: length.bucket,
      voice: persona.id,
      cls: persona.cls,
      topic: topic.id,
      angle: subAngle,
      opener,
      ending,
      seo,
      first: firstWordOf(review),
      open1: firstWordOf(review),
      open2: opening2Of(review),
      open: opening3Of(review),
    };

    // ---- SOFT QUALITY SCORING ----
    let score = 100;
    const issues = [];

    if (!topic.must.test(review)) {
      score -= 40;
      issues.push(`Clearly focus on "${topic.label}".`);
    }
    if (topic.forbid && topic.forbid.test(review)) {
      score -= 35;
      issues.push(`Stay strictly on "${topic.label}" without mixing other product categories.`);
    }
    if (words > 52) {
      score -= 20;
      issues.push('Keep the review concise (20 to 50 words).');
    } else if (words < 16) {
      score -= 20;
      issues.push('Write slightly more detail (20 to 45 words).');
    }
    if (startsBanned(review)) {
      score -= 15;
      issues.push('Avoid generic opening words like Great, Best, or Amazing.');
    }
    if (AI_PHRASES.test(review)) {
      score -= 10;
      issues.push('Keep phrasing simple and human.');
    }

    const simIssue = similarityIssue(review, recent, isStrictChip);
    if (simIssue) {
      score -= simIssue === 'repeated_opening' ? 22 : 12;
      issues.push('Start with a completely fresh opening phrase and different first words.');
    }

    const candidateObj = { review, usage, meta, score };

    // Perfect pass on any round!
    if (issues.length === 0) {
      return { ok: true, ...candidateObj };
    }

    // Round 2+ accepts minor similarity/length if topic & boundaries are 100% clean
    const topicClean = topic.must.test(review) && (!topic.forbid || !topic.forbid.test(review));
    if (round >= 2 && topicClean && words >= 14 && words <= 58) {
      return { ok: true, ...candidateObj };
    }

    return {
      ok: false,
      candidate: candidateObj,
      rejectedOpen: opening2Of(review),
      error: issues[0] || 'Refine wording and stay on topic.',
    };
  } catch (e) {
    return {
      ok: false,
      error: e?.name === 'AbortError' ? 'Request timed out.' : e?.message || 'Request failed.',
    };
  }
}

function recordAndRespond(result) {
  remember(result.review);
  SERVER_KWS.push(result.meta.seo);
  while (SERVER_KWS.length > SEO_KEYWORDS.length * 2) SERVER_KWS.shift();
  SERVER_OPENERS.push(result.meta.opener);
  while (SERVER_OPENERS.length > RECENT_WINDOW) SERVER_OPENERS.shift();
  if (result.meta.angle) {
    SERVER_ANGLES.push(result.meta.angle);
    while (SERVER_ANGLES.length > RECENT_WINDOW) SERVER_ANGLES.shift();
  }
  SERVER_LENGTHS.push({ lines: result.meta.lines, bucket: result.meta.bucket });
  while (SERVER_LENGTHS.length > RECENT_WINDOW) SERVER_LENGTHS.shift();

  if (result.usage) {
    console.log(
      `[API Cost] ${MODEL} | In: ${result.usage.promptTokenCount} | Out: ${result.usage.candidatesTokenCount} | Total: ${result.usage.totalTokenCount}`
    );
  }
  return NextResponse.json({ review: result.review, meta: result.meta });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'API Key not configured.' }, { status: 500 });
    }
    if (rateLimited(request)) {
      return NextResponse.json(
        { error: 'Too many requests right now. Please wait a few seconds and tap Rewrite.' },
        { status: 429 }
      );
    }

    const recent = (Array.isArray(body.recentLengths) ? body.recentLengths : [])
      .filter((r) => r && typeof r === 'object')
      .slice(-RECENT_WINDOW);

    let lastFatalError = '';
    let retryHint = '';
    let bestCandidate = null;
    const extraAvoidOpenings = [];

    for (let round = 0; round < MAX_ROUNDS; round++) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), CALL_TIMEOUT_MS);

      const result = await attempt(
        apiKey,
        body,
        recent,
        controller.signal,
        round,
        retryHint,
        extraAvoidOpenings
      );
      clearTimeout(timer);

      if (result.ok) {
        return recordAndRespond(result);
      }

      // If Gemini API itself returned an auth/quota error, stop immediately and report it cleanly
      if (result.fatalApiError) {
        lastFatalError = result.error;
        break;
      }

      // Save the highest-scoring safe candidate as our zero-error safety net
      if (result.candidate && (!bestCandidate || result.candidate.score > bestCandidate.score)) {
        bestCandidate = result.candidate;
      }

      if (result.rejectedOpen) {
        extraAvoidOpenings.push(result.rejectedOpen);
      }
      retryHint = result.error || '';
    }

    // Best-Candidate Safety Net: never show internal validator errors to customers!
    if (bestCandidate && bestCandidate.review) {
      return recordAndRespond(bestCandidate);
    }

    throw new Error(
      lastFatalError || 'Could not reach the review generator right now. Please tap Rewrite.'
    );
  } catch (error) {
    console.error('API Review Generation Error:', error);
    return NextResponse.json(
      {
        error:
          error.message ||
          'Could not generate review right now. Please tap Rewrite.',
      },
      { status: 500 }
    );
  }
}

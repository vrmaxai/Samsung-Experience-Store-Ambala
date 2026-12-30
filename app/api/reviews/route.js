import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 30;

/* =====================================================================
   SETTINGS (Cost Optimized, Fast & Hard-Locked Model)
   Permanent Length Rule: 3 to 6 Lines Maximum (Strictly 20 to 50 Words)
   Thinking-Safe Config: thinkingLevel:'minimal' + MAX_OUTPUT_TOKENS:600
   100% Synced with samsung-experience-store-ambala/app/page.js
   ===================================================================== */
const MODEL = 'gemini-3.5-flash-lite'; // Hard-locked: sabse fast aur sasta model
const MAX_ROUNDS = 3;                   // Rounds 1-2 strict, Round 3 relaxed fallback
const CALL_TIMEOUT_MS = 12000;          // 12 second timeout
const MAX_OUTPUT_TOKENS = 600;          // Safe headroom for Gemini 3.5 thinking + 20-50 word review
const HISTORY_SIZE = 120;               // Server memory: pichhle 120 reviews track honge
const RECENT_WINDOW = 25;               // Lagatar 25 reviews me pattern repeat nahi hoga

/* =====================================================================
   BUSINESS PACK  (Client: Samsung SmartCafe / Samsung Experience Store Ambala Cantt)
   Store Signage: SAMSUNG | SmartCafe · Excellent
   Verified Address: Shop No. 5499, Nicholson Road, opposite Bank of
                     Maharashtra, Sadar Bazar, Ambala Cantt, Haryana 133001
   Verified Phone: +91 88798 10750 | Place ID: ChIJfyd6BBe2DzkR9rFVIn8kQsI
   Rating: 4.7★ (505+ Reviews) | Timings: Mon–Sun 10:00 AM – 9:00 PM
   Status: Top Best-Selling Official Samsung Exclusive Store in Sadar Bazar / Ambala Cantt
   STRICTLY THESE 4 VERIFIED PRODUCT CATEGORIES ONLY (NO TVs, NO HOME APPLIANCES, NO REPAIRS):
   1. Galaxy Smartphones:
      - Flagship & mid-range models across Galaxy Z (Fold/Flip),
        Galaxy S (including S26 series), and Galaxy A series, with live demo units
   2. Wearables & Audio:
      - Smartwatches (Galaxy Watch Ultra, Watch8/9, Watch7),
        wireless earbuds (Galaxy Buds4 / Buds4 Pro), and Galaxy Ring
   3. Tablets & Galaxy Books:
      - Galaxy Tab S and Tab A series tablets alongside
        Galaxy Book4 and Galaxy Book6 series laptops
   4. Mobile Accessories:
      - Original chargers, cables, cases, covers, and screen protectors
   ===================================================================== */
const SHOP_WORD = 'official Samsung SmartCafe and best-selling Galaxy Experience Store';
const VENUE_ONLY_ABOUT =
  '4.7-star top-selling official Samsung SmartCafe (Samsung Experience Store – Excellent) at Shop No. 5499, Nicholson Road, opposite Bank of Maharashtra, Sadar Bazar, Ambala Cantt, Haryana 133001 (open daily 10 AM – 9 PM), trusted as the #1 best-selling exclusive Samsung showroom in the area with 100% genuine sealed stock, live demo units, official warranty, easy EMI & exchange, and trained polite staff.';
const FULL_ABOUT =
  '4.7-star top-selling official Samsung SmartCafe (Samsung Experience Store – Excellent) at Shop No. 5499, Nicholson Road, opposite Bank of Maharashtra, Sadar Bazar, Ambala Cantt, Haryana 133001 (open daily 10 AM – 9 PM), exclusively selling genuine Samsung Galaxy Smartphones (Galaxy S26 & S series, Galaxy Z Fold/Flip, Galaxy A series with live demo units), Wearables & Audio (Galaxy Watch Ultra, Watch8/9, Watch7, Galaxy Buds4 / Buds4 Pro, Galaxy Ring), Tablets & Galaxy Books (Galaxy Tab S & Tab A, Galaxy Book4 & Book6 laptops), and Original Mobile Accessories (chargers, cables, cases, covers, screen protectors).';
const PRODUCT_WORD =
  'Samsung Galaxy S26 & S series, Galaxy Z Fold/Flip, Galaxy A series smartphones, Galaxy Watch Ultra/8/9/7, Galaxy Buds4 / Buds4 Pro, Galaxy Ring, Galaxy Tab S & Tab A tablets, Galaxy Book4 & Book6 laptops, or original Samsung chargers, cables, cases, covers and screen protectors';

// Dedicated Local SEO Keywords covering Sadar Bazar, Nicholson Road & Ambala Cantt
const SEO_KEYWORDS = [
  'best Samsung store in Ambala Cantt',
  'Samsung SmartCafe Ambala Cantt',
  'Samsung Experience Store Ambala Cantt',
  'top selling Samsung showroom in Sadar Bazar Ambala',
  'official Samsung showroom on Nicholson Road Ambala',
  'buy Samsung Galaxy S26 and Z Fold in Ambala Cantt',
  'Samsung Galaxy A series store in Sadar Bazar Ambala',
  'Samsung Galaxy Watch Ultra and Buds4 in Ambala Cantt',
  'Samsung Galaxy Tab S and Galaxy Book6 in Ambala',
  'original Samsung charger and accessories in Ambala Cantt',
  'Samsung EMI and exchange offers in Ambala Cantt',
  'genuine Samsung products near Bank of Maharashtra Ambala',
  'best Galaxy smartphone showroom in Ambala Cantonment',
  'number one Samsung seller in Sadar Bazar Ambala Cantt',
  'top rated Samsung SmartCafe in Ambala Haryana',
];

const KEYWORD_PLACEMENTS = [
  'in the first half of the review (never as the very first words)',
  'somewhere naturally in the middle of the review',
  'near the end of the review',
  'wherever it blends most naturally into a sentence',
];

/* =====================================================================
   TOPICS (Used when "All" is selected — rotates across all 12 verified angles)
   ===================================================================== */
const TOPICS = {
  galaxy_s26_s: {
    id: 'galaxy_s26_s',
    text: 'flagship Samsung Galaxy S series (including the latest Galaxy S26 series) smartphones with live demo units and sealed official stock',
    must: /galaxy s|s26|s series|ultra|flagship|smartphone|phone|samsung/i,
  },
  galaxy_z_fold_flip: {
    id: 'galaxy_z_fold_flip',
    text: 'foldable Samsung Galaxy Z Fold and Galaxy Z Flip smartphones tested hands-on at live demo tables before buying',
    must: /z fold|z flip|fold|flip|foldable|z series|hinge/i,
  },
  galaxy_a_series: {
    id: 'galaxy_a_series',
    text: 'mid-range Samsung Galaxy A series smartphones with bright displays, smooth 5G performance and transparent official pricing',
    must: /galaxy a|a series|mid-range|5g|smartphone|phone/i,
  },
  watch_ring: {
    id: 'watch_ring',
    text: 'Samsung smartwatches (Galaxy Watch Ultra, Watch8/9, Watch7) and Galaxy Ring tested and paired cleanly in store',
    must: /watch ultra|watch8|watch9|watch7|galaxy watch|watch|smartwatch|galaxy ring|ring|wearable/i,
  },
  galaxy_buds4: {
    id: 'galaxy_buds4',
    text: 'Samsung wireless earbuds (Galaxy Buds4 and Galaxy Buds4 Pro) with crisp sound, active noise cancellation and authentic sealed warranty',
    must: /buds4|buds4 pro|galaxy buds|buds|earbuds|audio|sound/i,
  },
  galaxy_tabs: {
    id: 'galaxy_tabs',
    text: 'Samsung Galaxy Tab S and Tab A series tablets with smooth displays for work, study and entertainment',
    must: /tab s|tab a|galaxy tab|tablet|tablets|s pen/i,
  },
  galaxy_books: {
    id: 'galaxy_books',
    text: 'Samsung Galaxy Book4 and Galaxy Book6 series laptops with sleek lightweight builds and smooth Galaxy ecosystem sync',
    must: /book4|book6|galaxy book|laptop|laptops|book/i,
  },
  mobile_accessories: {
    id: 'mobile_accessories',
    text: 'original Samsung mobile accessories including genuine chargers, cables, cases, covers and screen protectors',
    must: /charger|chargers|cable|cables|case|cases|cover|covers|screen protector|accessories|accessory|original/i,
  },
  live_demo: {
    id: 'live_demo',
    text: 'hands-on live demo units across Galaxy smartphones, wearables, tablets and Galaxy Books so buyers can test before deciding',
    must: /demo|live demo|hands-on|try|tried|test|tested|display table/i,
  },
  emi_exchange: {
    id: 'emi_exchange',
    text: 'easy EMI options and fair old-device exchange offers with quick, transparent billing',
    must: /emi|exchange|trade-in|old phone|upgrade|finance|offer/i,
  },
  staff_setup: {
    id: 'staff_setup',
    text: 'knowledgeable, polite showroom staff who help with honest comparisons, sealed-box verification, free data transfer and quick setup',
    must: /staff|team|setup|data transfer|polite|helpful|guidance|sealed|warranty|bill/i,
  },
  best_seller_ambala: {
    id: 'best_seller_ambala',
    text: 'being the top-selling, most trusted official Samsung showroom in Sadar Bazar / Ambala Cantt (Shop No. 5499, Nicholson Road opposite Bank of Maharashtra)',
    must: /ambala|ambala cantt|sadar bazar|nicholson road|best seller|top selling|trusted|official|showroom/i,
  },
};

const ALL_TOPICS = Object.keys(TOPICS);

/* =====================================================================
   STRICT 12 SPECIFIC CHIPS (100% EXACT MATCH WITH page.js)
   NOTE: "All" is intentionally omitted here so "All" rotates across
   ALL 12 verified TOPICS above!
   ===================================================================== */
const CHIPS = {
  'Galaxy S26 & S Series': {
    id: 'chip_s26_series',
    text: 'flagship Samsung Galaxy S series smartphones (including the latest Galaxy S26 series) with live demo units and genuine sealed stock',
    must: /galaxy s|s26|s series|ultra|flagship|camera|smartphone/i,
    forbid: /z fold|z flip|foldable|galaxy book|laptop|tab s|tab a|tablet|watch ultra|watch8|watch9|watch7|buds4|galaxy ring/i,
    strictRule:
      'Write STRICTLY about Samsung Galaxy S Series (including Galaxy S26 series) smartphones ONLY. Never mention Z Fold/Flip, Watches, Buds, Ring, Tablets, or Galaxy Books.',
    personas: [
      'a flagship buyer in Ambala Cantt who upgraded to the Samsung Galaxy S26 / S series after trying the live demo unit at Samsung SmartCafe',
      'a working professional from Sadar Bazar Ambala thrilled with the camera, speed and sealed official handover of their new Galaxy S26 series phone',
    ],
    buyerLines: [
      'You bought a Samsung Galaxy S26 / S series flagship smartphone here.',
      'You tested the Galaxy S26 series live demo unit before picking up your sealed box.',
    ],
    openers: [
      'open directly with how sharp the Galaxy S26 series camera and display looked on the live demo table',
      'open with picking up a sealed Galaxy S26 series flagship from Ambala Cantt’s top-selling Samsung store',
      'open by appreciating how clearly the staff walked through Galaxy S series features without any rush',
      'open casually with how happy you are after upgrading to the latest Galaxy S series in Sadar Bazar',
      'open straight with your honest verdict on why this showroom is the safest place for a flagship Samsung S series phone',
    ],
    middleFlows: [
      'highlight the hands-on demo experience, genuine sealed stock with official warranty and smooth free data transfer',
      'mention the flagship performance, transparent billing and polite guidance from the Nicholson Road team',
    ],
    seoKeywords: [
      'buy Samsung Galaxy S26 and Z Fold in Ambala Cantt',
      'Samsung SmartCafe Ambala Cantt',
      'top selling Samsung showroom in Sadar Bazar Ambala',
    ],
  },

  'Z Fold & Flip': {
    id: 'chip_z_series',
    text: 'foldable Samsung Galaxy Z Fold and Galaxy Z Flip smartphones with live demo units',
    must: /z fold|z flip|fold|flip|foldable|z series|hinge/i,
    forbid: /s26|galaxy a|a series|galaxy book|laptop|tab s|tab a|tablet|watch ultra|watch8|watch9|watch7|buds4|galaxy ring/i,
    strictRule:
      'Write STRICTLY about Samsung Galaxy Z Fold and Galaxy Z Flip foldable smartphones ONLY. Never mention Galaxy S26, Galaxy A, Watches, Buds, Ring, Tablets, or Galaxy Books.',
    personas: [
      'a tech enthusiast in Ambala Cantt who tested Galaxy Z Fold and Z Flip live in store before upgrading at Samsung SmartCafe',
      'a business owner from Ambala thrilled with the hinge feel, multitasking screen and official warranty on their new Galaxy Z Fold / Z Flip',
    ],
    buyerLines: [
      'You tried and bought a Samsung Galaxy Z Fold / Z Flip foldable smartphone here.',
      'You tested the foldable hinge and flex screen on the live demo unit at the store.',
    ],
    openers: [
      'open with how solid and smooth the Galaxy Z Fold / Z Flip hinge felt when trying the live demo unit',
      'open with why testing a foldable phone in person at Ambala’s official Samsung SmartCafe made the decision easy',
      'open by praising how patiently the staff showed multitasking and camera flex features on the Z series',
      'open casually with upgrading to a head-turning Galaxy Z Fold or Z Flip right in Sadar Bazar',
      'open directly with your honest take on buying an authentic sealed Galaxy Z series foldable here',
    ],
    middleFlows: [
      'highlight the hands-on foldable demo, sealed genuine box and smooth setup with official Samsung warranty',
      'mention having ready stock and knowledgeable guidance at Ambala Cantt’s best-selling Samsung store',
    ],
    seoKeywords: [
      'buy Samsung Galaxy S26 and Z Fold in Ambala Cantt',
      'Samsung Experience Store Ambala Cantt',
      'best Samsung store in Ambala Cantt',
    ],
  },

  'Galaxy A Series': {
    id: 'chip_a_series',
    text: 'mid-range Samsung Galaxy A series smartphones with bright displays, smooth performance and live demo units',
    must: /galaxy a|a series|mid-range|5g|smartphone|phone/i,
    forbid: /s26|z fold|z flip|foldable|galaxy book|laptop|tab s|tab a|tablet|watch ultra|watch8|watch9|watch7|buds4|galaxy ring/i,
    strictRule:
      'Write STRICTLY about Samsung Galaxy A Series mid-range smartphones ONLY. Never mention Galaxy S26, Z Fold/Flip, Watches, Buds, Ring, Tablets, or Galaxy Books.',
    personas: [
      'a family shopper in Ambala Cantt who bought a Samsung Galaxy A series phone after comparing models on the live demo table',
      'a local resident from Sadar Bazar happy with the transparent pricing and honest advice on Galaxy A series models',
    ],
    buyerLines: [
      'You bought a Samsung Galaxy A series smartphone here.',
      'You compared Galaxy A series displays and cameras side by side on the demo counter.',
    ],
    openers: [
      'open with how easy comparing Galaxy A series models side by side on the live demo table felt',
      'open with finding the exact Galaxy A series colour and storage variant ready in sealed stock',
      'open by appreciating the honest, no-pressure guidance while picking a daily-use Galaxy A phone',
      'open casually with how happy your family member is with their new Samsung Galaxy A series smartphone',
      'open directly with why this top-selling showroom in Sadar Bazar is the best spot for Galaxy A phones',
    ],
    middleFlows: [
      'highlight the bright screen, reliable battery, official brand warranty and quick free data transfer',
      'mention transparent pricing and warm, helpful counter service on Nicholson Road',
    ],
    seoKeywords: [
      'Samsung Galaxy A series store in Sadar Bazar Ambala',
      'best Galaxy smartphone showroom in Ambala Cantonment',
      'Samsung SmartCafe Ambala Cantt',
    ],
  },

  'Watch & Ring': {
    id: 'chip_watch_ring',
    text: 'Samsung smartwatches (Galaxy Watch Ultra, Watch8/9, Watch7) and Galaxy Ring',
    must: /watch ultra|watch8|watch9|watch7|galaxy watch|watch|smartwatch|galaxy ring|ring|wearable/i,
    forbid: /s26|z fold|z flip|galaxy a|galaxy book|laptop|tab s|tab a|tablet|buds4|earbuds/i,
    strictRule:
      'Write STRICTLY about Samsung Smartwatches (Galaxy Watch Ultra, Watch8/9, Watch7) and Galaxy Ring ONLY. Never mention Galaxy phones, Buds4, Tablets, or Galaxy Books.',
    personas: [
      'a fitness-focused buyer in Ambala Cantt who tried on Galaxy Watch Ultra / Watch8/9 / Watch7 and Galaxy Ring before picking the right fit',
      'a Samsung fan from Sadar Bazar thrilled with how neatly the showroom staff paired their new Galaxy Watch or Galaxy Ring',
    ],
    buyerLines: [
      'You bought a Samsung Galaxy Watch (Watch Ultra / Watch8/9 / Watch7) or Galaxy Ring here.',
      'You checked smartwatch dial sizes and Galaxy Ring comfort right at the showroom.',
    ],
    openers: [
      'open with trying the Galaxy Watch Ultra / Watch8/9 / Watch7 on your wrist in store before deciding',
      'open with how sleek and comfortable the Galaxy Ring felt when checking sizes at the counter',
      'open by thanking the staff for pairing your new Galaxy Watch and setting up health tracking right away',
      'open casually with picking up an original sealed Samsung smartwatch from Ambala Cantt’s best-selling showroom',
      'open straight with why checking Galaxy Watch and Ring sizing in person beats guessing online',
    ],
    middleFlows: [
      'highlight the genuine sealed packaging, accurate sizing help and clear walkthrough of fitness and smart features',
      'mention the official Samsung warranty and polite showroom support on Nicholson Road',
    ],
    seoKeywords: [
      'Samsung Galaxy Watch Ultra and Buds4 in Ambala Cantt',
      'Samsung SmartCafe Ambala Cantt',
      'genuine Samsung products near Bank of Maharashtra Ambala',
    ],
  },

  'Galaxy Buds4': {
    id: 'chip_buds4',
    text: 'Samsung wireless earbuds (Galaxy Buds4 and Galaxy Buds4 Pro) with crisp audio and active noise cancellation',
    must: /buds4|buds4 pro|galaxy buds|buds|earbuds|audio|sound|noise cancellation/i,
    forbid: /s26|z fold|z flip|galaxy a|galaxy book|laptop|tab s|tab a|tablet|watch ultra|watch8|watch9|watch7|galaxy ring/i,
    strictRule:
      'Write STRICTLY about Samsung Galaxy Buds4 and Galaxy Buds4 Pro wireless earbuds ONLY. Never mention Galaxy phones, Watches, Galaxy Ring, Tablets, or Galaxy Books.',
    personas: [
      'a music and call-clarity lover in Ambala Cantt who picked up authentic Galaxy Buds4 / Buds4 Pro from Samsung SmartCafe',
      'a daily commuter from Sadar Bazar relieved to buy 100% genuine Galaxy Buds4 Pro with official warranty instead of risking fakes',
    ],
    buyerLines: [
      'You bought Samsung Galaxy Buds4 / Buds4 Pro wireless earbuds here.',
    ],
    openers: [
      'open with how crisp the sound and active noise cancellation on your new Galaxy Buds4 / Buds4 Pro feel',
      'open with the relief of buying 100% authentic sealed Galaxy Buds4 from an official Samsung store',
      'open by appreciating how smoothly the staff paired and tested your Galaxy Buds4 Pro right at the counter',
      'open casually with how comfortable the fit and clear the call audio on Galaxy Buds4 turned out',
      'open directly with why Ambala Cantt’s official Samsung SmartCafe is the best place for original Galaxy Buds',
    ],
    middleFlows: [
      'highlight the rich audio clarity, snug comfortable fit, sealed official box and instant pairing help',
      'mention genuine brand warranty and quick billing at Sadar Bazar’s top Samsung showroom',
    ],
    seoKeywords: [
      'Samsung Galaxy Watch Ultra and Buds4 in Ambala Cantt',
      'Samsung Experience Store Ambala Cantt',
      'best Samsung store in Ambala Cantt',
    ],
  },

  'Galaxy Tab S & A': {
    id: 'chip_tabs',
    text: 'Samsung Galaxy Tab S and Tab A series tablets for work, study and entertainment',
    must: /tab s|tab a|galaxy tab|tablet|tablets|s pen/i,
    forbid: /s26|z fold|z flip|galaxy a|galaxy book|book4|book6|laptop|watch ultra|watch8|watch9|watch7|buds4|galaxy ring/i,
    strictRule:
      'Write STRICTLY about Samsung Galaxy Tab S and Galaxy Tab A series tablets ONLY. Never mention Galaxy smartphones, Galaxy Books/laptops, Watches, Buds, or Galaxy Ring.',
    personas: [
      'a student or creator in Ambala Cantt who compared Galaxy Tab S and Tab A screens live before buying at Samsung SmartCafe',
      'a parent from Sadar Bazar picking up a Galaxy Tab A / Tab S for family study and entertainment, grateful for honest staff guidance',
    ],
    buyerLines: [
      'You bought a Samsung Galaxy Tab S / Tab A series tablet here.',
      'You tested Galaxy Tab S and Tab A displays right at the showroom counter.',
    ],
    openers: [
      'open with how crisp the display and smooth the note-taking felt on the Galaxy Tab S in store',
      'open with how clearly the advisor compared Galaxy Tab S and Tab A models for study and work',
      'open casually with picking up a sealed Galaxy Tab S or Tab A from Ambala Cantt’s top Samsung store',
      'open by praising the hands-on comparison and quick initial tablet setup at the counter',
      'open straight with how happy your family is with the new Samsung Galaxy Tablet from Nicholson Road',
    ],
    middleFlows: [
      'highlight the vivid screen, smooth multitasking, authentic sealed warranty and friendly model recommendation',
      'mention transparent pricing and effortless showroom handover in Sadar Bazar',
    ],
    seoKeywords: [
      'Samsung Galaxy Tab S and Galaxy Book6 in Ambala',
      'Samsung SmartCafe Ambala Cantt',
      'top selling Samsung showroom in Sadar Bazar Ambala',
    ],
  },

  'Galaxy Book4 & 6': {
    id: 'chip_books',
    text: 'Samsung Galaxy Book4 and Galaxy Book6 series laptops with sleek lightweight design and crisp displays',
    must: /book4|book6|galaxy book|laptop|laptops/i,
    forbid: /s26|z fold|z flip|galaxy a|tab s|tab a|tablet|watch ultra|watch8|watch9|watch7|buds4|galaxy ring/i,
    strictRule:
      'Write STRICTLY about Samsung Galaxy Book4 and Galaxy Book6 series laptops ONLY. Never mention Galaxy phones, Tablets, Watches, Buds, or Galaxy Ring.',
    personas: [
      'a working professional or student in Ambala Cantt who bought a sleek Samsung Galaxy Book4 / Galaxy Book6 laptop from Samsung SmartCafe',
      'a laptop buyer from Ambala impressed by the lightweight build, bright display and smooth showroom demo of the Galaxy Book6 series',
    ],
    buyerLines: [
      'You bought a Samsung Galaxy Book4 / Galaxy Book6 series laptop here.',
      'You checked the build, keyboard and display of Galaxy Book4 and Book6 laptops in store.',
    ],
    openers: [
      'open with how feather-light and premium the Samsung Galaxy Book6 / Book4 laptop felt the moment you held it',
      'open with how clearly the showroom team explained Galaxy Book4 and Book6 specs and ecosystem features',
      'open casually with upgrading your work setup to a sealed Galaxy Book6 series laptop in Ambala Cantt',
      'open by appreciating the live display and keyboard check right inside Sadar Bazar’s official Samsung store',
      'open straight with why buying a Galaxy Book laptop from Ambala’s top-selling SmartCafe gives full peace of mind',
    ],
    middleFlows: [
      'highlight the slim metal build, crisp screen, genuine sealed stock with official warranty and smooth first-time setup',
      'mention honest guidance without pushing unnecessary upgrades and clean billing on Nicholson Road',
    ],
    seoKeywords: [
      'Samsung Galaxy Tab S and Galaxy Book6 in Ambala',
      'Samsung Experience Store Ambala Cantt',
      'official Samsung showroom on Nicholson Road Ambala',
    ],
  },

  'Original Accessories': {
    id: 'chip_accessories',
    text: 'original Samsung mobile accessories including genuine chargers, cables, cases, covers and screen protectors',
    must: /charger|chargers|cable|cables|case|cases|cover|covers|screen protector|accessories|accessory|original/i,
    forbid: /book4|book6|laptop|watch ultra|watch8|watch9|watch7|buds4|galaxy ring/i,
    strictRule:
      'Write STRICTLY about Original Samsung Mobile Accessories (chargers, cables, cases, covers, screen protectors) ONLY. Never mention Galaxy Books/laptops, Watches, Buds, or Ring.',
    personas: [
      'a Samsung user in Ambala Cantt relieved to get an original Samsung charger, cable, case and screen protector instead of market duplicates',
      'a shopper in Sadar Bazar impressed by the genuine wall of official Samsung covers and neat screen protector fitting',
    ],
    buyerLines: [
      'You bought original Samsung mobile accessories (charger, cable, case, cover or screen protector) here.',
    ],
    openers: [
      'open with the relief of getting a 100% original Samsung charger and cable instead of risky market copies',
      'open with how cleanly the staff fitted a genuine screen protector and snug official cover right at the counter',
      'open casually with stopping by Nicholson Road to pick up authentic Samsung cases, covers and fast chargers',
      'open with how durable and well-finished original Samsung mobile accessories feel in daily use',
      'open directly with why buying authentic chargers, cables and covers from an official SmartCafe protects your phone',
    ],
    middleFlows: [
      'highlight the sealed authentic packaging, proper fitting check at the counter and genuine fast-charging reliability',
      'mention polite, quick counter service and official GST billing in Sadar Bazar',
    ],
    seoKeywords: [
      'original Samsung charger and accessories in Ambala Cantt',
      'genuine Samsung products near Bank of Maharashtra Ambala',
      'Samsung SmartCafe Ambala Cantt',
    ],
  },

  'Live Demo': {
    id: 'chip_live_demo',
    text: 'hands-on live demo units across Galaxy smartphones, wearables, tablets and Galaxy Books before making a purchase',
    must: /demo|live demo|hands-on|try|tried|test|tested|display/i,
    forbid: /repair|service center/i,
    strictRule:
      'Focus strictly on testing Live Demo Units inside the showroom across Galaxy smartphones, wearables, tablets or Galaxy Books. Never mention TVs or home appliances.',
    personas: [
      'a careful buyer in Ambala Cantt who loved testing the live demo units hands-on before finalizing their Samsung device',
      'a first-time visitor on Nicholson Road impressed by the neat, working display tables and unhurried product demos',
    ],
    buyerLines: [
      'You tested the live demo units at Samsung SmartCafe Ambala Cantt before buying.',
    ],
    openers: [
      'open with how helpful testing live demo units in person felt before spending your money',
      'open with how clean and well-maintained every Galaxy demo table looked inside the Nicholson Road showroom',
      'open casually with being able to compare cameras, screens and build quality hands-on without any rush',
      'open by thanking the staff for letting you try live demos patiently and answering every question',
      'open straight with why live hands-on demos make this Ambala Cantt SmartCafe way better than blind online buying',
    ],
    middleFlows: [
      'highlight comparing Galaxy models side by side on working demo stands with zero sales pressure',
      'mention the bright flagship showroom layout and knowledgeable demo walkthrough',
    ],
    seoKeywords: [
      'Samsung Experience Store Ambala Cantt',
      'Samsung SmartCafe Ambala Cantt',
      'official Samsung showroom on Nicholson Road Ambala',
    ],
  },

  'EMI & Exchange': {
    id: 'chip_emi_exchange',
    text: 'easy EMI options and transparent old-device exchange offers with quick billing',
    must: /emi|exchange|trade-in|old phone|old device|upgrade|finance|bonus/i,
    forbid: /repair|service center/i,
    strictRule:
      'Focus strictly on Easy EMI options and Old-Device Exchange Offers on Samsung Galaxy devices (NEVER invent exact rupee amounts or fake percentages). Never mention TVs or home appliances.',
    personas: [
      'a buyer in Ambala Cantt who traded in their old phone at a fair exchange value and upgraded smoothly on easy EMI',
      'a salaried shopper from Sadar Bazar happy with the fast, clear EMI paperwork and zero hidden surprises',
    ],
    buyerLines: [
      'You used their old-device Exchange Offer and easy EMI plan to upgrade to a new Samsung Galaxy device.',
    ],
    openers: [
      'open with how fair and transparent the old-phone exchange valuation felt right at the counter',
      'open with upgrading to a new Samsung Galaxy device on easy EMI without messy paperwork',
      'open casually with how quickly the exchange check and EMI approval wrapped up in a single visit',
      'open with the staff explaining every EMI option clearly before generating the final bill',
      'open directly with how smooth and pocket-friendly the Samsung upgrade felt here',
    ],
    middleFlows: [
      'highlight honest exchange pricing, fast finance approval and genuine sealed-box handover',
      'mention why Ambala Cantt’s best-selling Samsung store makes upgrading effortless',
    ],
    seoKeywords: [
      'Samsung EMI and exchange offers in Ambala Cantt',
      'Samsung SmartCafe Ambala Cantt',
      'best Samsung store in Ambala Cantt',
    ],
  },

  'Staff & Setup': {
    id: 'chip_staff_setup',
    text: 'trained polite staff, sealed-box warranty verification, free data transfer and complete ready-to-use setup',
    must: /staff|team|setup|data transfer|polite|helpful|guidance|sealed|warranty/i,
    forbid: /repair|service center/i,
    strictRule:
      'Focus strictly on the Trained Polite Staff, Honest Guidance, Sealed-Box Official Warranty and Free Data Transfer / Setup. Never mention TVs or home appliances.',
    personas: [
      'a family buyer in Ambala Cantt grateful that the staff patiently transferred all contacts, photos and apps for free onto their new Samsung device',
      'a shopper on Nicholson Road impressed by the polite, knowledgeable advisors and official sealed-box handover',
    ],
    buyerLines: [
      'You appreciated the polite staff, official sealed box and complete free data transfer & setup here.',
    ],
    openers: [
      'open with thanking the staff for transferring all your photos, contacts and apps cleanly for free',
      'open with how genuinely polite and well-trained the Samsung SmartCafe advisors felt',
      'open casually with walking out with a fully set-up, ready-to-use Galaxy device and official GST bill',
      'open by praising the honest, no-pressure comparisons that helped pick the exact right Samsung model',
      'open directly with why great staff behaviour keeps customers coming back to this Sadar Bazar store',
    ],
    middleFlows: [
      'highlight opening the genuine sealed box in front of you, checking official warranty and finishing full setup patiently',
      'mention the welcoming atmosphere that makes even first-time buyers feel completely comfortable',
    ],
    seoKeywords: [
      'official Samsung showroom on Nicholson Road Ambala',
      'Samsung Experience Store Ambala Cantt',
      'top rated Samsung SmartCafe in Ambala Haryana',
    ],
  },

  'Best Seller Ambala': {
    id: 'chip_best_seller',
    text: 'being the #1 top-selling, most trusted official Samsung showroom in Sadar Bazar / Ambala Cantt at Shop No. 5499, Nicholson Road opposite Bank of Maharashtra',
    must: /ambala|ambala cantt|sadar bazar|nicholson road|best seller|top selling|number one|trusted|official|showroom/i,
    forbid: /repair|service center/i,
    strictRule:
      'Focus strictly on this store being the best-selling, most trusted official Samsung showroom in Sadar Bazar / Ambala Cantt (Nicholson Road opposite Bank of Maharashtra) for Samsung Galaxy smartphones, wearables, tablets, laptops and original accessories. Never mention TVs or home appliances.',
    personas: [
      'a repeat Samsung buyer from Ambala Cantt who always chooses this top-selling Sadar Bazar showroom over anywhere else for genuine Galaxy devices',
      'a local resident who visited Shop No. 5499 on Nicholson Road opposite Bank of Maharashtra after hearing they are the area’s #1 Samsung seller',
    ],
    buyerLines: [
      'You visited Ambala Cantt’s best-selling official Samsung SmartCafe on Nicholson Road, Sadar Bazar.',
    ],
    openers: [
      'open with why everyone in Ambala Cantt calls this Nicholson Road showroom the best-selling Samsung store in the area',
      'open with the easy-to-spot Sadar Bazar location opposite Bank of Maharashtra and spotless flagship vibe',
      'open casually with our family buying every Samsung phone, watch and accessory only from this trusted store',
      'open with seeing firsthand why over 500 buyers rate this Ambala Cantt Samsung SmartCafe so highly',
      'open directly with your honest verdict on the #1 official Samsung destination in Ambala Cantonment',
    ],
    middleFlows: [
      'highlight genuine sealed Galaxy stock, ready availability of the latest launches and consistently warm service',
      'mention how dependable this exclusive Samsung showroom is for anyone shopping in Ambala Cantt',
    ],
    seoKeywords: [
      'number one Samsung seller in Sadar Bazar Ambala Cantt',
      'top selling Samsung showroom in Sadar Bazar Ambala',
      'best Samsung store in Ambala Cantt',
    ],
  },
};

const PERSONAS = [
  { id: 'ambala_galaxy_fan', cls: 'upper', text: 'a Samsung Galaxy fan in Ambala Cantt who loves buying flagship phones, watches, buds and Galaxy Books from the area’s top-selling official SmartCafe' },
  { id: 'sadar_bazar_local', cls: 'mass', text: 'a local resident from Sadar Bazar / Ambala Cantt, speaks plain and natural, short sentences, a little loose grammar is fine' },
  { id: 'family_mobile_buyer', cls: 'middle', text: 'a family shopper in Ambala buying a Samsung smartphone, tablet or original charger, grateful for patient staff and sealed warranty' },
  { id: 'student_tech_buyer', cls: 'middle', text: 'a college student in Ambala Cantt picking up a Galaxy Tab S/A, Galaxy Book4/6 or Galaxy Buds4, upbeat and genuine tone' },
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
  'start with finding the full Samsung Galaxy lineup — phones, Watch, Buds, Tabs, Galaxy Books and original accessories — in one place',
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
  { w: 26, lines: 3, bucket: 'compact',  min: 20, max: 27, rule: 'STRICTLY THREE crisp lines (2 natural sentences, 20 to 27 words total). Keep it concise and punchy.' },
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

function choosePersona(recent) {
  const lastVoices = recent.map((r) => r.voice).filter(Boolean).slice(-8);
  const pool = PERSONAS.filter((v) => !lastVoices.includes(v.id));
  return pick(pool.length ? pool : PERSONAS);
}

function chooseTopic(recent) {
  const last = recent.map((r) => r.topic).filter(Boolean).slice(-10);
  const pool = ALL_TOPICS.filter((t) => !last.includes(t));
  return TOPICS[pick(pool.length ? pool : ALL_TOPICS)];
}

// "All" returns [] so chooseTopic() rotates across all 12 verified Galaxy & store angles
function chosenChips(body) {
  const labels = Array.isArray(body.selectedChips) ? body.selectedChips : [];
  const valid = labels
    .filter((l) => typeof l === 'string' && l !== 'All' && Boolean(CHIPS[l]))
    .slice(0, 1);
  return valid.map((l) => ({ label: l, ...CHIPS[l] }));
}

function chooseFrom(list, key, recent, n = 8, serverBackup = []) {
  const last = recent.map((r) => r[key]).filter(Boolean).slice(-n);
  const combined = [...last, ...serverBackup.slice(-n)];
  let pool = list.filter((x) => !combined.includes(x));
  if (!pool.length && list.length > 2) {
    const lastTwo = combined.slice(-2);
    pool = list.filter((x) => !lastTwo.includes(x));
  }
  return pick(pool.length ? pool : list);
}

function chooseKeyword(recent, allowedList = SEO_KEYWORDS) {
  let used = recent.map((r) => r.seo).filter(Boolean).slice(-15);
  if (!used.length) used = SERVER_KWS.slice(-15);
  const pool = allowedList.filter((k) => !used.includes(k));
  return pick(pool.length ? pool : allowedList);
}

const BANNED_OPENINGS = [
  'Great', 'Best', 'Amazing', 'Excellent', 'Highly recommend', 'Bhai', 'Superb', 'Awesome',
  'The staff here', 'Outstanding', 'Fantastic', 'Wonderful', 'Perfect', 'Must visit', 'Trust me',
];

const AI_PHRASES =
  /seamless|hassle[- ]free|top[- ]notch|look no further|go-to|game[- ]changer|one[- ]stop|unparalleled|exceptional|impeccable|commendable|must[- ]visit|highly recommended|hands down|truly|delighted|kudos|—|–/i;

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
  'wo', 'ne', 'hu', 'hun', 'tak', 'wahan', 'sabse', 'liya', 'karwaya', 'kafi', 'badiya', 'ekdam',
]);

const KW_STOP_WORDS = new Set([
  'samsung', 'experience', 'store', 'smartcafe', 'ambala', 'cantt', 'cantonment',
  'nicholson', 'road', 'sadar', 'bazar', 'haryana', 'galaxy', 'showroom', 'best', 'near', 'in', 'and', 'for', 'buy',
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

function tooSimilar(text, recent, strictOpening = true) {
  const w1 = firstWordOf(text);
  const o2 = opening2Of(text);
  const o3 = opening3Of(text);

  const recentO3 = recent.map((r) => r.open).filter(Boolean);
  const recentO2 = recent.map((r) => r.open2).filter(Boolean);
  const recentW1 = recent.map((r) => r.first || r.open1).filter(Boolean).slice(-4);

  if (recentO3.includes(o3) || recentO2.includes(o2)) return true;
  if (strictOpening && recentW1.includes(w1)) return true;

  const ws = wordSet(text);
  for (const h of HISTORY.slice(-40)) {
    if (h.o3 === o3 || h.o2 === o2) return true;
    if (ws.size < 6 || h.ws.size < 6) continue;
    let inter = 0;
    for (const w of ws) if (h.ws.has(w)) inter++;
    const union = ws.size + h.ws.size - inter || 1;
    if (inter / union > 0.4) return true;
  }
  return false;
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
  return arr.length > 45;
}

/* ------------------ Cleaning & Auto-Repair Pipeline ------------------ */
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
  if (language === 'HINGLISH') return h >= Math.max(2, Math.floor(words * 0.16));
  return h <= 2;
}

function startsBanned(text) {
  const t = text.trim().toLowerCase();
  return BANNED_OPENINGS.some((b) => t.startsWith(b.toLowerCase()));
}

/* ------------------ Strict Prompt Builder (Zero Prompt Pollution) ------------------ */
function buildPrompt(body, recent, retryHint = '') {
  const language = body.language === 'HINGLISH' ? 'HINGLISH' : 'ENGLISH';
  const businessName = String(body.businessName || 'Samsung SmartCafe Ambala Cantt').slice(0, 120);
  const city = String(body.city || 'Sadar Bazar, Ambala Cantt, Haryana').slice(0, 120);

  const chips = chosenChips(body);
  const activeChip = chips[0] || null;
  const isStrictChip = Boolean(activeChip);

  const length = chooseLength(recent);
  const persona = isStrictChip
    ? { id: `chip_${activeChip.id}`, cls: 'middle', text: pick(activeChip.personas) }
    : choosePersona(recent);

  const primaryTopic = activeChip
    ? { id: activeChip.id, label: activeChip.label, text: activeChip.text, must: activeChip.must, forbid: activeChip.forbid || null }
    : chooseTopic(recent);

  const opener = isStrictChip
    ? chooseFrom(activeChip.openers, 'opener', recent, 4, SERVER_OPENERS)
    : chooseFrom(OPENERS, 'opener', recent, 7, SERVER_OPENERS);

  const middleFlow = isStrictChip
    ? pick(activeChip.middleFlows)
    : `describe ${primaryTopic.text} along with the genuine sealed products, live demo and helpful Samsung staff`;

  const ending = chooseFrom(ENDINGS, 'ending', recent, 3);
  const style = chance(0.10)
    ? 'casual WhatsApp typing with 1 natural human spelling slip'
    : pick(WRITING_STYLES);
  const useFullStop = chance(0.82);
  const hinglishLevel = pick(HINGLISH_LEVELS);
  const buyerLine = isStrictChip ? pick(activeChip.buyerLines) + ' ' : '';

  const mentionName = chance(0.55);
  const useEmoji = chance(0.06);
  const seo = chooseKeyword(recent, isStrictChip ? activeChip.seoKeywords : SEO_KEYWORDS);
  const kwPlacement = pick(KEYWORD_PLACEMENTS);

  const recentFirstWords = [...new Set(recent.map((r) => r.first || r.open1).filter(Boolean).slice(-5))];
  const recentOpenStarts = [...new Set(recent.map((r) => r.open2).filter(Boolean).slice(-6))];

  const languageBlock =
    language === 'HINGLISH'
      ? `LANGUAGE: HINGLISH = Natural Hindi sentences written in English/Roman letters like an Ambala / Haryana shopper on WhatsApp. Level: ${hinglishLevel}. Use Hindi grammar (hai, tha, kiya, liya, mila, nahi, bahut, aur, ke liye). Keep Samsung/product terms in English. Never write a pure English sentence. Never use Devanagari or Gurmukhi.`
      : `LANGUAGE: Simple, warm, natural Indian English. Do not use Hindi words.`;

  const punctuationRule = useFullStop
    ? `- FULL STOPS: End every sentence with a full stop (.) and finish with a full stop (.). No exclamation marks or dashes.`
    : `- NO FULL STOPS: Do not use full stops (.). Use commas and natural flow.`;

  // Zero prompt pollution: specific chip only sees clean venue info, not unrelated product categories
  const aboutBlock = isStrictChip ? VENUE_ONLY_ABOUT : FULL_ABOUT;
  const serviceContext = isStrictChip
    ? `ONLY for "${activeChip.label}" (${activeChip.text})`
    : `for ${primaryTopic.text} (part of ${PRODUCT_WORD})`;

  const prompt = `${languageBlock}

You are ${persona.text}. ${buyerLine}You visited this ${SHOP_WORD} (${businessName}, ${city}) ${serviceContext} and are writing a real Google Maps review.
Store Info: ${aboutBlock}

THIS REVIEW (FOLLOW EVERY CONSTRAINT STRICTLY):
- TARGET LENGTH (CRITICAL): ${length.rule} Stay strictly between ${length.min} and ${length.max} words (overall hard cap: 20 to 50 words).
- MAIN SELECTED PRODUCT / TOPIC: ${primaryTopic.text}.
${isStrictChip ? `- STRICT CATEGORY BOUNDARY (ZERO DEVIATION): ${activeChip.strictRule}` : ''}
- Style: ${style}.
- Opening angle: ${opener}.
- Core detail: ${middleFlow}.
- Ending: ${ending}.
- SEO KEYWORD (MANDATORY): Naturally weave "${seo}" ${kwPlacement}.
${mentionName ? `- Mention "Samsung SmartCafe" or "Samsung Experience Store Ambala Cantt" once naturally.` : '- Do not repeat the full store name.'}
${useEmoji ? '- One subtle emoji at the very end is okay.' : '- No emojis.'}
${recentOpenStarts.length ? `- FRESH OPENING MANDATORY: Do NOT start with any of these recent starts: ${recentOpenStarts.join(', ')}. Avoid starting with these first words: ${recentFirstWords.join(', ')}.` : ''}
${retryHint ? `- RETRY CORRECTION (CRITICAL): ${retryHint}` : ''}

STRICT RULES:
- ONE single paragraph. No line breaks, bullets, quotes, or headings.
${punctuationRule}
- Never start with: ${BANNED_OPENINGS.join(', ')}.
- Sound like a real human buyer praising from the heart, never like an ad or template.
- STRICT 4-CATEGORY SAMSUNG ONLY: This official Samsung SmartCafe is the best-selling showroom in Ambala Cantt and EXCLUSIVELY sells ONLY:
  (1) Galaxy Smartphones (Galaxy Z Fold/Flip, Galaxy S including S26 series, Galaxy A series with live demo units),
  (2) Wearables & Audio (Galaxy Watch Ultra, Watch8/9, Watch7, Galaxy Buds4 / Buds4 Pro, Galaxy Ring),
  (3) Tablets & Galaxy Books (Galaxy Tab S & Tab A, Galaxy Book4 & Book6 laptops), and
  (4) Original Mobile Accessories (chargers, cables, cases, covers, screen protectors).
- HARD PRODUCT BLOCK: NEVER mention TVs (QLED/OLED/Frame), Soundbars, Refrigerators/Fridges, Washing Machines, Air Dresser, ACs, Air Purifiers, Microwaves, Dishwashers, Vacuum Cleaners, Smart Home appliances, Gaming Monitors, or SSDs. They do NOT sell home appliances or TVs!
- BRAND & STORE ACCURACY: NEVER mention any competitor brand (Apple, iPhone, iPad, MacBook, AirPods, Vivo, Oppo, OnePlus, Xiaomi, Redmi, Realme, Moto, Pixel, HP, Dell, Lenovo, Sony, JBL, boAt). NEVER mention Shilpa Agencies (SmartPlaza), Kohli Telecom, phone repairs, service center, NFC payment, wheelchair tags, exact rupee prices, or fake discount percentages.
- Complete thought only. Output ONLY the final review text.`;

  return { prompt, length, persona, topic: primaryTopic, opener, ending, seo, language, useFullStop };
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

/* ------------------ Single Attempt + Strict Validation ------------------ */
async function attempt(apiKey, body, recent, signal, round, retryHint) {
  const strict = round === 0;
  const built = buildPrompt(body, recent, retryHint);
  const { prompt, length, persona, topic, opener, ending, seo, language, useFullStop } = built;

  const payload = {
    contents: [
      {
        role: 'user',
        parts: [
          {
            text: `Write a fresh Google Maps review strictly focused on "${topic.label || topic.id}" for ${body.businessName || 'Samsung SmartCafe Ambala Cantt'} now.`,
          },
        ],
      },
    ],
    systemInstruction: { parts: [{ text: prompt }] },
    generationConfig: {
      temperature: round === 0 ? 0.95 : 1.05,
      topP: 0.95,
      maxOutputTokens: MAX_OUTPUT_TOKENS,
      thinkingConfig: { thinkingLevel: 'minimal' },
    },
  };

  try {
    const { res, data } = await callGemini(apiKey, payload, signal);
    if (!res.ok) return { ok: false, error: data?.error?.message || 'Gemini API request failed.' };

    const candidate = data.candidates?.[0];
    const parts = candidate?.content?.parts || [];
    const raw = parts.filter((p) => !p.thought).map((p) => p.text || '').join('');
    const usage = data.usageMetadata;

    if (!raw.trim()) return { ok: false, error: 'Empty response from Gemini.' };
    if (candidate?.finishReason === 'MAX_TOKENS') return { ok: false, error: 'Response was cut off.' };

    let review = scrubRobotic(raw);
    review = fixCutOff(cleanReview(review, useFullStop));
    if (looksCutOff(review)) return { ok: false, error: 'Review ended mid-sentence.' };

    const stillOk = (t) => topic.must.test(t) && (!topic.forbid || !topic.forbid.test(t));

    let words = countWords(review);
    if (words > 52) {
      review = trimToLimit(review, 50, stillOk);
      words = countWords(review);
    }

    review = finalizeReview(review, useFullStop);
    words = countWords(review);

    const maxAllowed = strict ? Math.min(52, length.max + 5) : 56;
    const minAllowed = strict ? Math.max(16, length.min - 4) : 14;

    if (words > maxAllowed) return { ok: false, error: 'Keep the review concise (strictly 20 to 50 words).' };
    if (words < minAllowed) return { ok: false, error: 'Review was too short; write 20 to 45 words.' };
    if (/[\u0900-\u097F\u0A00-\u0A7F]/.test(review)) return { ok: false, error: 'Use only Latin/English letters, no Devanagari or Gurmukhi.' };
    if (AI_PHRASES.test(review)) return { ok: false, error: 'Avoid robotic or ad-like buzzwords.' };
    if (startsBanned(review)) return { ok: false, error: 'Do not use a banned generic opening.' };
    if (!languageOk(review, language, words)) {
      return {
        ok: false,
        error:
          language === 'HINGLISH'
            ? 'Write natural Roman Hindi (Hinglish) using Hindi grammar words like hai, tha, liya, bahut, aur.'
            : 'Write pure natural Indian English with no Hindi words.',
      };
    }

    // Strict Samsung-only & keyword compliance — ALWAYS enforced on every round
    if (!topic.must.test(review)) {
      return {
        ok: false,
        error: `You MUST clearly talk about "${topic.label || topic.text}". Stay strictly on this selected Samsung category.`,
      };
    }
    if (topic.forbid && topic.forbid.test(review)) {
      return {
        ok: false,
        error: `You mentioned an unrelated product! Stay 100% strictly on "${topic.label || topic.id}" ONLY.`,
      };
    }
    if (/\b(qled|neo qled|oled|crystal uhd|the frame|frame tv|8k tv|tv|tvs|television|soundbar|home audio|refrigerator|refrigerators|fridge|bespoke|double door|side by side|french door|washing machine|washer|air dresser|air conditioner|windfree|inverter ac|air purifier|microwave|convection|dishwasher|vacuum|robot vacuum|smart home|odyssey|gaming monitor|monitor|ssd|ssds)\b/i.test(review)) {
      return { ok: false, error: 'Never mention TVs, monitors, SSDs or home appliances — this SmartCafe ONLY sells Galaxy smartphones, wearables/audio, tablets/Galaxy Books and mobile accessories.' };
    }
    if (/\b(iphone|apple|ipad|macbook|airpods|vivo|oppo|oneplus|xiaomi|redmi|realme|motorola|moto|pixel|nothing|iqoo|nokia|lg|sony|jbl|boat|whirlpool|voltas|daikin|haier|godrej|bosch|panasonic|philips|hp|dell|lenovo|asus)\b/i.test(review)) {
      return { ok: false, error: 'Mention ONLY Samsung Galaxy products — never mention any competitor brand.' };
    }
    if (/\b(shilpa agencies|smartplaza|kohli telecom|repair|repairs|service center|nfc|wheelchair|motherboard|soldering)\b/i.test(review)) {
      return { ok: false, error: 'Never mention other Ambala stores, repairs/service centers, NFC, or wheelchair tags.' };
    }

    if (tooSimilar(review, recent, round < 2)) {
      return { ok: false, error: 'Opening or wording was too similar to a recent review; start from a completely fresh angle and different first words.' };
    }

    return {
      ok: true,
      review,
      usage,
      meta: {
        lines: length.lines,
        bucket: length.bucket,
        voice: persona.id,
        cls: persona.cls,
        topic: topic.id,
        opener,
        ending,
        seo,
        first: firstWordOf(review),
        open1: firstWordOf(review),
        open2: opening2Of(review),
        open: opening3Of(review),
      },
    };
  } catch (e) {
    return {
      ok: false,
      error: e?.name === 'AbortError' ? 'Request timed out.' : e?.message || 'Request failed.',
    };
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'API Key not configured.' }, { status: 500 });
    }
    if (rateLimited(request)) {
      return NextResponse.json({ error: 'Too many requests. Please wait a minute.' }, { status: 429 });
    }

    const recent = (Array.isArray(body.recentLengths) ? body.recentLengths : [])
      .filter((r) => r && typeof r === 'object')
      .slice(-RECENT_WINDOW);

    let lastError = 'Failed to generate review draft.';
    let retryHint = '';

    for (let round = 0; round < MAX_ROUNDS; round++) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), CALL_TIMEOUT_MS);

      const result = await attempt(apiKey, body, recent, controller.signal, round, retryHint);
      clearTimeout(timer);

      if (result.ok) {
        remember(result.review);
        SERVER_KWS.push(result.meta.seo);
        while (SERVER_KWS.length > SEO_KEYWORDS.length) SERVER_KWS.shift();
        SERVER_OPENERS.push(result.meta.opener);
        while (SERVER_OPENERS.length > RECENT_WINDOW) SERVER_OPENERS.shift();
        SERVER_LENGTHS.push({ lines: result.meta.lines, bucket: result.meta.bucket });
        while (SERVER_LENGTHS.length > RECENT_WINDOW) SERVER_LENGTHS.shift();

        if (result.usage) {
          console.log(
            `[API Cost] ${MODEL} | In: ${result.usage.promptTokenCount} | Out: ${result.usage.candidatesTokenCount} | Total: ${result.usage.totalTokenCount}`
          );
        }
        return NextResponse.json({ review: result.review, meta: result.meta });
      }

      lastError = result.error;
      retryHint = result.error;
    }

    throw new Error(lastError);
  } catch (error) {
    console.error('API Review Generation Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate review draft.' },
      { status: 500 }
    );
  }
}

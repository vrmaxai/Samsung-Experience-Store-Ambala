import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 30;

/* =====================================================================
   SETTINGS (Cost Optimized, Fast & Hard-Locked Model)
   Permanent Length Rule: 3 to 6 Lines Maximum (Strictly 20 to 50 Words)
   Thinking-Safe Config: thinkingLevel:'minimal' + MAX_OUTPUT_TOKENS:600
   so Gemini 3.5 Flash-Lite NEVER cuts off mid-response!
   ===================================================================== */
const MODEL = 'gemini-3.5-flash-lite'; // Hard-locked: sabse fast aur sasta model
const MAX_ROUNDS = 3;                   // Rounds 1-2 strict, Round 3 relaxed fallback
const CALL_TIMEOUT_MS = 12000;          // 12 second timeout
const MAX_OUTPUT_TOKENS = 600;          // Safe headroom for Gemini 3.5 thinking + 20-50 word review
const HISTORY_SIZE = 120;               // Server memory: pichhle 120 reviews track honge
const RECENT_WINDOW = 25;               // Lagatar 25 reviews me pattern repeat nahi hoga

/* =====================================================================
   BUSINESS PACK  (Client: Samsung Experience Store Ambala Cantt)
   Store Name / Signage: Samsung Experience Store – Excellent (SmartCafe)
   Verified Address: Shop No. 5499, Nicholson Road, opposite Bank of
                     Maharashtra, Sadar Bazar, Ambala Cantt, Haryana 133001
   Verified Phone: +91 88798 10750 | Rating: 4.7★ (503 Reviews)
   Timings: Mon–Sun 10:00 AM – 9:00 PM
   STRICT CLIENT CONDITIONS:
   1. ONLY SAMSUNG MOBILE SELLING SHOWROOM (Exclusive Official Store / SmartCafe)
      - Covers ALL Samsung Galaxy Smartphone Series:
        Galaxy S Series (Flagship / Ultra / FE),
        Galaxy Z Fold & Z Flip (Foldables),
        Galaxy A Series (5G All-Rounders),
        Galaxy M & F Series (Value & Battery 5G Phones)
      - Live hands-on demo tables, genuine sealed-box phones with GST bill &
        official Samsung warranty, original Samsung accessories (chargers, covers,
        earbuds), easy EMI & old-phone exchange, store offers & phone setup /
        data transfer help.
   2. ZERO REPAIRS, ZERO OTHER BRANDS, ZERO HOME APPLIANCES:
      - Strictly NO mobile repairing or service center mentions.
      - Strictly NO iPhone/Apple, Vivo, Oppo, OnePlus, Mi, Realme, etc.
      - Strictly NO TVs, fridges, ACs, or washing machines.
      - NEVER confuse with Shilpa Agencies (SmartPlaza) or Kohli Telecom.
   ===================================================================== */
const OWNER_NAME = process.env.OWNER_NAME || 'Samsung Experience Store team';
const SHOP_WORD = 'exclusive Samsung mobile showroom and Experience Store';
const PRODUCT_WORD = 'Samsung Galaxy S Series, Galaxy Z Fold & Z Flip, Galaxy A Series, Galaxy M & F Series smartphones, live hands-on phone demos, genuine sealed stock, EMI & exchange offers or original Samsung accessories';

// Verified Samsung Mobile Selling Category groups (MODEL_SERIES):
const MODEL_SERIES = [
  { n: 'galaxy s|s series|ultra|flagship|galaxy ai',               w: 10, variants: [['Samsung Galaxy S Series Flagship', 5], ['Galaxy S Series Camera & AI Phone', 4]] },
  { n: 'z fold|z flip|fold|flip|foldable',                         w: 10, variants: [['Samsung Galaxy Z Fold & Z Flip', 5], ['Live Demo of Galaxy Z Series', 4]] },
  { n: 'galaxy a|a series|5g|amoled',                              w: 10, variants: [['Samsung Galaxy A Series 5G', 5], ['Galaxy A Series Display & Camera', 4]] },
  { n: 'galaxy m|galaxy f|m series|f series|budget|battery',       w: 9,  variants: [['Samsung Galaxy M & F Series', 5], ['Value 5G Samsung Smartphone', 4]] },
  { n: 'demo|sealed|emi|exchange|offers|accessories|data transfer', w: 9,  variants: [['Hands-On Live Demo & Sealed Stock', 5], ['Easy EMI, Exchange & Data Transfer', 5], ['Original Samsung Accessories', 4]] },
];

// Dedicated Local SEO Keywords covering Nicholson Road, Sadar Bazar & Ambala Cantt
const SEO_KEYWORDS = [
  'best Samsung store in Ambala Cantt',
  'Samsung Experience Store Ambala Cantt',
  'Samsung mobile showroom on Nicholson Road Ambala',
  'buy Samsung Galaxy phones in Sadar Bazar Ambala Cantt',
  'official Samsung showroom near Bank of Maharashtra Ambala',
  'Samsung Galaxy S series store in Ambala Cantt',
  'Samsung Z Fold and Z Flip demo store in Ambala',
  'Samsung Galaxy A series 5G shop in Ambala Cantt',
  'genuine Samsung smartphones in Sadar Bazar Ambala 133001',
  'Samsung SmartCafe on Nicholson Road Ambala Cantt',
  'best place to buy Samsung phones in Ambala Haryana',
  'Samsung mobile exchange and EMI store in Ambala Cantt',
  'original Samsung mobile accessories in Sadar Bazar Ambala',
  'exclusive Samsung mobile showroom in Ambala Cantt',
  'top rated Samsung store in Ambala Cantonment',
];

const KEYWORD_PLACEMENTS = [
  'in the first half of the review (never as the very first words)',
  'somewhere naturally in the middle of the review',
  'near the end of the review',
  'wherever it blends most naturally into a sentence',
];

// Topics: id, prompt text, aur check regex — 100% Samsung Mobile Selling ONLY
const TOPICS = {
  location: {
    id: 'location',
    text: 'the prime Ambala Cantt showroom location: Shop No. 5499 on Nicholson Road opposite Bank of Maharashtra in Sadar Bazar, Ambala Cantt, Haryana 133001',
    must: /ambala|ambala cantt|nicholson road|sadar bazar|bank of maharashtra|haryana|133001|location|showroom|store/i,
  },
  galaxy_s_series: {
    id: 'galaxy_s_series',
    text: 'flagship Samsung Galaxy S Series smartphones: sharp camera, bright display, smooth Galaxy AI features and premium showroom buying experience',
    must: /galaxy s|s series|ultra|flagship|camera|galaxy ai|samsung/i,
  },
  galaxy_z_foldables: {
    id: 'galaxy_z_foldables',
    text: 'Samsung Galaxy Z Fold and Z Flip foldables: exciting live hands-on testing of foldable screens, hinge feel and flagship styling right at the demo tables',
    must: /z fold|z flip|fold|flip|foldable|hinge|demo|samsung/i,
  },
  galaxy_a_series: {
    id: 'galaxy_a_series',
    text: 'popular Samsung Galaxy A Series 5G phones: crisp AMOLED display, clean camera and reliable daily performance available in fresh colours and variants',
    must: /galaxy a|a series|5g|amoled|display|camera|variant|samsung/i,
  },
  galaxy_m_f_series: {
    id: 'galaxy_m_f_series',
    text: 'value-packed Samsung Galaxy M and F Series smartphones: strong battery life, smooth 5G speed and honest model comparisons for everyday and student buyers',
    must: /m series|f series|galaxy m|galaxy f|battery|budget|value|5g|samsung/i,
  },
  live_demo_experience: {
    id: 'live_demo_experience',
    text: 'hands-on Live Demo tables: try real working Samsung Galaxy phones side by side — testing camera zoom, display brightness and hand feel before deciding',
    must: /demo|live demo|hands-on|hands on|try|test|testing|display|table|feel|experience/i,
  },
  original_accessories: {
    id: 'original_accessories',
    text: 'original Samsung mobile accessories: genuine fast chargers, official protective covers, cases and Galaxy audio accessories available alongside new phones',
    must: /accessories|accessory|charger|cover|covers|case|cases|original|genuine|buds|watch/i,
  },
  emi_exchange: {
    id: 'emi_exchange',
    text: 'smooth EMI financing and old-phone exchange: transparent exchange value on an old smartphone and quick zero-stress EMI upgrade process',
    must: /emi|exchange|upgrade|finance|trade-in|old phone|easy|smooth/i,
  },
  deals_offers: {
    id: 'deals_offers',
    text: 'official Samsung store deals and offers: helpful explanation of ongoing brand offers, instant bank cashback and genuine value without hidden catches (no exact rupee/percent figures)',
    must: /deal|deals|offer|offers|cashback|value|price|pricing|fair|saving/i,
  },
  genuine_sealed_stock: {
    id: 'genuine_sealed_stock',
    text: '100% genuine sealed-box Samsung stock: peace of mind buying from an official Samsung Experience Store (SmartCafe) with proper GST invoice and official brand warranty',
    must: /genuine|sealed|official|authentic|original|gst|bill|invoice|warranty|smartcafe|experience store/i,
  },
  helpful_staff_setup: {
    id: 'helpful_staff_setup',
    text: 'knowledgeable Samsung advisors and full data-transfer setup: patient guidance comparing Galaxy models plus helping set up the new phone and transfer WhatsApp/contacts smoothly',
    must: /staff|team|advisor|polite|helpful|patient|explain|setup|data transfer|transfer|guide|guidance/i,
  },
  repeat_trust: {
    id: 'repeat_trust',
    text: 'trusted exclusive Samsung showroom in Ambala Cantt: clean bright showroom atmosphere that families trust whenever upgrading to a new Samsung phone',
    must: /again|family|regular|trust|trusted|recommend|upgrade|clean|bright|showroom/i,
  },
};

// Specific chips ONLY ("All" intentionally omitted here so "All" rotates all 12 topics via chooseTopic!)
const CHIPS = {
  'Galaxy S Series': {
    id: 'chip_s_series',
    text: 'flagship Samsung Galaxy S Series smartphones tested and bought at the official Samsung Experience Store',
    must: /galaxy s|s series|ultra|flagship|camera|galaxy ai/i,
    forbid: /z fold|z flip|foldable|m series|f series|repair|service center/i,
    strictRule: 'Focus strictly on buying a Samsung Galaxy S Series flagship smartphone (camera, display, Galaxy AI, showroom buying experience). Do NOT mention Z Fold/Flip, M/F series, or repairs.',
    personas: [
      'a tech-savvy buyer in Ambala Cantt who upgraded to a Samsung Galaxy S Series flagship phone here and loved testing the camera and Galaxy AI features live',
      'a working professional in Ambala who bought a sealed-box Galaxy S Series smartphone from this official Samsung showroom',
    ],
    buyerLines: [
      'You upgraded to a Samsung Galaxy S Series flagship phone here.',
      'You compared Galaxy S Series variants live on the demo table before buying.',
    ],
    openers: [
      'start with how crisp the Galaxy S Series camera and display looked during the live showroom demo',
      'start with the peace of mind of picking up a sealed flagship Galaxy S Series phone from an official Samsung store',
      'start with how patiently the advisor walked through Galaxy S Series AI features and storage variants',
      'start casually with how excited you felt upgrading to a flagship Galaxy S Series phone in Ambala Cantt',
      'start directly with your honest take on the Galaxy S Series buying experience here',
    ],
    middleFlows: [
      'highlight the hands-on camera test, genuine sealed-box handover, official GST invoice and smooth phone data transfer',
    ],
    seoKeywords: [
      'Samsung Galaxy S series store in Ambala Cantt',
      'Samsung Experience Store Ambala Cantt',
      'best Samsung store in Ambala Cantt',
    ],
  },
  'Z Fold & Flip': {
    id: 'chip_z_series',
    text: 'Samsung Galaxy Z Fold and Z Flip foldable smartphones experienced live and bought with full official assurance',
    must: /z fold|z flip|fold|flip|foldable/i,
    forbid: /a series|m series|f series|repair|service center/i,
    strictRule: 'Focus strictly on Samsung Galaxy Z Fold and Z Flip foldable smartphones (live hands-on demo, hinge & screen feel, official store purchase). Do NOT mention A/M/F series or repairs.',
    personas: [
      'a gadget enthusiast in Ambala Cantt who tried the Galaxy Z Fold and Z Flip live at the demo counter before buying, thrilled by the premium foldable experience',
      'a flagship buyer from Sadar Bazar Ambala who picked up a Galaxy Z Flip / Z Fold with official brand warranty',
    ],
    buyerLines: [
      'You tested and bought a Samsung Galaxy Z Fold / Z Flip foldable phone here.',
      'You experienced the Galaxy Z Series demo units right on the showroom table.',
    ],
    openers: [
      'start with trying the Galaxy Z Fold and Z Flip live right on the showroom display table',
      'start with how reassuring it felt buying a foldable Galaxy Z phone directly from an official Samsung store',
      'start with how clearly the staff demonstrated the foldable screen and multitasking features',
      'start casually with finally getting your hands on a Samsung Galaxy Z Flip or Z Fold in Ambala Cantt',
      'start with a plain compliment on having live Z Fold and Z Flip demo units ready to test',
    ],
    middleFlows: [
      'mention how helpful testing the real foldable hinge and cover screen was before choosing the right colour and storage variant',
    ],
    seoKeywords: [
      'Samsung Z Fold and Z Flip demo store in Ambala',
      'Samsung Experience Store Ambala Cantt',
      'exclusive Samsung mobile showroom in Ambala Cantt',
    ],
  },
  'Galaxy A Series': {
    id: 'chip_a_series',
    text: 'Samsung Galaxy A Series 5G smartphones with bright AMOLED displays, great cameras and all colour options in stock',
    must: /galaxy a|a series|5g|amoled/i,
    forbid: /z fold|z flip|foldable|repair|service center/i,
    strictRule: 'Focus strictly on buying a Samsung Galaxy A Series 5G smartphone. Do NOT mention Z Fold/Flip or repairs.',
    personas: [
      'a family buyer in Ambala Cantt who picked up a Samsung Galaxy A Series 5G phone after comparing displays and cameras live',
      'a local shopper from Sadar Bazar who got a fresh Galaxy A Series smartphone with smooth data transfer',
    ],
    buyerLines: [
      'You bought a Samsung Galaxy A Series 5G smartphone here.',
      'You compared Galaxy A Series colours and RAM variants at the counter.',
    ],
    openers: [
      'start with comparing the bright AMOLED display and camera of Galaxy A Series phones side by side',
      'start with finding the exact Galaxy A Series colour and storage variant ready in sealed stock',
      'start with how smoothly the staff helped choose the right Galaxy A Series 5G phone for family use',
      'start casually with how quick and pleasant buying a new Galaxy A Series phone felt here',
      'start with your honest verdict on the Galaxy A Series stock and showroom support',
    ],
    middleFlows: [
      'highlight the smooth side-by-side comparison, official sealed box, quick billing and helpful data transfer onto the new Galaxy A Series phone',
    ],
    seoKeywords: [
      'Samsung Galaxy A series 5G shop in Ambala Cantt',
      'buy Samsung Galaxy phones in Sadar Bazar Ambala Cantt',
      'Samsung Experience Store Ambala Cantt',
    ],
  },
  'Live Demo': {
    id: 'chip_live_demo',
    text: 'clean, bright Live Demo tables where buyers test working Samsung Galaxy phones before purchasing',
    must: /demo|live demo|hands-on|hands on|try|test|testing|display|table|experience/i,
    forbid: /repair|service center/i,
    strictRule: 'Focus strictly on the Hands-On Live Demo Experience inside the Samsung Experience Store. Do NOT mention repairs or service centers.',
    personas: [
      'a careful phone buyer in Ambala Cantt who loved actually holding and testing Samsung Galaxy models on the live demo tables before deciding',
      'a visitor on Nicholson Road impressed by the clean, organized Galaxy display tables and zero rush',
    ],
    buyerLines: [
      'You tested multiple Samsung Galaxy models hands-on at the live demo tables before buying.',
    ],
    openers: [
      'start with how helpful it was to actually test camera zoom and screen clarity on live demo phones',
      'start with the clean, well-lit Galaxy display tables where every major Samsung model was ready to try',
      'start with making a confident buying decision only because of the hands-on live demo setup',
      'start casually with how different trying real working phones feels compared to guessing online',
      'start directly with praising the neat showroom demo experience on Nicholson Road',
    ],
    middleFlows: [
      'highlight how patiently the team let you compare size, weight, display and camera quality across Galaxy models without hurrying',
    ],
    seoKeywords: [
      'Samsung Experience Store Ambala Cantt',
      'Samsung SmartCafe on Nicholson Road Ambala Cantt',
      'exclusive Samsung mobile showroom in Ambala Cantt',
    ],
  },
  'Galaxy M & F Series': {
    id: 'chip_m_f_series',
    text: 'value-packed Samsung Galaxy M and F Series 5G smartphones with big batteries and honest showroom guidance',
    must: /m series|f series|galaxy m|galaxy f|battery|budget|5g/i,
    forbid: /z fold|z flip|foldable|ultra|repair|service center/i,
    strictRule: 'Focus strictly on Samsung Galaxy M and F Series smartphones (value 5G phones, strong battery, honest guidance). Do NOT mention Z Fold/Flip, Ultra, or repairs.',
    personas: [
      'a student or practical buyer in Ambala Cantt who bought a Samsung Galaxy M / F Series phone for its strong battery and reliable 5G performance',
      'a parent picking up a budget-friendly Samsung Galaxy M / F Series smartphone in Sadar Bazar',
    ],
    buyerLines: [
      'You bought a Samsung Galaxy M / F Series smartphone here.',
      'You compared value Samsung 5G phones with honest staff advice.',
    ],
    openers: [
      'start with how honestly the staff guided you toward a big-battery Galaxy M or F Series phone without pushing pricier models',
      'start with getting a genuine sealed Galaxy M or F Series 5G smartphone right in Sadar Bazar',
      'start with how smooth buying an everyday value Samsung phone felt at an official Experience Store',
      'start casually with how happy your family member was with the Galaxy M / F Series battery and display',
      'start with a plain appreciative note on finding all budget Samsung models under one roof',
    ],
    middleFlows: [
      'mention the honest model comparison, genuine brand warranty and quick setup support without any sales pressure',
    ],
    seoKeywords: [
      'best place to buy Samsung phones in Ambala Haryana',
      'Samsung mobile showroom on Nicholson Road Ambala',
      'Samsung Experience Store Ambala Cantt',
    ],
  },
  'Original Accessories': {
    id: 'chip_accessories',
    text: 'genuine original Samsung mobile accessories including fast chargers, official cases, covers and Galaxy audio accessories',
    must: /accessories|accessory|charger|cover|covers|case|cases|original|genuine|buds|watch/i,
    forbid: /repair|service center|fridge|washing machine/i,
    strictRule: 'Focus strictly on Original Samsung Mobile Accessories (genuine chargers, official covers, cases, Galaxy audio/wearables). Do NOT mention repairs or appliances.',
    personas: [
      'a Samsung phone owner in Ambala Cantt relieved to get a 100% original Samsung fast charger and official case instead of duplicate market accessories',
      'a shopper in Sadar Bazar picking up genuine Samsung accessories right alongside a new phone',
    ],
    buyerLines: [
      'You bought original Samsung mobile accessories (fast charger / official case) here.',
    ],
    openers: [
      'start with the relief of getting a 100% genuine Samsung charger and official cover instead of risky duplicates',
      'start with the neat wall display of original Samsung cases and accessories inside the showroom',
      'start casually with picking up an original fast adapter and protective cover for your Galaxy phone',
      'start with how well the official Samsung case fit your phone right at the counter',
      'start directly with why buying authentic Samsung accessories here saves headache later',
    ],
    middleFlows: [
      'mention the sealed authentic packaging, proper fitting check at the counter and genuine Samsung build quality',
    ],
    seoKeywords: [
      'original Samsung mobile accessories in Sadar Bazar Ambala',
      'Samsung Experience Store Ambala Cantt',
      'best Samsung store in Ambala Cantt',
    ],
  },
  'Easy EMI & Exchange': {
    id: 'chip_emi_exchange',
    text: 'transparent old-phone exchange evaluation and smooth, fast EMI financing for upgrading to a new Samsung phone',
    must: /emi|exchange|upgrade|finance|trade-in|old phone/i,
    forbid: /repair|service center/i,
    strictRule: 'Focus strictly on Easy EMI Financing and Old-Phone Exchange for buying a new Samsung smartphone. Do NOT mention repairs.',
    personas: [
      'a buyer in Ambala Cantt who exchanged their old smartphone and upgraded smoothly on EMI at the Samsung Experience Store',
      'a salaried customer from Ambala happy with the quick, transparent EMI paperwork and fair exchange value',
    ],
    buyerLines: [
      'You exchanged your old phone and upgraded to a new Samsung smartphone on EMI here.',
    ],
    openers: [
      'start with how smooth and transparent the old-phone exchange valuation felt at the counter',
      'start with upgrading to a new Samsung Galaxy phone on easy EMI without confusing paperwork',
      'start casually with how fast the EMI approval and exchange process wrapped up in one visit',
      'start with the staff clearly explaining every EMI option before billing',
      'start with how pocket-friendly the upgrade felt thanks to fair exchange value',
    ],
    middleFlows: [
      'highlight the quick paperwork, honest exchange check and smooth transition from old phone to new Samsung Galaxy',
    ],
    seoKeywords: [
      'Samsung mobile exchange and EMI store in Ambala Cantt',
      'Samsung Experience Store Ambala Cantt',
      'best place to buy Samsung phones in Ambala Haryana',
    ],
  },
  'Deals & Offers': {
    id: 'chip_deals',
    text: 'genuine official Samsung store offers, bank cashback and fair pricing on new Galaxy smartphones',
    must: /deal|deals|offer|offers|cashback|price|pricing|value|fair/i,
    forbid: /repair|service center/i,
    strictRule: 'Focus strictly on Official Samsung Store Deals, Bank Cashback and Fair Pricing (NEVER mention exact rupee amounts or fake discount percentages). Do NOT mention repairs.',
    personas: [
      'a smart shopper in Ambala Cantt who compared online prices and still got a better official deal with bank cashback right at the showroom',
      'a family buyer happy with the transparent pricing and genuine Samsung offers explained clearly by staff',
    ],
    buyerLines: [
      'You got a great official store deal and cashback offer on a new Samsung phone here.',
    ],
    openers: [
      'start with being pleasantly surprised by the official store offers and bank cashback available here',
      'start with how transparent the billing and Samsung deals were compared to shopping online',
      'start casually with getting solid value and a genuine sealed phone right in Sadar Bazar',
      'start with the advisor proactively checking all eligible bank offers before billing',
      'start with your honest verdict on the fair pricing and deals at this Samsung showroom',
    ],
    middleFlows: [
      'mention how refreshing it felt to get official brand deals, instant showroom handover and zero hidden charges',
    ],
    seoKeywords: [
      'best Samsung store in Ambala Cantt',
      'buy Samsung Galaxy phones in Sadar Bazar Ambala Cantt',
      'Samsung Experience Store Ambala Cantt',
    ],
  },
  'Sealed Stock': {
    id: 'chip_genuine_stock',
    text: '100% authentic sealed-box Samsung phones with official GST invoice and complete brand warranty',
    must: /genuine|sealed|official|authentic|original|gst|bill|invoice|warranty|smartcafe/i,
    forbid: /repair|service center/i,
    strictRule: 'Focus strictly on 100% Genuine Sealed-Box Samsung Stock, Official Showroom trust, GST billing and brand warranty. Do NOT mention repairs.',
    personas: [
      'a cautious buyer in Ambala Cantt who prefers an official Samsung Experience Store so there is zero doubt about sealed stock and warranty',
      'a family customer happy with the fresh sealed-box unboxing and official GST invoice on Nicholson Road',
    ],
    buyerLines: [
      'You bought a genuine sealed-box Samsung smartphone with official GST bill and warranty here.',
    ],
    openers: [
      'start with the peace of mind of unboxing a fresh sealed Samsung smartphone right in front of you',
      'start with why buying from an exclusive official Samsung showroom beats taking chances elsewhere',
      'start casually with getting an authentic sealed box, proper GST bill and official Samsung warranty',
      'start with how reassuring it is to have an official Samsung SmartCafe right in Sadar Bazar',
      'start directly with praising the 100% genuine stock and transparent invoicing here',
    ],
    middleFlows: [
      'highlight the official Samsung SmartCafe credibility, fresh sealed packaging and clear warranty registration',
    ],
    seoKeywords: [
      'genuine Samsung smartphones in Sadar Bazar Ambala 133001',
      'official Samsung showroom near Bank of Maharashtra Ambala',
      'Samsung SmartCafe on Nicholson Road Ambala Cantt',
    ],
  },
  'Staff & Setup': {
    id: 'chip_staff_setup',
    text: 'polite, knowledgeable Samsung advisors who guide clearly and help with full phone setup and data transfer',
    must: /staff|team|advisor|polite|helpful|patient|setup|data transfer|transfer|guide/i,
    forbid: /repair|service center/i,
    strictRule: 'Focus strictly on Helpful, Polite Samsung Staff, Honest Guidance and Phone Setup / Data Transfer support. Do NOT mention repairs.',
    personas: [
      'a buyer in Ambala Cantt grateful that the staff calmly transferred all contacts, photos and WhatsApp data onto the new Samsung phone',
      'a parent buying a new Samsung phone who appreciated the patient, pressure-free explanation of features',
    ],
    buyerLines: [
      'The showroom staff helped you pick the right Samsung model and completed full data transfer.',
    ],
    openers: [
      'start with how patiently the staff transferred all contacts and photos onto the new Samsung phone',
      'start with the polite, knowledgeable Samsung advisors who answered every question without pushing',
      'start casually with how easy the whole phone setup felt because the showroom team handled everything',
      'start with appreciating how warmly the team greeted us and explained every Galaxy feature clearly',
      'start directly with thanking the helpful showroom staff on Nicholson Road',
    ],
    middleFlows: [
      'highlight the respectful attitude, deep knowledge of Samsung models and complete ready-to-use setup before leaving the store',
    ],
    seoKeywords: [
      'top rated Samsung store in Ambala Cantonment',
      'Samsung Experience Store Ambala Cantt',
      'best Samsung store in Ambala Cantt',
    ],
  },
  'Official Showroom': {
    id: 'chip_showroom',
    text: 'clean, bright exclusive Samsung Experience Store (SmartCafe) atmosphere dealing only in official Samsung phones',
    must: /showroom|experience store|smartcafe|exclusive|official|clean|bright|ambience|atmosphere/i,
    forbid: /repair|service center/i,
    strictRule: 'Focus strictly on the Exclusive Official Samsung Showroom / SmartCafe Experience and clean flagship ambience. Do NOT mention repairs.',
    personas: [
      'a shopper in Ambala Cantt impressed by the neat, bright official Samsung Experience Store setup on Nicholson Road',
    ],
    buyerLines: [
      'You visited the exclusive Samsung Experience Store (SmartCafe) in Ambala Cantt.',
    ],
    openers: [
      'start with how bright, neat and welcoming this official Samsung Experience Store looks from the moment you walk in',
      'start with loving having an exclusive Samsung-only showroom right in Sadar Bazar Ambala Cantt',
      'start casually with how organized the SmartCafe layout and Galaxy counters felt during your visit',
      'start with the flagship store vibe that makes choosing a new Samsung phone genuinely enjoyable',
      'start with a plain compliment on the clean, well-maintained showroom ambience',
    ],
    middleFlows: [
      'highlight having every Samsung Galaxy series neatly displayed under one exclusive roof with zero clutter',
    ],
    seoKeywords: [
      'exclusive Samsung mobile showroom in Ambala Cantt',
      'Samsung SmartCafe on Nicholson Road Ambala Cantt',
      'Samsung Experience Store Ambala Cantt',
    ],
  },
  'Sadar Bazar Ambala': {
    id: 'chip_location',
    text: 'easy-to-reach official Samsung store at Shop No. 5499, Nicholson Road, opposite Bank of Maharashtra, Sadar Bazar, Ambala Cantt',
    must: /ambala|ambala cantt|nicholson road|sadar bazar|bank of maharashtra|location|reach/i,
    forbid: /repair|service center/i,
    strictRule: 'Focus strictly on the convenient Nicholson Road / Sadar Bazar Ambala Cantt location for buying Samsung phones. Do NOT mention repairs.',
    personas: [
      'a local resident from Ambala Cantt happy to have an official Samsung showroom right on Nicholson Road opposite Bank of Maharashtra',
    ],
    buyerLines: [
      'You visited the showroom on Nicholson Road opposite Bank of Maharashtra in Sadar Bazar.',
    ],
    openers: [
      'start with how easy it is to spot this Samsung showroom opposite Bank of Maharashtra on Nicholson Road',
      'start with the convenience of having an official Samsung store right in Sadar Bazar Ambala Cantt',
      'start casually with dropping by Nicholson Road in the evening since they stay open till 9 PM',
      'start with how smooth shopping in Sadar Bazar felt at this clean Samsung Experience Store',
      'start with a plain remark on why this Nicholson Road showroom is Ambala Cantt’s easiest stop for Samsung phones',
    ],
    middleFlows: [
      'mention the central Sadar Bazar location, daily 10 AM to 9 PM timings and smooth in-store buying experience',
    ],
    seoKeywords: [
      'Samsung mobile showroom on Nicholson Road Ambala',
      'official Samsung showroom near Bank of Maharashtra Ambala',
      'buy Samsung Galaxy phones in Sadar Bazar Ambala Cantt',
    ],
  },
};

const ALL_TOPICS = [
  'location', 'galaxy_s_series', 'galaxy_z_foldables', 'galaxy_a_series',
  'galaxy_m_f_series', 'live_demo_experience', 'original_accessories',
  'emi_exchange', 'deals_offers', 'genuine_sealed_stock',
  'helpful_staff_setup', 'repeat_trust',
];

const SUPPORTING_TOPICS = [
  'location', 'genuine_sealed_stock', 'helpful_staff_setup', 'repeat_trust',
];

// Socio-Economic Class Matrix (Ambala Cantt, Sadar Bazar, Haryana families, professionals & students)
const PERSONAS = [
  { id: 'ambala_flagship_buyer', cls: 'upper', text: 'a working professional in Ambala Cantt who upgraded to a Samsung Galaxy S Series or Z Fold/Flip phone here, pleased with the live demo and smooth data transfer' },
  { id: 'sadar_bazar_local', cls: 'mass', text: 'a local resident from Sadar Bazar / Ambala Cantt, speaks plain and natural, short sentences, a little loose grammar is fine' },
  { id: 'family_a_series', cls: 'middle', text: 'a family shopper in Ambala buying a Samsung Galaxy A Series 5G phone for parents or home use, appreciative of the patient staff and sealed genuine stock' },
  { id: 'student_value_buyer', cls: 'middle', text: 'a college student in Ambala Cantt picking up a value 5G Samsung Galaxy M / F Series phone or original charger, upbeat and genuine tone' },
  { id: 'exchange_upgrader', cls: 'upper', text: 'a longtime Samsung fan from Ambala who exchanged an older Galaxy phone on easy EMI and loved the honest valuation' },
  { id: 'blunt', cls: 'mass', text: 'a straightforward no-nonsense buyer, few words, says only what mattered about genuine stock, good deal and polite staff' },
];

const WRITING_STYLES = [
  'neat spelling and proper grammar',
  'casual WhatsApp-style typing, relaxed',
  'all small letters, casual typing, no capital letters',
  'simple and direct everyday typing',
];

const HINGLISH_LEVELS = [
  'mostly Hindi words, only a few English words like Samsung, Galaxy, live demo, sealed box, EMI, exchange, original charger, data transfer, Ambala Cantt',
  'half Hindi, half English words',
  'Hindi grammar but many common English words mixed in',
];

// 10 diverse opener angles so reviews NEVER repeat the same opening pattern
const OPENERS = [
  'start with how helpful the live demo tables were for checking Samsung camera and display quality hands-on',
  'start with the peace of mind of buying a 100% sealed official Samsung phone with proper GST bill',
  'start with how patiently the showroom advisor helped transfer all contacts and WhatsApp data',
  'start with the smooth old-phone exchange and easy EMI upgrade experience',
  'start with the bright, clean flagship vibe of this exclusive Samsung SmartCafe on Nicholson Road',
  'start with trying out the Galaxy S Series or Z Fold / Z Flip display models right at the table',
  'start with getting an official Samsung cashback offer that beat guessing online',
  'start directly with your honest verdict on why this showroom is reliable for any Samsung Galaxy model',
  'start casually in the middle of a thought about upgrading your family’s phone to a new Samsung 5G model',
  'start with finding the exact Galaxy A, M or F Series colour variant ready in stock in Sadar Bazar',
];

const MIDDLE_FLOWS = [
  'highlight having every Samsung Galaxy series — S, Z Fold/Flip, A, M and F — available with live hands-on demos under one roof',
  'mention the 100% genuine sealed-box handover, proper GST invoice, official brand warranty and authentic Samsung accessories',
  'describe the transparent old-phone exchange valuation, smooth EMI financing and official brand offers',
  'talk about the polite Samsung advisors who compare features honestly and complete full data transfer before you leave',
];

const ENDINGS = [
  'end with a small heartfelt thanks to the showroom team',
  'end by recommending this official Samsung showroom to buyers in Ambala Cantt',
  'end by saying your family will definitely return here for the next Samsung upgrade',
  'just stop naturally after your last point, no wrap-up line',
];

const BUYER_LINES = [
  'You bought a Samsung Galaxy S Series flagship phone after trying the live demo.',
  'You picked up a Galaxy A Series 5G smartphone with full data transfer help.',
  'You tested the Galaxy Z Fold / Z Flip demo units and bought a sealed Samsung phone.',
  'You exchanged your old phone on easy EMI for a new Samsung Galaxy smartphone.',
  'You picked up a Galaxy M / F Series phone along with an original Samsung fast charger.',
];

// Diverse openings across every concise 20–50 word tone sample
const EXAMPLES = {
  ENGLISH: [
    'Testing the Galaxy Z Flip and S Series side by side on the live demo tables made choosing effortless at Samsung Experience Store Ambala Cantt.',
    'Polite advisors, fair old-phone exchange and complete data transfer onto my new Galaxy A Series 5G phone made this Nicholson Road showroom worth every minute.',
    'Peace of mind matters when buying a flagship phone, and getting a genuine sealed Samsung box with official cashback right opposite Bank of Maharashtra in Sadar Bazar felt super smooth.',
  ],
  HINGLISH: [
    'live demo table par Galaxy S aur A series ke camera aur display khud check karke phone lena kaafi aasan raha, staff bhi bahut cooperative hai.',
    'purana phone exchange karke easy EMI par naya Samsung 5G liya, Nicholson Road Sadar Bazar ke is official showroom par sab kaam jaldi aur bina jhanjhat ke ho gaya.',
    'sealed box aur genuine GST bill ki tension nahi rehti jab aap Samsung Experience Store Ambala Cantt se lete ho, unhone data transfer bhi aaram se karwa diya.',
  ],
};

/* =====================================================================
   ENGINE  (Permanent 3–6 Line / 20–50 Word Rotation + Strict Opening Diversity)
   ===================================================================== */
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const chance = (p) => Math.random() < p;
const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);
const countWords = (t) => t.trim().split(/\s+/).filter(Boolean).length;

function pickWeighted(items) {
  const total = items.reduce((s, i) => s + i.w, 0);
  let r = Math.random() * total;
  for (const i of items) {
    if ((r -= i.w) <= 0) return i;
  }
  return items[0];
}

function pickModel(recentModels) {
  const flat = [];
  for (const sr of MODEL_SERIES) {
    const total = sr.variants.reduce((a, v) => a + v[1], 0);
    for (const [name, vw] of sr.variants) {
      if (recentModels.includes(name)) continue;
      flat.push({ name, series: sr.n, w: sr.w * (vw / total) });
    }
  }
  return pickWeighted(flat.length ? flat : [{ name: MODEL_SERIES[0].variants[0][0], series: MODEL_SERIES[0].n, w: 1 }]);
}

/* ---- Permanent Concise Length System (3 to 6 Lines · Strictly 20 to 50 Words) ---- */
const LENGTHS = [
  {
    w: 26,
    lines: 3,
    bucket: 'compact',
    min: 20,
    max: 27,
    rule: 'STRICTLY THREE crisp lines (2 natural sentences, 20 to 27 words total). Keep it concise and punchy.',
  },
  {
    w: 30,
    lines: 4,
    bucket: 'balanced',
    min: 28,
    max: 35,
    rule: 'FOUR neat lines (2 to 3 sentences, 28 to 35 words total). Balanced, natural and specific.',
  },
  {
    w: 26,
    lines: 5,
    bucket: 'balanced',
    min: 36,
    max: 43,
    rule: 'FIVE natural lines (3 sentences, 36 to 43 words total). Share concrete Samsung buying and showroom details concisely.',
  },
  {
    w: 18,
    lines: 6,
    bucket: 'detailed',
    min: 44,
    max: 50,
    rule: 'SIX crisp lines (3 to 4 sentences, 44 to 50 words total — NEVER exceed 50 words).',
  },
];

const SERVER_LENGTHS = [];
const SERVER_OPENERS = [];
const SERVER_KWS = [];

function chooseLength(recent, minLines = 3) {
  const history = recent.length ? recent : SERVER_LENGTHS;
  const lastEntries = history.filter((r) => r && r.lines).slice(-3);
  const lastLines = lastEntries.map((r) => r.lines);
  const lastBucket = lastEntries.length
    ? lastEntries[lastEntries.length - 1].bucket ||
      (lastEntries[lastEntries.length - 1].lines <= 3
        ? 'compact'
        : lastEntries[lastEntries.length - 1].lines <= 5
          ? 'balanced'
          : 'detailed')
    : null;

  let pool = LENGTHS.filter((x) => x.lines >= minLines);

  if (lastBucket) {
    const diffBucket = pool.filter((x) => x.bucket !== lastBucket);
    if (diffBucket.length) pool = diffBucket;
  }

  const freshLines = pool.filter((x) => !lastLines.includes(x.lines));
  if (freshLines.length) pool = freshLines;

  return pickWeighted(pool);
}

function choosePersona(recent) {
  const lastVoices = recent.map((r) => r.voice).filter(Boolean).slice(-12);
  const lastClass = recent.map((r) => r.cls).filter(Boolean).slice(-2);

  let pool = PERSONAS.filter((v) => !lastVoices.includes(v.id));
  if (lastClass.length === 2 && lastClass[0] === lastClass[1]) {
    const diffClass = pool.filter((v) => v.cls !== lastClass[1]);
    if (diffClass.length) pool = diffClass;
  }
  return pick(pool.length ? pool : PERSONAS);
}

function chooseTopic(recent) {
  const last = recent.map((r) => r.topic).filter(Boolean).slice(-12);
  const pool = ALL_TOPICS.filter((t) => !last.includes(t));
  return TOPICS[pick(pool.length ? pool : ALL_TOPICS)];
}

// Single-keyword selection only; "All" returns [] so chooseTopic() rotates all 12 topics!
function chosenChips(body) {
  const labels = Array.isArray(body.selectedChips) ? body.selectedChips : [];
  const valid = labels
    .filter((l) => typeof l === 'string' && l !== 'All' && CHIPS[l])
    .slice(0, 1);
  return valid.map((l) => ({ label: l, ...CHIPS[l] }));
}

function chooseFrom(list, key, recent, n = 8, serverFallback = []) {
  const clientUsed = recent.map((r) => r[key]).filter((v) => v !== undefined && v !== null);
  const combined = [...serverFallback, ...clientUsed].slice(-n);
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
  'Great', 'Best', 'Amazing', 'Excellent', 'Highly recommend', 'Bhai', 'Superb', 'Awesome', 'The staff here',
  'Outstanding', 'Fantastic', 'Wonderful', 'Perfect', 'Must visit', 'Trust me',
];

const AI_PHRASES = /seamless|hassle[- ]free|top[- ]notch|look no further|go-to|game[- ]changer|one[- ]stop|unparalleled|exceptional|impeccable|commendable|must[- ]visit|highly recommended|hands down|truly|delighted|kudos|—|–/i;

const DANGLING = new Set([
  'to', 'aur', 'ki', 'ke', 'ka', 'se', 'me', 'mein', 'par', 'pe', 'ko', 'toh',
  'and', 'but', 'the', 'a', 'an', 'of', 'in', 'on', 'for', 'with', 'at', 'that',
  'so', 'if', 'or', 'because', 'jo', 'jab', 'agar', 'lekin', 'ya', 'jaise', 'kyunki',
]);

const HINDI_WORDS = new Set([
  'hai', 'hain', 'nahi', 'nahin', 'bahut', 'bohot', 'bhot', 'mera', 'meri', 'mere', 'mujhe', 'hume',
  'aur', 'ki', 'ke', 'ka', 'ko', 'se', 'par', 'pe', 'tha', 'thi', 'kiya', 'mila', 'mil', 'gaya', 'gayi',
  'liya', 'wala', 'wale', 'jo', 'kaafi', 'accha', 'acha', 'achha', 'sach', 'yahan', 'yaha', 'kar', 'karke', 'raha',
  'rahe', 'rahi', 'laga', 'lagi', 'bilkul', 'ekdum', 'sab', 'kuch', 'koi', 'phir', 'fir', 'bhi', 'toh', 'lekin',
  'isliye', 'abhi', 'dekh', 'dekha', 'diya', 'dikhaya', 'samjhaya', 'sahi', 'naya', 'purana', 'aap', 'aapne',
  'paise', 'kam', 'jyada', 'zyada', 'badhiya', 'mast', 'yaar', 'mein', 'yeh', 'ye', 'woh', 'wo', 'ne', 'hu', 'hun', 'tak', 'wahan', 'sabse',
]);

const KW_STOP_WORDS = new Set([
  'samsung', 'experience', 'store', 'smartcafe', 'ambala', 'cantt', 'cantonment',
  'nicholson', 'road', 'sadar', 'bazar', 'haryana', 'galaxy', 'mobile', 'phone',
  'phones', 'showroom', 'best', 'near', 'in', 'and', 'for', 'buy',
]);

/* ------------------ Memory & 120-Review Anti-Repetition (Upgraded Opening Guards) ------------------ */
const HISTORY = [];
const HITS = new Map();

const cleanTokens = (text) => text.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(Boolean);
const firstWordOf = (text) => cleanTokens(text)[0] || '';
const opening2Of = (text) => cleanTokens(text).slice(0, 2).join(' ');
const openingOf = (text) => cleanTokens(text).slice(0, 3).join(' ');

const wordSet = (t) =>
  new Set(
    t
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 2 && !KW_STOP_WORDS.has(w))
  );

function tooSimilar(text, recent) {
  const open3 = openingOf(text);
  const open2 = opening2Of(text);
  const w1 = firstWordOf(text);

  const clientOpen3 = recent.map((r) => r.open).filter(Boolean);
  const clientOpen2 = recent.map((r) => r.open2 || (r.open ? r.open.split(' ').slice(0, 2).join(' ') : '')).filter(Boolean);
  const clientFirst4 = recent.slice(-4).map((r) => r.first || (r.open ? r.open.split(' ')[0] : '')).filter(Boolean);

  if (clientOpen3.includes(open3) || clientOpen2.includes(open2)) return true;
  if (w1 && clientFirst4.includes(w1)) return true;

  const serverLast4First = HISTORY.slice(-4).map((h) => h.first).filter(Boolean);
  if (w1 && serverLast4First.includes(w1)) return true;

  const serverLast25Open2 = HISTORY.slice(-RECENT_WINDOW).map((h) => h.open2).filter(Boolean);
  if (open2 && serverLast25Open2.includes(open2)) return true;

  const ws = wordSet(text);
  for (const h of HISTORY) {
    if (h.open === open3) return true;
    if (ws.size < 7 || h.ws.size < 7) continue;
    let inter = 0;
    for (const w of ws) if (h.ws.has(w)) inter++;
    const union = ws.size + h.ws.size - inter || 1;
    if (inter / union > 0.36) return true;
  }
  return false;
}

function remember(text) {
  HISTORY.push({
    first: firstWordOf(text),
    open2: opening2Of(text),
    open: openingOf(text),
    ws: wordSet(text),
  });
  while (HISTORY.length > HISTORY_SIZE) HISTORY.shift();
}

function getRecentAvoidOpenings(recent, extraAvoid = []) {
  const fromClient = recent.slice(-8).map((r) => r.open2 || r.open).filter(Boolean);
  const fromServer = HISTORY.slice(-8).map((h) => h.open2).filter(Boolean);
  const firstWords = [
    ...recent.slice(-4).map((r) => r.first || (r.open ? r.open.split(' ')[0] : '')),
    ...HISTORY.slice(-4).map((h) => h.first),
  ].filter(Boolean);
  return [...new Set([...extraAvoid, ...fromClient, ...fromServer, ...firstWords])].slice(0, 14);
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
  return arr.length > 35;
}

/* ------------------ Auto-Repair & Cleaning Pipeline ------------------ */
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

  while (countWords(sentences.join(' ')) > maxWords && sentences.length > 2) {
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
  if (language === 'HINGLISH') return h >= Math.max(2, Math.floor(words * 0.18));
  return h <= 2;
}

function startsBanned(text) {
  const t = text.trim().toLowerCase();
  return BANNED_OPENINGS.some((b) => t.startsWith(b.toLowerCase()));
}

/* ------------------ Compressed Prompt Builder (3–6 Lines + Strictly Samsung Selling) ------------------ */
function buildPrompt(body, recent, extraAvoidOpenings = []) {
  const language = body.language === 'HINGLISH' ? 'HINGLISH' : 'ENGLISH';
  const businessName = String(body.businessName || 'Samsung Experience Store Ambala Cantt').slice(0, 120);
  const category = String(body.category || 'EXCLUSIVE SAMSUNG MOBILE SHOWROOM & EXPERIENCE STORE IN AMBALA CANTT').slice(0, 200);
  const description = String(
    body.description ||
      '4.7-star official Samsung Experience Store (SmartCafe – Excellent) at Shop No. 5499, Nicholson Road, opposite Bank of Maharashtra, Sadar Bazar, Ambala Cantt, Haryana 133001 (open daily 10 AM – 9 PM), exclusively selling all Samsung Galaxy smartphone models (Galaxy S Series, Galaxy Z Fold & Z Flip, Galaxy A Series, Galaxy M & F Series) with live demo tables, genuine sealed stock, official GST bill & warranty, EMI & exchange offers, original Samsung accessories and complete phone setup / data transfer support.'
  ).slice(0, 600);
  const city = String(body.city || 'Sadar Bazar, Ambala Cantt, Haryana').slice(0, 120);

  const recentModels = recent.map((r) => r.model).filter(Boolean).slice(-6);
  const chips = chosenChips(body);
  const activeChip = chips[0] || null;
  const isStrictChip = Boolean(activeChip && activeChip.strictRule);

  const length = chooseLength(recent, 3);
  const isDetailed = length.bucket === 'detailed';

  const picked = !isStrictChip && chance(0.55) ? pickModel(recentModels) : null;
  const model = picked ? picked.name : null;

  const persona = isStrictChip
    ? { id: `chip_${activeChip.id}`, cls: 'middle', text: pick(activeChip.personas) }
    : choosePersona(recent);

  const primaryTopic = activeChip
    ? { id: activeChip.id, text: activeChip.text, must: activeChip.must, forbid: activeChip.forbid || null }
    : chooseTopic(recent);
  const extraChips = [];

  let bonusTopic = null;
  if (length.lines >= 5 && (isDetailed || chance(0.55))) {
    const bonusPool = isStrictChip ? SUPPORTING_TOPICS : ALL_TOPICS;
    const recentTopics = recent.map((r) => r.topic).filter(Boolean).slice(-12);
    const freshPool = bonusPool.filter((t) => t !== primaryTopic.id && !recentTopics.includes(t));
    const candidateKey = pick(freshPool.length ? freshPool : bonusPool.filter((t) => t !== primaryTopic.id));
    if (candidateKey && TOPICS[candidateKey]) bonusTopic = TOPICS[candidateKey];
  }

  const opener = isStrictChip
    ? chooseFrom(activeChip.openers, 'opener', recent, 4, SERVER_OPENERS)
    : chooseFrom(OPENERS, 'opener', recent, 9, SERVER_OPENERS);
  const middleFlow = isStrictChip
    ? pick(activeChip.middleFlows)
    : chooseFrom(MIDDLE_FLOWS, 'mid', recent, 5);
  const ending = chooseFrom(ENDINGS, 'ending', recent, 5);

  const hasSpellingSlip = chance(0.10);
  const style = hasSpellingSlip
    ? 'casual WhatsApp typing with 1 or 2 natural human spelling slips (like real shoppers typing fast on phone)'
    : pick(WRITING_STYLES);
  const useFullStop = chance(0.80);
  const hinglishLevel = pick(HINGLISH_LEVELS);
  const buyerLine = isStrictChip
    ? pick(activeChip.buyerLines) + ' '
    : chance(0.5)
      ? pick(BUYER_LINES) + ' '
      : '';

  const mentionName = chance(0.45);
  const mentionStaff = false;
  const useEmoji = chance(0.08);

  const seo = chooseKeyword(recent, isStrictChip ? activeChip.seoKeywords : SEO_KEYWORDS);
  const kwPlacement = pick(KEYWORD_PLACEMENTS);
  const avoidOpenings = getRecentAvoidOpenings(recent, extraAvoidOpenings);

  const languageBlock =
    language === 'HINGLISH'
      ? `LANGUAGE: HINGLISH = Hindi sentences typed in Roman/English letters like an Ambala / Haryana shopper on WhatsApp. Level: ${hinglishLevel}. Hindi grammar (hai, tha, kiya, mila, nahi, bahut, aur, ke liye). Samsung/Galaxy/showroom/SEO words can stay in English. Never write a full English sentence. No Devanagari or Gurmukhi.`
      : `LANGUAGE: Simple natural Indian English. Do not use Hindi words.`;

  const examples = shuffle(EXAMPLES[language]).map((e) => `- ${e}`).join('\n');

  const punctuationRule = useFullStop
    ? `- FULL STOPS: End every sentence with a full stop (.) and end the review with a full stop (.). No exclamation marks or dashes.`
    : `- NO FULL STOPS: Do NOT use a full stop (.) anywhere. Use commas, "aur"/"and", or natural flow.`;

  const prompt = `${languageBlock}

You are ${persona.text}. ${buyerLine}You visited this ${SHOP_WORD} for ${isStrictChip ? activeChip.text : PRODUCT_WORD} and are writing a Google Maps review.
Business: ${businessName} (${city}) | ${category}
About: ${description}

Tone samples (feel only — NEVER copy their opening words or sentence structure):
${examples}

THIS REVIEW:
- TARGET LENGTH (CRITICAL — DO NOT EXCEED 50 WORDS): ${length.rule} Stay strictly between ${length.min} and ${length.max} words (overall hard limit: 20 to 50 words max).
- Main topic: ${primaryTopic.text}.
${isStrictChip ? `- STRICT CATEGORY BOUNDARY: ${activeChip.strictRule}` : ''}
${bonusTopic ? `- Also weave in a brief natural mention of ${bonusTopic.text}.` : '- Keep it focused strictly on the main topic.'}
- Style: ${style}.
- Opening angle: ${opener}.
${length.lines >= 4 ? `- Middle flow: ${middleFlow}.` : ''}
- Ending: ${ending}.
- SEO KEYWORD (MANDATORY): Naturally include the phrase "${seo}" ${kwPlacement}.
${mentionName ? `- Mention "Samsung Experience Store" or "Samsung Experience Store Ambala Cantt" once naturally.` : '- Do not repeat the full store name.'}
${model ? `- You may mention ${model}.` : ''}
${mentionStaff ? `- Mention "${OWNER_NAME}" once naturally.` : '- Do not invent any person name.'}
${useEmoji ? '- One emoji at the very end is allowed.' : '- No emojis.'}

RULES:
- ONE single paragraph. No line breaks, bullets, or title.
${punctuationRule}
- Never start with: ${BANNED_OPENINGS.join(', ')}.
${avoidOpenings.length ? `- FRESH OPENING MANDATORY: Do NOT start your review with any of these recently used opening words/phrases: ${avoidOpenings.join(', ')}.` : ''}
- Sound like a real human buyer praising from the heart, not an ad. No hashtags, slogans, keyword stuffing, or heavy marketing words.
- STRICT BUSINESS BOUNDARY (CRITICAL):
  1. This is an EXCLUSIVE SAMSUNG MOBILE SELLING SHOWROOM ONLY (Samsung Experience Store / SmartCafe).
  2. ONLY talk about buying/testing Samsung smartphones (Galaxy S, Z Fold, Z Flip, A, M, F series) and original Samsung mobile accessories.
  3. NEVER mention phone repairs, screen replacement, servicing, or service center work.
  4. NEVER mention other phone brands (iPhone, Apple, Vivo, Oppo, OnePlus, Xiaomi, Redmi, Realme, Pixel, Motorola).
  5. NEVER mention TVs, fridges, ACs, washing machines, or home appliances.
  6. NEVER mention Shilpa Agencies, SmartPlaza, Kohli Telecom, NFC payment, or wheelchair tags.
- No fake facts: no exact rupee phone prices, no fake discount percentages.
- Complete thought only. Output ONLY the review text.`;

  return { prompt, length, persona, topic: primaryTopic, extraChips, opener, middleFlow, ending, seo, model, language, useFullStop };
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

/* ------------------ Single-Shot Attempt + Auto-Repair (Hard 20–50 Word Cap) ------------------ */
async function attempt(apiKey, body, recent, signal, strict = true, extraAvoidOpenings = []) {
  const built = buildPrompt(body, recent, extraAvoidOpenings);
  const { prompt, length, persona, topic, extraChips, opener, middleFlow, ending, seo, model, language, useFullStop } = built;

  const payload = {
    contents: [{ role: 'user', parts: [{ text: `Write the review for ${body.businessName || 'Samsung Experience Store Ambala Cantt'} now.` }] }],
    systemInstruction: { parts: [{ text: prompt }] },
    generationConfig: {
      maxOutputTokens: MAX_OUTPUT_TOKENS,
      thinkingConfig: {
        thinkingLevel: 'minimal',
      },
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

    const stillOk = (t) => topic.must.test(t) && extraChips.every((c) => c.must.test(t));

    let words = countWords(review);
    const hardCap = Math.min(50, length.max + 2);
    if (words > hardCap) {
      review = trimToLimit(review, Math.min(50, length.max), stillOk);
      words = countWords(review);
    }

    review = finalizeReview(review, useFullStop);
    words = countWords(review);

    const maxAllowed = strict ? Math.min(50, length.max + 2) : 54;
    const minAllowed = strict ? Math.max(20, length.min - 2) : 16;

    if (words > maxAllowed) return { ok: false, error: 'Review too long (max 50 words).', rejectedOpen: opening2Of(review) };
    if (words < minAllowed) return { ok: false, error: 'Review too short (min 20 words).', rejectedOpen: opening2Of(review) };
    if (/[\u0900-\u097F\u0A00-\u0A7F]/.test(review)) return { ok: false, error: 'Non-Latin script used.' };
    if (AI_PHRASES.test(review)) return { ok: false, error: 'Robotic phrase used.' };
    if (startsBanned(review)) return { ok: false, error: 'Banned opening used.', rejectedOpen: opening2Of(review) };
    if (!languageOk(review, language, words)) return { ok: false, error: 'Wrong language style.' };
    if (!topic.must.test(review)) return { ok: false, error: 'Review missed the selected topic.' };
    if (topic.forbid && topic.forbid.test(review)) return { ok: false, error: 'Review mentioned an unrelated category.' };

    // Strict Client Guardrails: ONLY Samsung Mobile Selling (Zero Repairs / Zero Other Brands / Zero Appliances)
    if (/\b(repair|repaired|repairing|repairs|service center|servicing|broken screen|screen replacement|motherboard|battery replacement)\b/i.test(review)) {
      return { ok: false, error: 'Mentioned mobile repair/service center instead of mobile selling.' };
    }
    if (/\b(iphone|apple|vivo|oppo|oneplus|xiaomi|redmi|realme|motorola|moto|pixel|nothing|iqoo|nokia)\b/i.test(review)) {
      return { ok: false, error: 'Mentioned a non-Samsung phone brand.' };
    }
    if (/\b(fridge|refrigerator|washing machine|air conditioner|microwave|smart tv|led tv|television|shilpa agencies|smartplaza|kohli telecom|nfc|wheelchair)\b/i.test(review)) {
      return { ok: false, error: 'Mentioned home appliance, another Ambala store, or technical jargon.' };
    }

    if (extraChips.some((c) => !c.must.test(review))) return { ok: false, error: 'Review missed a selected keyword.' };

    if (strict && tooSimilar(review, recent)) {
      return { ok: false, error: 'Opening or wording too similar to an earlier review.', rejectedOpen: opening2Of(review) };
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
        mid: middleFlow,
        ending,
        seo,
        model: model || null,
        first: firstWordOf(review),
        open2: opening2Of(review),
        open: openingOf(review),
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
    const extraAvoidOpenings = [];

    for (let round = 0; round < MAX_ROUNDS; round++) {
      const strict = round < 2;
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), CALL_TIMEOUT_MS);

      const result = await attempt(apiKey, body, recent, controller.signal, strict, extraAvoidOpenings);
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
      if (result.rejectedOpen) extraAvoidOpenings.push(result.rejectedOpen);
      lastError = result.error;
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

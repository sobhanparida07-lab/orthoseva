(() => {
  'use strict';

  const CATALOG = [
    {
      id: 'depuy-attune-knee',
      sku: 'OS-DP-K101',
      name: 'ATTUNE® Primary Total Knee System',
      brand: 'Johnson & Johnson (DePuy Synthes)',
      category: 'knee',
      materialGroup: 'Cobalt-Chrome / Oxinium',
      materialDetail: 'CoCrMo Femoral · Ti-6Al-4V Tibial Tray · Cross-linked PE',
      compliance: 'ISO 13485 · CE · FDA',
      leadTime: '24–48 hrs',
      indication: 'Primary total knee arthroplasty (CR & PS options)',
      summary: 'Engineered for natural knee kinematics, stability through range of motion, and precise soft-tissue balance.',
      sizes: 'Sizes 1–10 (Left / Right anatomical)',
      sterility: 'Gamma-sterilized, double-packed',
      image: 'assets/jj-knee-implant.jpg',
      imageAlt: 'Primary total knee replacement implant system with cobalt-chrome femoral component, polyethylene insert, and titanium tibial tray',
    },
    {
      id: 'depuy-corail-hip',
      sku: 'OS-DP-H204',
      name: 'CORAIL® Total Hip Stem System',
      brand: 'Johnson & Johnson (DePuy Synthes)',
      category: 'hip',
      materialGroup: 'Titanium',
      materialDetail: 'Ti-6Al-4V with full Hydroxyapatite (HA) coating',
      compliance: 'ISO 13485 · CE · FDA',
      leadTime: '24–48 hrs',
      indication: 'Cementless primary & revision total hip arthroplasty',
      summary: 'Proven tapered titanium stem design promoting rapid osseointegration and long-term axial/rotational stability.',
      sizes: 'Sizes 6–20 (Standard, High Offset, Coxa Vara)',
      sterility: 'Sterile, single-use',
      image: 'assets/jj-hip-implant.jpg',
      imageAlt: 'Total hip replacement implant system with tapered titanium stem, metallic head, and acetabular cup',
    },
    {
      id: 'depuy-trumatch-cranial',
      sku: 'OS-DP-C901',
      name: 'TRUMATCH® CMF Custom 3D Cranial Plate',
      brand: 'Johnson & Johnson (DePuy Synthes)',
      category: 'cranial',
      materialGroup: 'PEEK',
      materialDetail: 'Patient-specific Medical Grade PEEK or DMLS Ti-6Al-4V',
      compliance: 'ISO 13485 · CE · Patient-Specific',
      leadTime: '5–7 business days',
      indication: 'Complex cranioplasty, trauma defect & tumor resection',
      summary: 'CT-derived patient-specific skull reconstruction plate with virtual surgical planning and custom fixation tabs.',
      sizes: 'Bespoke (modeled from ≤ 1.0 mm CT DICOM)',
      sterility: 'Validated EO / steam sterile kit + trial model',
    },
    {
      id: 'nebula-ti-locking-plate',
      sku: 'OS-NB-T310',
      name: 'Nebula Anatomical Locking Plate Set',
      brand: 'Nebula Surgical',
      category: 'trauma',
      materialGroup: 'Titanium',
      materialDetail: 'Ti-6Al-4V Alloy (ASTM F136)',
      compliance: 'ISO 13485 · CE',
      leadTime: 'Same-day dispatch',
      indication: 'Distal femur, proximal tibia, distal radius & humerus fractures',
      summary: 'Pre-contoured titanium locking compression plates with anodized color-coding and low-profile cortical/locking screw holes.',
      sizes: '4–14 hole options (Left / Right)',
      sterility: 'Non-sterile / Sterile pack on request',
      image: 'assets/nebula-trauma-plates.jpg',
      imageAlt: 'Anodized titanium and surgical stainless steel orthopedic trauma locking plates and screws',
    },
    {
      id: 'nebula-ss-interlock-nail',
      sku: 'OS-NB-T342',
      name: 'Nebula Interlocking Nail & DHS System',
      brand: 'Nebula Surgical',
      category: 'trauma',
      materialGroup: 'Stainless Steel',
      materialDetail: 'Surgical Stainless Steel 316LVM (ASTM F138)',
      compliance: 'ISO 13485 · CE',
      leadTime: 'Same-day dispatch',
      indication: 'Long-bone shaft fractures (femur, tibia) & trochanteric fractures',
      summary: 'High-rigidity medical-grade stainless steel intramedullary nails and dynamic hip screw systems built for reliable fixation.',
      sizes: 'Dia 8–12 mm · Lengths 280–420 mm',
      sterility: 'Available sterile or autoclavable tray',
    },
    {
      id: 'nebula-bipolar-hip',
      sku: 'OS-NB-H218',
      name: 'Nebula Bipolar Hip Prosthesis Head & Stem',
      brand: 'Nebula Surgical',
      category: 'hip',
      materialGroup: 'Stainless Steel',
      materialDetail: '316LVM Stainless Steel with UHMWPE inner liner',
      compliance: 'ISO 13485 · CE',
      leadTime: '24 hrs',
      indication: 'Femoral neck fractures & hemiarthroplasty',
      summary: 'Cost-effective dual-articulation bipolar hip prosthesis engineered for smooth motion and dependable trauma care.',
      sizes: 'Outer head 37–55 mm · Austin Moore / Thompson stems',
      sterility: 'EO sterile double-pouch',
    },
    {
      id: 'stryker-triathlon-knee',
      sku: 'OS-ST-K115',
      name: 'Triathlon® Total Knee System (Tritanium)',
      brand: 'Stryker',
      category: 'knee',
      materialGroup: 'Titanium',
      materialDetail: '3D-Printed Porous Tritanium® Baseplate · CoCr Femoral',
      compliance: 'ISO 13485 · CE · FDA',
      leadTime: '24–48 hrs',
      indication: 'Cemented & cementless primary knee replacement',
      summary: 'Single-radius knee geometry combined with additive-manufactured porous titanium baseplates for biological fixation.',
      sizes: 'Sizes 1–8',
      sterility: 'Gamma-sterilized',
    },
    {
      id: 'zimmer-persona-knee',
      sku: 'OS-ZB-K128',
      name: 'Persona® Personalized Knee System',
      brand: 'Zimmer Biomet',
      category: 'knee',
      materialGroup: 'Titanium',
      materialDetail: 'Ti-6Al-4V Trabecular Metal™ Baseplate · Vitamin-E PE',
      compliance: 'ISO 13485 · CE · FDA',
      leadTime: '48 hrs',
      indication: 'Anatomically matched primary & revision TKA',
      summary: 'Extensive sizing granularity for personalized fit across diverse patient bone morphology.',
      sizes: 'Sizes 1–12 (Narrow & Standard)',
      sterility: 'Gamma-sterilized',
    },
    {
      id: 'smith-nephew-oxinium-hip',
      sku: 'OS-SN-H230',
      name: 'OXINIUM™ Polarstem Total Hip System',
      brand: 'Smith+Nephew',
      category: 'hip',
      materialGroup: 'Cobalt-Chrome / Oxinium',
      materialDetail: 'Oxidized Zirconium Head · Ti-6Al-4V Porous Stem',
      compliance: 'ISO 13485 · CE · FDA',
      leadTime: '48 hrs',
      indication: 'High-activity primary hip arthroplasty',
      summary: 'Low-friction oxidized zirconium bearing surface paired with titanium stem for reduced wear and low MRI artifact.',
      sizes: 'Heads 28, 32, 36 mm · Stems 01–10',
      sterility: 'Sterile, single-use',
    },
    {
      id: 'ossdsign-cranial',
      sku: 'OS-OD-C912',
      name: 'OssDsign® Bioactive Cranial Implant',
      brand: 'OssDsign',
      category: 'cranial',
      materialGroup: 'Ti + Bioactive CaP',
      materialDetail: '3D-Printed Ti-6Al-4V Skeleton + Calcium Phosphate Tiles',
      compliance: 'ISO 13485 · CE · FDA',
      leadTime: '6–8 business days',
      indication: 'Large/complex cranial defects & prior failed cranioplasty',
      summary: 'Hybrid patient-specific implant promoting vascularization and long-term osseointegration over a slim titanium framework.',
      sizes: 'Custom CT-based geometry',
      sterility: 'Sterile surgical pack',
    },
    {
      id: 'kls-3d-ti-skull',
      sku: 'OS-KM-C925',
      name: 'Custom DMLS Titanium Skull Mesh Plate',
      brand: '3D Systems / KLS Martin',
      category: 'cranial',
      materialGroup: 'Titanium',
      materialDetail: 'DMLS Grade 23 Titanium (Ti-6Al-4V ELI)',
      compliance: 'ISO 13485 · CE · Patient-Specific',
      leadTime: '5–7 business days',
      indication: 'Frontal, parietal & orbital-cranial reconstruction',
      summary: 'Direct Metal Laser Sintered ultra-thin skull plate featuring perforated drainage grid and recessed screw countersinks.',
      sizes: 'Custom (with matching 1.5 mm Ti screw kit)',
      sterility: 'Sterile-ready with 3D anatomical demo skull',
    },
    {
      id: 'meril-ss-trauma',
      sku: 'OS-ML-T360',
      name: 'Meril Orthopedic SS & Ti Trauma Kit',
      brand: 'Meril Life Sciences',
      category: 'trauma',
      materialGroup: 'Stainless Steel',
      materialDetail: '316LVM Stainless Steel / Optional Ti-6Al-4V',
      compliance: 'ISO 13485 · CE · CDSCO',
      leadTime: 'Same-day dispatch',
      indication: 'General orthopedic trauma fixation & cortical screws',
      summary: 'Comprehensive Indian-manufactured bone plates, cannulated cancellous screws, and reconstruction sets for rapid OT replenishment.',
      sizes: 'Small & large fragment sets (2.7–6.5 mm)',
      sterility: 'Sterile / non-sterile sets available',
    },
    {
      id: 'nebula-spine-pedicle',
      sku: 'OS-NB-S410',
      name: 'Nebula Titanium Spine Pedicle & Cervical System',
      brand: 'Nebula Surgical',
      category: 'spine',
      materialGroup: 'Titanium',
      materialDetail: 'Ti-6Al-4V Polyaxial Pedicle Screws & Rods (ASTM F136)',
      compliance: 'ISO 13485 · CE',
      leadTime: '24 hrs',
      indication: 'Thoracolumbar stabilization, degenerative disc & spinal trauma',
      summary: 'Low-profile polyaxial titanium pedicle screw-rod system and anterior cervical plates engineered for dependable spinal fusion.',
      sizes: 'Dia 4.5–7.5 mm · Lengths 30–55 mm',
      sterility: 'Autoclavable tray & sterile-pack options',
    },
    {
      id: 'depuy-foot-ankle-set',
      sku: 'OS-DP-F505',
      name: 'Anatomical Foot, Ankle & Toe Locking Plate Set',
      brand: 'Johnson & Johnson (DePuy Synthes)',
      category: 'foot',
      materialGroup: 'Titanium',
      materialDetail: 'Ti-6Al-4V / Optional 316LVM Mini-Fragment Steel',
      compliance: 'ISO 13485 · CE · FDA',
      leadTime: '24–48 hrs',
      indication: 'Calcaneal, malleolar, metatarsal & hallux/toe fracture fixation',
      summary: 'Low-profile variable-angle locking plates designed for distal extremity contours from ankle malleoli down to toe phalanges.',
      sizes: '2.0 / 2.4 / 2.7 / 3.5 mm systems',
      sterility: 'Sterile single-pack & hospital instrument sets',
    },
    {
      id: 'nebula-pfn-system',
      sku: 'OS-NB-T375',
      name: 'Nebula Proximal Femoral Nail (PFN / PFN-A)',
      brand: 'Nebula Surgical',
      category: 'trauma',
      materialGroup: 'Titanium',
      materialDetail: 'Ti-6Al-4V Alloy (Optional 316LVM Stainless Steel)',
      compliance: 'ISO 13485 · CE',
      leadTime: 'Same-day dispatch',
      indication: 'Intertrochanteric, pertrochanteric & subtrochanteric hip fractures',
      summary: 'Short and long intramedullary femoral nails with anti-rotation hip screw / helical blade options for rapid fracture stabilization.',
      sizes: 'Dia 9–12 mm · 130° / 135° neck angles',
      sterility: 'Sterile pack & full OT instrument tray',
    },
    {
      id: 'nebula-clavicle-radius',
      sku: 'OS-NB-T382',
      name: 'Clavicle, Proximal Humerus & Distal Radius Plates',
      brand: 'Nebula Surgical',
      category: 'trauma',
      materialGroup: 'Titanium',
      materialDetail: 'Anodized Ti-6Al-4V & 316LVM Stainless Steel options',
      compliance: 'ISO 13485 · CE',
      leadTime: 'Same-day dispatch',
      indication: 'Upper-limb fractures: collarbone, shoulder & wrist',
      summary: 'Anatomically contoured low-profile upper extremity locking plates with multi-angle screw fixation to protect soft tissues.',
      sizes: 'Left / Right · 3–12 holes (2.4 / 2.7 / 3.5 mm)',
      sterility: 'Available sterile or autoclavable caddy',
    },
    {
      id: 'nebula-external-fixator',
      sku: 'OS-NB-T390',
      name: 'Nebula Tubular & Ilizarov External Fixator System',
      brand: 'Nebula Surgical',
      category: 'trauma',
      materialGroup: 'Stainless Steel',
      materialDetail: '316LVM Stainless Steel Clamps / Carbon & SS Rods',
      compliance: 'ISO 13485 · CE',
      leadTime: 'Same-day dispatch',
      indication: 'Open fractures, polytrauma damage control & limb lengthening',
      summary: 'Modular pin-to-rod clamps, Schanz screws, and ring fixators designed for rapid emergency stabilization in trauma OTs.',
      sizes: 'Small, Medium & Large trauma kits',
      sterility: 'Autoclavable tray / sterile pins',
    },
    {
      id: 'nebula-cannulated-screws',
      sku: 'OS-NB-T396',
      name: 'Cannulated Cancellous & Headless Compression Screws',
      brand: 'Nebula Surgical',
      category: 'trauma',
      materialGroup: 'Stainless Steel',
      materialDetail: '316LVM Stainless Steel / Ti-6Al-4V options',
      compliance: 'ISO 13485 · CE',
      leadTime: 'Same-day dispatch',
      indication: 'Femoral neck, scaphoid, malleolar & small-bone fracture fixation',
      summary: 'Self-drilling, self-tapping partially and fully threaded cannulated screws with guide-wire instrumentation.',
      sizes: 'Dia 3.5 / 4.0 / 4.5 / 6.5 / 7.3 mm',
      sterility: 'Sterile & organized OT screw rack',
    },
    {
      id: 'depuy-cervical-spine',
      sku: 'OS-DP-S425',
      name: 'Anterior Cervical Spine Plate & Cage System',
      brand: 'Johnson & Johnson (DePuy Synthes)',
      category: 'spine',
      materialGroup: 'Titanium',
      materialDetail: 'Ti-6Al-4V Zero-Profile Plate · PEEK Interbody Spacer',
      compliance: 'ISO 13485 · CE · FDA',
      leadTime: '24–48 hrs',
      indication: 'Anterior cervical discectomy and fusion (ACDF)',
      summary: 'Low-profile cervical stabilization plate paired with radiolucent interbody cages for reliable neck fusion outcomes.',
      sizes: '1-level to 4-level plates · 5–12 mm cages',
      sterility: 'Sterile, lot-tracked packaging',
    },
    {
      id: 'nebula-lumbar-peek-cage',
      sku: 'OS-NB-S438',
      name: 'Lumbar TLIF / PLIF Interbody PEEK Cage',
      brand: 'Nebula Surgical',
      category: 'spine',
      materialGroup: 'PEEK',
      materialDetail: 'Medical-Grade PEEK (ASTM F2026) with Titanium Markers',
      compliance: 'ISO 13485 · CE',
      leadTime: '24 hrs',
      indication: 'Lumbar degenerative disc disease & spinal instability',
      summary: 'Radiolucent bullet-nose interbody fusion cage with large graft window and serrated anti-migration teeth.',
      sizes: 'Heights 7–14 mm · Lengths 22–32 mm',
      sterility: 'EO sterile double-packed',
    },
    {
      id: 'depuy-partial-knee',
      sku: 'OS-DP-K142',
      name: 'Primary Partial / Unicompartmental Knee System',
      brand: 'Johnson & Johnson (DePuy Synthes)',
      category: 'knee',
      materialGroup: 'Cobalt-Chrome / Oxinium',
      materialDetail: 'CoCrMo Femoral · Ti-6Al-4V Tibial Tray · PE Bearing',
      compliance: 'ISO 13485 · CE · FDA',
      leadTime: '48 hrs',
      indication: 'Isolated medial or lateral compartment knee osteoarthritis',
      summary: 'Bone-preserving partial knee replacement option designed for faster recovery and natural joint kinematics.',
      sizes: 'Complete anatomical size matrix',
      sterility: 'Gamma-sterilized, single-use',
    },
    {
      id: 'depuy-revision-hip',
      sku: 'OS-DP-H250',
      name: 'Modular Revision Hip Stem & Acetabular Shell',
      brand: 'Johnson & Johnson (DePuy Synthes)',
      category: 'hip',
      materialGroup: 'Titanium',
      materialDetail: 'Ti-6Al-4V Fluted Modular Stem · Porous Acetabular Cup',
      compliance: 'ISO 13485 · CE · FDA',
      leadTime: '48 hrs',
      indication: 'Complex primary & revision total hip arthroplasty',
      summary: 'Versatile modular titanium system addressing bone loss, length restoration, and secure distal fixation.',
      sizes: 'Multiple distal diameters & proximal bodies',
      sterility: 'Sterile, single-use',
    },
    {
      id: 'nebula-cmf-microplates',
      sku: 'OS-NB-C940',
      name: 'Nebula Cranial & Maxillofacial Mini-Plate Kit',
      brand: 'Nebula Surgical',
      category: 'cranial',
      materialGroup: 'Titanium',
      materialDetail: 'Pure Titanium & Ti-6Al-4V Low-Profile Plates',
      compliance: 'ISO 13485 · CE',
      leadTime: 'Same-day dispatch',
      indication: 'Skull flap fixation, burr-hole covers, jaw & orbital trauma',
      summary: 'Standard cranial meshes, burr-hole covers, straight/L/Y mini-plates, and 1.5–2.0 mm self-drilling neuro screws.',
      sizes: '1.5 mm & 2.0 mm micro/mini systems',
      sterility: 'Sterile pack & organized neuro tray',
    },
    {
      id: 'nebula-calcaneal-toe',
      sku: 'OS-NB-F520',
      name: 'Calcaneal, Ankle & Hallux / Toe Mini-Plates',
      brand: 'Nebula Surgical',
      category: 'foot',
      materialGroup: 'Stainless Steel',
      materialDetail: '316LVM Stainless Steel / Optional Ti-6Al-4V',
      compliance: 'ISO 13485 · CE',
      leadTime: 'Same-day dispatch',
      indication: 'Heel (calcaneus), ankle, metatarsal & toe phalangeal fractures',
      summary: 'Dedicated distal foot and toe plating system with low-profile edges to prevent tendon irritation under thin skin.',
      sizes: '1.5 / 2.0 / 2.4 / 2.7 / 3.5 mm plates & K-wires',
      sterility: 'Sterile & autoclavable tray options',
    },
  ];

  const BRANDS = [
    {
      name: 'Johnson & Johnson (DePuy Synthes)',
      origin: 'Global · USA',
      focus: 'ATTUNE knees, CORAIL hips, trauma systems, and TRUMATCH 3D-printed cranial/CMF implants.',
      tag: 'Joint & 3D CMF',
    },
    {
      name: 'Nebula Surgical',
      origin: 'India · Rajkot',
      focus: 'Titanium & 316LVM stainless steel trauma plates, interlocking nails, DHS, and bipolar hip prostheses.',
      tag: 'Ti & SS Trauma',
    },
    {
      name: 'Stryker',
      origin: 'Global · USA',
      focus: 'Triathlon knee systems with 3D-printed porous Tritanium titanium baseplates and hip reconstruction.',
      tag: 'Additive Joint',
    },
    {
      name: 'Zimmer Biomet',
      origin: 'Global · USA',
      focus: 'Persona personalized knee replacements and Trabecular Metal titanium orthopedic solutions.',
      tag: 'Joint Recon',
    },
    {
      name: 'Smith+Nephew',
      origin: 'Global · UK',
      focus: 'OXINIUM oxidized zirconium low-wear hip and knee bearings paired with titanium stems.',
      tag: 'Low-Wear Tech',
    },
    {
      name: 'OssDsign',
      origin: 'Global · Sweden',
      focus: 'Patient-specific hybrid cranial implants combining 3D-printed titanium with bioactive calcium phosphate.',
      tag: '3D Skull',
    },
    {
      name: '3D Systems / KLS Martin',
      origin: 'Global · USA / DE',
      focus: 'FDA/CE-cleared medical 3D-printed PEEK and DMLS titanium cranial & maxillofacial plates.',
      tag: '3D Printing',
    },
    {
      name: 'Meril Life Sciences',
      origin: 'India · Vapi',
      focus: 'Widely stocked stainless steel & titanium orthopedic trauma kits and joint replacement lines.',
      tag: 'Regional OEM',
    },
  ];

  const CATEGORY_LABELS = {
    knee: 'Knee Implant',
    hip: 'Hip Implant',
    trauma: 'Trauma & Upper Limb',
    spine: 'Spine & Cervical',
    foot: 'Foot, Ankle & Toe',
    cranial: '3D Skull / Cranial',
  };

  const STORAGE_KEY = 'orthoseva_quote_cart_v1';

  const state = {
    category: 'all',
    search: '',
    brand: 'all',
    material: 'all',
    cart: loadCart(),
    activeModalItemId: null,
  };

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
    } catch {
      // Ignore storage quota errors
    }
  }

  // DOM References
  const gridEl = document.getElementById('product-grid');
  const emptyEl = document.getElementById('empty-state');
  const metaEl = document.getElementById('results-meta');
  const searchInput = document.getElementById('catalog-search');
  const brandSelect = document.getElementById('brand-filter');
  const materialSelect = document.getElementById('material-filter');
  const resetBtn = document.getElementById('reset-filters');
  const emptyResetBtn = document.getElementById('empty-reset');
  const brandGridEl = document.getElementById('brand-grid');
  const specDialog = document.getElementById('spec-dialog');
  const specDialogBrand = document.getElementById('spec-dialog-brand');
  const specDialogTitle = document.getElementById('spec-dialog-title');
  const specDialogBody = document.getElementById('spec-dialog-body');
  const specDialogAdd = document.getElementById('spec-dialog-add');
  const rfqDrawer = document.getElementById('rfq-drawer');
  const openDrawerBtn = document.getElementById('open-rfq-drawer');
  const drawerItemsEl = document.getElementById('drawer-items');
  const drawerClearBtn = document.getElementById('drawer-clear');
  const drawerProceedBtn = document.getElementById('drawer-proceed');
  const quoteCountEl = document.getElementById('quote-count');
  const formCartCountEl = document.getElementById('form-cart-count');
  const formSelectedListEl = document.getElementById('form-selected-list');
  const clearCartInlineBtn = document.getElementById('clear-cart-inline');
  const srAnnouncer = document.getElementById('sr-announcer');

  function announce(message) {
    srAnnouncer.textContent = '';
    setTimeout(() => {
      srAnnouncer.textContent = message;
    }, 50);
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[ch]));
  }

  function getCategoryIcon(cat) {
    if (cat === 'cranial') {
      return `<svg viewBox="0 0 36 28" width="38" height="28" fill="none" aria-hidden="true">
        <path d="M6 21C6 11 12 4 20 4c6 0 11 4 12 10-3 4-7 6-12 6-5 0-9-1-14 1z" stroke="#38BDF8" stroke-width="1.8"/>
        <path d="M16 5l4 14M11 11l16 3" stroke="#7DD3FC" stroke-width="1" stroke-dasharray="2 2"/>
      </svg>`;
    }
    if (cat === 'knee') {
      return `<svg viewBox="0 0 36 28" width="38" height="28" fill="none" aria-hidden="true">
        <path d="M12 4h12l-1 9a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4L12 4z" fill="#0A7E8C" fill-opacity="0.22" stroke="#0B1F3A" stroke-width="1.6"/>
        <rect x="10" y="19" width="16" height="3" rx="1.5" fill="#0B1F3A"/>
        <path d="M16 22h4l-1 5h-2l-1-5z" fill="#64748B"/>
      </svg>`;
    }
    if (cat === 'hip') {
      return `<svg viewBox="0 0 36 28" width="38" height="28" fill="none" aria-hidden="true">
        <circle cx="15" cy="8" r="5" fill="#0A7E8C" fill-opacity="0.22" stroke="#0B1F3A" stroke-width="1.6"/>
        <path d="M18 12l6 4-3 10-3-1-1-8-4-3 5-2z" fill="#64748B" stroke="#0B1F3A" stroke-width="1.2"/>
      </svg>`;
    }
    if (cat === 'spine') {
      return `<svg viewBox="0 0 36 28" width="38" height="28" fill="none" aria-hidden="true">
        <rect x="11" y="3" width="14" height="5" rx="2" fill="#0A7E8C" fill-opacity="0.25" stroke="#0B1F3A" stroke-width="1.4"/>
        <rect x="10" y="11" width="16" height="5" rx="2" fill="#64748B" fill-opacity="0.25" stroke="#0B1F3A" stroke-width="1.4"/>
        <rect x="11" y="19" width="14" height="5" rx="2" fill="#0A7E8C" fill-opacity="0.25" stroke="#0B1F3A" stroke-width="1.4"/>
        <line x1="8" y1="4" x2="8" y2="24" stroke="#0A7E8C" stroke-width="1.6"/>
        <line x1="28" y1="4" x2="28" y2="24" stroke="#0A7E8C" stroke-width="1.6"/>
      </svg>`;
    }
    if (cat === 'foot') {
      return `<svg viewBox="0 0 36 28" width="38" height="28" fill="none" aria-hidden="true">
        <path d="M8 21h18c3 0 5-2 4-4s-5-2-9-3l-5-8H9l2 10-3 5z" fill="#0A7E8C" fill-opacity="0.2" stroke="#0B1F3A" stroke-width="1.5" stroke-linejoin="round"/>
        <circle cx="14" cy="17" r="1.4" fill="#0B1F3A"/>
        <circle cx="20" cy="18.5" r="1.4" fill="#0A7E8C"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 36 28" width="38" height="28" fill="none" aria-hidden="true">
      <rect x="4" y="10" width="28" height="8" rx="4" fill="#64748B" fill-opacity="0.25" stroke="#0B1F3A" stroke-width="1.5"/>
      <circle cx="10" cy="14" r="1.8" fill="#0B1F3A"/>
      <circle cx="18" cy="14" r="1.8" fill="#0A7E8C"/>
      <circle cx="26" cy="14" r="1.8" fill="#0B1F3A"/>
    </svg>`;
  }

  function filteredItems() {
    const q = state.search.trim().toLowerCase();
    return CATALOG.filter((item) => {
      if (state.category !== 'all' && item.category !== state.category) return false;
      if (state.brand !== 'all' && item.brand !== state.brand) return false;
      if (state.material !== 'all' && item.materialGroup !== state.material) return false;
      if (q) {
        const hay = `${item.name} ${item.sku} ${item.brand} ${item.materialGroup} ${item.materialDetail} ${item.summary} ${item.indication}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderCatalog() {
    const items = filteredItems();
    metaEl.textContent = `Showing ${items.length} of ${CATALOG.length} implants`;

    if (items.length === 0) {
      gridEl.innerHTML = '';
      emptyEl.hidden = false;
      return;
    }

    emptyEl.hidden = true;
    gridEl.innerHTML = items.map((item) => {
      const inCart = state.cart.find((c) => c.id === item.id);
      const isCranial = item.category === 'cranial';
      const materialChipClass =
        item.materialGroup === 'Titanium' ? 'chip-cyan'
          : item.materialGroup === 'Stainless Steel' ? 'chip-slate'
            : item.materialGroup === 'PEEK' ? 'chip-emerald'
              : 'chip-amber';

      return `
        <article class="product-card">
          ${item.image
            ? `<div class="card-art card-art-photo">
                <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.imageAlt || item.name)}" loading="lazy">
                <span class="card-sku">${escapeHtml(item.sku)}</span>
              </div>`
            : `<div class="card-art ${isCranial ? 'card-art-cranial' : ''}">
                ${getCategoryIcon(item.category)}
                <span class="card-sku">${escapeHtml(item.sku)}</span>
              </div>`}
          <div class="card-body">
            <span class="card-brand">${escapeHtml(item.brand)}</span>
            <h3 class="card-title">${escapeHtml(item.name)}</h3>
            <p class="card-desc">${escapeHtml(item.summary)}</p>
            <div class="chip-row">
              <span class="chip ${materialChipClass}">${escapeHtml(item.materialGroup)}</span>
              <span class="chip">${escapeHtml(CATEGORY_LABELS[item.category])}</span>
              <span class="chip">${escapeHtml(item.leadTime)}</span>
            </div>
            <div class="card-actions">
              <button type="button" class="btn btn-secondary" data-view-spec="${item.id}">View Specs</button>
              <button type="button" class="btn btn-primary" data-add-cart="${item.id}">
                ${inCart ? `In Quote (${inCart.qty})` : 'Add to Quote'}
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderBrands() {
    brandGridEl.innerHTML = BRANDS.map((b) => `
      <article class="brand-card">
        <div class="brand-card-top">
          <h3>${escapeHtml(b.name)}</h3>
          <span class="chip chip-cyan">${escapeHtml(b.tag)}</span>
        </div>
        <small style="color:var(--ink-subtle);font-weight:600">${escapeHtml(b.origin)}</small>
        <p>${escapeHtml(b.focus)}</p>
        <button type="button" class="text-btn" data-filter-brand="${escapeHtml(b.name)}">
          View ${escapeHtml(b.name.split(' (')[0])} implants →
        </button>
      </article>
    `).join('');
  }

  function renderCart() {
    const totalQty = state.cart.reduce((sum, entry) => sum + entry.qty, 0);
    quoteCountEl.textContent = String(totalQty);
    formCartCountEl.textContent = String(totalQty);

    if (state.cart.length === 0) {
      drawerItemsEl.innerHTML = `<p style="color:var(--ink-subtle);text-align:center;padding:2rem 0">Your quote list is empty. Add knee, hip, trauma, or 3D cranial implants from the catalog.</p>`;
      formSelectedListEl.innerHTML = `<li class="selected-empty">No items added yet. Browse the catalog above or describe your requirement below.</li>`;
      return;
    }

    drawerItemsEl.innerHTML = state.cart.map((entry) => {
      const item = CATALOG.find((i) => i.id === entry.id);
      if (!item) return '';
      return `
        <div class="drawer-item">
          <div>
            <h4>${escapeHtml(item.name)}</h4>
            <small>${escapeHtml(item.sku)} · ${escapeHtml(item.materialGroup)}</small>
            <small>${escapeHtml(item.brand)}</small>
            <div class="qty-controls">
              <button type="button" class="qty-btn" data-qty-dec="${item.id}" aria-label="Decrease quantity of ${escapeHtml(item.name)}">−</button>
              <span aria-live="polite" style="font-size:0.86rem;font-weight:650;min-width:1.4rem;text-align:center">${entry.qty}</span>
              <button type="button" class="qty-btn" data-qty-inc="${item.id}" aria-label="Increase quantity of ${escapeHtml(item.name)}">+</button>
            </div>
          </div>
          <button type="button" class="text-btn" data-remove-cart="${item.id}">Remove</button>
        </div>
      `;
    }).join('');

    formSelectedListEl.innerHTML = state.cart.map((entry) => {
      const item = CATALOG.find((i) => i.id === entry.id);
      if (!item) return '';
      return `
        <li>
          <span><strong>${entry.qty}×</strong> ${escapeHtml(item.name)} <small style="color:var(--ink-subtle)">(${escapeHtml(item.sku)})</small></span>
          <button type="button" class="text-btn" data-remove-cart="${item.id}">Remove</button>
        </li>
      `;
    }).join('');
  }

  function addToCart(itemId) {
    const item = CATALOG.find((i) => i.id === itemId);
    if (!item) return;
    const existing = state.cart.find((c) => c.id === itemId);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ id: itemId, qty: 1 });
    }
    saveCart();
    renderCart();
    renderCatalog();
    announce(`Added ${item.name} to quote list.`);
  }

  function updateQty(itemId, delta) {
    const idx = state.cart.findIndex((c) => c.id === itemId);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }
    saveCart();
    renderCart();
    renderCatalog();
  }

  function removeFromCart(itemId) {
    state.cart = state.cart.filter((c) => c.id !== itemId);
    saveCart();
    renderCart();
    renderCatalog();
  }

  function clearCart() {
    state.cart = [];
    saveCart();
    renderCart();
    renderCatalog();
    announce('Quote list cleared.');
  }

  function openSpecModal(itemId) {
    const item = CATALOG.find((i) => i.id === itemId);
    if (!item) return;
    state.activeModalItemId = itemId;
    specDialogBrand.textContent = `${item.brand} · ${item.sku}`;
    specDialogTitle.textContent = item.name;
    specDialogBody.innerHTML = `
      ${item.image ? `<img class="spec-modal-img" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.imageAlt || item.name)}">` : ''}
      <p style="margin-top:0;color:var(--ink-muted)">${escapeHtml(item.summary)}</p>
      <dl class="spec-kv">
        <div><dt>Material Specification</dt><dd>${escapeHtml(item.materialDetail)}</dd></div>
        <div><dt>Category</dt><dd>${escapeHtml(CATEGORY_LABELS[item.category])}</dd></div>
        <div><dt>Sizes / Configuration</dt><dd>${escapeHtml(item.sizes)}</dd></div>
        <div><dt>Compliance</dt><dd>${escapeHtml(item.compliance)}</dd></div>
        <div><dt>Typical Lead Time</dt><dd>${escapeHtml(item.leadTime)}</dd></div>
        <div><dt>Packaging / Sterility</dt><dd>${escapeHtml(item.sterility)}</dd></div>
      </dl>
      <p style="margin-bottom:0;font-size:0.9rem"><strong>Clinical Indication:</strong> ${escapeHtml(item.indication)}</p>
    `;
    specDialog.showModal();
  }

  // Light-dismiss fallback for browsers without native <dialog closedby="any">
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = outside(e, dialog);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && outside(e, dialog)) dialog.close();
      });
    });
  }

  // Event Listeners
  document.querySelectorAll('.cat-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.category = tab.dataset.category;
      document.querySelectorAll('.cat-tab').forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderCatalog();
    });
  });

  function resetAllFilters() {
    state.category = 'all';
    state.search = '';
    state.brand = 'all';
    state.material = 'all';
    searchInput.value = '';
    brandSelect.value = 'all';
    materialSelect.value = 'all';
    document.querySelectorAll('.cat-tab').forEach((t) => {
      const active = t.dataset.category === 'all';
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    renderCatalog();
  }

  searchInput.addEventListener('input', (e) => {
    state.search = e.target.value;
    renderCatalog();
  });

  brandSelect.addEventListener('change', (e) => {
    state.brand = e.target.value;
    renderCatalog();
  });

  materialSelect.addEventListener('change', (e) => {
    state.material = e.target.value;
    renderCatalog();
  });

  resetBtn.addEventListener('click', resetAllFilters);
  emptyResetBtn.addEventListener('click', resetAllFilters);

  gridEl.addEventListener('click', (e) => {
    const specBtn = e.target.closest('[data-view-spec]');
    if (specBtn) {
      openSpecModal(specBtn.dataset.viewSpec);
      return;
    }
    const addBtn = e.target.closest('[data-add-cart]');
    if (addBtn) {
      addToCart(addBtn.dataset.addCart);
    }
  });

  specDialogAdd.addEventListener('click', () => {
    if (state.activeModalItemId) {
      addToCart(state.activeModalItemId);
      specDialog.close();
    }
  });

  openDrawerBtn.addEventListener('click', () => rfqDrawer.showModal());
  drawerClearBtn.addEventListener('click', clearCart);
  clearCartInlineBtn.addEventListener('click', clearCart);
  drawerProceedBtn.addEventListener('click', () => rfqDrawer.close());

  drawerItemsEl.addEventListener('click', (e) => {
    const inc = e.target.closest('[data-qty-inc]');
    const dec = e.target.closest('[data-qty-dec]');
    const rem = e.target.closest('[data-remove-cart]');
    if (inc) updateQty(inc.dataset.qtyInc, 1);
    if (dec) updateQty(dec.dataset.qtyDec, -1);
    if (rem) removeFromCart(rem.dataset.removeCart);
  });

  formSelectedListEl.addEventListener('click', (e) => {
    const rem = e.target.closest('[data-remove-cart]');
    if (rem) removeFromCart(rem.dataset.removeCart);
  });

  brandGridEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter-brand]');
    if (!btn) return;
    resetAllFilters();
    state.brand = btn.dataset.filterBrand;
    brandSelect.value = state.brand;
    renderCatalog();
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  });

  document.querySelectorAll('[data-quick-cat]').forEach((link) => {
    link.addEventListener('click', () => {
      const cat = link.dataset.quickCat;
      const tab = document.querySelector(`.cat-tab[data-category="${cat}"]`);
      if (tab) tab.click();
    });
  });

  document.querySelectorAll('[data-anatomy-cat]').forEach((card) => {
    card.addEventListener('click', () => {
      const cat = card.dataset.anatomyCat;
      const tab = document.querySelector(`.cat-tab[data-category="${cat}"]`);
      if (tab) tab.click();
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    });
  });

  document.querySelectorAll('[data-partner-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      resetAllFilters();
      state.brand = btn.dataset.partnerFilter;
      brandSelect.value = state.brand;
      renderCatalog();
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    });
  });

  document.getElementById('start-cranial-inquiry').addEventListener('click', () => {
    const select = document.getElementById('rfq-type');
    select.value = 'Custom 3D Cranial Case';
    const notes = document.getElementById('rfq-notes');
    if (!notes.value.trim()) {
      notes.value = 'Custom 3D cranial / skull plate inquiry: preferred material (Ti-6Al-4V / PEEK / Bioactive CaP), defect region, and CT DICOM availability.';
    }
    document.getElementById('rfq-section').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => document.getElementById('rfq-name').focus(), 400);
  });

  // Mobile Menu
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  mobileMenuBtn.addEventListener('click', () => {
    const expanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
    mobileMenuBtn.setAttribute('aria-expanded', String(!expanded));
    mobileNav.hidden = expanded;
  });
  mobileNav.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
      mobileNav.hidden = true;
    });
  });

  // Accessible :user-invalid ARIA sync for RFQ Form
  const rfqForm = document.getElementById('rfq-form');
  const rfqSuccess = document.getElementById('rfq-success');
  const rfqSuccessText = document.getElementById('rfq-success-text');

  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '').split(/\s+/).filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const syncAria = (el) => {
    if (!el.matches?.('input, select, textarea')) return;
    const invalid = el.matches(':user-invalid') || el.classList.contains('user-invalid-fallback');
    el.setAttribute('aria-invalid', invalid ? 'true' : 'false');
    linkError(el, invalid);
  };

  rfqForm.querySelectorAll('input, select, textarea').forEach((el) => syncAria(el));
  rfqForm.addEventListener('blur', (e) => syncAria(e.target), true);
  rfqForm.addEventListener('input', (e) => {
    if (e.target.hasAttribute('aria-invalid')) syncAria(e.target);
  });
  rfqForm.addEventListener('change', (e) => syncAria(e.target), true);
  rfqForm.addEventListener('invalid', (e) => syncAria(e.target), true);

  rfqForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!rfqForm.checkValidity()) {
      rfqForm.querySelectorAll('input, select, textarea').forEach((el) => {
        if (!el.validity.valid) {
          el.classList.add('user-invalid-fallback');
          syncAria(el);
        }
      });
      const firstInvalid = rfqForm.querySelector(':invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const data = new FormData(rfqForm);
    const refId = `OS-${Date.now().toString().slice(-6)}`;
    const itemCount = state.cart.reduce((s, c) => s + c.qty, 0);
    const submission = {
      refId,
      name: data.get('name'),
      org: data.get('org'),
      email: data.get('email'),
      phone: data.get('phone'),
      orderType: data.get('orderType'),
      targetDate: data.get('targetDate'),
      notes: data.get('notes'),
      items: state.cart,
      submittedAt: new Date().toISOString(),
    };

    try {
      const prev = JSON.parse(localStorage.getItem('orthoseva_rfq_history') || '[]');
      prev.unshift(submission);
      localStorage.setItem('orthoseva_rfq_history', JSON.stringify(prev.slice(0, 20)));
    } catch {
      // Ignore storage errors
    }

    rfqSuccessText.textContent = `Reference ${refId} saved for ${submission.org} (${itemCount} catalog item${itemCount === 1 ? '' : 's'} attached). Type: ${submission.orderType}.`;
    rfqSuccess.hidden = false;
    rfqForm.querySelectorAll('.user-invalid-fallback').forEach((el) => el.classList.remove('user-invalid-fallback'));
    rfqForm.reset();
    announce(`Quote request ${refId} recorded.`);
  });

  // Quick 15-Minute Callback form → opens WhatsApp to Subrat Parida
  const callbackForm = document.getElementById('callback-form');
  if (callbackForm) {
    callbackForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!callbackForm.checkValidity()) {
        callbackForm.reportValidity();
        return;
      }
      const data = new FormData(callbackForm);
      const phone = String(data.get('phone') || '').trim();
      const need = String(data.get('need') || '').trim();
      const msg = `Hello Ortho Seva (Subrat Parida), please call me back regarding:\nRequirement: ${need}\nMy Phone: ${phone}`;
      window.open(`https://wa.me/919937037485?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
      callbackForm.reset();
    });
  }

  // Send RFQ + Quote List straight to Subrat Parida on WhatsApp
  const sendWaBtn = document.getElementById('send-whatsapp-rfq');
  if (sendWaBtn) {
    sendWaBtn.addEventListener('click', () => {
      const data = new FormData(rfqForm);
      const name = String(data.get('name') || '').trim();
      const org = String(data.get('org') || '').trim();
      const phone = String(data.get('phone') || '').trim();
      const orderType = String(data.get('orderType') || '').trim();
      const targetDate = String(data.get('targetDate') || '').trim();
      const notes = String(data.get('notes') || '').trim();

      const lines = ['Hello Ortho Seva (Subrat Parida), I would like to request a quote:'];
      if (name) lines.push(`Name: ${name}`);
      if (org) lines.push(`Hospital/Org: ${org}`);
      if (phone) lines.push(`Phone: ${phone}`);
      if (orderType) lines.push(`Inquiry Type: ${orderType}`);
      if (targetDate) lines.push(`Target Date: ${targetDate}`);
      if (state.cart.length > 0) {
        lines.push('Selected Implants:');
        state.cart.forEach((entry) => {
          const item = CATALOG.find((i) => i.id === entry.id);
          if (item) lines.push(`- ${entry.qty}x ${item.name} (${item.sku})`);
        });
      }
      if (notes) lines.push(`Notes: ${notes}`);

      const url = `https://wa.me/919937037485?text=${encodeURIComponent(lines.join('\n'))}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  // One-click Copy chips (phone, address, website link)
  document.addEventListener('click', async (e) => {
    const chip = e.target.closest('.copy-chip[data-copy]');
    if (!chip) return;
    const text = chip.dataset.copy;
    const original = chip.textContent;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    chip.textContent = 'Copied!';
    chip.classList.add('copied');
    announce(`Copied ${text}`);
    setTimeout(() => {
      chip.textContent = original;
      chip.classList.remove('copied');
    }, 1800);
  });

  // Back to Top button visibility & smooth scroll
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      backToTopBtn.hidden = window.scrollY < 480;
    }, { passive: true });
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Active nav highlight on scroll
  const navLinks = [...document.querySelectorAll('.main-nav a[href^="#"]')];
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    const obs = new IntersectionObserver((entries) => {
      const visible = entries.find((entry) => entry.isIntersecting);
      if (!visible) return;
      navLinks.forEach((a) => {
        a.classList.toggle('active', a.getAttribute('href') === `#${visible.target.id}`);
      });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
    sections.forEach((sec) => obs.observe(sec));
  }

  // Initial render
  renderCatalog();
  renderBrands();
  renderCart();
})();

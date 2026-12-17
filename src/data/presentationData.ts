import type { SlideLayoutMode } from '../components/SlideShell';

export interface SlideMeta {
  id: number;
  title: string;
  shortTitle: string;
  chapter: string;
  layout: SlideLayoutMode;
  act:
    | 'Traditional Manufacturing'
    | 'Wholesale Distribution'
    | 'Digital Transformation'
    | 'Meta Advertising'
    | 'Business Enquiries'
    | 'Future Growth';
}

export const SLIDES: SlideMeta[] = [
  { id: 1, title: 'Aggarwal Trading: Brand Introduction', shortTitle: 'Brand Introduction', chapter: 'Introduction', layout: 'visual-left', act: 'Traditional Manufacturing' },
  { id: 2, title: 'Target Audience & Ideal Customer Profile', shortTitle: 'Target Audience & ICP', chapter: 'B2B Buyers', layout: 'visual-right', act: 'Wholesale Distribution' },
  { id: 3, title: 'Competitor Analysis', shortTitle: 'Competitor Analysis', chapter: 'Market Landscape', layout: 'panoramic', act: 'Wholesale Distribution' },
  { id: 4, title: 'Growth Marketing Audit', shortTitle: 'Growth Marketing Audit', chapter: 'Digital Audit', layout: 'visual-left', act: 'Digital Transformation' },
  { id: 5, title: 'Three Major Growth Problems', shortTitle: 'Three Major Growth Problems', chapter: 'Missing Links', layout: 'visual-right', act: 'Digital Transformation' },
  { id: 6, title: 'Recommended Growth Strategy', shortTitle: 'Recommended Growth Strategy', chapter: 'Growth Engine', layout: 'panoramic', act: 'Digital Transformation' },
  { id: 7, title: 'Meta Ads Campaign Strategy', shortTitle: 'Meta Ads Campaign Strategy', chapter: 'Paid Discovery', layout: 'visual-left', act: 'Meta Advertising' },
  { id: 8, title: 'Live Campaign Execution', shortTitle: 'Live Campaign Execution', chapter: 'Ads Manager', layout: 'visual-right', act: 'Meta Advertising' },
  { id: 9, title: 'Campaign Performance Dashboard', shortTitle: 'Performance Dashboard', chapter: 'Verified KPIs', layout: 'visual-left', act: 'Business Enquiries' },
  { id: 10, title: 'Campaign Learnings & Optimisation', shortTitle: 'Learnings & Optimisation', chapter: 'Insights', layout: 'visual-right', act: 'Business Enquiries' },
  { id: 11, title: 'Proposed Growth Experiments', shortTitle: 'Proposed Growth Experiments', chapter: 'Innovation Lab', layout: 'visual-left', act: 'Business Enquiries' },
  { id: 12, title: '90-Day Growth Plan: Growth Factory', shortTitle: '90-Day Growth Factory', chapter: 'Growth Factory', layout: 'panoramic', act: 'Future Growth' },
  { id: 13, title: 'Expected Business Impact', shortTitle: 'Expected Business Impact', chapter: 'Ecosystem Impact', layout: 'visual-left', act: 'Future Growth' },
];

export const ASSETS = {
  logoCard: '/assets/brand/aggarwal_logo_card.png',
  logoTransparent: '/assets/brand/aggarwal_logo_transparent.png',
  fiibLogo: '/assets/brand/fiib_logo_clean.png',
  products: {
    adjustableLeg: '/assets/products/adjustable_leg.png',
    fixingBracket: '/assets/products/fixing_bracket.png',
    cableClip: '/assets/products/cable_clip.png',
    cableGrommet: '/assets/products/cable_grommet.png',
    wallPlug: '/assets/products/wall_plug.png',
  },
  screenshots: {
    website: '/assets/extracted/img_06_1240x756.png',
    facebook: '/assets/extracted/img_07_1190x294.png',
    promoCreative: '/assets/extracted/img_08_518x518.jpg',
    metaObjective: '/assets/extracted/img_11_1047x801.jpg',
    metaConfig: '/assets/extracted/img_12_1132x487.jpg',
    metaBudget: '/assets/extracted/img_13_1171x595.jpg',
    metaAdPreview: '/assets/extracted/img_14_1171x593.jpg',
  },
  cinema: {
    injectionMoulding: '/src/assets/images/cinema_injection_moulding_1797505947820.jpg',
    inspectionPackaging: '/src/assets/images/cinema_inspection_packaging_1797505946731.jpg',
    wholesaleWarehouseDock: '/src/assets/images/cinema_wholesale_warehouse_dock_1797506991777.jpg',
    cleanDigitalBridge: '/src/assets/images/cinema_clean_digital_bridge_1797506991315.jpg',
    slide6WorkerTablet: '/src/assets/images/cinema_slide6_worker_tablet_1797506991062.jpg',
    cleanGrowthOps: '/src/assets/images/cinema_clean_growth_ops_1797506992602.jpg',
  },
  editorial: {
    factoryFloor: '/src/assets/images/factory_floor_conceptual_1797505067242.jpg',
    marketMiniature: '/src/assets/images/editorial_b2b_market_miniature_1797503381565.jpg',
    factoryToDigital: '/src/assets/images/factory_to_digital_bridge_1797505067457.jpg',
    workstationLab: '/src/assets/images/digital_workstation_lab_1797505070238.jpg',
    growthFactory: '/src/assets/images/editorial_growth_factory_3d_1797503381738.jpg',
    growthEcosystem: '/src/assets/images/editorial_growth_ecosystem_3d_1797503381832.jpg',
    assembledFuture: '/src/assets/images/editorial_assembled_future_3d_1797503382256.jpg',
  },
};

export const PRODUCTS = [
  {
    id: 'leg',
    name: 'Adjustable furniture legs',
    application: 'Furniture support and height levelling',
    image: ASSETS.products.adjustableLeg,
  },
  {
    id: 'bracket',
    name: 'Plastic fixing brackets',
    application: 'Furniture assembly and corner joining',
    image: ASSETS.products.fixingBracket,
  },
  {
    id: 'clip',
    name: 'Nail cable clips',
    application: 'Clean, secure cable organisation',
    image: ASSETS.products.cableClip,
  },
  {
    id: 'grommet',
    name: 'Desk cable grommets',
    application: 'Neat desk surface cable routing',
    image: ASSETS.products.cableGrommet,
  },
  {
    id: 'plug',
    name: 'Wall plugs',
    application: 'Dependable fixing and masonry anchoring',
    image: ASSETS.products.wallPlug,
  },
];

export const BUYER_SEGMENTS = [
  {
    segment: 'Hardware shop owners',
    priority: 'Primary',
    need: 'Stock availability, bulk pricing & resale margin',
  },
  {
    segment: 'Furniture shop owners',
    priority: 'Primary',
    need: 'Practical fittings, bulk order pricing & supply',
  },
  {
    segment: 'Furniture manufacturers',
    priority: 'Primary',
    need: 'Consistent specifications & reliable batch supply',
  },
  {
    segment: 'Wholesalers',
    priority: 'Primary',
    need: 'Volume availability, reliable supply & resale',
  },
  {
    segment: 'Carpenters & fitting professionals',
    priority: 'Secondary',
    need: 'Accessible, consistent everyday components',
  },
];

export const COMPETITORS = [
  {
    name: 'Tribeni Exports',
    role: 'Candidate Competitor',
    focus: 'Modular furniture fittings',
    learning: 'Improve technical product information',
  },
  {
    name: 'Handy Hardy',
    role: 'Candidate Competitor',
    focus: 'Hardware and furniture fittings',
    learning: 'Improve catalogue organisation',
  },
  {
    name: 'Contidrift International',
    role: 'Candidate Competitor',
    focus: 'Cable clips and related hardware',
    learning: 'Strengthen B2B product listings',
  },
  {
    name: 'Ebco',
    role: 'Industry Benchmark',
    focus: 'Furniture hardware',
    learning: 'Application-focused product communication',
  },
  {
    name: 'Hettich',
    role: 'Industry Benchmark',
    focus: 'Furniture fitting systems',
    learning: 'Professional technical communication',
  },
];

export const AUDIT_AREAS = [
  {
    num: '01',
    area: 'Audience Intelligence',
    shortFinding: 'Clear B2B focus; identify commercially relevant enquiries.',
    bullets: [
      'Clear focus on B2B businesses.',
      'Wholesale buyers require reliable availability and consistent specifications.',
      'Opportunity to identify commercially relevant enquiries.',
    ],
  },
  {
    num: '02',
    area: 'Competitor Positioning',
    shortFinding: 'Focused plastic portfolio; refine technical & catalogue clarity.',
    bullets: [
      'Focused plastic hardware product portfolio.',
      'Opportunity to improve technical product communication and catalogue organisation.',
    ],
  },
  {
    num: '03',
    area: 'Website & Conversion Audit',
    shortFinding: 'Get a Quote CTA visible; mobile & form flow need testing.',
    bullets: [
      'Website includes product information and contact details.',
      'Get a Quote CTA is visible.',
      'Mobile usability and quotation form completion require testing.',
    ],
  },
  {
    num: '04',
    area: 'SEO & Content Audit',
    shortFinding: 'Search baseline unestablished; build product-specific visibility.',
    bullets: [
      'Organic search performance has not been established.',
      'Opportunity to develop product-specific search visibility.',
      'Improve product descriptions, titles, image alt text and relevant FAQs.',
    ],
  },
  {
    num: '05',
    area: 'Brand Comm. & Paid Acquisition',
    shortFinding: 'Consistent brand; Meta campaign generated 4 form leads.',
    bullets: [
      'Consistent company branding and product-focused communication.',
      'Meta Ads campaign generated four form leads.',
      'Opportunity to improve application-based product messaging.',
    ],
  },
  {
    num: '06',
    area: 'Customer Retention & Measurement',
    shortFinding: 'Repeat-order records unavailable; add structured tracking.',
    bullets: [
      'Customer qualification and repeat-order records are not available for analysis.',
      'Opportunity to introduce structured enquiry and quotation tracking.',
    ],
  },
];

export const CAMPAIGN_METRICS = {
  objective: 'Lead Generation',
  plannedBudget: '₹500.00',
  actualSpend: '₹423.72',
  remainingBudget: '₹76.28',
  budgetUtilisation: '84.74%',
  reach: '3,100',
  impressions: '3,688',
  frequency: '1.19',
  linkClicks: '32',
  linkCtr: '0.87%',
  overallCtr: '1.17%',
  cpc: '₹13.24',
  cpm: '₹114.89',
  leadsGenerated: '4',
  costPerLead: '₹105.93',
  leadConversionRate: '12.50%',
  attribution: '7-day click or 1-day view',
  campaignPeriod: '8–13 December 2026',
  reportingPeriod: '1–13 December 2026',
};

export const PROPOSED_EXPERIMENTS = [
  {
    num: '01',
    title: 'Product Content',
    comparison: 'Specifications vs application demonstrations',
    hypothesis: 'Application content may improve product understanding',
    measure: 'Relevant enquiries per post',
  },
  {
    num: '02',
    title: 'Marketing Message',
    comparison: 'Product benefits vs wholesale value',
    hypothesis: 'Wholesale messaging may attract more relevant business buyers',
    measure: 'Qualified enquiry rate',
  },
  {
    num: '03',
    title: 'Enquiry Form',
    comparison: 'Short form vs business qualification form',
    hypothesis: 'Qualification fields may improve buyer identification',
    measure: 'Completion and qualification rates',
  },
  {
    num: '04',
    title: 'Customer Follow-up',
    comparison: 'Existing vs structured quotation follow-up',
    hypothesis: 'Structured follow-up may reduce missed opportunities',
    measure: 'Quotation progression rate',
  },
];

export const FACTORY_STAGES = [
  {
    days: 'Days 1–30',
    title: 'Build the Foundation',
    tasks: [
      'Establish search visibility baselines.',
      'Improve product descriptions and catalogue information.',
      'Review website quotation accessibility.',
      'Organise enquiry records.',
    ],
    output: 'Improved measurement readiness and product discovery experience.',
  },
  {
    days: 'Days 31–60',
    title: 'Test and Convert',
    tasks: [
      'Evaluate product content and messaging experiments.',
      'Improve business enquiry qualification.',
      'Optimise quotation processes.',
      'Track relevant wholesale enquiries.',
    ],
    output: 'Better understanding of enquiry quality and marketing effectiveness.',
  },
  {
    days: 'Days 61–90',
    title: 'Measure and Retain',
    tasks: [
      'Review marketing experiment results.',
      'Establish structured quotation follow-up.',
      'Maintain customer and order records.',
      'Measure repeat-order behaviour.',
    ],
    output: 'Improved customer relationship measurement and data-driven marketing decisions.',
  },
];

export const EXPECTED_IMPACTS = [
  {
    area: 'Digital visibility',
    outcome: 'Improved online product discovery',
    measurement: 'Organic visibility baseline and indexed pages',
  },
  {
    area: 'Lead generation',
    outcome: 'More relevant wholesale enquiries',
    measurement: 'Form leads and CPL',
  },
  {
    area: 'Lead quality',
    outcome: 'Better identification of business buyers',
    measurement: 'Qualified enquiry rate',
  },
  {
    area: 'Quotation process',
    outcome: 'More organised enquiry follow-up',
    measurement: 'Quotation progression rate',
  },
  {
    area: 'Customer retention',
    outcome: 'Improved repeat-order understanding',
    measurement: 'Repeat-purchase rate',
  },
  {
    area: 'Marketing effectiveness',
    outcome: 'Better data-driven decisions',
    measurement: 'Experiment performance',
  },
];

export const TEAM_MEMBERS = [
  'Arpit · 25PGDM066',
  'Somya Singhal · 25PGDM228',
  'Palak Gulati · 25PGDM035',
  'Palak Srivastava · 25PGDM211',
  'Rose Garg · 25PGDM096',
];

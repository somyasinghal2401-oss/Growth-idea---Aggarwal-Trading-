import PptxGenJS from 'pptxgenjs';
import {
  ASSETS,
  AUDIT_AREAS,
  BUYER_SEGMENTS,
  CAMPAIGN_METRICS,
  COMPETITORS,
  EXPECTED_IMPACTS,
  FACTORY_STAGES,
  PRODUCTS,
  PROPOSED_EXPERIMENTS,
  TEAM_MEMBERS,
} from '../data/presentationData';

const OFF_WHITE = 'FAF7EF';
const NAVY = '142B4A';
const EMERALD = '007F73';
const ORANGE = 'D66D40';
const BEIGE = 'EDE5D4';
const CHARCOAL = '202124';
const WHITE = 'FFFFFF';

async function toDataUri(url: string): Promise<string | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const blob = await res.blob();
    return await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

function addEditorialChrome(
  slide: PptxGenJS.Slide,
  num: number,
  chapter: string,
  title: string,
  logoData: string | null
) {
  slide.background = { color: OFF_WHITE };

  slide.addText(
    `${String(num).padStart(2, '0')} / FACTORY TO DIGITAL GROWTH · ${chapter.toUpperCase()}`,
    {
      x: 0.6,
      y: 0.28,
      w: 9.5,
      h: 0.24,
      fontSize: 9.5,
      bold: true,
      color: EMERALD,
      fontFace: 'Plus Jakarta Sans',
    }
  );

  slide.addText(title, {
    x: 0.6,
    y: 0.54,
    w: 10.2,
    h: 0.52,
    fontSize: 23,
    bold: true,
    color: NAVY,
    fontFace: 'Fraunces',
  });

  if (logoData) {
    slide.addImage({
      data: logoData,
      x: 11.4,
      y: 0.28,
      w: 1.33,
      h: 0.68,
      sizing: { type: 'contain', w: 1.33, h: 0.68 },
    });
  }

  slide.addShape('line', {
    x: 0.6,
    y: 1.14,
    w: 12.13,
    h: 0,
    line: { color: BEIGE, width: 1 },
  });

  slide.addShape('rect', {
    x: 0,
    y: 6.72,
    w: 13.333,
    h: 0.36,
    fill: { color: 'F2ECE0' },
  });
  slide.addShape('line', {
    x: 0.6,
    y: 6.9,
    w: 12.13,
    h: 0,
    line: { color: ORANGE, width: 2, dashType: num === 5 ? 'dash' : 'solid' },
  });

  slide.addText(
    'Aggarwal Trading · Where Trust Begins · PGDM Growth Marketing Project (FIIB)',
    {
      x: 0.6,
      y: 7.12,
      w: 9.5,
      h: 0.26,
      fontSize: 9,
      color: CHARCOAL,
      fontFace: 'Plus Jakarta Sans',
    }
  );

  slide.addText(`Slide ${String(num).padStart(2, '0')} of 13`, {
    x: 11.2,
    y: 7.12,
    w: 1.53,
    h: 0.26,
    align: 'right',
    fontSize: 9,
    color: NAVY,
    fontFace: 'JetBrains Mono',
  });
}

export async function exportPresentationPptx(): Promise<void> {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE';
  pptx.author = 'FIIB PGDM Team';
  pptx.company = 'Aggarwal Trading';
  pptx.title = 'Aggarwal Trading – Growth Marketing Strategy';

  const [
    logoData,
    fiibData,
    websiteData,
    fbData,
    promoData,
    metaObjData,
    metaBudgetData,
    metaPreviewData,
    cinemaMouldingData,
    warehouseDockData,
    slide6WorkerData,
    factoryData,
    ecosystemData,
    ...productImgs
  ] = await Promise.all([
    toDataUri(ASSETS.logoTransparent),
    toDataUri(ASSETS.fiibLogo),
    toDataUri(ASSETS.screenshots.website),
    toDataUri(ASSETS.screenshots.facebook),
    toDataUri(ASSETS.screenshots.promoCreative),
    toDataUri(ASSETS.screenshots.metaObjective),
    toDataUri(ASSETS.screenshots.metaBudget),
    toDataUri(ASSETS.screenshots.metaAdPreview),
    toDataUri(ASSETS.cinema.injectionMoulding),
    toDataUri(ASSETS.cinema.wholesaleWarehouseDock),
    toDataUri(ASSETS.cinema.slide6WorkerTablet),
    toDataUri(ASSETS.editorial.growthFactory),
    toDataUri(ASSETS.editorial.growthEcosystem),
    ...PRODUCTS.map((p) => toDataUri(p.image)),
  ]);

  const toCells = (vals: string[]): PptxGenJS.TableCell[] =>
    vals.map((text) => ({ text }));

  // Slide 1
  const s1 = pptx.addSlide();
  addEditorialChrome(s1, 1, 'Introduction', 'Aggarwal Trading: Brand Introduction', logoData);
  if (fiibData)
    s1.addImage({
      data: fiibData,
      x: 0.6,
      y: 1.35,
      w: 1.5,
      h: 0.85,
      sizing: { type: 'contain', w: 1.5, h: 0.85 },
    });
  s1.addText('Aggarwal Trading – Where Trust Begins', {
    x: 0.6,
    y: 2.3,
    w: 5.0,
    h: 0.4,
    fontSize: 14.5,
    italic: true,
    bold: true,
    color: ORANGE,
    fontFace: 'Fraunces',
  });
  s1.addText(
    'Aggarwal Trading manufactures and supplies plastic hardware and furniture fittings for B2B customers.\n\nBusiness Model: B2B manufacturing and wholesale supply.\nBusiness Objective: Generate relevant wholesale enquiries and strengthen the company’s digital presence.\nValue Proposition: Practical hardware solutions, clear product information and convenient wholesale quotation accessibility.',
    { x: 0.6, y: 2.8, w: 5.0, h: 2.9, fontSize: 11, color: CHARCOAL }
  );
  s1.addText(`Submitted by: ${TEAM_MEMBERS.join(' · ')}`, {
    x: 0.6,
    y: 5.9,
    w: 5.0,
    h: 0.6,
    fontSize: 9.5,
    color: CHARCOAL,
  });
  if (cinemaMouldingData) {
    s1.addImage({
      data: cinemaMouldingData,
      x: 5.8,
      y: 1.35,
      w: 6.93,
      h: 2.15,
      sizing: { type: 'cover', w: 6.93, h: 2.15 },
    });
    s1.addText(
      'Illustrative manufacturing scene: safety-equipped moulding & conveyors (not actual Aggarwal Trading footage)',
      { x: 5.8, y: 3.55, w: 6.93, h: 0.28, fontSize: 8.5, italic: true, color: CHARCOAL }
    );
  }
  PRODUCTS.forEach((p, idx) => {
    const px = 5.8 + idx * 1.4;
    const py = 3.95;
    s1.addShape('roundRect', {
      x: px,
      y: py,
      w: 1.32,
      h: 2.35,
      fill: { color: WHITE },
      line: { color: BEIGE, width: 1 },
      rectRadius: 0.08,
    });
    if (productImgs[idx])
      s1.addImage({
        data: productImgs[idx]!,
        x: px + 0.14,
        y: py + 0.16,
        w: 1.04,
        h: 1.25,
        sizing: { type: 'contain', w: 1.04, h: 1.25 },
      });
    s1.addText(p.name, {
      x: px + 0.06,
      y: py + 1.5,
      w: 1.2,
      h: 0.7,
      fontSize: 8.5,
      bold: true,
      color: NAVY,
      align: 'center',
    });
  });

  // Slide 2
  const s2 = pptx.addSlide();
  addEditorialChrome(s2, 2, 'Customers', 'Target Audience & Ideal Customer Profile', logoData);
  if (warehouseDockData)
    s2.addImage({
      data: warehouseDockData,
      x: 0.6,
      y: 1.35,
      w: 4.9,
      h: 3.3,
      sizing: { type: 'cover', w: 4.9, h: 3.3 },
    });
  s2.addText(
    'ICP: Small and medium-sized hardware or furniture businesses that regularly purchase fittings. Decision maker: business owner or purchasing manager.',
    { x: 0.6, y: 4.85, w: 4.9, h: 1.0, fontSize: 11, bold: true, color: NAVY, fontFace: 'Fraunces' }
  );
  s2.addText(
    'Journey: Discovery → Product Evaluation → Quotation → Purchase → Repeat Order',
    { x: 0.6, y: 5.9, w: 4.9, h: 0.55, fontSize: 10, bold: true, color: EMERALD }
  );
  const segRows: PptxGenJS.TableRow[] = [
    ['Segment', 'Requirement', 'Priority'].map((h) => ({
      text: h,
      options: { bold: true, color: WHITE, fill: { color: NAVY } },
    })),
    ...BUYER_SEGMENTS.map((b) => toCells([b.segment, b.need, b.priority])),
  ];
  s2.addTable(segRows, {
    x: 5.8,
    y: 1.35,
    w: 6.93,
    fontSize: 10,
    border: { color: BEIGE, pt: 0.75 },
    rowH: 0.56,
  });
  s2.addText(
    'Customer Requirements: Bulk order pricing · Product availability · Reliable supply · Consistent specifications · Resale opportunities',
    { x: 5.8, y: 5.25, w: 6.93, h: 1.0, fill: { color: 'F2ECE2' }, color: NAVY, fontSize: 10.5, bold: true, margin: 12 }
  );

  // Slide 3
  const s3 = pptx.addSlide();
  addEditorialChrome(s3, 3, 'Landscape', 'Competitor Analysis', logoData);
  const compRows: PptxGenJS.TableRow[] = [
    ['Competitor', 'Category', 'Comparison Focus', 'Key Learning'].map((h) => ({
      text: h,
      options: { bold: true, color: WHITE, fill: { color: NAVY } },
    })),
    ...COMPETITORS.map((c) => toCells([c.name, c.role, c.focus, c.learning])),
  ];
  s3.addTable(compRows, {
    x: 0.6,
    y: 1.35,
    w: 12.13,
    fontSize: 10,
    border: { color: BEIGE, pt: 0.75 },
    rowH: 0.62,
  });
  s3.addText(
    'Proposed Positioning: A focused wholesale supplier of practical plastic hardware and furniture fittings with clear product information and convenient quotation support. (Candidate competitors and benchmarks only—no invented prices, market shares, or rankings.)',
    { x: 0.6, y: 5.45, w: 12.13, h: 1.0, fontSize: 11, bold: true, color: NAVY, fill: { color: 'F2ECE2' }, margin: 12 }
  );

  // Slide 4
  const s4 = pptx.addSlide();
  addEditorialChrome(s4, 4, 'Audit', 'Growth Marketing Audit', logoData);
  AUDIT_AREAS.forEach((a, i) => {
    const y = 1.35 + i * 0.85;
    s4.addText(`${a.num}. ${a.area}`, { x: 0.6, y, w: 5.8, h: 0.28, fontSize: 11, bold: true, color: NAVY });
    s4.addText(a.bullets.join(' '), { x: 0.6, y: y + 0.25, w: 5.8, h: 0.5, fontSize: 9, color: CHARCOAL });
  });
  if (websiteData)
    s4.addImage({
      data: websiteData,
      x: 6.7,
      y: 1.35,
      w: 6.0,
      h: 3.4,
      sizing: { type: 'contain', w: 6.0, h: 3.4 },
    });
  if (fbData)
    s4.addImage({
      data: fbData,
      x: 6.7,
      y: 4.95,
      w: 6.0,
      h: 1.5,
      sizing: { type: 'contain', w: 6.0, h: 1.5 },
    });

  // Slide 5
  const s5 = pptx.addSlide();
  addEditorialChrome(s5, 5, 'Barriers', 'Three Major Growth Problems', logoData);
  const probs = [
    [
      'Problem 1: Digital Visibility',
      'Organic search performance and discovery baseline have not been established.',
      'Business Impact: Potential wholesale buyers may have difficulty discovering relevant product information online.',
    ],
    [
      'Problem 2: Lead Qualification',
      'The Meta Ads campaign generated four form leads, but their commercial relevance requires evaluation.',
      'Business Impact: Form submissions do not necessarily represent qualified business opportunities.',
    ],
    [
      'Problem 3: Customer Retention',
      'Repeat-order behaviour and customer retention have not been measured.',
      'Business Impact: The business cannot reliably evaluate repeat-purchase opportunities without appropriate customer and order records.',
    ],
  ];
  probs.forEach(([t, h, d], i) => {
    const x = 0.6 + i * 4.15;
    s5.addShape('line', { x, y: 1.5, w: 3.8, h: 0, line: { color: ORANGE, width: 2.5 } });
    s5.addText(t, { x, y: 1.75, w: 3.8, h: 0.55, fontSize: 15, bold: true, color: NAVY, fontFace: 'Fraunces' });
    s5.addText(h, { x, y: 2.45, w: 3.8, h: 1.15, fontSize: 12, bold: true, color: ORANGE });
    s5.addText(d, { x, y: 3.75, w: 3.8, h: 2.2, fontSize: 11, color: CHARCOAL });
  });

  // Slide 6
  const s6 = pptx.addSlide();
  addEditorialChrome(s6, 6, 'Strategy', 'Recommended Growth Strategy: Discover → Convert → Retain', logoData);
  if (slide6WorkerData) {
    s6.addImage({
      data: slide6WorkerData,
      x: 5.5,
      y: 1.35,
      w: 7.23,
      h: 4.55,
      sizing: { type: 'cover', w: 7.23, h: 4.55 },
    });
  }
  const strat = [
    ['Discover', '• Develop product-specific SEO\n• Improve online catalogue visibility\n• Application & specification content'],
    ['Convert', '• Communicate clear product specifications\n• Simplify quotation accessibility\n• Qualify by buyer type, product & quantity'],
    ['Retain', '• Maintain structured customer records\n• Improve quotation follow-up\n• Measure repeat-order behaviour'],
  ];
  strat.forEach(([t, b], i) => {
    const y = 1.35 + i * 1.55;
    s6.addShape('roundRect', {
      x: 0.6,
      y,
      w: 4.65,
      h: 1.4,
      fill: { color: WHITE },
      line: { color: i === 1 ? ORANGE : BEIGE, width: 1.2 },
      rectRadius: 0.08,
    });
    s6.addText(t, { x: 0.8, y: y + 0.08, w: 4.25, h: 0.32, fontSize: 14, bold: true, color: NAVY, fontFace: 'Fraunces' });
    s6.addText(b, { x: 0.8, y: y + 0.42, w: 4.25, h: 0.9, fontSize: 9.5, color: CHARCOAL });
  });
  s6.addText(
    'Strategic Objective: Connect traditional manufacturing capabilities with measurable digital marketing and customer relationship processes.',
    { x: 0.6, y: 6.02, w: 12.13, h: 0.5, fontSize: 10.5, bold: true, color: NAVY, fill: { color: 'F2ECE2' }, margin: 8 }
  );

  // Slide 7
  const s7 = pptx.addSlide();
  addEditorialChrome(s7, 7, 'Campaign', 'Meta Ads Campaign Strategy', logoData);
  s7.addText(
    'Platform: Meta Ads (Google Ads: possible future initiative only)\nObjective: Lead Generation\nAudience: Hardware shop owners & furniture business buyers\nPlanned Budget: ₹500 (₹100 average daily budget)\nDuration: Five days (8 Dec 2026, 6 PM – 13 Dec 2026, 6 PM)\nMessage: Reliable furniture hardware products and bulk order enquiries\nCTA & Creative: Encourage business buyers to enquire via product-focused application ads',
    { x: 0.6, y: 1.5, w: 6.2, h: 4.6, fontSize: 12, color: NAVY }
  );
  if (promoData)
    s7.addImage({
      data: promoData,
      x: 7.4,
      y: 1.4,
      w: 4.6,
      h: 4.6,
      sizing: { type: 'contain', w: 4.6, h: 4.6 },
    });

  // Slide 8
  const s8 = pptx.addSlide();
  addEditorialChrome(s8, 8, 'Execution', 'Live Campaign Execution', logoData);
  [metaObjData, metaBudgetData, metaPreviewData].forEach((img, i) => {
    const x = 0.6 + i * 4.1;
    if (img) s8.addImage({ data: img, x, y: 1.35, w: 3.9, h: 3.55, sizing: { type: 'contain', w: 3.9, h: 3.55 } });
  });
  s8.addText(
    'Execution Process: 1. Lead Generation objective selection → 2. Campaign & audience setup → 3. Budget & schedule setup → 4. Creative & ad setup → 5. Campaign delivery & form lead generation.',
    { x: 0.6, y: 5.05, w: 12.13, h: 0.55, fontSize: 10.5, bold: true, color: NAVY }
  );
  s8.addText(
    'Note: Setup screenshot retains earlier ₹95 daily budget setting; confirmed total planned budget is ₹500. Campaign export confirms delivery and lead generation.',
    { x: 0.6, y: 5.68, w: 12.13, h: 0.65, fontSize: 10.5, bold: true, color: ORANGE }
  );

  // Slide 9 (ZERO graphs/charts)
  const s9 = pptx.addSlide();
  addEditorialChrome(s9, 9, 'Results', 'Campaign Performance Dashboard', logoData);
  const heroMetrics = [
    ['4', 'Leads Generated'],
    ['₹423.72', 'Actual Expenditure'],
    ['₹105.93', 'Cost Per Lead (CPL)'],
    ['12.50%', 'Lead Conversion Rate'],
  ];
  heroMetrics.forEach(([val, lbl], i) => {
    const x = 0.6 + i * 3.1;
    s9.addText(val, { x, y: 1.3, w: 2.9, h: 0.85, fontSize: 34, bold: true, color: i === 2 ? ORANGE : NAVY, fontFace: 'Fraunces' });
    s9.addText(lbl, { x, y: 2.15, w: 2.9, h: 0.35, fontSize: 10.5, bold: true, color: CHARCOAL });
  });
  const metricRows: PptxGenJS.TableRow[] = [
    ['Metric', 'Actual Value', 'Metric', 'Actual Value'].map((h) => ({
      text: h,
      options: { bold: true, color: WHITE, fill: { color: NAVY } },
    })),
    toCells(['Campaign objective', CAMPAIGN_METRICS.objective, 'Reach / Impressions', `${CAMPAIGN_METRICS.reach} / ${CAMPAIGN_METRICS.impressions}`]),
    toCells(['Planned budget', CAMPAIGN_METRICS.plannedBudget, 'Frequency', CAMPAIGN_METRICS.frequency]),
    toCells(['Remaining planned budget', CAMPAIGN_METRICS.remainingBudget, 'Link clicks / Link CTR', `${CAMPAIGN_METRICS.linkClicks} / ${CAMPAIGN_METRICS.linkCtr}`]),
    toCells(['Budget utilisation', CAMPAIGN_METRICS.budgetUtilisation, 'Overall CTR / CPC / CPM', `${CAMPAIGN_METRICS.overallCtr} / ${CAMPAIGN_METRICS.cpc} / ${CAMPAIGN_METRICS.cpm}`]),
  ];
  s9.addTable(metricRows, { x: 0.6, y: 2.8, w: 12.13, fontSize: 10, border: { color: BEIGE, pt: 0.75 }, rowH: 0.62 });
  s9.addText(
    'Attribution: 7-day click or 1-day view · Campaign: 8–13 December 2026 · Export reporting window: 1–13 December 2026',
    { x: 0.6, y: 6.1, w: 12.13, h: 0.4, fontSize: 10, color: CHARCOAL }
  );

  // Slide 10 (ZERO graphs/charts)
  const s10 = pptx.addSlide();
  addEditorialChrome(s10, 10, 'Learnings', 'Campaign Learnings & Optimisation', logoData);
  s10.addText(
    'Key Campaign Findings:\n• Four form leads generated within planned budget (12.50% reported lead conversion rate)\n• 45–54 age group: 2 leads at ₹46.27 CPL (exploratory; small sample)\n• 35–44 age group: 1 lead at ₹97.57 CPL\n• 25–34 age group: 1 lead at ₹103.06 CPL\n• Other age groups generated no recorded leads\n\nTracking Limitations:\n• Small 4-lead sample · Attribution: 7-day click or 1-day view\n• No verified sales or qualified lead records · ROAS & CAC cannot be calculated',
    { x: 0.6, y: 1.4, w: 6.1, h: 4.9, fontSize: 11, color: NAVY }
  );
  s10.addText(
    'Managerial Recommendations:\n\n1. Improve product application-based advertising.\n2. Evaluate the commercial quality of enquiries.\n3. Record buyer category, required product & quantity.\n4. Track quotations and subsequent order outcomes.\n5. Test audience & creative relevance before scaling spend.',
    { x: 6.95, y: 1.4, w: 5.75, h: 4.9, fill: { color: 'F2ECE2' }, color: NAVY, fontSize: 12, bold: true, margin: 16 }
  );

  // Slide 11
  const s11 = pptx.addSlide();
  addEditorialChrome(s11, 11, 'Experiments', 'Proposed Growth Experiments', logoData);
  PROPOSED_EXPERIMENTS.forEach((e, i) => {
    const x = 0.6 + (i % 2) * 6.2;
    const y = 1.4 + Math.floor(i / 2) * 2.55;
    s11.addShape('line', { x, y, w: 5.8, h: 0, line: { color: NAVY, width: 2 } });
    s11.addText(`${e.num}. ${e.title} (Proposed)`, { x, y: y + 0.12, w: 5.8, h: 0.45, fontSize: 13, bold: true, color: NAVY, fontFace: 'Fraunces' });
    s11.addText(
      `Comparison: ${e.comparison}\nHypothesis: ${e.hypothesis}\nSuccess Metric: ${e.measure}`,
      { x, y: y + 0.65, w: 5.8, h: 1.5, fontSize: 10.5, color: CHARCOAL }
    );
  });

  // Slide 12
  const s12 = pptx.addSlide();
  addEditorialChrome(s12, 12, 'Roadmap', '90-Day Growth Plan: Growth Factory', logoData);
  if (factoryData)
    s12.addImage({
      data: factoryData,
      x: 0.6,
      y: 1.25,
      w: 12.13,
      h: 2.2,
      sizing: { type: 'cover', w: 12.13, h: 2.2 },
    });
  FACTORY_STAGES.forEach((st, i) => {
    const x = 0.6 + i * 4.15;
    s12.addShape('roundRect', {
      x,
      y: 3.6,
      w: 3.85,
      h: 2.95,
      fill: { color: WHITE },
      line: { color: i === 0 ? EMERALD : BEIGE, width: 1.2 },
      rectRadius: 0.1,
    });
    s12.addText(`${st.days} · ${st.title}`, { x: x + 0.18, y: 3.72, w: 3.5, h: 0.36, fontSize: 12, bold: true, color: ORANGE });
    s12.addText(st.tasks.map((t) => `• ${t}`).join('\n'), { x: x + 0.18, y: 4.12, w: 3.5, h: 1.55, fontSize: 9.5, color: CHARCOAL });
    s12.addText(`Expected Output: ${st.output}`, { x: x + 0.18, y: 5.72, w: 3.5, h: 0.7, fontSize: 9, bold: true, color: NAVY });
  });

  // Slide 13 (Final Slide)
  const s13 = pptx.addSlide();
  addEditorialChrome(s13, 13, 'Impact', 'Expected Business Impact', logoData);
  if (ecosystemData)
    s13.addImage({
      data: ecosystemData,
      x: 0.6,
      y: 1.35,
      w: 3.8,
      h: 3.6,
      sizing: { type: 'cover', w: 3.8, h: 3.6 },
    });
  const impRows: PptxGenJS.TableRow[] = [
    ['Growth Area', 'Proposed Outcome', 'Measurement'].map((h) => ({
      text: h,
      options: { bold: true, color: WHITE, fill: { color: NAVY } },
    })),
    ...EXPECTED_IMPACTS.map((row) => toCells([row.area, row.outcome, row.measurement])),
  ];
  s13.addTable(impRows, {
    x: 4.6,
    y: 1.35,
    w: 8.13,
    fontSize: 9.5,
    border: { color: BEIGE, pt: 0.75 },
    rowH: 0.48,
  });
  s13.addText(
    'Proposed Operational Targets (distinct from actuals): Establish organic search baseline · Record 100% of enquiries · Capture buyer type & product needs · Track quotation progression · Establish repeat-order measurement.',
    { x: 0.6, y: 5.15, w: 12.13, h: 0.65, fill: { color: 'F2ECE2' }, color: NAVY, fontSize: 9.5, bold: true, margin: 8 }
  );
  s13.addText(
    'Aggarwal Trading can connect its traditional manufacturing capabilities with digital discovery, measurable customer enquiries and stronger business relationships. — Aggarwal Trading – Where Trust Begins',
    { x: 0.6, y: 5.9, w: 12.13, h: 0.65, fill: { color: EMERALD }, color: WHITE, fontSize: 11, bold: true, margin: 10 }
  );

  await pptx.writeFile({ fileName: 'Aggarwal_Trading_Growth_Marketing_Strategy.pptx' });
}

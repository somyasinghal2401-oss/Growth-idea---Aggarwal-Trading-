import React, { useState } from 'react';
import {
  ArrowRight,
  Compass,
  FileCheck2,
  Lightbulb,
  Repeat,
  ZoomIn,
} from 'lucide-react';
import { ASSETS, CAMPAIGN_METRICS } from '../../data/presentationData';
import { AnchoredPanel } from '../SlideShell';

interface SlideProps {
  onZoomImage?: (src: string, caption: string) => void;
}

/* ============================================================================
   SLIDE 6 — Recommended Growth Strategy (3 Station-Anchored Displays)
============================================================================ */
export const Slide6GrowthStrategy: React.FC = () => {
  const stations = [
    {
      anchorId: 's6-discover',
      title: 'Discover',
      icon: Compass,
      border: 'border-[#007F73]',
      headBg: 'bg-[#007F73]',
      bullets: [
        'Develop product-specific SEO',
        'Improve online catalogue visibility',
        'Application & specification-based content',
      ],
    },
    {
      anchorId: 's6-convert',
      title: 'Convert',
      icon: FileCheck2,
      border: 'border-[#E9A23B]',
      headBg: 'bg-[#E9A23B]',
      bullets: [
        'Communicate clear product specifications',
        'Simplify quotation accessibility',
        'Qualify by buyer type, product & quantity',
      ],
    },
    {
      anchorId: 's6-retain',
      title: 'Retain',
      icon: Repeat,
      border: 'border-[#D66D40]',
      headBg: 'bg-[#D66D40]',
      bullets: [
        'Maintain structured customer records',
        'Improve quotation follow-up',
        'Measure repeat-order behaviour',
      ],
    },
  ];

  return (
    <>
      {stations.map((st, idx) => {
        const Icon = st.icon;
        return (
          <AnchoredPanel key={st.anchorId} anchorId={st.anchorId} className="w-[365px]">
            <div
              className={`bg-[#FAF7EF]/96 border-2 ${st.border} rounded-2xl overflow-hidden shadow-lg`}
            >
              <div
                className={`${st.headBg} px-4 py-2 flex items-center justify-between ${
                  idx === 1 ? 'text-[#142B4A]' : 'text-white'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Icon className="w-5 h-5" />
                  <h2 className="font-serif text-[19px] font-bold leading-none">
                    {st.title}
                  </h2>
                </div>
                <span className="font-mono text-[13px] font-bold">
                  0{idx + 1}
                </span>
              </div>

              <ul className="p-3 space-y-1.5">
                {st.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2 text-[13.5px] font-bold text-[#202124] leading-snug"
                  >
                    <ArrowRight className="w-4 h-4 text-[#007F73] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnchoredPanel>
        );
      })}

      <div className="absolute bottom-3 left-6 max-w-[850px] bg-[#FAF7EF]/94 border border-[#142B4A]/20 rounded-xl px-4 py-1.5 shadow-sm">
        <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#007F73] mr-2">
          Strategic Objective:
        </span>
        <span className="text-[12.5px] font-bold text-[#142B4A]">
          Connect traditional manufacturing capabilities with measurable digital
          marketing and customer relationship processes.
        </span>
      </div>
    </>
  );
};

/* ============================================================================
   SLIDE 7 — Meta Ads Campaign Strategy
============================================================================ */
export const Slide7MetaStrategy: React.FC<SlideProps> = ({ onZoomImage }) => {
  const details = [
    { label: 'Platform', value: 'Meta Ads (Google Ads: future only)' },
    { label: 'Objective', value: 'Lead Generation' },
    { label: 'Audience', value: 'Hardware & furniture buyers' },
    { label: 'Budget', value: '₹500 planned · ₹100/day avg.' },
    { label: 'Duration', value: '5 days (8–13 Dec 2026, 6 PM)' },
    { label: 'Message', value: 'Reliable hardware & bulk orders' },
  ];

  return (
    <>
      <AnchoredPanel anchorId="s7-brief" className="w-[430px]">
        <div className="bg-[#FAF7EF]/95 border-2 border-[#007F73] rounded-2xl p-3.5 shadow-lg space-y-2">
          <div className="text-[12px] font-bold uppercase tracking-wider text-[#007F73]">
            Meta Ads Campaign Strategy
          </div>
          <p className="font-serif text-[15px] font-bold text-[#142B4A] leading-snug">
            Encourage relevant hardware and furniture buyers to enquire about
            products and wholesale bulk orders.
          </p>

          <div className="bg-white rounded-xl px-3 py-1 border border-[#007F73]/25 divide-y divide-[#142B4A]/15">
            {details.map((d) => (
              <div
                key={d.label}
                className="py-1 flex items-baseline justify-between gap-2"
              >
                <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#007F73] shrink-0">
                  {d.label}
                </span>
                <span className="text-[13px] font-bold text-[#142B4A] text-right leading-tight">
                  {d.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </AnchoredPanel>

      <AnchoredPanel anchorId="s7-creative" className="w-[390px]">
        <div className="bg-[#FAF7EF]/95 border-2 border-[#D66D40] rounded-2xl p-3.5 shadow-lg flex items-center gap-3.5">
          <div className="w-[124px] h-[124px] rounded-xl overflow-hidden border border-[#142B4A]/20 shrink-0 bg-white">
            <img
              src={ASSETS.screenshots.promoCreative}
              alt="Original Aggarwal Trading Meta Ad Creative"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0 space-y-1.5">
            <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#D66D40]">
              Creative Strategy & CTA
            </div>
            <p className="text-[13px] font-bold text-[#142B4A] leading-snug">
              Product-focused advertising showing practical applications and
              wholesale relevance for B2B enquiries.
            </p>
            {onZoomImage && (
              <button
                type="button"
                onClick={() =>
                  onZoomImage(
                    ASSETS.screenshots.promoCreative,
                    'Original Aggarwal Trading Promotional Ad Creative'
                  )
                }
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#142B4A] text-white hover:bg-[#D66D40] text-[12px] font-bold transition-colors"
              >
                <ZoomIn className="w-3.5 h-3.5" /> Inspect
              </button>
            )}
          </div>
        </div>
      </AnchoredPanel>
    </>
  );
};

/* ============================================================================
   SLIDE 8 — Live Campaign Execution
============================================================================ */
export const Slide8LiveExecution: React.FC<SlideProps> = ({ onZoomImage }) => {
  const [tab, setTab] = useState(0);

  const screenshots = [
    {
      label: 'Objective',
      note: '1. Lead Generation objective selection in Meta Ads Manager.',
      img: ASSETS.screenshots.metaObjective,
    },
    {
      label: 'Budget',
      note: '3. Budget and schedule setup (8–13 December 2026).',
      img: ASSETS.screenshots.metaBudget,
    },
    {
      label: 'Ad Preview',
      note: '4. Product creative & ad preview with See details CTA.',
      img: ASSETS.screenshots.metaAdPreview,
    },
  ];

  const executionSteps = [
    '1. Lead Generation objective selection',
    '2. Campaign and audience configuration',
    '3. Budget and schedule configuration',
    '4. Product creative and advertisement setup',
    '5. Campaign delivery and form lead generation',
  ];

  const activeShot = screenshots[tab];

  return (
    <>
      <AnchoredPanel anchorId="s8-controls" className="w-[415px]">
        <div className="bg-[#FAF7EF]/95 border-2 border-[#007F73] rounded-2xl p-3.5 shadow-lg space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1 p-0.5 bg-[#142B4A]/10 rounded-lg">
              {screenshots.map((s, idx) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => setTab(idx)}
                  className={`px-2.5 py-1 text-[12px] font-bold rounded-md transition-colors whitespace-nowrap ${
                    tab === idx
                      ? 'bg-[#007F73] text-white'
                      : 'text-[#142B4A] hover:bg-white/80'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            {onZoomImage && (
              <button
                type="button"
                onClick={() => onZoomImage(activeShot.img, activeShot.label)}
                className="inline-flex items-center gap-1 text-[13px] font-bold text-[#D66D40] hover:text-[#142B4A]"
              >
                <ZoomIn className="w-4 h-4" /> Zoom
              </button>
            )}
          </div>

          <div
            onClick={() => onZoomImage && onZoomImage(activeShot.img, activeShot.label)}
            className="bg-white rounded-xl border border-[#142B4A]/15 h-[156px] flex items-center justify-center p-1.5 cursor-pointer overflow-hidden"
          >
            <img
              src={activeShot.img}
              alt={activeShot.label}
              referrerPolicy="no-referrer"
              className="max-w-full max-h-full object-contain"
            />
          </div>

          <p className="text-[13px] font-bold text-[#142B4A] leading-snug">
            {activeShot.note}
          </p>
        </div>
      </AnchoredPanel>

      <AnchoredPanel anchorId="s8-reconcile" className="w-[405px]">
        <div className="bg-[#FAF7EF]/95 border-2 border-[#E9A23B] rounded-2xl p-3.5 shadow-lg space-y-2">
          <div className="text-[12px] font-bold uppercase tracking-wider text-[#B26A0A]">
            Execution Process & Setup Evidence
          </div>

          <div className="space-y-1">
            {executionSteps.map((step) => (
              <div
                key={step}
                className="text-[12.5px] font-bold text-[#142B4A] leading-tight"
              >
                {step}
              </div>
            ))}
          </div>

          <div className="bg-white rounded-lg px-2.5 py-1.5 border border-[#E9A23B]/60 text-[12px] font-semibold text-[#202124] leading-snug">
            Setup evidence retains earlier{' '}
            <strong className="font-mono text-[#142B4A]">₹95</strong> daily
            setting; confirmed total planned budget is{' '}
            <strong className="font-mono text-[#007F73]">₹500</strong>. Export
            confirms delivery and form leads.
          </div>
        </div>
      </AnchoredPanel>
    </>
  );
};

/* ============================================================================
   SLIDE 9 — Campaign Performance Dashboard (Verified KPIs · ZERO Charts/Graphs)
============================================================================ */
export const Slide9PerformanceResults: React.FC = () => {
  const ledgerRows = [
    ['Campaign objective', CAMPAIGN_METRICS.objective],
    ['Planned budget', CAMPAIGN_METRICS.plannedBudget],
    ['Remaining budget', CAMPAIGN_METRICS.remainingBudget],
    ['Budget utilisation', CAMPAIGN_METRICS.budgetUtilisation],
    ['Reach', CAMPAIGN_METRICS.reach],
    ['Impressions', CAMPAIGN_METRICS.impressions],
    ['Frequency', CAMPAIGN_METRICS.frequency],
    ['Link clicks', CAMPAIGN_METRICS.linkClicks],
    ['Link CTR', CAMPAIGN_METRICS.linkCtr],
    ['Overall CTR', CAMPAIGN_METRICS.overallCtr],
    ['CPC', CAMPAIGN_METRICS.cpc],
    ['CPM', CAMPAIGN_METRICS.cpm],
  ];

  return (
    <>
      <AnchoredPanel anchorId="s9-kpis" className="w-[445px]">
        <div className="bg-[#FAF7EF]/95 border-2 border-[#007F73] rounded-2xl p-3.5 shadow-lg">
          <div className="text-[12px] font-bold uppercase tracking-wider text-[#007F73] mb-2">
            Verified Meta Campaign Outcomes
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="bg-white rounded-xl p-2.5 border border-[#007F73]/30">
              <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#007F73]">
                Leads Generated
              </div>
              <div className="font-serif text-[34px] font-bold text-[#142B4A] tabular-nums leading-none mt-1">
                {CAMPAIGN_METRICS.leadsGenerated}
              </div>
              <div className="text-[12px] font-semibold text-[#202124] mt-1">
                Verified form leads
              </div>
            </div>

            <div className="bg-white rounded-xl p-2.5 border border-[#142B4A]/20">
              <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#142B4A]">
                Actual Expenditure
              </div>
              <div className="font-serif text-[34px] font-bold text-[#142B4A] tabular-nums leading-none mt-1">
                {CAMPAIGN_METRICS.actualSpend}
              </div>
              <div className="text-[12px] font-semibold text-[#202124] mt-1">
                84.74% of ₹500.00
              </div>
            </div>

            <div className="bg-white rounded-xl p-2.5 border-2 border-[#D66D40]">
              <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#D66D40]">
                Cost Per Lead (CPL)
              </div>
              <div className="font-serif text-[34px] font-bold text-[#D66D40] tabular-nums leading-none mt-1">
                {CAMPAIGN_METRICS.costPerLead}
              </div>
              <div className="text-[12px] font-semibold text-[#202124] mt-1">
                ₹423.72 ÷ 4 leads
              </div>
            </div>

            <div className="bg-white rounded-xl p-2.5 border border-[#E9A23B]">
              <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#B26A0A]">
                Lead Conversion Rate
              </div>
              <div className="font-serif text-[34px] font-bold text-[#142B4A] tabular-nums leading-none mt-1">
                {CAMPAIGN_METRICS.leadConversionRate}
              </div>
              <div className="text-[12px] font-semibold text-[#202124] mt-1">
                4 ÷ 32 link clicks
              </div>
            </div>
          </div>
        </div>
      </AnchoredPanel>

      <AnchoredPanel anchorId="s9-ledger" className="w-[435px]">
        <div className="bg-[#FAF7EF]/95 border-2 border-[#E9A23B] rounded-2xl p-3.5 shadow-lg space-y-2">
          <div className="flex items-baseline justify-between pb-1.5 border-b-2 border-[#142B4A]">
            <span className="text-[12px] font-bold uppercase tracking-wider text-[#142B4A]">
              Verified Campaign Ledger
            </span>
            <span className="text-[11px] font-bold text-[#007F73]">
              8–13 Dec 2026
            </span>
          </div>

          <div className="grid grid-cols-2 gap-x-4 divide-y divide-[#142B4A]/15">
            {ledgerRows.map(([label, val]) => (
              <div
                key={label}
                className="py-1 flex items-center justify-between gap-1.5 text-[12px]"
              >
                <span className="font-semibold text-[#202124]">{label}</span>
                <span className="font-mono font-bold text-[#142B4A] tabular-nums text-right">
                  {val}
                </span>
              </div>
            ))}
          </div>

          <div className="text-[11px] font-semibold text-[#142B4A] pt-1 border-t border-[#142B4A]/15">
            Reporting window: 1–13 Dec 2026 · Attribution: 7-day click or 1-day
            view.
          </div>
        </div>
      </AnchoredPanel>
    </>
  );
};

/* ============================================================================
   SLIDE 10 — Campaign Learnings & Optimisation (ZERO Charts or Graphs)
============================================================================ */
export const Slide10CampaignLearnings: React.FC = () => {
  const ageSignals = [
    {
      age: '45–54 Age Group',
      result: '2 Leads · ₹46.27 CPL',
      note: 'Exploratory signal only — small sample size',
      highlight: true,
    },
    {
      age: '35–44 Age Group',
      result: '1 Lead · ₹97.57 CPL',
      note: 'Other age groups recorded no leads',
      highlight: false,
    },
    {
      age: '25–34 Age Group',
      result: '1 Lead · ₹103.06 CPL',
      note: '4 form leads total · 12.50% reported rate',
      highlight: false,
    },
  ];

  const recommendations = [
    'Improve product application-based advertising.',
    'Evaluate enquiry quality: buyer category, product & quantity.',
    'Track quotations and subsequent order outcomes.',
    'Test audience & creative relevance before scaling spend.',
  ];

  return (
    <>
      <AnchoredPanel anchorId="s10-recommendations" className="w-[430px]">
        <div className="bg-[#FAF7EF]/95 border-2 border-[#D66D40] rounded-2xl p-3.5 shadow-lg space-y-2">
          <div className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-[#D66D40]">
            <Lightbulb className="w-4 h-4" />
            <span>Managerial Recommendations</span>
          </div>

          <ul className="space-y-1.5">
            {recommendations.map((rec) => (
              <li
                key={rec}
                className="flex items-start gap-2 text-[13px] font-bold text-[#142B4A] leading-snug"
              >
                <ArrowRight className="w-4 h-4 text-[#007F73] shrink-0 mt-0.5" />
                <span>{rec}</span>
              </li>
            ))}
          </ul>

          <div className="bg-[#E9A23B]/20 rounded-xl px-3 py-2 border border-[#E9A23B] text-[12px] font-bold text-[#142B4A] leading-snug">
            Tracking limitations: 4-lead sample, 7-day click / 1-day view
            attribution, no verified sales records; ROAS & CAC cannot be
            reliably calculated.
          </div>
        </div>
      </AnchoredPanel>

      <AnchoredPanel anchorId="s10-segments" className="w-[415px]">
        <div className="bg-[#FAF7EF]/95 border-2 border-[#007F73] rounded-2xl p-3.5 shadow-lg space-y-2">
          <div className="text-[12px] font-bold uppercase tracking-wider text-[#007F73]">
            Key Campaign Findings (By Age Group)
          </div>

          <div className="space-y-1.5">
            {ageSignals.map((item) => (
              <div
                key={item.age}
                className={`rounded-xl px-3.5 py-2 border ${
                  item.highlight
                    ? 'bg-[#007F73] text-white border-[#007F73]'
                    : 'bg-white text-[#202124] border-[#142B4A]/20'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span
                    className={`text-[13px] font-bold ${
                      item.highlight ? 'text-[#FAF7EF]' : 'text-[#142B4A]'
                    }`}
                  >
                    {item.age}
                  </span>
                  <span className="font-serif text-[16.5px] font-bold tabular-nums">
                    {item.result}
                  </span>
                </div>
                <div
                  className={`text-[12px] font-medium ${
                    item.highlight ? 'text-white/95' : 'text-[#202124]'
                  }`}
                >
                  {item.note}
                </div>
              </div>
            ))}
          </div>
        </div>
      </AnchoredPanel>
    </>
  );
};

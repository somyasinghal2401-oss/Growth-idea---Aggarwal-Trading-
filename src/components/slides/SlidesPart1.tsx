import React, { useState } from 'react';
import {
  Check,
  Filter,
  RefreshCw,
  Search,
  ZoomIn,
} from 'lucide-react';
import {
  ASSETS,
  AUDIT_AREAS,
  BUYER_SEGMENTS,
  COMPETITORS,
  PRODUCTS,
  TEAM_MEMBERS,
} from '../../data/presentationData';
import { AnchoredPanel } from '../SlideShell';

interface SlideProps {
  onZoomImage?: (src: string, caption: string) => void;
}

/* ============================================================================
   SLIDE 1 — Brand Introduction
============================================================================ */
export const Slide1BrandIntro: React.FC<SlideProps> = ({ onZoomImage }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = PRODUCTS[activeIdx];

  return (
    <>
      <AnchoredPanel anchorId="s1-moulding" className="w-[430px]">
        <div className="bg-[#FAF7EF]/94 border-2 border-[#007F73] rounded-2xl p-3.5 shadow-lg space-y-2">
          <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-[#007F73]/25">
            <img
              src={ASSETS.logoTransparent}
              alt="Aggarwal Trading – Where Trust Begins"
              referrerPolicy="no-referrer"
              className="h-9 w-auto object-contain"
            />
            <span className="font-serif italic text-[15.5px] font-bold text-[#D66D40]">
              “Where Trust Begins”
            </span>
            <img
              src={ASSETS.fiibLogo}
              alt="FIIB"
              referrerPolicy="no-referrer"
              className="h-8 w-auto object-contain"
            />
          </div>

          <p className="text-[14px] leading-snug font-semibold text-[#202124]">
            Manufactures and supplies plastic hardware and furniture fittings for
            B2B customers—connecting factory output to digital growth.
          </p>

          <div className="grid grid-cols-2 gap-2">
            <div className="bg-white/90 rounded-lg p-2 border border-[#007F73]/30">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#007F73]">
                Business Model
              </div>
              <div className="text-[12.5px] font-bold text-[#142B4A] leading-tight mt-0.5">
                B2B manufacturing and wholesale supply.
              </div>
            </div>
            <div className="bg-white/90 rounded-lg p-2 border border-[#E9A23B]/50">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#B26A0A]">
                Business Objective
              </div>
              <div className="text-[12.5px] font-bold text-[#142B4A] leading-tight mt-0.5">
                Generate wholesale enquiries & strengthen digital presence.
              </div>
            </div>
          </div>

          <div className="bg-white/90 rounded-lg px-2.5 py-1.5 border border-[#D66D40]/35">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#D66D40]">
              Value Proposition:{' '}
            </span>
            <span className="text-[12.5px] font-semibold text-[#142B4A]">
              Practical hardware solutions, clear product info & convenient
              wholesale quotation access.
            </span>
          </div>

          <div className="text-[11.5px] font-semibold text-[#142B4A] pt-1 border-t border-[#142B4A]/15">
            Team: {TEAM_MEMBERS.join(' · ')}
          </div>
        </div>
      </AnchoredPanel>

      <AnchoredPanel anchorId="s1-conveyor" className="w-[415px]">
        <div className="bg-[#FAF7EF]/94 border-2 border-[#D66D40] rounded-2xl p-3.5 shadow-lg space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#D66D40]">
                Product Portfolio
              </div>
              <div className="font-serif text-[16.5px] font-bold text-[#142B4A]">
                {current.name}
              </div>
            </div>
            {onZoomImage && (
              <button
                type="button"
                onClick={() =>
                  onZoomImage(
                    current.image,
                    `${current.name} — ${current.application}`
                  )
                }
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#142B4A] text-white hover:bg-[#007F73] text-[12.5px] font-bold transition-colors shrink-0"
              >
                <ZoomIn className="w-3.5 h-3.5" /> Inspect
              </button>
            )}
          </div>

          <p className="text-[13.5px] font-semibold text-[#202124] leading-snug">
            {current.application}
          </p>

          <div className="grid grid-cols-5 gap-1.5">
            {PRODUCTS.map((item, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`rounded-lg p-1 flex flex-col items-center gap-1 border-2 transition-all ${
                    selected
                      ? 'bg-white border-[#D66D40] shadow-sm'
                      : 'bg-white/75 border-[#142B4A]/15 hover:border-[#007F73]'
                  }`}
                >
                  <div className="w-10 h-10 rounded bg-[#FAF7EF] p-0.5 flex items-center justify-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <span className="text-[10.5px] font-bold text-[#142B4A] leading-tight text-center line-clamp-2">
                    {item.name.replace('Plastic ', '').replace('Adjustable ', '')}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </AnchoredPanel>
    </>
  );
};

/* ============================================================================
   SLIDE 2 — Target Audience & Ideal Customer Profile
============================================================================ */
export const Slide2AudienceICP: React.FC = () => {
  const needs = [
    'Bulk order pricing',
    'Product availability',
    'Reliable supply',
    'Consistent specs',
    'Resale opportunities',
  ];

  return (
    <>
      <AnchoredPanel anchorId="s2-icp" className="w-[420px]">
        <div className="bg-[#FAF7EF]/95 border-2 border-[#007F73] rounded-2xl p-3.5 shadow-lg space-y-2">
          <div className="text-[12px] font-bold uppercase tracking-wider text-[#007F73]">
            Ideal Customer Profile (ICP)
          </div>
          <p className="font-serif text-[15.5px] font-bold text-[#142B4A] leading-snug">
            Small and medium-sized hardware or furniture businesses that regularly
            purchase fittings. Decision maker: owner or purchasing manager.
          </p>

          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {needs.map((n) => (
              <div
                key={n}
                className="bg-white rounded-lg px-2 py-1 border border-[#007F73]/30 flex items-center gap-1 text-[12.5px] font-bold text-[#142B4A]"
              >
                <Check className="w-3.5 h-3.5 text-[#007F73] shrink-0" />
                <span>{n}</span>
              </div>
            ))}
          </div>

          <div className="bg-[#142B4A] text-white rounded-lg px-3 py-1.5 text-[11.5px] font-bold leading-snug">
            <span className="text-[#E9A23B] uppercase tracking-wider mr-1.5">
              Journey:
            </span>
            Discovery → Product Evaluation → Quotation → Purchase → Repeat Order
          </div>
        </div>
      </AnchoredPanel>

      <AnchoredPanel anchorId="s2-segments" className="w-[445px]">
        <div className="bg-[#FAF7EF]/95 border-2 border-[#D66D40] rounded-2xl p-3.5 shadow-lg">
          <div className="flex items-baseline justify-between pb-1.5 mb-1 border-b-2 border-[#142B4A]">
            <h2 className="font-serif text-[16.5px] font-bold text-[#142B4A]">
              Primary & Secondary Target Audience
            </h2>
            <span className="text-[11.5px] font-bold text-[#D66D40]">
              B2B Buyers
            </span>
          </div>

          <div className="divide-y divide-[#142B4A]/15">
            {BUYER_SEGMENTS.map((seg) => (
              <div
                key={seg.segment}
                className="py-1.5 grid grid-cols-[155px_1fr_72px] items-center gap-2"
              >
                <span className="text-[13px] font-bold text-[#142B4A] leading-tight">
                  {seg.segment}
                </span>
                <span className="text-[12.5px] font-medium text-[#202124] leading-tight">
                  {seg.need}
                </span>
                <span
                  className={`text-right font-bold text-[12px] ${
                    seg.priority === 'Secondary'
                      ? 'text-[#D66D40]'
                      : 'text-[#007F73]'
                  }`}
                >
                  {seg.priority}
                </span>
              </div>
            ))}
          </div>
        </div>
      </AnchoredPanel>
    </>
  );
};

/* ============================================================================
   SLIDE 3 — Competitor Analysis
============================================================================ */
export const Slide3CompetitorAnalysis: React.FC = () => {
  return (
    <>
      <AnchoredPanel anchorId="s3-matrix" className="w-[635px]">
        <div className="bg-[#FAF7EF]/95 border-2 border-[#142B4A] rounded-2xl p-3.5 shadow-lg space-y-2">
          <div className="grid grid-cols-[175px_190px_1fr] gap-2.5 pb-1.5 border-b-2 border-[#007F73] text-[12px] font-bold uppercase tracking-wider text-[#142B4A]">
            <span>Competitor</span>
            <span>Comparison Focus</span>
            <span>Key Learning</span>
          </div>

          <div className="divide-y divide-[#142B4A]/15">
            {COMPETITORS.map((comp) => (
              <div
                key={comp.name}
                className="grid grid-cols-[175px_190px_1fr] gap-2.5 py-1.5 items-center"
              >
                <div>
                  <div className="font-serif font-bold text-[14px] text-[#142B4A] leading-tight">
                    {comp.name}
                  </div>
                  <div className="text-[11px] text-[#007F73] font-bold">
                    {comp.role}
                  </div>
                </div>
                <div className="text-[13px] font-medium text-[#202124] leading-tight">
                  {comp.focus}
                </div>
                <div className="text-[13px] font-bold text-[#142B4A] leading-tight">
                  {comp.learning}
                </div>
              </div>
            ))}
          </div>

          <div className="text-[11.5px] font-semibold text-[#202124] pt-1 border-t border-[#142B4A]/15">
            Comparison dimensions: product range, communication, catalogue
            organisation & quotation accessibility.
          </div>
        </div>
      </AnchoredPanel>

      <AnchoredPanel anchorId="s3-positioning" className="w-[410px]">
        <div className="bg-[#FAF7EF]/95 border-2 border-[#E9A23B] rounded-2xl p-4 shadow-lg space-y-2.5">
          <div>
            <div className="text-[12px] font-bold uppercase tracking-wider text-[#007F73] mb-1">
              Proposed Positioning
            </div>
            <p className="font-serif text-[16px] font-bold text-[#142B4A] leading-snug">
              A focused wholesale supplier of practical plastic hardware and
              furniture fittings with clear product information and convenient
              quotation support.
            </p>
          </div>

          <div className="bg-white rounded-xl px-3 py-2 border border-[#D66D40]/45">
            <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#D66D40]">
              Evidence Boundary
            </div>
            <p className="text-[12.5px] font-semibold text-[#202124] leading-snug mt-0.5">
              These companies represent candidate competitors and industry
              benchmarks—no competitor prices, market shares, or rankings are
              invented.
            </p>
          </div>
        </div>
      </AnchoredPanel>
    </>
  );
};

/* ============================================================================
   SLIDE 4 — Growth Marketing Audit
============================================================================ */
export const Slide4GrowthAudit: React.FC<SlideProps> = ({ onZoomImage }) => {
  const [selectedIdx, setSelectedIdx] = useState(2);
  const [evidenceTab, setEvidenceTab] = useState<'website' | 'facebook'>('website');
  const activeAudit = AUDIT_AREAS[selectedIdx];

  return (
    <>
      <AnchoredPanel anchorId="s4-audit-panel" className="w-[435px]">
        <div className="bg-[#FAF7EF]/95 border-2 border-[#007F73] rounded-2xl p-3.5 shadow-lg space-y-2">
          <div className="flex items-baseline justify-between">
            <span className="text-[12px] font-bold uppercase tracking-wider text-[#007F73]">
              Six Audit Areas
            </span>
            <span className="text-[11.5px] font-bold text-[#D66D40]">
              No invented scores or rankings
            </span>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            {AUDIT_AREAS.map((item, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`text-left px-2.5 py-1.5 rounded-lg text-[12px] font-bold transition-colors border ${
                    active
                      ? 'bg-[#007F73] text-white border-[#007F73]'
                      : 'bg-white text-[#142B4A] border-[#142B4A]/20 hover:border-[#007F73]'
                  }`}
                >
                  {idx + 1}. {item.area}
                </button>
              );
            })}
          </div>

          <div className="bg-white rounded-xl p-2.5 border border-[#E9A23B] space-y-1">
            <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#D66D40]">
              {activeAudit.num} · {activeAudit.area}
            </div>
            <ul className="space-y-1">
              {activeAudit.bullets.map((b) => (
                <li
                  key={b}
                  className="text-[12.5px] font-semibold text-[#142B4A] leading-snug flex items-start gap-1.5"
                >
                  <span className="text-[#007F73] font-bold">•</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </AnchoredPanel>

      <AnchoredPanel anchorId="s4-evidence" className="w-[395px]">
        <div className="bg-[#FAF7EF]/95 border-2 border-[#E9A23B] rounded-2xl p-3.5 shadow-lg space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1 p-0.5 bg-[#142B4A]/10 rounded-lg">
              <button
                type="button"
                onClick={() => setEvidenceTab('website')}
                className={`px-2.5 py-1 text-[12.5px] font-bold rounded-md transition-colors ${
                  evidenceTab === 'website'
                    ? 'bg-[#142B4A] text-white'
                    : 'text-[#142B4A]'
                }`}
              >
                Website
              </button>
              <button
                type="button"
                onClick={() => setEvidenceTab('facebook')}
                className={`px-2.5 py-1 text-[12.5px] font-bold rounded-md transition-colors ${
                  evidenceTab === 'facebook'
                    ? 'bg-[#142B4A] text-white'
                    : 'text-[#142B4A]'
                }`}
              >
                Facebook Page
              </button>
            </div>

            {onZoomImage && (
              <button
                type="button"
                onClick={() =>
                  onZoomImage(
                    evidenceTab === 'website'
                      ? ASSETS.screenshots.website
                      : ASSETS.screenshots.facebook,
                    evidenceTab === 'website'
                      ? 'Actual Aggarwal Trading Website Screenshot'
                      : 'Actual Aggarwal Trading Facebook Page Screenshot'
                  )
                }
                className="inline-flex items-center gap-1 text-[13px] font-bold text-[#D66D40] hover:text-[#142B4A]"
              >
                <ZoomIn className="w-4 h-4" /> Zoom
              </button>
            )}
          </div>

          <div className="bg-white rounded-lg border border-[#142B4A]/15 h-[142px] flex items-center justify-center p-1.5 overflow-hidden">
            <img
              src={
                evidenceTab === 'website'
                  ? ASSETS.screenshots.website
                  : ASSETS.screenshots.facebook
              }
              alt="Aggarwal Trading digital screenshot"
              referrerPolicy="no-referrer"
              className="max-w-full max-h-full object-contain rounded"
            />
          </div>

          <p className="text-[12.5px] font-semibold text-[#202124] leading-snug">
            Website includes product info, contact details & <em>Get a Quote</em>{' '}
            CTA; mobile usability & form completion require testing.
          </p>
        </div>
      </AnchoredPanel>
    </>
  );
};

/* ============================================================================
   SLIDE 5 — Three Major Growth Problems (3 Anchored Bay Displays)
============================================================================ */
export const Slide5GrowthProblems: React.FC = () => {
  const problems = [
    {
      anchorId: 's5-visibility',
      title: 'Problem 1: Digital Visibility',
      icon: Search,
      border: 'border-[#C44536]',
      accent: 'text-[#C44536]',
      statement:
        'Organic search performance and discovery baseline have not been established.',
      detail:
        'Impact: Potential wholesale buyers may struggle to discover products online.',
    },
    {
      anchorId: 's5-qualification',
      title: 'Problem 2: Lead Qualification',
      icon: Filter,
      border: 'border-[#D66D40]',
      accent: 'text-[#D66D40]',
      statement:
        'Meta Ads generated four form leads, but their commercial relevance requires evaluation.',
      detail:
        'Impact: Form submissions do not necessarily represent qualified business opportunities.',
    },
    {
      anchorId: 's5-retention',
      title: 'Problem 3: Customer Retention',
      icon: RefreshCw,
      border: 'border-[#142B4A]',
      accent: 'text-[#007F73]',
      statement:
        'Repeat-order behaviour and customer retention have not been measured.',
      detail:
        'Impact: Repeat-purchase opportunities cannot be evaluated without customer & order records.',
    },
  ];

  return (
    <>
      {problems.map((p) => {
        const Icon = p.icon;
        return (
          <AnchoredPanel key={p.anchorId} anchorId={p.anchorId} className="w-[355px]">
            <div
              className={`bg-[#FAF7EF]/96 border-2 ${p.border} rounded-2xl p-3.5 shadow-lg`}
            >
              <div className="flex items-center gap-2 pb-1.5 mb-1.5 border-b border-[#142B4A]/15">
                <Icon className={`w-4 h-4 ${p.accent} shrink-0`} />
                <h2 className="font-serif text-[17px] font-bold text-[#142B4A] leading-tight">
                  {p.title}
                </h2>
              </div>
              <p className="text-[13.5px] font-bold text-[#142B4A] leading-snug">
                {p.statement}
              </p>
              <p className="text-[12.5px] font-semibold text-[#202124] leading-snug mt-1">
                {p.detail}
              </p>
            </div>
          </AnchoredPanel>
        );
      })}
    </>
  );
};

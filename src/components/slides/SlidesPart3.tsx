import React from 'react';
import { CheckCircle2, FlaskConical } from 'lucide-react';
import {
  ASSETS,
  EXPECTED_IMPACTS,
  FACTORY_STAGES,
  PROPOSED_EXPERIMENTS,
} from '../../data/presentationData';
import { AnchoredPanel } from '../SlideShell';

/* ============================================================================
   SLIDE 11 — Proposed Growth Experiments
============================================================================ */
export const Slide11GrowthExperiments: React.FC = () => {
  return (
    <>
      <AnchoredPanel anchorId="s11-left" className="w-[435px]">
        <div className="bg-[#FAF7EF]/95 border-2 border-[#007F73] rounded-2xl p-3.5 shadow-lg space-y-2">
          <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#007F73]">
            Proposed Experiments (Not Executed) · Content & Message
          </div>

          {PROPOSED_EXPERIMENTS.slice(0, 2).map((exp) => (
            <div
              key={exp.num}
              className="bg-white rounded-xl p-2.5 border border-[#142B4A]/20 space-y-0.5"
            >
              <div className="flex items-center gap-2">
                <FlaskConical className="w-4 h-4 text-[#007F73] shrink-0" />
                <h2 className="font-serif text-[14.5px] font-bold text-[#142B4A] leading-tight">
                  {exp.title}
                </h2>
              </div>
              <p className="text-[12.5px] font-medium text-[#202124] leading-snug">
                <strong className="text-[#142B4A]">Comparison:</strong>{' '}
                {exp.comparison}
              </p>
              <p className="text-[12px] font-medium text-[#202124] leading-snug">
                <strong className="text-[#142B4A]">Hypothesis:</strong>{' '}
                {exp.hypothesis}
              </p>
              <p className="text-[12.5px] font-bold text-[#007F73]">
                Success Metric: {exp.measure}
              </p>
            </div>
          ))}
        </div>
      </AnchoredPanel>

      <AnchoredPanel anchorId="s11-right" className="w-[435px]">
        <div className="bg-[#FAF7EF]/95 border-2 border-[#E9A23B] rounded-2xl p-3.5 shadow-lg space-y-2">
          <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#B26A0A]">
            Proposed Experiments (Not Executed) · Form & Follow-Up
          </div>

          {PROPOSED_EXPERIMENTS.slice(2, 4).map((exp) => (
            <div
              key={exp.num}
              className="bg-white rounded-xl p-2.5 border border-[#142B4A]/20 space-y-0.5"
            >
              <div className="flex items-center gap-2">
                <FlaskConical className="w-4 h-4 text-[#D66D40] shrink-0" />
                <h2 className="font-serif text-[14.5px] font-bold text-[#142B4A] leading-tight">
                  {exp.title}
                </h2>
              </div>
              <p className="text-[12.5px] font-medium text-[#202124] leading-snug">
                <strong className="text-[#142B4A]">Comparison:</strong>{' '}
                {exp.comparison}
              </p>
              <p className="text-[12px] font-medium text-[#202124] leading-snug">
                <strong className="text-[#142B4A]">Hypothesis:</strong>{' '}
                {exp.hypothesis}
              </p>
              <p className="text-[12.5px] font-bold text-[#D66D40]">
                Success Metric: {exp.measure}
              </p>
            </div>
          ))}

          <div className="text-[12px] font-bold text-[#142B4A] bg-[#E9A23B]/20 rounded-lg px-3 py-1.5">
            Rule: Change one major variable at a time and evaluate against an
            established baseline.
          </div>
        </div>
      </AnchoredPanel>
    </>
  );
};

/* ============================================================================
   SLIDE 12 — 90-Day Growth Plan: Growth Factory (3 Zone-Anchored Displays)
============================================================================ */
export const Slide12GrowthFactory: React.FC = () => {
  const styles = [
    {
      anchorId: 's12-phase1',
      border: 'border-[#007F73]',
      headBg: 'bg-[#007F73] text-white',
      iconColor: 'text-[#007F73]',
      outputColor: 'text-[#007F73]',
    },
    {
      anchorId: 's12-phase2',
      border: 'border-[#E9A23B]',
      headBg: 'bg-[#E9A23B] text-[#142B4A]',
      iconColor: 'text-[#B26A0A]',
      outputColor: 'text-[#B26A0A]',
    },
    {
      anchorId: 's12-phase3',
      border: 'border-[#D66D40]',
      headBg: 'bg-[#D66D40] text-white',
      iconColor: 'text-[#D66D40]',
      outputColor: 'text-[#D66D40]',
    },
  ];

  return (
    <>
      {FACTORY_STAGES.map((stage, idx) => {
        const st = styles[idx];
        return (
          <AnchoredPanel key={stage.days} anchorId={st.anchorId} className="w-[368px]">
            <div
              className={`bg-[#FAF7EF]/96 border-2 ${st.border} rounded-2xl overflow-hidden shadow-lg`}
            >
              <div className={`${st.headBg} px-3.5 py-1.5 flex items-center justify-between`}>
                <span className="font-mono text-[12.5px] font-bold">
                  {stage.days}
                </span>
                <h2 className="font-serif text-[16px] font-bold leading-none">
                  {stage.title}
                </h2>
              </div>

              <div className="p-2.5 space-y-1.5">
                <ul className="space-y-1">
                  {stage.tasks.map((t) => (
                    <li
                      key={t}
                      className="flex items-start gap-1.5 text-[12.5px] font-bold text-[#202124] leading-tight"
                    >
                      <CheckCircle2
                        className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${st.iconColor}`}
                      />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>

                <div className="bg-white rounded-lg px-2.5 py-1 border border-[#142B4A]/15 text-[11.5px] leading-tight font-semibold text-[#142B4A]">
                  <span className={`font-bold ${st.outputColor}`}>
                    Expected Output:{' '}
                  </span>
                  {stage.output}
                </div>
              </div>
            </div>
          </AnchoredPanel>
        );
      })}
    </>
  );
};

/* ============================================================================
   SLIDE 13 — Expected Business Impact (Final Slide)
============================================================================ */
export const Slide13ExpectedImpact: React.FC = () => {
  const operationalTargets = [
    'Establish an organic search visibility baseline.',
    'Record 100% of received enquiries.',
    'Capture buyer type & relevant product requirements.',
    'Track quotation progression.',
    'Establish repeat-order measurement.',
  ];

  return (
    <>
      <AnchoredPanel anchorId="s13-improvements" className="w-[490px]">
        <div className="bg-[#FAF7EF]/95 border-2 border-[#007F73] rounded-2xl p-3.5 shadow-lg space-y-1.5">
          <div className="flex items-baseline justify-between pb-1 border-b-2 border-[#007F73]">
            <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#007F73]">
              Proposed Outcomes Across Six Growth Areas
            </span>
            <span className="text-[11px] font-bold text-[#D66D40]">
              Proposed vs Actual
            </span>
          </div>

          <div className="grid grid-cols-[125px_1fr_1fr] gap-2 pb-1 border-b border-[#142B4A]/20 text-[11px] font-bold uppercase tracking-wider text-[#142B4A]">
            <span>Growth Area</span>
            <span>Proposed Outcome</span>
            <span>Measurement</span>
          </div>

          <div className="divide-y divide-[#142B4A]/15">
            {EXPECTED_IMPACTS.map((row) => (
              <div
                key={row.area}
                className="py-1 grid grid-cols-[125px_1fr_1fr] gap-2 items-center text-[12px] leading-tight"
              >
                <span className="font-bold text-[#142B4A]">{row.area}</span>
                <span className="font-semibold text-[#202124]">{row.outcome}</span>
                <span className="font-semibold text-[#007F73]">{row.measurement}</span>
              </div>
            ))}
          </div>
        </div>
      </AnchoredPanel>

      <AnchoredPanel anchorId="s13-discipline" className="w-[435px]">
        <div className="bg-[#FAF7EF]/95 border-2 border-[#D66D40] rounded-2xl p-3.5 shadow-lg space-y-2">
          <div>
            <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#D66D40] mb-1">
              Proposed Operational Targets (Distinct from Actuals)
            </div>
            <ul className="space-y-0.5">
              {operationalTargets.map((t) => (
                <li
                  key={t}
                  className="flex items-start gap-1.5 text-[12px] font-bold text-[#142B4A] leading-snug"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#007F73] shrink-0 mt-0.5" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#007F73] text-white rounded-xl p-2.5 space-y-1">
            <p className="font-serif text-[13px] font-bold leading-snug">
              Aggarwal Trading can connect its traditional manufacturing
              capabilities with digital discovery, measurable customer enquiries
              and stronger business relationships.
            </p>
            <div className="flex items-center justify-between pt-1 border-t border-white/20">
              <span className="text-[12.5px] font-bold text-[#E9A23B]">
                Aggarwal Trading – Where Trust Begins
              </span>
              <img
                src={ASSETS.logoTransparent}
                alt="Aggarwal Trading – Where Trust Begins"
                referrerPolicy="no-referrer"
                className="h-7 w-auto object-contain bg-white/95 rounded px-1.5 py-0.5"
              />
            </div>
          </div>
        </div>
      </AnchoredPanel>
    </>
  );
};

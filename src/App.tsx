import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Grid,
  Maximize2,
  Minimize2,
  X,
} from 'lucide-react';
import { SlideShell } from './components/SlideShell';
import {
  Slide1BrandIntro,
  Slide2AudienceICP,
  Slide3CompetitorAnalysis,
  Slide4GrowthAudit,
  Slide5GrowthProblems,
} from './components/slides/SlidesPart1';
import {
  Slide6GrowthStrategy,
  Slide7MetaStrategy,
  Slide8LiveExecution,
  Slide9PerformanceResults,
  Slide10CampaignLearnings,
} from './components/slides/SlidesPart2';
import {
  Slide11GrowthExperiments,
  Slide12GrowthFactory,
  Slide13ExpectedImpact,
} from './components/slides/SlidesPart3';
import { SLIDES } from './data/presentationData';
import { exportPresentationPptx } from './utils/exportPptx';

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showOverview, setShowOverview] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [zoomAsset, setZoomAsset] = useState<{
    src: string;
    caption: string;
  } | null>(null);

  const stageWrapRef = useRef<HTMLDivElement>(null);
  const appRootRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  const recalcScale = useCallback(() => {
    const el = stageWrapRef.current;
    if (!el) return;
    const { width, height } = el.getBoundingClientRect();
    const s = Math.min(width / 1280, height / 720);
    setScale(Math.max(0.2, s));
  }, []);

  useEffect(() => {
    recalcScale();
    const ro = new ResizeObserver(recalcScale);
    if (stageWrapRef.current) ro.observe(stageWrapRef.current);
    window.addEventListener('resize', recalcScale);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', recalcScale);
    };
  }, [recalcScale]);

  const goNext = useCallback(() => {
    setCurrentSlide((prev) => Math.min(SLIDES.length - 1, prev + 1));
  }, []);

  const goPrev = useCallback(() => {
    setCurrentSlide((prev) => Math.max(0, prev - 1));
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement && appRootRef.current) {
        await appRootRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      setIsFullscreen((prev) => !prev);
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
      setTimeout(recalcScale, 60);
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, [recalcScale]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (zoomAsset) {
        if (e.key === 'Escape') setZoomAsset(null);
        return;
      }
      if (showOverview) {
        if (e.key === 'Escape') setShowOverview(false);
        return;
      }
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      } else if (e.key.toLowerCase() === 'g') {
        setShowOverview((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goNext, goPrev, toggleFullscreen, zoomAsset, showOverview]);

  const handleExport = async () => {
    setIsExporting(true);
    try {
      await exportPresentationPptx();
    } finally {
      setIsExporting(false);
    }
  };

  const openZoom = (src: string, caption: string) => {
    setZoomAsset({ src, caption });
  };

  const renderActiveSlide = () => {
    switch (currentSlide + 1) {
      case 1:
        return <Slide1BrandIntro onZoomImage={openZoom} />;
      case 2:
        return <Slide2AudienceICP />;
      case 3:
        return <Slide3CompetitorAnalysis />;
      case 4:
        return <Slide4GrowthAudit onZoomImage={openZoom} />;
      case 5:
        return <Slide5GrowthProblems />;
      case 6:
        return <Slide6GrowthStrategy />;
      case 7:
        return <Slide7MetaStrategy onZoomImage={openZoom} />;
      case 8:
        return <Slide8LiveExecution onZoomImage={openZoom} />;
      case 9:
        return <Slide9PerformanceResults />;
      case 10:
        return <Slide10CampaignLearnings />;
      case 11:
        return <Slide11GrowthExperiments />;
      case 12:
        return <Slide12GrowthFactory />;
      case 13:
        return <Slide13ExpectedImpact />;
      default:
        return <Slide1BrandIntro onZoomImage={openZoom} />;
    }
  };

  const activeMeta = SLIDES[currentSlide];

  return (
    <div
      ref={appRootRef}
      className="h-screen w-screen bg-[#EDE5D4] text-[#202124] flex flex-col overflow-hidden"
    >
      {/* Clean 3-Zone Editorial Navigation Top Bar */}
      <header className="h-14 shrink-0 px-6 border-b border-[#142B4A]/15 bg-[#FAF7EF] flex items-center justify-between gap-8">
        <div className="font-serif text-base font-bold tracking-tight text-[#142B4A] whitespace-nowrap shrink-0">
          Aggarwal Trading
        </div>

        <nav className="hidden md:flex items-center gap-6 text-xs font-bold text-[#142B4A]">
          <button
            type="button"
            onClick={() => setCurrentSlide(0)}
            className="hover:text-[#007F73] transition-colors whitespace-nowrap shrink-0"
          >
            Factory Floor
          </button>
          <button
            type="button"
            onClick={() => setCurrentSlide(3)}
            className="hover:text-[#007F73] transition-colors whitespace-nowrap shrink-0"
          >
            Digital Entry
          </button>
          <button
            type="button"
            onClick={() => setCurrentSlide(6)}
            className="hover:text-[#007F73] transition-colors whitespace-nowrap shrink-0"
          >
            Meta Ads
          </button>
          <button
            type="button"
            onClick={() => setCurrentSlide(8)}
            className="hover:text-[#007F73] transition-colors whitespace-nowrap shrink-0"
          >
            KPI Results
          </button>
          <button
            type="button"
            onClick={() => setCurrentSlide(11)}
            className="hover:text-[#007F73] transition-colors whitespace-nowrap shrink-0"
          >
            Growth Factory
          </button>
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowOverview(true)}
            className="px-3 py-1.5 text-xs font-semibold text-[#142B4A] hover:bg-[#EDE5D4]/70 bg-[#FAF7EF] border border-[#142B4A]/20 rounded-lg inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            <Grid className="w-3.5 h-3.5" />
            <span>All Slides</span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="px-3 py-1.5 text-xs font-semibold text-[#142B4A] hover:bg-[#EDE5D4]/70 bg-[#FAF7EF] border border-[#142B4A]/20 rounded-lg inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="w-3.5 h-3.5" />
                <span>Exit</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Present</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleExport}
            disabled={isExporting}
            className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#007F73] hover:bg-[#00665D] disabled:opacity-60 rounded-lg inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isExporting ? 'Exporting...' : 'Export PPTX'}</span>
          </button>
        </div>
      </header>

      {/* Main 16:9 Scaled Stage */}
      <div
        ref={stageWrapRef}
        className="flex-1 min-h-0 w-full flex items-center justify-center p-3 md:p-5 relative"
      >
        <div
          style={{
            width: 1280,
            height: 720,
            transform: `scale(${scale})`,
            transformOrigin: 'center center',
          }}
          className="shrink-0 rounded-xl overflow-hidden shadow-xl shadow-[#142B4A]/15 border border-[#142B4A]/20"
        >
          <SlideShell
            slideNumber={activeMeta.id}
            title={activeMeta.title}
            layout={activeMeta.layout}
            showLogoInHeader={activeMeta.id !== 1 && activeMeta.id !== 13}
          >
            {renderActiveSlide()}
          </SlideShell>
        </div>
      </div>

      {/* Bottom Compact Presentation Controls */}
      <div className="h-14 shrink-0 px-6 border-t border-[#142B4A]/15 bg-[#FAF7EF] flex items-center justify-between gap-6">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono text-xs font-bold text-[#D66D40] tabular-nums shrink-0">
            {String(activeMeta.id).padStart(2, '0')} / 13
          </span>
          <span className="font-serif text-sm font-bold text-[#142B4A] truncate">
            {activeMeta.shortTitle}
          </span>
          <span className="hidden sm:inline text-xs font-semibold text-[#202124]">
            · {activeMeta.act}
          </span>
        </div>

        <div className="hidden lg:flex items-center gap-1.5">
          {SLIDES.map((s, idx) => {
            const active = idx === currentSlide;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                title={`Slide ${s.id}: ${s.shortTitle}`}
                className={`h-2 rounded-full transition-all ${
                  active
                    ? 'w-7 bg-[#007F73]'
                    : 'w-2 bg-[#142B4A]/20 hover:bg-[#142B4A]/50'
                }`}
              />
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={goPrev}
            disabled={currentSlide === 0}
            className="px-3 py-1.5 text-xs font-semibold text-[#142B4A] bg-[#FAF7EF] hover:bg-[#EDE5D4]/70 disabled:opacity-35 border border-[#142B4A]/20 rounded-lg inline-flex items-center gap-1 transition-colors whitespace-nowrap"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Prev</span>
          </button>
          <button
            type="button"
            onClick={goNext}
            disabled={currentSlide === SLIDES.length - 1}
            className="px-3 py-1.5 text-xs font-semibold text-white bg-[#142B4A] hover:bg-[#1E3D66] disabled:opacity-35 rounded-lg inline-flex items-center gap-1 transition-colors whitespace-nowrap"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Slide Grid Overview */}
      {showOverview && (
        <div className="fixed inset-0 z-50 bg-[#FAF7EF]/98 backdrop-blur-sm p-6 md:p-10 flex flex-col overflow-y-auto">
          <div className="flex items-center justify-between mb-6 max-w-6xl mx-auto w-full border-b border-[#142B4A]/15 pb-4">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#142B4A]">
                From Factory Floor to Digital Growth · 13 Slides
              </h2>
              <p className="text-xs text-[#202124]/75 mt-0.5">
                Click any slide to jump · Press Esc to close
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowOverview(false)}
              className="p-2 rounded-lg bg-[#EDE5D4] hover:bg-[#E0D5C0] text-[#142B4A]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 max-w-6xl mx-auto w-full">
            {SLIDES.map((s, idx) => {
              const isCurrent = idx === currentSlide;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setCurrentSlide(idx);
                    setShowOverview(false);
                  }}
                  className={`text-left rounded-xl p-4 border-2 transition-all flex flex-col justify-between min-h-[116px] ${
                    isCurrent
                      ? 'bg-[#142B4A] text-white border-[#142B4A] shadow-md'
                      : 'bg-white text-[#202124] border-[#142B4A]/15 hover:border-[#007F73]'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span
                      className={`font-bold ${
                        isCurrent ? 'text-[#E9A23B]' : 'text-[#007F73]'
                      }`}
                    >
                      Slide {String(s.id).padStart(2, '0')}
                    </span>
                    <span className={isCurrent ? 'text-white/75' : 'text-[#202124]/60'}>
                      {s.act}
                    </span>
                  </div>
                  <div className="font-serif text-sm font-bold leading-snug mt-2">
                    {s.shortTitle}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Fullscreen Screenshot Inspection Modal */}
      {zoomAsset && (
        <div
          className="fixed inset-0 z-50 bg-[#142B4A]/85 backdrop-blur-xs p-6 flex flex-col items-center justify-center"
          onClick={() => setZoomAsset(null)}
        >
          <div
            className="max-w-5xl w-full bg-[#FAF7EF] border border-[#142B4A]/20 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3 border-b border-[#142B4A]/15 flex items-center justify-between">
              <span className="font-serif text-sm font-bold text-[#142B4A]">
                {zoomAsset.caption}
              </span>
              <button
                type="button"
                onClick={() => setZoomAsset(null)}
                className="p-1.5 rounded-lg bg-[#EDE5D4] hover:bg-[#E0D5C0] text-[#142B4A]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-white p-4 flex items-center justify-center max-h-[80vh]">
              <img
                src={zoomAsset.src}
                alt={zoomAsset.caption}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[72vh] object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

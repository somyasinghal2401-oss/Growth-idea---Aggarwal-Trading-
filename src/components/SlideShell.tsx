import React, { createContext, useCallback, useContext, useRef } from 'react';
import { ASSETS } from '../data/presentationData';
import { ThreeStageCanvas } from './ThreeStageCanvas';

export type SlideLayoutMode = 'visual-left' | 'visual-right' | 'panoramic';

interface AnchorContextValue {
  registerPanel: (id: string, el: HTMLDivElement | null) => void;
}

const AnchorRegistryContext = createContext<AnchorContextValue | null>(null);

interface AnchoredPanelProps {
  anchorId: string;
  className?: string;
  children: React.ReactNode;
}

export const AnchoredPanel: React.FC<AnchoredPanelProps> = ({
  anchorId,
  className = '',
  children,
}) => {
  const ctx = useContext(AnchorRegistryContext);
  const setRef = useCallback(
    (el: HTMLDivElement | null) => {
      ctx?.registerPanel(anchorId, el);
    },
    [ctx, anchorId]
  );

  return (
    <div
      ref={setRef}
      style={{ top: 0, left: 0 }}
      className={`absolute pointer-events-auto will-change-transform ${className}`}
    >
      {children}
    </div>
  );
};

interface SlideShellProps {
  slideNumber: number;
  title: string;
  layout?: SlideLayoutMode;
  showLogoInHeader?: boolean;
  illustrativeModelNote?: boolean;
  children: React.ReactNode;
}

export const SlideShell: React.FC<SlideShellProps> = ({
  slideNumber,
  title,
  showLogoInHeader = true,
  illustrativeModelNote = true,
  children,
}) => {
  const panelMapRef = useRef<Record<string, HTMLDivElement | null>>({});
  const svgLayerRef = useRef<SVGSVGElement | null>(null);

  const registerPanel = useCallback((id: string, el: HTMLDivElement | null) => {
    if (el) {
      panelMapRef.current[id] = el;
    } else {
      delete panelMapRef.current[id];
    }
  }, []);

  return (
    <AnchorRegistryContext.Provider value={{ registerPanel }}>
      <div className="relative w-full h-full bg-[#FAF7EF] text-[#202124] overflow-hidden select-none">
        {/* Full-Canvas Interactive 3D Environment */}
        <div className="absolute inset-0 w-full h-full">
          <ThreeStageCanvas
            slideNumber={slideNumber}
            panelMapRef={panelMapRef}
            svgLayerRef={svgLayerRef}
          />
        </div>

        {/* Screen-Space Leader Lines Linking Floating Displays to 3D Objects */}
        <svg
          ref={svgLayerRef}
          viewBox="0 0 1280 720"
          className="absolute inset-0 w-full h-full pointer-events-none z-10"
        />

        {/* Integrated Top Slide Title & Subtle Brand Identity */}
        <div className="absolute top-4 left-6 right-6 flex items-center justify-between gap-6 pointer-events-none z-20">
          <div className="bg-[#FAF7EF]/94 border border-[#142B4A]/20 rounded-xl px-5 py-2 shadow-sm flex items-center gap-3">
            <span className="w-2.5 h-6 rounded-sm bg-[#007F73] shrink-0" />
            <h1 className="font-serif text-[27px] leading-tight font-bold text-[#142B4A]">
              {title}
            </h1>
          </div>

          {showLogoInHeader && (
            <div className="bg-[#FAF7EF]/94 border border-[#142B4A]/20 rounded-xl px-3.5 py-1.5 shadow-sm shrink-0">
              <img
                src={ASSETS.logoTransparent}
                alt="Aggarwal Trading – Where Trust Begins"
                referrerPolicy="no-referrer"
                className="h-9 w-auto object-contain"
              />
            </div>
          )}
        </div>

        {/* Screen-Space Floating Digital Displays & Anchored Callouts */}
        <div
          key={slideNumber}
          className="absolute inset-0 w-full h-full pointer-events-none z-20 animate-editorial-reveal"
        >
          {children}
        </div>

        {illustrativeModelNote && (
          <div className="absolute bottom-3 right-4 z-20 pointer-events-none text-[12px] font-semibold text-[#142B4A] bg-[#FAF7EF]/92 px-3 py-1 rounded-lg border border-[#142B4A]/15">
            Illustrative 3D model · Live animation
          </div>
        )}
      </div>
    </AnchorRegistryContext.Provider>
  );
};

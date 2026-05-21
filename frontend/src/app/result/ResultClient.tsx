'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAnalysis } from '@/hooks/useAnalysis';
import { DialogueLine, KeyExpression, SituationType } from '@/types/analysis';
import MapVisualizer from '@/components/MapVisualizer/MapVisualizer';

const SITUATION_META: Record<SituationType, { ko: string; colorClass: string; isAlert: boolean }> = {
  landing:  { ko: '착륙',      colorClass: 'text-secondary',         isAlert: false },
  takeoff:  { ko: '이륙',      colorClass: 'text-tertiary',          isAlert: false },
  emergency:{ ko: '긴급 상황', colorClass: 'text-error',             isAlert: true  },
  taxi:     { ko: '지상 이동', colorClass: 'text-primary',           isAlert: false },
  pushback: { ko: '후진',      colorClass: 'text-primary',           isAlert: false },
  holding:  { ko: '대기',      colorClass: 'text-on-surface-variant', isAlert: false },
};

export default function ResultClient({ youtubeUrl }: { youtubeUrl: string | null }) {
  const { data, loading, error } = useAnalysis(youtubeUrl);
  const [selectedLineIndex, setSelectedLineIndex] = useState<number | null>(0);

  if (!youtubeUrl) {
    return (
      <div className="min-h-screen bg-surface flex flex-col items-center justify-center gap-4">
        <span className="material-symbols-outlined text-on-surface-variant text-[48px]">link_off</span>
        <p className="text-on-surface-variant">유튜브 URL이 필요합니다.</p>
        <Link href="/" className="mt-2 px-6 py-2 bg-secondary text-on-secondary rounded-full font-bold text-sm">
          돌아가기
        </Link>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-surface flex flex-col items-center justify-center gap-8">
        <div className="relative w-32 h-32 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-secondary/30 animate-ping" />
          <div className="absolute inset-0 rounded-full border border-secondary/20 animate-ping" style={{ animationDelay: '0.4s' }} />
          <span className="material-symbols-outlined text-secondary text-[52px] relative z-10">radar</span>
        </div>
        <div className="text-center">
          <p className="font-data-value text-secondary tracking-widest animate-pulse">ANALYZING TRANSMISSION</p>
          <p className="text-on-surface-variant mt-2 text-sm">자막 추출 → LLM 분석 → 결과 생성</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-surface flex flex-col items-center justify-center gap-4">
        <span className="material-symbols-outlined text-error text-[52px]">error_outline</span>
        <p className="text-error font-data-value tracking-widest">TRANSMISSION ERROR</p>
        <p className="text-on-surface-variant text-sm max-w-md text-center">{error}</p>
        <Link href="/" className="mt-4 px-6 py-2 bg-secondary text-on-secondary rounded-full font-bold text-sm">
          다시 시도
        </Link>
      </div>
    );
  }

  if (!data) return null;

  const { result } = data;
  const meta = SITUATION_META[result.airport.situation_type] ?? {
    ko: result.airport.situation_type, colorClass: 'text-primary', isAlert: false,
  };

  return (
    <>
      {/* ─── TopNav ─────────────────────────────────────────── */}
      <header className="bg-[#07111c] border-b border-outline-variant/20 shadow-[0_0_15px_rgba(123,208,255,0.05)] fixed top-0 z-50 flex justify-between items-center w-full px-8 h-[72px]">
        <div className="flex items-center gap-6">
          <Link href="/" className="font-headline-md font-black text-secondary tracking-tighter uppercase hover:opacity-80 transition-opacity">
            ATC Learner
          </Link>
          <div className="hidden md:flex items-center gap-3">
            <span className={`font-data-value text-sm ${meta.colorClass} uppercase tracking-widest`}>
              {result.airport.icao}
            </span>
            {result.airport.runway && (
              <span className="text-on-surface-variant text-xs font-data-label">
                RWY {result.airport.runway}
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-end">
            <span className={`font-data-value text-xs ${meta.colorClass} uppercase tracking-wider leading-none`}>
              {meta.ko}
            </span>
            <span className="font-caption text-xs text-on-surface-variant mt-0.5">
              {result.situation.title}
            </span>
          </div>
          {meta.isAlert && (
            <div className="flex items-center gap-2 bg-[#93000a] border border-[#ffb4ab]/30 px-3 py-1 rounded emergency-pulse">
              <span className="material-symbols-outlined text-[#ffdad6] text-sm">warning</span>
              <span className="text-[#ffdad6] font-data-value text-xs tracking-widest">EMERGENCY</span>
            </div>
          )}
        </div>
      </header>

      {/* ─── Main ───────────────────────────────────────────── */}
      <main className="relative w-full h-screen pt-[72px] flex flex-col lg:flex-row overflow-hidden bg-background">
        
        {/* Left Pane: Interactive 3D Map */}
        <section className="w-full lg:w-[58%] xl:w-[62%] h-[45vh] lg:h-full relative border-b lg:border-b-0 lg:border-r border-outline-variant/10 z-0">
          <MapVisualizer 
            airport={result.airport} 
            selectedLocation={selectedLineIndex !== null ? result.dialogue[selectedLineIndex]?.location : null}
          />
          
          {/* Coordinates Overlay HUD */}
          <div className="absolute bottom-4 left-4 z-10 bg-[#07111c]/90 backdrop-blur-md border border-outline-variant/30 rounded-xl px-4 py-2.5 shadow-lg flex items-center gap-3">
            <span className="material-symbols-outlined text-tertiary text-lg">my_location</span>
            <div>
              <p className="font-data-label text-[10px] text-on-surface-variant uppercase tracking-wider">MAP COORDINATES</p>
              <p className="font-data-value text-xs font-bold text-white tracking-wider">
                {result.airport.lat.toFixed(4)}°N &nbsp; {result.airport.lon.toFixed(4)}°E
              </p>
            </div>
          </div>
        </section>

        {/* Right Pane: Workspace / Learning panel */}
        <section className="flex-1 h-[55vh] lg:h-full bg-[#07111c] flex flex-col overflow-hidden z-10">
          
          {/* Workspace Title bar */}
          <div className="p-5 border-b border-outline-variant/10 bg-[#0b1626] flex-shrink-0 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-secondary">flight_land</span>
              <div>
                <h2 className="font-headline-md text-base font-bold text-white leading-tight">{result.airport.name}</h2>
                <p className="text-[11px] text-on-surface-variant font-data-label uppercase mt-0.5 tracking-wider">
                  {result.airport.icao} · Runway {result.airport.runway}
                </p>
              </div>
            </div>
            <span className={`px-2.5 py-1 rounded text-xs font-bold font-data-value uppercase tracking-wider ${meta.colorClass} bg-white/5 border border-current/20`}>
              {meta.ko}
            </span>
          </div>

          {/* Scrollable learning center */}
          <div className="flex-1 overflow-y-auto p-5 space-y-6 scrolling-transcript">
            
            {/* Situation Summary Section */}
            <div className="bg-[#0f1f33] border border-outline-variant/25 rounded-xl p-4 shadow-md">
              <h3 className="font-headline-md text-sm font-bold text-white mb-2 flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-lg">info</span>
                상황 요약 (Situation Summary)
              </h3>
              <p className="text-[14px] text-zinc-100 leading-relaxed font-normal">
                {result.situation.description}
              </p>
              {meta.isAlert && (
                <div className="mt-3 w-full bg-[#93000a]/50 border border-error/30 text-error py-2 rounded-lg font-bold text-center text-xs tracking-wider emergency-pulse">
                  EMERGENCY DECLARED
                </div>
              )}
            </div>

            {/* Comms Log (Transcript) */}
            <div className="space-y-4">
              <h3 className="font-headline-md text-sm font-bold text-white mb-3 flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary text-lg">record_voice_over</span>
                  교신 대본 (Comms Log)
                </span>
                <span className="bg-secondary/15 text-secondary border border-secondary/25 px-2.5 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase font-data-value">
                  {result.dialogue.length} LINES
                </span>
              </h3>

              <div className="space-y-4">
                {result.dialogue.map((line, i) => (
                  <DialogueEntry 
                    key={i} 
                    line={line} 
                    isActive={selectedLineIndex === i}
                    onClick={() => setSelectedLineIndex(i)}
                  />
                ))}
              </div>
            </div>

            {/* Key Expressions */}
            <div className="space-y-3 pt-2">
              <h3 className="font-headline-md text-sm font-bold text-white mb-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-lg">label_important</span>
                핵심 관제 표현 (Key Expressions)
              </h3>
              <div className="grid grid-cols-1 gap-3">
                {result.key_expressions.map((expr, i) => (
                  <ExpressionCard key={i} expr={expr} />
                ))}
              </div>
            </div>

          </div>
        </section>
      </main>
    </>
  );
}

function DialogueEntry({ 
  line, 
  isActive, 
  onClick 
}: { 
  line: DialogueLine; 
  isActive: boolean; 
  onClick: () => void; 
}) {
  const isATC = line.speaker === 'ATC';
  return (
    <div 
      onClick={onClick}
      className={`flex flex-col gap-1.5 cursor-pointer group transition-all ${isATC ? 'items-end' : 'items-start'}`}
    >
      <div className="flex items-center gap-1.5 px-1">
        <span className={`material-symbols-outlined text-xs ${
          isActive ? 'text-secondary font-bold scale-110' : (isATC ? 'text-secondary' : 'text-tertiary')
        }`}>
          {isATC ? 'settings_phone' : 'flight'}
        </span>
        <span className={`font-data-label text-[10px] uppercase font-bold tracking-wider ${isATC ? 'text-secondary' : 'text-tertiary'}`}>
          {line.speaker}
        </span>
      </div>
      <div
        className={`p-3.5 max-w-[90%] rounded-xl shadow-md border transition-all duration-300 ${
          isActive
            ? 'ring-2 ring-secondary/50 border-secondary scale-[1.01]'
            : 'group-hover:border-white/20'
        } ${
          isATC
            ? 'bg-[#12283e] border-secondary/35 rounded-tr-none text-right'
            : 'bg-[#132c2a] border-tertiary/35 rounded-tl-none'
        }`}
      >
        <p className={`text-[15px] font-bold leading-relaxed tracking-wide ${isATC ? 'text-white' : 'text-[#c6f0ff]'}`}>
          {line.text}
        </p>
        <p className="text-zinc-200 text-[13px] mt-1.5 font-normal leading-relaxed border-t border-white/5 pt-1.5">
          {line.translation}
        </p>
      </div>
    </div>
  );
}

function ExpressionCard({ expr }: { expr: KeyExpression }) {
  return (
    <div className="bg-[#0f1f33]/60 border border-outline-variant/20 rounded-xl p-4 hover:border-secondary/40 hover:bg-[#0f1f33] transition-all duration-300 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <h4 className="font-data-value text-[14px] font-bold text-secondary tracking-wide">
          {expr.expression}
        </h4>
        <span className="px-2 py-0.5 bg-secondary/15 text-secondary border border-secondary/20 rounded text-[10px] uppercase font-bold font-data-value">
          Expression
        </span>
      </div>
      <p className="text-[13px] text-zinc-100 font-semibold mt-1">
        {expr.meaning}
      </p>
      {expr.standard_phraseology && (
        <div className="mt-2.5 pt-2 border-t border-white/5">
          <p className="text-[10px] text-on-surface-variant font-data-label uppercase tracking-widest">
            Standard ATC Phraseology
          </p>
          <p className="text-[12px] text-tertiary font-medium font-data-value mt-0.5">
            {expr.standard_phraseology}
          </p>
        </div>
      )}
    </div>
  );
}


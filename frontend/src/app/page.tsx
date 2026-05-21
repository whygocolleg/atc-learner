import React from 'react';
import Link from 'next/link';
import AnalyzeForm from '@/components/AnalyzeForm/AnalyzeForm';

export default function LandingPage() {
  return (
    <>
      
{/*  Top Navigation Bar  */}
<nav className="fixed top-0 w-full z-50 bg-surface/50 dark:bg-surface/50 backdrop-blur-md border-b border-white/10 shadow-sm">
<div className="flex justify-between items-center px-margin-desktop h-20 w-full mx-auto max-w-7xl">
<div className="font-headline-md text-headline-md font-bold text-primary dark:text-primary tracking-tight">ATC Learner</div>
<div className="hidden md:flex items-center gap-md">
<Link className="text-on-surface-variant dark:text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md" href="#how-it-works">How it Works</Link>
<Link className="text-on-surface-variant dark:text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md" href="#features">Features</Link>
<Link className="text-on-surface-variant dark:text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md" href="#pricing">Pricing</Link>
</div>
<button className="bg-primary-container text-on-primary-container px-md py-sm rounded-lg font-bold active:scale-95 transition-all glow-primary">Sign Up</button>
</div>
</nav>
{/*  Hero Section  */}
<main className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden">
<div className="grid-bg absolute inset-0 opacity-40"></div>
<div className="radar-scan"></div>
<div className="relative z-10 text-center max-w-4xl px-margin-mobile">
<div className="inline-flex items-center gap-xs px-sm py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-technical-sm text-technical-sm mb-md uppercase tracking-widest">
<span className="material-symbols-outlined text-[14px]">rocket_launch</span>
                Next-Gen Simulation Engine
            </div>
<h1 className="font-headline-xl text-headline-xl md:text-[64px] mb-md text-white">Experience Air Traffic Control in 3D</h1>
<p className="font-body-lg text-body-lg text-on-surface-variant mb-xl max-w-2xl mx-auto">
                Transform any real-world ATC transmission into a high-fidelity 3D visualization. Analyze flight paths, tower instructions, and airspace dynamics with AI-powered precision.
            </p>
<AnalyzeForm />
<div className="mt-lg flex items-center justify-center gap-md text-on-surface-variant/60 font-label-md text-label-md">
<span className="flex items-center gap-xs"><span className="material-symbols-outlined text-[16px]">check_circle</span> No Installation Required</span>
<span className="flex items-center gap-xs"><span className="material-symbols-outlined text-[16px]">check_circle</span> Real-time Data Mapping</span>
</div>
</div>
{/*  Decorative UI Element (Visualizing the 'WOW' factor)  */}
<div className="mt-xl relative w-full max-w-5xl px-margin-mobile group">
<div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-primary-container/30 to-primary/20 rounded-xl blur-xl opacity-50 group-hover:opacity-100 transition duration-1000"></div>
<div className="relative glass-panel rounded-xl overflow-hidden aspect-video border border-white/10">
<img alt="Aviation Radar Interface" className="w-full h-full object-cover opacity-60" data-alt="A cinematic 3D digital cockpit rendering showing a complex flight traffic control interface. Glowing neon blue flight paths arc across a dark topographical map of a city at night. Detailed telemetry data, altitude readouts, and callsigns float in a futuristic glass-morphic HUD layout. The lighting is moody and technical, emphasizing a high-tech aerospace aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD079Mbt834QponE5cThcAlJL9bgMDkMo-X6SBzgHZzRli9eVoPu1MzemtZZSP4S36EL65JFV8yEiJun0upXdnnfUKdkT2XTUBP-9IcgWhromJ2WW5vyeU3fHRiDt9OiLGmcqsxycUHUl0fjwcJGxavxrAk56b9zP0XcFFxk2veY3mGLD7d-7US_DPLU5pXImD9yYtV9tCaUiJUEyrMEieJaOOrn8MpOPy_xKiuz_QfunmyI5Dfg1QdUcNwCSM5FJA1nCo77eMVqIPI"/>
<div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent opacity-60"></div>
<div className="absolute top-md left-md">
<div className="glass-panel px-sm py-xs rounded flex items-center gap-sm text-primary">
<span className="relative flex h-2 w-2">
<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
<span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
</span>
<span className="font-technical-sm text-technical-sm tracking-widest uppercase">Live Sector 04-B</span>
</div>
</div>
</div>
</div>
</main>
{/*  How it Works Section  */}
<section className="py-xl relative" id="how-it-works">
<div className="max-w-7xl mx-auto px-margin-desktop">
<div className="text-center mb-xl">
<h2 className="font-headline-lg text-headline-lg mb-sm">Transmission to Telemetry</h2>
<p className="text-on-surface-variant font-body-md text-body-md">The 3-step engine that powers your learning.</p>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
{/*  Step 1  */}
<div className="flex flex-col items-center text-center group">
<div className="w-20 h-20 rounded-2xl glass-panel flex items-center justify-center mb-md group-hover:border-primary/50 transition-all duration-500">
<span className="material-symbols-outlined text-primary text-[32px]">content_paste</span>
</div>
<h3 className="font-headline-md text-headline-md mb-xs">Paste URL</h3>
<p className="text-on-surface-variant font-body-md">Simply drop a link from YouTube or LiveATC. Our system handles the source parsing automatically.</p>
</div>
{/*  Step 2  */}
<div className="flex flex-col items-center text-center group">
<div className="w-20 h-20 rounded-2xl glass-panel flex items-center justify-center mb-md group-hover:border-primary/50 transition-all duration-500 relative">
<span className="material-symbols-outlined text-primary text-[32px]">psychology</span>
<div className="absolute -right-8 top-1/2 -translate-y-1/2 hidden md:block text-primary/20">
<span className="material-symbols-outlined">trending_flat</span>
</div>
</div>
<h3 className="font-headline-md text-headline-md mb-xs">AI Analysis</h3>
<p className="text-on-surface-variant font-body-md">Proprietary LLMs transcribe cockpit audio, identifying callsigns, flight levels, and vectoring instructions.</p>
</div>
{/*  Step 3  */}
<div className="flex flex-col items-center text-center group">
<div className="w-20 h-20 rounded-2xl glass-panel flex items-center justify-center mb-md group-hover:border-primary/50 transition-all duration-500">
<span className="material-symbols-outlined text-primary text-[32px]">view_in_ar</span>
</div>
<h3 className="font-headline-md text-headline-md mb-xs">3D Visualization</h3>
<p className="text-on-surface-variant font-body-md">Watch the scenario unfold on a 3D satellite map with real-time flight path rendering and HUD overlays.</p>
</div>
</div>
</div>
</section>
{/*  Features Section (Bento Grid)  */}
<section className="py-xl bg-surface-container-lowest/50" id="features">
<div className="max-w-7xl mx-auto px-margin-desktop">
<div className="mb-xl flex flex-col md:flex-row md:items-end justify-between gap-md">
<div>
<h2 className="font-headline-lg text-headline-lg mb-sm">Flight System Features</h2>
<p className="text-on-surface-variant font-body-md text-body-md">Professional grade tools for aspiring air traffic controllers.</p>
</div>
<button className="px-md py-sm border border-outline-variant rounded-lg font-label-md text-label-md hover:bg-white/5 transition-all">Explore All Tools</button>
</div>
<div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
{/*  Large Card  */}
<div className="md:col-span-8 glass-panel rounded-xl p-md flex flex-col justify-between overflow-hidden relative group">
<div className="relative z-10">
<div className="bg-primary/20 text-primary px-sm py-1 rounded-full w-fit font-technical-sm text-technical-sm mb-md">DYNAMIC ENGINE</div>
<h3 className="font-headline-md text-headline-md mb-md">3D Satellite Mapping</h3>
<p className="text-on-surface-variant font-body-md max-w-md">Fly through sectors with ultra-high resolution terrain. Contextualize ATC commands relative to actual geographic obstacles and arrival procedures.</p>
</div>
<div className="mt-lg rounded-lg overflow-hidden h-64 relative">
<img alt="3D Terrain Map" className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" data-alt="A sophisticated 3D digital satellite map of a mountainous coastal airport region. Overlaid on the terrain are luminous green and blue flight corridors and waypoints. The map has a high-tech glass-morphic dashboard around the edges, displaying altitude graphs and wind speed telemetry. The atmosphere is crisp and professionally designed with a deep navy and cyan color palette." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnGWPAx72WLudl-hbOdT3ACBle1IWRG5IEbAERc2UZjW21E7FZ3Z_SWSDBu_q3bEdbUDw0PAIrdNHpBizm6qCoO2McJD2lzNJf0w9hootmyKofP7oS2SsOcI87M21wpLAMDPqGVW5KZDKPVhoiBk-ZaoIz2RY3ZUoNOuPZB6DyAX1IMZx3qgNQcQz6Xn7EpkP9tpe7iVIxB9OEI__E1z7hb7B5k10uzcSrLhgbPT16By5cNZDJ7RHnhDOxLh13J9NxGzablkvZX-ls"/>
</div>
</div>
{/*  Small Card 1  */}
<div className="md:col-span-4 glass-panel rounded-xl p-md flex flex-col gap-md hover:bg-white/10 transition-colors">
<div className="w-12 h-12 rounded-lg bg-secondary-container/20 flex items-center justify-center">
<span className="material-symbols-outlined text-secondary-container">transcribe</span>
</div>
<h3 className="font-headline-md text-headline-md">AI Transcription</h3>
<p className="text-on-surface-variant font-body-md">Crystal clear transcripts of even the most garbled radio chatter. Multi-voice separation and aviation jargon recognition.</p>
<div className="mt-auto pt-md border-t border-white/5 flex items-center gap-xs text-primary font-label-md">
                        Learn More <span className="material-symbols-outlined text-sm">arrow_forward</span>
</div>
</div>
{/*  Small Card 2  */}
<div className="md:col-span-4 glass-panel rounded-xl p-md flex flex-col gap-md hover:bg-white/10 transition-colors">
<div className="w-12 h-12 rounded-lg bg-tertiary-container/20 flex items-center justify-center">
<span className="material-symbols-outlined text-tertiary-container">analytics</span>
</div>
<h3 className="font-headline-md text-headline-md">Real-time Telemetry</h3>
<p className="text-on-surface-variant font-body-md">Calculated ground speeds, descent rates, and separation distances visualized in a technical HUD overlay.</p>
</div>
{/*  Long Card  */}
<div className="md:col-span-8 glass-panel rounded-xl p-md flex items-center gap-lg relative overflow-hidden group">
<div className="flex-1">
<h3 className="font-headline-md text-headline-md mb-sm">Scenario Playback</h3>
<p className="text-on-surface-variant font-body-md">Rewind, pause, and scrub through complex incidents to understand the reason behind every transmission.</p>
</div>
<div className="hidden sm:block flex-shrink-0 w-1/3">
<div className="p-base glass-panel rounded border-dashed border-primary/40 text-center">
<span className="font-technical-sm text-technical-sm text-primary tracking-tighter">00:42:15 PRE-FLIGHT</span>
</div>
</div>
</div>
</div>
</div>
</section>
{/*  Footer  */}
<footer className="bg-surface-container-lowest dark:bg-surface-container-lowest border-t border-white/5 w-full py-xl">
<div className="flex flex-col md:flex-row justify-between items-center px-margin-desktop gap-md w-full mx-auto max-w-7xl">
<div className="flex flex-col gap-xs">
<div className="font-headline-md text-headline-md font-bold text-primary">ATC Learner</div>
<p className="text-on-surface-variant font-label-md text-label-md">© 2024 ATC Learner. Precision in every transmission.</p>
</div>
<div className="flex flex-wrap justify-center gap-md">
<Link className="text-on-surface-variant dark:text-on-surface-variant hover:text-primary transition-colors font-label-md text-label-md" href="#">Terms of Service</Link>
<Link className="text-on-surface-variant dark:text-on-surface-variant hover:text-primary transition-colors font-label-md text-label-md" href="#">Privacy Policy</Link>
<Link className="text-on-surface-variant dark:text-on-surface-variant hover:text-primary transition-colors font-label-md text-label-md" href="#">Contact Support</Link>
<Link className="text-on-surface-variant dark:text-on-surface-variant hover:text-primary transition-colors font-label-md text-label-md" href="#">Documentation</Link>
</div>
</div>
</footer>


    </>
  );
}

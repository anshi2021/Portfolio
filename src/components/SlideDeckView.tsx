import { useState, useEffect, useRef, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Theme } from '../types.ts';
import {
  THEMES,
  CORE_COMPETENCIES,
  SPECIALIZATIONS,
  CLIENT_CASE_STUDIES,
  ESTEEMED_CLIENT_LOGOS,
  CLIENT_TESTIMONIALS,
  SOCIAL_POSTS,
} from '../data.ts';
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Award,
  TrendingUp,
  MessageCircle,
  Heart,
  ExternalLink,
  Sparkles,
  RefreshCw,
} from 'lucide-react';
import {
  SculpturePuzzle,
  SculptureBulb,
  SculptureGlasses,
  SculptureMask,
  SculptureLaser,
  SculptureDrip,
  SkeletonPunk,
  PerformanceChartDesign,
  SeoAnalyticsDesign,
  WriterContentDesign,
  SocialTreeDesign,
  WebDesignerTeam,
  DashChartsDesign,
  CreativeDrawingDesign,
  CollaborativeHandshakeDesign,
  CameraPhotographDesign,
  MobileMegaphoneDesign,
  ThankYouHeartDesign,
} from './Illustrations.tsx';

interface SlideDeckViewProps {
  currentTheme: Theme;
}

export default function SlideDeckView({ currentTheme }: SlideDeckViewProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeCaseStudy, setActiveCaseStudy] = useState(0);
  const [likesState, setLikesState] = useState<Record<string, number>>({});
  const [heartParticles, setHeartParticles] = useState<{ id: string; x: number; y: number }[]>([]);
  const autoPlayTimer = useRef<NodeJS.Timeout | null>(null);

  // Define total slides
  const totalSlides = 5 + SPECIALIZATIONS.length + 7;

  // Handle keyboard arrow keys for true presentation usability
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      } else if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((p) => !p);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  // Autoplay loop setup
  useEffect(() => {
    if (isPlaying) {
      autoPlayTimer.current = setInterval(() => {
        nextSlide();
      }, 5000);
    } else {
      if (autoPlayTimer.current) {
        clearInterval(autoPlayTimer.current);
      }
    }
    return () => {
      if (autoPlayTimer.current) {
        clearInterval(autoPlayTimer.current);
      }
    };
  }, [isPlaying, currentSlide]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  // Jump to specific slide (useful for interactive portal)
  const jumpToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsPlaying(false);
  };

  // Handle like button trigger
  const handleLike = (postId: string, e: MouseEvent) => {
    e.stopPropagation();
    setLikesState((prev) => ({
      ...prev,
      [postId]: (prev[postId] || 0) + 1,
    }));

    // Add a floating particle
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const particleId = Date.now().toString() + Math.random().toString();
    
    setHeartParticles((prev) => [...prev, { id: particleId, x, y }]);
    
    // Auto remove particle
    setTimeout(() => {
      setHeartParticles((prev) => prev.filter((p) => p.id !== particleId));
    }, 1500);
  };

  // Helper mapping slide index to illustration component
  const renderSculpture = (type: string) => {
    switch (type) {
      case 'sculpture-puzzle':
        return <SculpturePuzzle className="h-44 w-auto" />;
      case 'sculpture-bulb':
        return <SculptureBulb className="h-44 w-auto" />;
      case 'sculpture-glasses':
        return <SculptureGlasses className="h-44 w-auto" />;
      case 'sculpture-mask':
        return <SculptureMask className="h-44 w-auto" />;
      case 'sculpture-laser':
        return <SculptureLaser className="h-44 w-auto" />;
      case 'sculpture-drip':
        return <SculptureDrip className="h-44 w-auto" />;
      default:
        return <SculpturePuzzle className="h-44 w-auto" />;
    }
  };

  return (
    <div className="relative w-full min-h-[600px] flex flex-col justify-between">
      {/* Scroll indicator & Tape borders (recreates the repeated BRAND top margin scroll in screens) */}
      <div className="w-full h-8 overflow-hidden bg-black/40 border-y border-white/5 relative flex items-center mb-4">
        <motion.div
          animate={{ x: [-200, 0] }}
          transition={{ ease: 'linear', duration: 15, repeat: Infinity }}
          className="flex gap-16 text-[10px] tracking-[0.4em] font-mono whitespace-nowrap text-white/40 uppercase items-center"
        >
          <span>BRAND BUILDERS</span>
          <span className="text-amber-400">•</span>
          <span>CREATIVE POWERHOUSE</span>
          <span className="text-pink-500">•</span>
          <span>ROI METRICS GROWTH</span>
          <span className="text-emerald-400">•</span>
          <span>BRAND BUILDERS</span>
          <span className="text-amber-400">•</span>
          <span>CREATIVE POWERHOUSE</span>
          <span className="text-pink-500">•</span>
          <span>ROI METRICS GROWTH</span>
          <span className="text-emerald-400">•</span>
        </motion.div>
      </div>

      {/* Main Slide Stage */}
      <div className="flex-grow flex items-center justify-center p-2 sm:p-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className={`w-full max-w-5xl rounded-3xl p-6 sm:p-10 ${currentTheme.cardBg} min-h-[480px] flex flex-col justify-between relative overflow-hidden`}
          >
            {/* Ambient Background Glow matching theme */}
            <div
              className={`absolute top-0 right-0 w-80 h-80 rounded-full blur-3xl opacity-20 pointer-events-none -mr-16 -mt-16`}
              style={{
                background: currentTheme.id === 'emerald-gold' ? 'radial-gradient(circle, #eab308 0%, transparent 70%)' :
                            currentTheme.id === 'cosmic-neon' ? 'radial-gradient(circle, #ec4899 0%, transparent 70%)' :
                            currentTheme.id === 'sunset-mirage' ? 'radial-gradient(circle, #ea580c 0%, transparent 70%)' :
                            'radial-gradient(circle, #ffffff 0%, transparent 70%)'
              }}
            />

            {/* Slide Layout Switcher */}
            {(() => {
              if (currentSlide >= 5 && currentSlide < 5 + SPECIALIZATIONS.length) {
                const sIndex = currentSlide - 5;
                const spec = SPECIALIZATIONS[sIndex];
                if (!spec) return <div>No data found</div>;

                const renderSpecializedDesign = (type: string) => {
                  switch (type) {
                    case 'web-designer-team':
                      return <WebDesignerTeam className="h-56" />;
                    case 'chart-dashboard':
                      return <PerformanceChartDesign className="h-56" />;
                    case 'seo-analytics':
                      return <SeoAnalyticsDesign className="h-56" />;
                    case 'writer-content':
                      return <WriterContentDesign className="h-56" />;
                    case 'social-tree':
                      return <SocialTreeDesign className="h-56" />;
                    case 'dash-charts':
                      return <DashChartsDesign className="h-56" />;
                    case 'creative-drawing':
                      return <CreativeDrawingDesign className="h-56" />;
                    case 'collaborative-handshake':
                      return <CollaborativeHandshakeDesign className="h-56" />;
                    case 'camera-photograph':
                      return <CameraPhotographDesign className="h-56" />;
                    case 'mobile-megaphone':
                      return <MobileMegaphoneDesign className="h-56" />;
                    default:
                      return <PerformanceChartDesign className="h-56" />;
                  }
                };

                return (
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center flex-grow">
                    <div className="md:col-span-7 flex flex-col gap-4 text-left">
                      <div>
                        <span className="text-xs font-mono text-amber-500 tracking-[0.2em] uppercase">Deep Dive Service {sIndex + 1}/{SPECIALIZATIONS.length}</span>
                        <h2 className="text-2xl sm:text-3xl font-serif text-white tracking-tight mt-1">{spec.title}</h2>
                      </div>
                      
                      <p className={`text-sm leading-relaxed ${currentTheme.textBody}`}>
                        {spec.description}
                      </p>

                      {spec.subservices && (
                        <div className="flex flex-col gap-2 mt-2">
                          <p className="text-xs font-mono text-zinc-300 font-bold uppercase tracking-wider">Capabilities we secure:</p>
                          <div className="grid grid-cols-2 gap-2">
                            {spec.subservices.map((sub, i) => (
                              <div key={i} className="flex items-start gap-1.5 text-xs text-zinc-300">
                                <span className="text-amber-400 mt-1 shrink-0">•</span>
                                <span>{sub}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <button 
                        onClick={() => jumpToSlide(4)}
                        className="text-xs text-amber-400 hover:text-amber-300 transition-colors font-mono tracking-wider w-fit cursor-pointer flex items-center gap-1 mt-4"
                      >
                        ← Back to Specialization Directory
                      </button>
                    </div>

                    <div className="md:col-span-5 flex justify-center py-4 bg-white/5 rounded-3xl border border-white/5 p-4 shadow-inner">
                      {renderSpecializedDesign(spec.illustrationType)}
                    </div>
                  </div>
                );
              }

              const displaySlide = currentSlide < 5 ? currentSlide : currentSlide - SPECIALIZATIONS.length + 10;

              switch (displaySlide) {
                case 0:
                  // SLIDE 0: Hero Title
                  return (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center flex-grow">
                      <div className="md:col-span-7 flex flex-col gap-5 text-left z-10">
                        <div className="inline-flex items-center gap-2 p-1.5 px-3 bg-white/5 rounded-full border border-white/10 w-fit">
                          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                          <span className="text-xs font-mono text-zinc-300">WE ARE LIVE PITCHING</span>
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tightleading-tight text-white uppercase font-sans">
                          We're The <br />
                          <span className={`text-transparent bg-clip-text bg-gradient-to-r ${currentTheme.id === 'emerald-gold' ? 'from-amber-400 to-yellow-200' : currentTheme.id === 'cosmic-neon' ? 'from-pink-500 via-[#ab2ffc] to-cyan-400' : 'from-rose-500 via-orange-400 to-amber-300'} italic font-serif leading-normal`}>Brand Builders</span> <br />
                          Behind the Screen!
                        </h1>
                        <p className={`text-lg ${currentTheme.textBody} mt-2`}>
                          Creativity <span className="text-amber-400">+</span> Data-Driven Strategy <span className="text-amber-400 font-serif">=</span> Successful Brand
                        </p>
                      </div>
                      <div className="md:col-span-5 flex justify-center py-6 block">
                        <div className="relative">
                          <SculpturePuzzle className="h-64 sm:h-72 w-auto" />
                          <div className="absolute -top-4 -right-4 w-12 h-12 rounded-2xl bg-gradient-to-tr from-pink-500 to-violet-600 flex items-center justify-center text-white text-lg shadow-lg font-bold shadow-pink-500/30">
                            IG
                          </div>
                          <div className="absolute -bottom-2 -left-4 w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-700 flex items-center justify-center text-white text-xs shadow-lg font-mono tracking-tighter">
                            f
                          </div>
                        </div>
                      </div>
                    </div>
                  );

                case 1:
                  // SLIDE 1: Legacy / About Us
                  return (
                    <div className="flex flex-col gap-4 flex-grow justify-center text-center max-w-4xl mx-auto py-2">
                      <h2 className="text-3xl sm:text-5xl font-bold tracking-tight font-serif italic text-white">
                        Legacy
                      </h2>
                      <div className="h-0.5 w-16 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto" />
                      <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm text-left leading-relaxed ${currentTheme.textBody} font-sans`}>
                        <div className="space-y-3">
                          <p>
                            <strong className="text-white">At Aksharam Solutions</strong>, we believe that technology and branding should work together to create meaningful business growth. We are a results-driven IT Solutions and Brand Building Agency dedicated to helping businesses establish a powerful digital presence, streamline operations, and scale with confidence.
                          </p>
                          <p>
                            Our expertise spans Web Design, Web Development, App Development, Digital Marketing, SEO Services, E-commerce Listing Management, Website Security Solutions, and Business Consulting & Strategy Building.
                          </p>
                        </div>
                        <div className="space-y-3 md:border-l border-white/10 md:pl-6">
                          <p>
                            We partner with startups, SMEs, educational institutions, e-commerce brands, and growing enterprises to transform ideas into impactful digital experiences, crafting growth-focused marketing strategies.
                          </p>
                          <p>
                            Every project is guided by creativity, precision, and a commitment to excellence. We build digital ecosystems that empower businesses to thrive in an ever-evolving marketplace.
                          </p>
                          <div className="pt-1 font-semibold text-amber-400 uppercase tracking-wider text-[10px] font-mono">
                            Building Brands. Empowering Businesses. Driving Growth.
                          </div>
                        </div>
                      </div>
                    </div>
                  );

                case 2:
                  // SLIDE 2: Core Competencies Page I
                  return (
                    <div className="flex flex-col gap-6 flex-grow">
                      <div className="text-left">
                        <p className="text-xs font-mono text-amber-500 tracking-[0.2em] uppercase">Core Competencies</p>
                        <h2 className="text-2xl sm:text-3xl font-serif text-white">What Makes Us <span className="italic">Distinct?</span></h2>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-auto pt-3">
                        {CORE_COMPETENCIES.slice(0, 3).map((comp, idx) => (
                          <div key={idx} className="bg-white/[0.03] backdrop-blur-sm border border-white/5 p-5 rounded-2xl flex flex-col gap-4 text-center items-center group hover:border-white/15 transition-all">
                            {renderSculpture(comp.statueType)}
                            <div className="flex flex-col gap-1.5">
                              <h3 className="font-semibold text-white text-base font-serif">{comp.title}</h3>
                              <p className={`text-xs leading-relaxed ${currentTheme.textBody}`}>{comp.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );

                case 3:
                  // SLIDE 3: Core Competencies Page II
                  return (
                    <div className="flex flex-col gap-6 flex-grow col-span-1">
                      <div className="text-left">
                        <p className="text-xs font-mono text-amber-500 tracking-[0.2em] uppercase">Core Competencies (Cont.)</p>
                        <h2 className="text-2xl sm:text-3xl font-serif text-white">Continuous Innovation & Synergy</h2>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 my-auto pt-4">
                        {CORE_COMPETENCIES.slice(3).map((comp, idx) => (
                          <div key={idx} className="bg-white/[0.02] border border-white/5 p-4 rounded-2xl flex flex-col gap-3 text-center items-center hover:border-white/10 transition-all">
                            {renderSculpture(comp.statueType)}
                            <div className="flex flex-col gap-1">
                              <h3 className="font-semibold text-white text-sm font-sans">{comp.title}</h3>
                              <p className={`text-[11px] leading-relaxed ${currentTheme.textBody}`}>{comp.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );

                case 4:
                  // SLIDE 4: Specialization Portal (Punk Mascot + pills teleport buttons)
                  return (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center flex-grow">
                      <div className="md:col-span-7 flex flex-col gap-4 text-left">
                        <div>
                          <p className="text-xs font-mono text-amber-500 tracking-[0.2em] uppercase">Our Expertise</p>
                          <h2 className="text-3xl sm:text-4xl font-serif text-white">Areas of <span className="italic">Specialization</span></h2>
                        </div>
                        
                        {/* 9 Pills Grid acting as an interactive teleport station */}
                        <div className="grid grid-cols-2 gap-2 mt-2">
                          {SPECIALIZATIONS.map((spec, idx) => (
                            <button
                              key={spec.id}
                              onClick={() => jumpToSlide(5 + idx)}
                              className="group flex items-center justify-between text-left p-2.5 px-3 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl cursor-pointer text-xs font-medium text-white transition-all hover:scale-[1.02]"
                            >
                              <span className="truncate">{spec.title}</span>
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 group-hover:scale-125 transition-transform ml-2 shrink-0" />
                            </button>
                          ))}
                        </div>
                        <p className="text-[10px] font-mono text-zinc-400 italic">
                          *Click on any pill to instantly teleport to the deep dive details of that service!
                        </p>
                      </div>

                      <div className="md:col-span-5 flex justify-center relative">
                        <SkeletonPunk themeId={currentTheme.id} />
                      </div>
                    </div>
                  );


                case 15:
                  // SLIDE 15: Interactive Case Studies Selector
                  {
                    const activeCase = CLIENT_CASE_STUDIES[activeCaseStudy];
                    return (
                      <div className="flex flex-col gap-6 flex-grow text-left">
                        <div>
                          <p className="text-xs font-mono text-amber-500 tracking-[0.2em] uppercase">Proven Outcomes</p>
                          <h2 className="text-2xl sm:text-3xl font-serif text-white">Metrics-Led <span className="italic">Case Studies</span></h2>
                        </div>

                        {/* Interactive Tab Headers */}
                        <div className="flex border-b border-white/10 gap-2 pb-1.5 font-mono text-xs">
                          {CLIENT_CASE_STUDIES.map((c, idx) => (
                            <button
                              key={c.id}
                              onClick={() => setActiveCaseStudy(idx)}
                              className={`p-2 px-4 rounded-xl cursor-pointer transition-all ${
                                activeCaseStudy === idx
                                  ? 'bg-amber-400 text-black font-semibold shadow-md'
                                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
                              }`}
                            >
                              Case Study {idx + 1}
                            </button>
                          ))}
                        </div>

                        {/* Slide Content of individual Case Studies */}
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-white/[0.02] border border-white/5 p-5 sm:p-6 rounded-2xl">
                          <div className="md:col-span-7 flex flex-col gap-3">
                            <div className="inline-flex items-center gap-2 p-1 px-2.5 bg-amber-400/10 border border-amber-400/20 rounded-full w-fit">
                              <span className="text-[10px] font-mono text-amber-400 font-bold tracking-wider">{activeCase.tag}</span>
                            </div>
                            <h3 className="text-xl font-bold font-serif text-white">{activeCase.title}</h3>
                            <p className={`text-xs sm:text-sm leading-relaxed ${currentTheme.textBody}`}>
                              {activeCase.description}
                            </p>
                          </div>
                          
                          <div className="md:col-span-5 flex flex-col gap-3.5 bg-[#090b11]/80 border border-white/10 p-4 rounded-xl">
                            <span className="text-[10px] font-mono text-zinc-400 text-center uppercase tracking-widest block">Core Attained Metrics</span>
                            <div className="grid grid-cols-3 gap-2 text-center">
                              {activeCase.metrics.map((m, mIdx) => (
                                <div key={mIdx} className="flex flex-col gap-1 items-center justify-center p-2 rounded bg-white/5">
                                  <span className="text-base sm:text-lg font-extrabold text-amber-400 font-sans tracking-tight">{m.value}</span>
                                  <span className="text-[9px] text-zinc-400 uppercase leading-snug">{m.label}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  }

                case 16:
                  // SLIDE 16: A Glimpse of Our Work (team slide)
                  return (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center flex-grow">
                      <div className="md:col-span-7 flex flex-col gap-4 text-left">
                        <div>
                          <p className="text-xs font-mono text-amber-500 tracking-[0.2em] uppercase">Inside the agency</p>
                          <h2 className="text-3xl sm:text-4xl font-serif text-white">A Glimpse of <span className="italic">Our Work</span></h2>
                        </div>
                        <p className={`text-sm leading-relaxed ${currentTheme.textBody}`}>
                          We don’t believe in static template frameworks. Our workspace operates on a meticulous, high-collaboration feedback loop. Three disciplines—Strategic Performance, Creative Designing, and Tech Web Engineering—harmonize under one spotlight to formulate exquisite experiences.
                        </p>
                        <div className="flex gap-4 font-mono text-[11px] text-zinc-300 mt-2">
                          <div className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-pink-500" />
                            <span>6-Day Service</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                            <span>Real-Time Audits</span>
                          </div>
                        </div>
                      </div>

                      <div className="md:col-span-5 flex justify-center">
                        <WebDesignerTeam />
                      </div>
                    </div>
                  );

                case 17:
                  // SLIDE 17: Grid of Social Post Creatives (Instagram mockup)
                  return (
                    <div className="flex flex-col gap-4 flex-grow text-left">
                      <div>
                        <p className="text-xs font-mono text-amber-500 tracking-[0.2em] uppercase">Cohesive Aesthetic Creative Grids</p>
                        <h2 className="text-2xl sm:text-3xl font-serif text-white">Social Creatives <span className="italic">Showcase</span></h2>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-auto pt-2 overflow-y-auto max-h-[300px] scrollbar-thin">
                        {SOCIAL_POSTS.map((post) => {
                          const customLikes = (likesState[post.id] !== undefined)
                            ? parseInt(post.likes.replace(/,/g, '')) + likesState[post.id]
                            : parseInt(post.likes.replace(/,/g, ''));

                          return (
                            <div key={post.id} className="bg-zinc-950/90 border border-white/5 rounded-xl p-3 flex flex-col gap-2 shadow-md relative overflow-hidden group hover:scale-[1.02] transition-all">
                              {/* Soft brand label bar */}
                              <div className="flex items-center justify-between text-[9px] text-[#fbbf24] font-mono tracking-widest uppercase pb-1 border-b border-white/5 shrink-0">
                                <span>{post.brand}</span>
                                <span className="opacity-80 truncate max-w-[50px]">{post.tag}</span>
                              </div>
                              
                              {/* Post Title details mockup box */}
                              <div className="h-16 py-1 bg-white/5 rounded-md flex items-center justify-center p-2 text-center text-[10px] leading-snug font-sans text-white/95 text-ellipsis overflow-hidden shrink-0">
                                {post.title}
                              </div>

                              {/* Interactivity elements like original likes and comments triggers */}
                              <div className="flex items-center justify-between font-mono text-[9px] text-zinc-400 select-none pt-1 shrink-0 relative">
                                <button
                                  onClick={(e) => handleLike(post.id, e)}
                                  className="flex items-center gap-1 text-pink-500 hover:text-pink-400 transition-colors p-1 rounded hover:bg-pink-500/10 cursor-pointer"
                                >
                                  <Heart className="h-3 w-3 fill-current" />
                                  <span>{customLikes.toLocaleString()}</span>
                                </button>
                                
                                <div className="flex items-center gap-1 text-cyan-400">
                                  <MessageCircle className="h-3 w-3" />
                                  <span>{post.comments}</span>
                                </div>

                                {/* Floating Click Particles Container */}
                                <div className="absolute inset-0 pointer-events-none overflow-visible">
                                  {heartParticles.map((p) => (
                                    <motion.div
                                      key={p.id}
                                      initial={{ scale: 0.5, y: 0, opacity: 1 }}
                                      animate={{ scale: 1.5, y: -25, opacity: 0 }}
                                      transition={{ duration: 1, ease: 'easeOut' }}
                                      style={{ left: p.x, top: p.y }}
                                      className="absolute text-pink-500 text-[10px]"
                                    >
                                      ❤️
                                    </motion.div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      <p className="text-[10px] font-mono text-zinc-400 italic">
                        *Hover and click on the Heart/Likes buttons above to test live reaction interactions with floaty particles!
                      </p>
                    </div>
                  );

                case 18:
                  // SLIDE 18: Esteemed Clients
                  return (
                    <div className="flex flex-col gap-6 flex-grow text-center justify-center max-w-4xl mx-auto py-2">
                      <div>
                        <p className="text-xs font-mono text-amber-500 tracking-[0.2em] uppercase">Esteemed Alliances</p>
                        <h2 className="text-3xl font-serif text-white">Brands That <span className="italic">Trust Us</span></h2>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-5 w-full">
                        {ESTEEMED_CLIENT_LOGOS.map((cl, i) => (
                          <div key={i} className="flex flex-col justify-center items-center bg-zinc-950/55 border border-white/5 p-6 rounded-xl hover:bg-white/5 hover:border-white/10 transition-all duration-300 min-h-[100px]">
                            <span className="text-xs sm:text-sm font-extrabold text-white tracking-widest font-sans uppercase break-words text-center leading-tight">{cl.text}</span>
                            <span className="text-[10px] text-zinc-400 tracking-wider font-mono mt-2 text-center leading-normal">{cl.description}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );

                case 19:
                  // SLIDE 19: Testimonial 1
                  {
                    const t = CLIENT_TESTIMONIALS[0];
                    return (
                      <div className="flex flex-col gap-6 flex-grow text-left justify-center py-4">
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-mono text-amber-500 tracking-[0.2em] uppercase">Client Endorsement</p>
                          <span className="text-5xl font-serif text-amber-400 font-bold select-none leading-none">“</span>
                        </div>
                        
                        <div className="flex flex-col gap-4 text-xs sm:text-sm text-zinc-300 leading-relaxed font-serif max-w-4xl italic">
                          <p>"{t.quote}"</p>
                        </div>
                        
                        <div className="flex justify-between items-end border-t border-white/10 pt-4 font-mono text-xs">
                          <div>
                            <p className="font-bold text-white text-sm font-sans">{t.company}</p>
                            <p className="text-zinc-400 font-sans">Official Endorsement</p>
                          </div>
                          <div className="flex gap-2">
                            {t.brands.map((b, bIdx) => (
                              <span key={bIdx} className="p-1 px-2.5 bg-white/5 rounded text-[10px] text-amber-300 border border-amber-400/10 uppercase">{b}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  }

                case 20:
                  // SLIDE 20: Testimonial 2 & 3 side-by-side
                  return (
                    <div className="flex flex-col gap-6 flex-grow text-left justify-center py-2">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-mono text-amber-500 tracking-[0.2em] uppercase">Client Testimonials (Cont.)</p>
                        <span className="text-xl font-mono text-zinc-400">Detailed Feedback</span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {CLIENT_TESTIMONIALS.slice(1).map((t, i) => (
                          <div key={i} className="bg-white/[0.02] border border-white/5 p-4 rounded-xl flex flex-col justify-between min-h-[160px]">
                            <p className="text-[11px] leading-relaxed text-zinc-300 italic font-serif">"{t.quote}"</p>
                            <div className="border-t border-white/5 pt-3 mt-3 flex items-center justify-between font-mono text-[9px]">
                              <div>
                                <p className="font-bold text-white text-xs">{t.company}</p>
                                <p className="text-zinc-400 font-sans">Official Endorsement</p>
                              </div>
                              <span className="bg-[#fbbf24] text-black font-semibold rounded p-1 px-2">{t.brands[0]}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );

                case 21:
                  // SLIDE 21: Thank you page
                  return (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center flex-grow text-center">
                      <div className="md:col-span-7 flex flex-col gap-4 text-left z-10 justify-center">
                        <span className="text-xs font-mono text-amber-500 tracking-[0.2em] uppercase">Pitch Deck Concluded</span>
                        <h1 className={`text-5xl sm:text-6xl font-black uppercase text-white font-sans tracking-tight`}>
                          Thank <br />
                          <span className={`text-transparent bg-clip-text bg-gradient-to-r ${currentTheme.id === 'emerald-gold' ? 'from-amber-400 to-yellow-200' : currentTheme.id === 'cosmic-neon' ? 'from-pink-500 to-cyan-300' : 'from-rose-500 to-amber-300'} italic font-serif`}>You!</span>
                        </h1>
                        <p className={`text-sm ${currentTheme.textBody} mt-2 max-w-md`}>
                          Let’s weave some magic together. Connect with Aksharam Solutions to scale your metrics.
                        </p>
                        <div className="flex gap-3 text-xs font-mono pt-2">
                          <span className="text-zinc-400">Email:</span>
                          <span className="text-white hover:underline cursor-pointer">sinhasriya230@gmail.com</span>
                        </div>
                      </div>

                      <div className="md:col-span-5 flex justify-center">
                        <ThankYouHeartDesign />
                      </div>
                    </div>
                  );

                default:
                  return <div>Loading stage...</div>;
              }
            })()}

            {/* Slide Index Progress bar and indicators */}
            <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-6 shrink-0 relative">
              <div className="flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                <span className="text-white font-bold">{String(currentSlide + 1).padStart(2, '0')}</span>
                <span>/</span>
                <span>{String(totalSlides).padStart(2, '0')}</span>
              </div>
              
              {/* Desktop bullets */}
              <div className="hidden md:flex gap-1">
                {Array.from({ length: totalSlides }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => jumpToSlide(i)}
                    className={`h-1 cursor-pointer transition-all ${
                      currentSlide === i ? 'w-5 bg-amber-400 rounded-full' : 'w-1.5 bg-white/20 rounded-full hover:bg-white/40'
                    }`}
                    title={`Slide ${i + 1}`}
                  />
                ))}
              </div>

              {/* Action Buttons slide index controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={prevSlide}
                  className="p-1 px-2.5 bg-white/5 hover:bg-white/10 border border-white/5 text-zinc-300 rounded-lg cursor-pointer hover:text-white transition-all flex items-center"
                  title="Previous Slide (← Arrow)"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                <button
                  onClick={() => setIsPlaying((p) => !p)}
                  className={`p-1 px-3 border rounded-lg cursor-pointer text-xs font-mono font-medium transition-all flex items-center gap-1 ${
                    isPlaying 
                      ? 'bg-[#10b981] border-[#10b981]/20 text-white' 
                      : 'bg-white/5 hover:bg-white/10 border-white/5 text-zinc-300 hover:text-white'
                  }`}
                  title={isPlaying ? 'Pause Slideshow (Spacebar)' : 'Play Autoplay 5s (Spacebar)'}
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 fill-current" />
                      <span className="hidden sm:inline">Play</span>
                    </>
                  )}
                </button>

                <button
                  onClick={nextSlide}
                  className="p-1 px-2.5 bg-white/5 hover:bg-white/10 border border-white/5 text-zinc-300 rounded-lg cursor-pointer hover:text-white transition-all flex items-center"
                  title="Next Slide (→ Arrow)"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation helper tip */}
      <div className="text-center font-mono text-[10px] text-zinc-400 tracking-wider mb-2 select-none select-none">
        Tip: Support keyboard navigation! Use <span className="text-amber-400 font-bold">Left/Right Arrow Keys</span> to glide or <span className="text-amber-400 font-bold">Spacebar</span> to play slideshow.
      </div>
    </div>
  );
}

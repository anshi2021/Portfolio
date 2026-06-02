import { useState, MouseEvent } from 'react';
import { motion } from 'motion/react';
import { Theme } from '../types.ts';
import {
  CORE_COMPETENCIES,
  SPECIALIZATIONS,
  CLIENT_CASE_STUDIES,
  ESTEEMED_CLIENT_LOGOS,
  CLIENT_TESTIMONIALS,
  SOCIAL_POSTS,
} from '../data.ts';
import { Heart, MessageCircle, ArrowUpRight, Mail, Compass, Star, ChevronDown } from 'lucide-react';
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

interface SinglePageViewProps {
  currentTheme: Theme;
}

export default function SinglePageView({ currentTheme }: SinglePageViewProps) {
  const [likesState, setLikesState] = useState<Record<string, number>>({});
  const [heartParticles, setHeartParticles] = useState<{ id: string; x: number; y: number }[]>([]);

  // Function to map sculpture name
  const renderSculpture = (type: string) => {
    switch (type) {
      case 'sculpture-puzzle':
        return <SculpturePuzzle className="h-44 w-auto" />;
      case 'sculpture-bulb':
        return <SculptureBulb className="h-44 w-auto animate-bounce-slow" />;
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

  const handleLike = (postId: string, e: MouseEvent) => {
    e.stopPropagation();
    setLikesState((prev) => ({
      ...prev,
      [postId]: (prev[postId] || 0) + 1,
    }));

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const particleId = Date.now().toString() + Math.random().toString();
    
    setHeartParticles((prev) => [...prev, { id: particleId, x, y }]);
    
    setTimeout(() => {
      setHeartParticles((prev) => prev.filter((p) => p.id !== particleId));
    }, 1500);
  };

  return (
    <div className="w-full flex flex-col gap-16 pb-16">
      
      {/* 1. HERO SECTION */}
      <section className={`w-full rounded-3xl p-6 sm:p-12 ${currentTheme.cardBg} relative overflow-hidden flex flex-col min-h-[500px] justify-center`}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 flex flex-col gap-5 text-left z-10">
            <div className="inline-flex items-center gap-2 p-1.5 px-3 bg-white/5 rounded-full border border-white/10 w-fit">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
              <span className="text-xs font-mono text-zinc-300">WEBSITE PORTFOLIO ACTIVE</span>
            </div>
            
            <h1 className="text-4xl sm:text-6xl font-black uppercase text-white leading-tight tracking-tight">
              We're The <br />
              <span className={`text-transparent bg-clip-text bg-gradient-to-r ${currentTheme.id === 'emerald-gold' ? 'from-amber-400 to-yellow-200' : currentTheme.id === 'cosmic-neon' ? 'from-pink-500 via-[#ab2ffc] to-cyan-400' : 'from-rose-500 via-orange-400 to-amber-300'} italic font-serif leading-snug`}>Brand Builders</span> <br />
              Behind the Screen!
            </h1>
            
            <p className={`text-lg sm:text-xl ${currentTheme.textBody} max-w-lg mt-1`}>
              Creativity <span className="text-amber-400">+</span> Data-Driven Strategy <span className="text-amber-400 font-serif">=</span> Successful Brand
            </p>

            <div className="flex flex-wrap gap-3 mt-4">
              <a href="#specialization" className={`p-3 px-6 rounded-2xl text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${currentTheme.accent} hover:scale-[1.03]`}>
                Explore Capabilities
              </a>
              <a href="#legacy" className="p-3 px-6 rounded-2xl text-xs font-semibold uppercase tracking-wider border border-white/10 hover:bg-white/5 text-white transition-all">
                About Aksharam Solutions
              </a>
            </div>
          </div>

          <div className="md:col-span-5 flex justify-center py-6 block relative">
            <div className="relative">
              <SculpturePuzzle className="h-64 sm:h-80 w-auto" />
              <div className="absolute top-2 -right-6 w-12 h-12 rounded-2xl bg-[#00ffff]/10 border border-[#00ffff]/20 flex items-center justify-center text-white text-base shadow-lg animate-pulse">
                ✦
              </div>
            </div>
          </div>
        </div>

        {/* Floating scroll down chevron */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-60 animate-bounce">
          <span className="text-[9px] font-mono tracking-widest text-zinc-400 uppercase">Scroll to Glimpse</span>
          <ChevronDown className="h-4 w-4 text-white" />
        </div>
      </section>

      {/* 2. ABOUT US: LEGACY SECTION */}
      <section id="legacy" className={`w-full rounded-2xl p-6 sm:p-10 ${currentTheme.cardBg} border border-white/5 relative flex flex-col gap-8`}>
        <div className="text-center max-w-2xl mx-auto flex flex-col gap-4">
          <span className="text-[10px] font-mono text-amber-500 tracking-[0.3em] uppercase">Who We Are</span>
          <h2 className="text-3xl sm:text-4xl font-serif text-white italic">Legacy</h2>
          <div className="h-0.5 w-16 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start max-w-5xl mx-auto">
          <div className={`space-y-4 text-sm sm:text-base leading-relaxed ${currentTheme.textBody}`}>
            <p>
              <strong className="text-white text-base">At Aksharam Solutions</strong>, we believe that technology and branding should work together to create meaningful business growth. We are a results-driven IT Solutions and Brand Building Agency dedicated to helping businesses establish a powerful digital presence, streamline operations, and scale with confidence.
            </p>
            <p>
              Our expertise spans across Web Design, Web Development, App Development, Digital Marketing, SEO Services, E-commerce Listing Management, Website Security Solutions, and Business Consulting & Strategy Building. By combining innovative technology with strategic thinking, we deliver solutions that not only look exceptional but also drive measurable results.
            </p>
          </div>
          <div className={`space-y-4 text-sm sm:text-base leading-relaxed ${currentTheme.textBody} md:border-l border-white/10 md:pl-8`}>
            <p>
              We partner with startups, SMEs, educational institutions, e-commerce brands, and growing enterprises to transform ideas into impactful digital experiences. From building high-performing websites and mobile applications to crafting growth-focused marketing strategies, our mission is to help businesses attract, engage, and retain their customers effectively.
            </p>
            <p>
              At Aksharam Solutions, every project is guided by creativity, precision, and a commitment to excellence. We don't just provide services—we build digital ecosystems that empower businesses to thrive in an ever-evolving marketplace.
            </p>
            <div className="pt-2">
              <strong className="text-amber-450 uppercase tracking-widest text-xs font-mono font-bold block bg-gradient-to-r from-amber-400 to-orange-400 text-transparent bg-clip-text">
                Building Brands. Empowering Businesses. Driving Growth.
              </strong>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE COMPETENCIES */}
      <section className="flex flex-col gap-8">
        <div className="text-left">
          <p className="text-xs font-mono text-amber-500 tracking-[0.2em] uppercase">Built Distinctly</p>
          <h2 className="text-2xl sm:text-3xl font-serif text-white uppercase">Our Core Competencies</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CORE_COMPETENCIES.map((comp, idx) => (
            <div key={idx} className="bg-white/[0.02] border border-white/5 p-6 rounded-2xl flex flex-col gap-4 text-center items-center hover:bg-white/[0.04] hover:border-white/10 transition-all">
              {renderSculpture(comp.statueType)}
              <div className="flex flex-col gap-2">
                <h3 className="font-semibold text-white text-base sm:text-lg font-serif">{comp.title}</h3>
                <p className={`text-xs leading-relaxed ${currentTheme.textBody}`}>{comp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. AREAS OF SPECIALIZATION GRID */}
      <section id="specialization" className="flex flex-col gap-8">
        <div className="text-left">
          <p className="text-xs font-mono text-amber-500 tracking-[0.2em] uppercase">Services Catalog</p>
          <h2 className="text-2xl sm:text-3xl font-serif text-white uppercase">Areas of Specialization</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SPECIALIZATIONS.map((spec, sIdx) => {
            // Support specialized illustrations mapping
            const getIllustrationCode = (type: string) => {
              switch (type) {
                case 'web-designer-team':
                  return <WebDesignerTeam className="h-44" />;
                case 'chart-dashboard':
                  return <PerformanceChartDesign className="h-44" />;
                case 'seo-analytics':
                  return <SeoAnalyticsDesign className="h-44" />;
                case 'writer-content':
                  return <WriterContentDesign className="h-44" />;
                case 'social-tree':
                  return <SocialTreeDesign className="h-44" />;
                case 'dash-charts':
                  return <DashChartsDesign className="h-44" />;
                case 'creative-drawing':
                  return <CreativeDrawingDesign className="h-44" />;
                case 'collaborative-handshake':
                  return <CollaborativeHandshakeDesign className="h-44" />;
                case 'camera-photograph':
                  return <CameraPhotographDesign className="h-44" />;
                case 'mobile-megaphone':
                  return <MobileMegaphoneDesign className="h-44" />;
                default:
                  return <PerformanceChartDesign className="h-44" />;
              }
            };

            return (
              <div key={spec.id} className={`flex flex-col justify-between rounded-2xl p-6 ${currentTheme.cardBg} border border-white/5 hover:border-white/15 transition-all`}>
                <div className="flex flex-col gap-3">
                  <span className="text-[10px] font-mono text-amber-400">SERVICE {sIdx + 1}/{SPECIALIZATIONS.length}</span>
                  <h3 className="text-lg sm:text-xl font-serif text-white font-bold">{spec.title}</h3>
                  <p className={`text-xs leading-relaxed ${currentTheme.textBody}`}>{spec.description}</p>
                </div>

                <div className="py-4 my-3 bg-black/20 rounded-xl flex justify-center border border-white/5">
                  {getIllustrationCode(spec.illustrationType)}
                </div>

                {spec.subservices && (
                  <div className="flex flex-col gap-1.5 border-t border-white/5 pt-3">
                    {spec.subservices.slice(0, 3).map((sub, i) => (
                      <div key={i} className="flex items-start gap-1.5 text-[11px] text-zinc-400">
                        <span className="text-amber-500">•</span>
                        <span>{sub}</span>
                      </div>
                    ))}
                    {spec.subservices.length > 3 && (
                      <span className="text-[9px] font-mono text-amber-400 select-none cursor-help mt-1 font-bold">
                        & {spec.subservices.length - 3} More capabilities included
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. CASE STUDIES BENTO COMPONENT */}
      <section className="flex flex-col gap-8">
        <div className="text-left">
          <p className="text-xs font-mono text-amber-500 tracking-[0.2em] uppercase">Proven Performance</p>
          <h2 className="text-2xl sm:text-3xl font-serif text-white uppercase">Campaign Case Studies</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CLIENT_CASE_STUDIES.map((c, idx) => (
            <div key={idx} className="bg-zinc-950/80 border border-white/5 rounded-2xl p-6 flex flex-col justify-between hover:border-white/10 transition-all gap-5">
              <div className="flex flex-col gap-3">
                <div className="p-1 px-2.5 bg-white/5 rounded text-[9px] font-mono text-amber-300 w-fit uppercase border border-white/5">
                  {c.category}
                </div>
                <h3 className="text-lg font-serif font-bold text-white leading-snug">{c.title}</h3>
                <p className={`text-xs leading-relaxed ${currentTheme.textBody}`}>{c.description}</p>
              </div>

              <div className="bg-[#090b11] border border-white/10 p-3.5 rounded-xl flex flex-col gap-2.5">
                <span className="text-[9px] font-mono text-zinc-400 text-center uppercase tracking-widest block">Attained ROI Metrics</span>
                <div className="grid grid-cols-3 gap-1 text-center">
                  {c.metrics.map((m, mIdx) => (
                    <div key={mIdx} className="flex flex-col gap-0.5 items-center justify-center p-1 bg-white/[0.02] rounded">
                      <span className="text-sm font-extrabold text-amber-400 tracking-tighter">{m.value}</span>
                      <span className="text-[8px] text-zinc-400 uppercase leading-snug font-sans scale-[0.9]">{m.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. SOCIAL POSTS CREATIVE SHOWCASE */}
      <section className="flex flex-col gap-8">
        <div>
          <p className="text-xs font-mono text-amber-500 tracking-[0.2em] uppercase">Cohesive Aesthetic Creative Grids</p>
          <h2 className="text-2xl sm:text-3xl font-serif text-white uppercase">Social Creatives Grid</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {SOCIAL_POSTS.map((post) => {
            const customLikes = (likesState[post.id] !== undefined)
              ? parseInt(post.likes.replace(/,/g, '')) + likesState[post.id]
              : parseInt(post.likes.replace(/,/g, ''));

            return (
              <div key={post.id} className="bg-zinc-950/80 border border-white/5 rounded-xl p-4 flex flex-col justify-between gap-3 shadow-md relative overflow-hidden group hover:scale-[1.02] transition-transform">
                <div className="flex items-center justify-between text-[9px] text-[#fbbf24] font-mono tracking-widest uppercase pb-1 border-b border-white/5 shrink-0">
                  <span>{post.brand}</span>
                  <span className="opacity-80 truncate max-w-[60px]">{post.tag}</span>
                </div>
                
                <div className="h-16 py-1 bg-white/5 rounded-md flex items-center justify-center p-2 text-center text-[10.5px] leading-snug font-sans text-white/95 text-ellipsis overflow-hidden shrink-0">
                  {post.title}
                </div>

                <div className="flex items-center justify-between font-mono text-[9px] text-zinc-400 select-none pt-1 shrink-0 relative">
                  <button
                    onClick={(e) => handleLike(post.id, e)}
                    className="flex items-center gap-1 text-pink-500 hover:text-pink-400 transition-all p-1 px-1.5 rounded hover:bg-pink-500/10 cursor-pointer"
                  >
                    <Heart className="h-3 w-3 fill-current animate-pulse" />
                    <span>{customLikes.toLocaleString()}</span>
                  </button>
                  
                  <div className="flex items-center gap-1 text-cyan-400">
                    <MessageCircle className="h-3 w-3" />
                    <span>{post.comments}</span>
                  </div>

                  {/* Particle emission */}
                  <div className="absolute inset-0 pointer-events-none overflow-visible">
                    {heartParticles.map((p) => (
                      <motion.div
                        key={p.id}
                        initial={{ scale: 0.5, y: 0, opacity: 1 }}
                        animate={{ scale: 1.5, y: -25, opacity: 0 }}
                        transition={{ duration: 1 }}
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
      </section>

      {/* 7. ESTEEMED CLIENTS */}
      <section className="flex flex-col gap-6 text-center py-4 bg-white/[0.01] rounded-2xl p-6 border border-white/5">
        <div className="text-center">
          <p className="text-xs font-mono text-amber-500 tracking-[0.2em] uppercase">Trusted Alliances</p>
          <h2 className="text-2xl sm:text-3xl font-serif text-white uppercase">Our Esteemed Clients</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-5 max-w-5xl mx-auto w-full">
          {ESTEEMED_CLIENT_LOGOS.map((cl, i) => (
            <div key={i} className="flex flex-col justify-center items-center bg-zinc-950/55 border border-white/5 p-6 rounded-xl hover:bg-white/5 hover:border-white/10 transition-all duration-300 min-h-[100px]">
              <span className="text-xs font-extrabold text-white tracking-widest font-sans uppercase text-center break-words leading-tight">{cl.text}</span>
              <span className="text-[10px] text-zinc-400 tracking-wider font-mono mt-2 text-center leading-normal">{cl.description}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 8. TESTIMONIALS SECTIONS */}
      <section className="flex flex-col gap-8">
        <div className="text-left">
          <p className="text-xs font-mono text-amber-500 tracking-[0.2em] uppercase">Client Endorsements</p>
          <h2 className="text-2xl sm:text-3xl font-serif text-white uppercase">What Brands Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CLIENT_TESTIMONIALS.map((t, idx) => (
            <div key={idx} className={`bg-white/[0.02] border border-white/5 p-6 rounded-2xl flex flex-col justify-between ${currentTheme.cardBg}`}>
              <div className="flex flex-col gap-3">
                <span className="text-3xl font-serif text-amber-400 select-none">“</span>
                <p className="text-xs leading-relaxed text-zinc-300 italic font-serif">"{t.quote}"</p>
              </div>

              <div className="border-t border-white/5 pt-4 mt-4 flex items-center justify-between font-mono text-[10px]">
                <div>
                  <p className="font-bold text-white font-sans text-xs">{t.company}</p>
                  <p className="text-zinc-500">Official Endorsement</p>
                </div>
                <span className="p-1 px-2.5 bg-amber-400/10 border border-amber-400/10 text-amber-300 uppercase rounded text-[9px] shrink-0">
                  {t.brands[0]}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. THANK YOU & CALL TO ACTION */}
      <section className={`w-full rounded-2xl p-6 sm:p-12 ${currentTheme.cardBg} border border-white/5 relative overflow-hidden flex flex-col justify-center`}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center text-center md:text-left">
          <div className="md:col-span-7 flex flex-col gap-4">
            <span className="text-xs font-mono text-amber-500 tracking-[0.2em] uppercase">Portfolio Concluded</span>
            <h1 className="text-4xl sm:text-6xl font-black uppercase text-white leading-tight">
              Thank <br />
              <span className={`text-transparent bg-clip-text bg-gradient-to-r ${currentTheme.id === 'emerald-gold' ? 'from-amber-400 to-yellow-200' : currentTheme.id === 'cosmic-neon' ? 'from-pink-500 to-cyan-300' : 'from-rose-500 to-amber-300'} italic font-serif`}>You!</span>
            </h1>
            <p className={`text-sm ${currentTheme.textBody} mt-2 max-w-sm mx-auto md:mx-0`}>
              Let’s build elegant digital solutions and scale your online business profitability. Partner with Aksharam Solutions.
            </p>
            
            <div className="flex flex-col gap-2 font-mono text-xs text-zinc-300 pt-3">
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <Mail className="h-4 w-4 text-amber-400" />
                <span>Email: sinhasriya230@gmail.com</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-15 justify-center md:col-span-5 flex">
            <ThankYouHeartDesign />
          </div>
        </div>
      </section>

    </div>
  );
}

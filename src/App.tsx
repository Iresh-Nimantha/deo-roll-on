import { useEffect, useRef, useState, useLayoutEffect, Suspense } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeroSection } from '@/src/components/HeroSection';
import { ProductSpecs } from '@/src/components/ProductSpecs';
import { FragranceStory } from '@/src/components/FragranceStory';
import { ProductCollection } from '@/src/components/ProductCollection';
import { Testimonials } from '@/src/components/Testimonials';
import { FAQ } from '@/src/components/FAQ';
import { FinalCTA } from '@/src/components/FinalCTA';
import { DioBottleRenderer } from '@/src/components/DioBottleRenderer';
import { Loader } from '@/src/components/Loader';
import { ProductProvider, useProduct } from '@/src/context/ProductContext';

gsap.registerPlugin(ScrollTrigger);

function Content() {
  const { product, direction } = useProduct();
  const [isCapLifted, setIsCapLifted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showNav, setShowNav] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const lastScrollY = useRef(0);

  useEffect(() => {
    // Hide loader after a short delay
    const timer = setTimeout(() => setLoading(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Dynamic show/hide
      if (currentScrollY <= 80) {
        setShowNav(true);
      } else if (currentScrollY > lastScrollY.current) {
        setShowNav(false);
      } else {
        setShowNav(true);
      }
      lastScrollY.current = currentScrollY;

      // Active section highlighting
      const sections = ['home', 'specs', 'story', 'collection', 'testimonials', 'faq'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!loading) {
      // 1. Reset/Set initial states for animation elements to avoid flash of final state
      gsap.set("#hero-bottle-anchor", { y: -800, scale: 0.6 });
      gsap.set(".main-bottle", { rotation: -25 });
      gsap.set(".hero-fg-layer", { y: 150, scale: 1.25, opacity: 0 });
      gsap.set(".hero-bg-layer", { scale: 1.25, opacity: 0 });
      gsap.set(".bottle-cap", { y: -150, opacity: 0 });

      // 2. Create the timeline
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.to(".hero-bg-layer", {
        scale: 1.12,
        opacity: 1,
        duration: 2.2,
        ease: "power3.out"
      }, 0)
      .to(".hero-fg-layer", {
        y: 0,
        scale: 1.18,
        opacity: 1,
        duration: 1.8,
      }, 0.1)
      .to("#hero-bottle-anchor", {
        y: 0,
        scale: 1,
        duration: 2.2,
        ease: "elastic.out(1, 0.75)"
      }, 0.2)
      .to(".main-bottle", {
        rotation: 0,
        duration: 2.2,
        ease: "elastic.out(1, 0.75)"
      }, 0.2)
      .to(".bottle-cap", {
        y: 0,
        opacity: 1,
        duration: 1.5,
        ease: "elastic.out(1.1, 0.6)",
      }, 0.8);
    }
  }, [loading]);

  useLayoutEffect(() => {
    const setupTransition = () => {
      const bottle = document.querySelector('.bottle-renderer') as HTMLElement;
      const heroAnchor = document.getElementById('hero-bottle-anchor') as HTMLElement;
      const specsSection = document.querySelector('.snap-start') as HTMLElement;

      if (!bottle || !heroAnchor || !specsSection) {
        console.warn("Missing elements, retrying...");
        return;
      }

      console.log("All elements found, initializing transition");

      // 1. PIN the ProductSpecs section without spacing so subsequent sections overlay it on scroll
      const pinTrigger = ScrollTrigger.create({
        trigger: specsSection,
        start: 'top top',
        end: '+=100%',
        pin: true,
        pinSpacing: false,
      });

      // 2. Cap lift when entering/active in specs (desktop only)
      const capTrigger = ScrollTrigger.create({
        trigger: specsSection,
        start: 'top center',
        end: 'bottom center',
        onToggle: (self) => {
          const isMobileView = window.innerWidth < 768;
          setIsCapLifted(isMobileView ? false : self.isActive);
        }
      });

      // 3. Fade bottle out dynamically in perfect sync as FragranceStory overlays it
      const fadeTrigger = ScrollTrigger.create({
        trigger: specsSection,
        start: 'top top',
        end: '+=100%',
        scrub: true,
        onUpdate: (self) => {
          gsap.set(bottle, { opacity: 1 - self.progress });
        }
      });

      // 4. Parallax Scroll Effect for Hero Section Layers (2.5D parallax)
      const parallaxTrigger = ScrollTrigger.create({
        trigger: '.main-hero-section',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          gsap.set(".hero-bg-layer", { y: self.progress * 80 });
          gsap.set(".hero-fg-layer", { y: self.progress * -100 });
          gsap.set(".hero-left-content", { y: self.progress * -60, opacity: 1 - self.progress * 1.5 });
          gsap.set(".hero-right-content", { y: self.progress * -60, opacity: 1 - self.progress * 1.5 });
        }
      });

      // 5. Continuous zero-latency tracking loop
      let animFrameId: number;
      const trackBottle = () => {
        const target = document.getElementById('bottle-target');
        if (target && heroAnchor && bottle) {
          const specsRect = specsSection.getBoundingClientRect();
          const targetRect = target.getBoundingClientRect();
          const heroRect = heroAnchor.getBoundingClientRect();

          let progress = 0; // 0 = fully hero anchor, 1 = fully specs target

          // Calculate absolute progress based on specs top coordinate
          if (specsRect.top > 0) {
            progress = Math.min(1, Math.max(0, 1 - (specsRect.top / window.innerHeight)));
          } else {
            progress = 1;
          }

          const x = heroRect.left + heroRect.width / 2 + (targetRect.left + targetRect.width / 2 - (heroRect.left + heroRect.width / 2)) * progress;
          const y = heroRect.top + heroRect.height / 2 + (targetRect.top + targetRect.height / 2 - (heroRect.top + heroRect.height / 2)) * progress;
          const w = heroRect.width + (targetRect.width - heroRect.width) * progress;
          const hVal = heroRect.height + (targetRect.height - heroRect.height) * progress;

          gsap.set(bottle, {
            x,
            y,
            width: w,
            height: hVal,
            xPercent: -50,
            yPercent: -50,
          });
        }
        animFrameId = requestAnimationFrame(trackBottle);
      };

      trackBottle();

      // Dynamic realignment on resize
      const handleResize = () => {
        ScrollTrigger.refresh();
      };
      window.addEventListener('resize', handleResize);

      // Refresh ScrollTrigger after setup
      ScrollTrigger.refresh();

      return () => {
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(animFrameId);
        pinTrigger.kill();
        capTrigger.kill();
        fadeTrigger.kill();
        parallaxTrigger.kill();
      };
    };

    // Delay to allow DOM + images to fully mount
    let cleanupResize: (() => void) | undefined;
    const timer = setTimeout(() => {
      cleanupResize = setupTransition();
    }, 600);

    return () => {
      clearTimeout(timer);
      if (cleanupResize) cleanupResize();
    };
  }, []);

  return (
    <>
      <Suspense fallback={<Loader />}>
        <AnimatePresence>
          {loading && <Loader />}
        </AnimatePresence>

        {/* Futuristic Floating Capsule Dock */}
        <motion.nav
          id="main-nav"
          initial={{ y: -100, opacity: 0 }}
          animate={
            loading
              ? { y: -100, opacity: 0 }
              : showNav
              ? { y: 0, opacity: 1, pointerEvents: 'all' }
              : { y: -100, opacity: 0, pointerEvents: 'none' }
          }
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          style={{
            borderColor: `${product.color}25`,
            boxShadow: `0 24px 48px -12px rgba(0,0,0,0.7), 0 0 30px ${product.color}15`,
            backdropFilter: 'blur(20px)',
          }}
          className="fixed top-6 left-4 right-4 md:left-1/2 md:-translate-x-1/2 z-[999] md:w-auto max-w-4xl mx-auto flex items-center justify-between gap-8 lg:gap-12 px-6 py-2.5 rounded-full bg-[#050607]/60 border shadow-2xl transition-all duration-700"
        >
          {/* Logo Brand with dynamic active glow badge */}
          <div className="flex items-center gap-2 px-1 py-0.5 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-white/5 border border-white/10 overflow-hidden shadow-inner">
              <img src="/favicon.png" alt="Dearo Logo" className="w-5 h-5 object-contain" />
              <motion.div 
                className="absolute inset-0 rounded-full opacity-30 blur-[4px]" 
                style={{ backgroundColor: product.color }}
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </div>
            <span className="text-sm font-bold font-serif tracking-[0.25em] text-white/95">DEARO</span>
          </div>

          {/* Luxury Floating Links */}
          <div className="hidden md:flex items-center gap-1 bg-white/[0.03] border border-white/[0.04] p-1 rounded-full">
            {[
              { id: 'home', label: 'Home' },
              { id: 'specs', label: 'Details' },
              { id: 'story', label: 'Story' },
              { id: 'collection', label: 'Collection' },
              { id: 'faq', label: 'FAQ' },
            ].map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="relative px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-500 cursor-pointer select-none"
                  style={{
                    color: isActive ? '#fff' : 'rgba(255, 255, 255, 0.55)',
                  }}
                >
                  {/* Dynamic background slider pill */}
                  {isActive && (
                    <motion.div
                      layoutId="active-nav-pill"
                      className="absolute inset-0 rounded-full -z-10 shadow-lg border border-white/10"
                      style={{ 
                        backgroundColor: product.color,
                        boxShadow: `0 4px 12px ${product.color}44, inset 0 1px 1px rgba(255,255,255,0.2)`
                      }}
                      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Quick Action Button */}
          <button
            onClick={() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })}
            style={{ 
              backgroundColor: product.color,
              boxShadow: `0 4px 14px ${product.color}44`
            }}
            className="text-white px-5 py-2 rounded-full font-bold hover:scale-[1.05] hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer text-xs tracking-widest uppercase font-semibold border border-white/10"
          >
            Buy Now
          </button>
        </motion.nav>

        <div className="fixed top-0 left-0 z-20 pointer-events-none w-full h-screen">
          <div className="absolute bottle-renderer">
            <DioBottleRenderer product={product} isCapLifted={isCapLifted} direction={direction} />
          </div>
        </div>
        
        <div id="home">
          <HeroSection isLoaded={!loading} />
        </div>
        <div id="specs">
          <ProductSpecs product={product} />
        </div>
        <div id="story">
          <FragranceStory />
        </div>
        <div id="collection">
          <ProductCollection />
        </div>
        <div id="testimonials">
          <Testimonials />
        </div>
        <div id="faq">
          <FAQ />
        </div>
        <FinalCTA />
      </Suspense>
    </>
  );
}

export default function App() {
  return (
    <ProductProvider>
      <Content />
    </ProductProvider>
  );
}


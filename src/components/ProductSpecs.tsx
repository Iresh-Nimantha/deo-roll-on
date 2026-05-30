import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef } from 'react';
import { Product } from '../data';
import * as Lucide from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ProductSpecsProps {
  product: Product;
}

export function ProductSpecs({ product }: ProductSpecsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const springConfig = { stiffness: 90, damping: 25 };
  const contentY = useSpring(useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]), springConfig);
  
  // Exquisite outward reveal: details bloom from behind the centered bottle as scroll advances
  const revealLeftX = useSpring(useTransform(scrollYProgress, [0.15, 0.45], ["60%", "0%"]), springConfig);
  const revealRightX = useSpring(useTransform(scrollYProgress, [0.15, 0.45], ["-60%", "0%"]), springConfig);
  const revealOpacity = useSpring(useTransform(scrollYProgress, [0.15, 0.45], [0, 1]), springConfig);
  const revealScale = useSpring(useTransform(scrollYProgress, [0.15, 0.45], [0.85, 1]), springConfig);

  const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 1024;
  
  return (
    <section 
        ref={containerRef}
        className="min-h-[85vh] lg:min-h-screen py-12 md:py-24 flex items-center overflow-x-hidden overflow-y-visible relative isolate bg-[#f4f7f5] snap-start snap-always"
    >
      {/* Premium Background Gradient Halo */}
      <motion.div 
        className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] rounded-full blur-[140px] opacity-60 -z-10 transition-all duration-700"
        style={{ 
            background: `radial-gradient(circle, ${product.color}22 0%, transparent 70%)` 
        }}
      />

      <div className="max-w-7xl mx-auto w-full px-6 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
        
        {/* Info Column (Left) */}
        <motion.div 
            style={{ 
                y: isDesktop ? contentY : 0,
                x: isDesktop ? revealLeftX : 0,
                opacity: isDesktop ? revealOpacity : 1,
                scale: isDesktop ? revealScale : 1
            }}
            className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left gap-3 lg:gap-5 relative z-10"
        >
            <span className="tracking-[0.3em] text-[10px] sm:text-xs font-bold uppercase transition-colors duration-500" style={{ color: product.color }}>New Formula</span>
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-serif text-[#0e1f15] tracking-tight leading-none">{product.name}</h2>
            <p className="text-sm sm:text-base lg:text-lg text-[#0e1f15]/70 italic font-light">{product.sub}</p>
            <div className="h-px w-20 my-2 lg:my-3 transition-colors duration-500" style={{ backgroundColor: `${product.color}40` }} />
            <p className="text-xs sm:text-sm lg:text-base text-[#0e1f15]/80 font-light leading-relaxed max-w-md">
                Experience luxury redefined with our latest deodorant formulation, crafted for your daily confidence and active life.
            </p>
            
            {/* Small Feature Grid */}
            <div className="grid grid-cols-3 gap-4 mt-2">
                {[
                    { label: 'Protection', icon: Lucide.ShieldCheck },
                    { label: 'Skin Friendly', icon: Lucide.Droplets },
                    { label: 'Freshness', icon: Lucide.Wind }
                ].map(({ label, icon: Icon }) => (
                    <div key={label} className="flex flex-col items-center gap-1.5">
                        <div className="p-2 bg-white/70 backdrop-blur rounded-full shadow-sm transition-colors duration-500" style={{ color: product.color }}>
                            <Icon size={16} />
                        </div>
                        <span className="text-[8px] uppercase tracking-widest text-[#0e1f15]/70 text-center font-bold">{label}</span>
                    </div>
                ))}
            </div>

            <button 
                style={{ backgroundColor: product.color }}
                className="mt-3 px-6 py-2.5 sm:px-8 sm:py-3.5 text-white rounded-full text-xs font-semibold tracking-wider hover:brightness-110 hover:shadow-xl transition-all duration-300 w-fit cursor-pointer shadow-md"
            >
                Shop Now
            </button>
        </motion.div>

        {/* Bottle Display Zone - Constrained Center */}
        <div className="lg:col-span-4 h-[240px] sm:h-[300px] lg:h-[80vh] flex justify-center items-center z-20 pointer-events-none my-6 lg:my-0">
            <motion.div 
                id="bottle-target" 
                className="relative w-[clamp(145px,20vw,192px)] h-[clamp(195px,28vw,256px)] flex items-center justify-center transform-gpu"
            >
                {/* Glow Halo */}
                <div 
                    style={{ backgroundColor: product.color }}
                    className="absolute bottom-[-15%] w-full h-12 rounded-full blur-[25px] opacity-40 z-0 transition-colors duration-700"
                />
            </motion.div>
        </div>

        {/* Feature Cards Column (Right) */}
        <motion.div 
            style={{ 
                y: isDesktop ? contentY : 0,
                x: isDesktop ? revealRightX : 0,
                opacity: isDesktop ? revealOpacity : 1,
                scale: isDesktop ? revealScale : 1
            }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.1 }}
            variants={{
                visible: { transition: { staggerChildren: 0.15 } }
            }}
            className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3 lg:gap-4 z-10"
        >
             {[
                  { title: '72 Hour Protection', icon: Lucide.ShieldCheck },
                  { title: 'Anti-Perspirant', icon: Lucide.Droplets },
                  { title: 'Double Layer Protection', icon: Lucide.Zap }
             ].map((feature) => {
                  const Icon = feature.icon;
                  
                  return (
                  <motion.div 
                     key={feature.title}
                     variants={{
                          hidden: { opacity: 0, y: 30, scale: 0.95 },
                          visible: { opacity: 1, y: 0, scale: 1 }
                     }}
                     transition={{ type: "spring", stiffness: 100, damping: 20 }}
                     className="p-3.5 sm:p-5 lg:p-6 bg-white/60 backdrop-blur-md rounded-xl sm:rounded-2xl lg:rounded-3xl border border-white/80 transition-all duration-300 shadow-sm hover:shadow-md flex flex-row sm:flex-col lg:flex-row items-center gap-3 sm:gap-2 lg:gap-4 transform-gpu text-left sm:text-center lg:text-left cursor-pointer"
                     style={{ borderColor: 'rgba(255,255,255,0.8)' }}
                     onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = `${product.color}40`;
                     }}
                     onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.8)';
                     }}
                  >
                     <div className="p-2 bg-white rounded-full shadow-sm transition-colors duration-500" style={{ color: product.color }}>
                        <Icon size={18} />
                      </div>
                     <h3 className="text-[10px] lg:text-xs font-bold text-[#0e1f15] tracking-wider uppercase leading-snug">{feature.title}</h3>
                  </motion.div>
                  );
              })}
        </motion.div>
      </div>

      {/* Bottom Info Bar */}
      <div className="absolute bottom-6 md:bottom-12 w-full px-6 lg:px-16 hidden sm:block">
          <div className="max-w-7xl mx-auto border-t border-[#0e1f15]/10 pt-6 md:pt-8 grid grid-cols-3 text-center">
              {['Premium Quality', 'Dermatologically Tested', 'For Everyone'].map((text) => (
                  <span key={text} className="text-[10px] md:text-xs uppercase tracking-[0.2em] font-semibold text-[#0e1f15]/50">{text}</span>
              ))}
          </div>
      </div>

    </section>
  );
}

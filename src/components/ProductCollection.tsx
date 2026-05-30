import { useRef, useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ChevronLeft, ChevronRight, Leaf } from "lucide-react";
import { products } from "../data";

const FALLBACK_ACCENT = "#d4af37";

// ─── Card ─────────────────────────────────────────────────────────────────────

function ProductCard({
  product,
  isCenter,
}: {
  product: (typeof products)[0];
  isCenter: boolean;
}) {
  const accent = product.color ?? FALLBACK_ACCENT;
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ scale: isCenter ? 1.04 : 1.02 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={`
        relative w-full h-full
        rounded-3xl overflow-hidden
        flex flex-col items-center justify-between
        py-10 px-6
        border
        transition-all duration-500
      `}
      style={{
        borderColor: isCenter ? (isHovered ? `${accent}70` : `${accent}40`) : "rgba(255, 255, 255, 0.05)",
        background: isCenter
          ? `radial-gradient(ellipse at 50% 0%, ${accent}1d 0%, #09130e 80%)`
          : "linear-gradient(160deg, #0d1712 0%, #050a08 100%)",
        transformStyle: "preserve-3d",
        boxShadow: isCenter
          ? isHovered
            ? `0 0 0 1.5px ${accent}40, 0 40px 96px rgba(0,0,0,0.75), 0 0 80px ${accent}20`
            : `0 0 0 1px ${accent}25, 0 32px 80px rgba(0,0,0,0.65), 0 0 60px ${accent}10`
          : isHovered
            ? "0 24px 64px rgba(0,0,0,0.6)"
            : "0 16px 48px rgba(0,0,0,0.5)",
      }}
    >
      {/* Nature themed watermark leaf */}
      <div
        className="absolute -right-8 -bottom-8 pointer-events-none transform -rotate-12 select-none z-0 transition-colors duration-500"
        style={{ transform: "translateZ(5px)", color: `${accent}10` }}
      >
        <Leaf size={140} strokeWidth={1} />
      </div>

      {/* Glow blob */}
      {isCenter && (
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-56 h-56 rounded-full -translate-y-1/2 pointer-events-none transition-all duration-700"
          style={{ background: `radial-gradient(circle, ${accent}22 0%, transparent 70%)` }}
        />
      )}

      {/* Bottle */}
      <motion.img
        src={product.bottle}
        alt={product.name}
        className="relative h-[180px] sm:h-[220px] md:h-[240px] object-contain z-20 pointer-events-none mt-6"
        style={{ transform: "translateZ(65px)" }}
        animate={isCenter ? (isHovered ? {
          y: 12,
          scale: 1.06,
        } : {
          y: [6, 2, 6],
          scale: 1,
        }) : {
          y: 0,
          scale: 1,
        }}
        transition={isCenter ? {
          y: isHovered ? { type: "spring", stiffness: 150, damping: 12 } : { repeat: Infinity, duration: 2.5, ease: "easeInOut" },
          scale: { duration: 0.25 }
        } : {
          type: "spring", stiffness: 120, damping: 15
        }}
      />

      {/* Text */}
      <div className="relative z-30 text-center mt-auto" style={{ transform: "translateZ(50px)" }}>
        <h3
          className="font-serif text-base sm:text-lg md:text-xl font-normal tracking-wide"
          style={{ color: isCenter ? "#fff" : "rgba(255,255,255,0.7)" }}
        >
          {product.name}
        </h3>
        <p
          className="text-[10px] sm:text-xs uppercase tracking-[0.22em] mt-2 transition-colors duration-500 font-bold"
          style={{ color: isCenter ? accent : "rgba(255,255,255,0.3)" }}
        >
          {product.sub}
        </p>

        {/* Price / CTA — only on center */}
        <AnimatePresence>
          {isCenter && (
            <motion.div
              key="cta"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.35, delay: 0.1 }}
              className="mt-4"
            >
              <button
                className="text-xs uppercase tracking-[0.18em] px-5 py-2 rounded-full border transition-all duration-300 cursor-pointer font-semibold"
                style={{
                  borderColor: `${accent}50`,
                  color: accent,
                  background: `${accent}12`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = accent;
                  e.currentTarget.style.color = "#000";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = `${accent}12`;
                  e.currentTarget.style.color = accent;
                }}
              >
                Explore
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// ─── Background ambient layer ─────────────────────────────────────────────────

function AmbientBg({ accent }: { accent: string }) {
  return (
    <motion.div
      key={accent}
      className="absolute inset-0 pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      style={{
        background: `radial-gradient(ellipse 60% 40% at 50% 100%, ${accent}12 0%, transparent 70%)`,
      }}
    />
  );
}

// ─── Arrow button ─────────────────────────────────────────────────────────────

function Arrow({
  dir,
  onClick,
  accent,
}: {
  dir: "left" | "right";
  onClick: () => void;
  accent: string;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={dir === "left" ? "Previous" : "Next"}
      className={`
        absolute top-1/2 -translate-y-1/2 z-50
        flex items-center justify-center
        w-9 h-9 sm:w-11 sm:h-11 rounded-full
        border border-white/10
        bg-white/[0.04] hover:bg-white/10
        backdrop-blur-md
        transition-all duration-200
        ${dir === "left" ? "left-2 sm:left-4" : "right-2 sm:right-4"}
      `}
      style={{ boxShadow: `0 0 0 0px ${accent}` }}
      onMouseEnter={(e) =>
        gsap.to(e.currentTarget, { boxShadow: `0 0 0 1.5px ${accent}66`, duration: 0.2 })
      }
      onMouseLeave={(e) =>
        gsap.to(e.currentTarget, { boxShadow: `0 0 0 0px ${accent}00`, duration: 0.25 })
      }
    >
      {dir === "left" ? (
        <ChevronLeft size={18} className="text-white/70" />
      ) : (
        <ChevronRight size={18} className="text-white/70" />
      )}
    </button>
  );
}

// ─── Main carousel ────────────────────────────────────────────────────────────

type Product = (typeof products)[0];

export function ProductCollection() {
  const [active, setActive] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const wrapperRefs = useRef<(HTMLDivElement | null)[]>([]);
  const N = products.length;

  const accent = (products[active] as Product).color ?? FALLBACK_ACCENT;

  // GSAP layout
  const layoutCards = useCallback(
    (instant = false) => {
      // Responsive spread based on viewport
      const vw = window.innerWidth;
      const spread = vw < 480 ? 150 : vw < 768 ? 190 : vw < 1024 ? 230 : 270;

      wrapperRefs.current.forEach((el, i) => {
        if (!el) return;

        // Shortest circular offset
        let offset = i - active;
        if (offset > N / 2) offset -= N;
        if (offset < -N / 2) offset += N;

        const abs = Math.abs(offset);
        const isCenter = offset === 0;

        const x = offset * spread;
        const scale = isCenter ? 1.18 : abs === 1 ? 0.88 : 0.72;
        const rotateY = offset * -22;
        const z = isCenter ? 0 : -abs * 90;
        const opacity = abs > 2 ? 0 : isCenter ? 1 : 1 - abs * 0.28;
        const zIndex = 30 - abs * 8;

        gsap.to(el, {
          x,
          scale,
          rotateY,
          z,
          opacity,
          zIndex,
          duration: instant ? 0 : 0.7,
          ease: "power3.out",
          onComplete: isCenter ? () => setIsAnimating(false) : undefined,
        });
      });
    },
    [active, N]
  );

  useEffect(() => {
    layoutCards(false);
  }, [active, layoutCards]);

  // Re-layout on resize
  useEffect(() => {
    const handleResize = () => layoutCards(true);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [layoutCards]);

  const goTo = (idx: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActive(((idx % N) + N) % N);
  };

  // Keyboard & swipe
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goTo(active + 1);
      if (e.key === "ArrowLeft") goTo(active - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, isAnimating]);

  let touchStart = 0;
  const onTouchStart = (e: React.TouchEvent) => (touchStart = e.touches[0].clientX);
  const onTouchEnd = (e: React.TouchEvent) => {
    const dx = e.changedTouches[0].clientX - touchStart;
    if (Math.abs(dx) > 44) goTo(dx < 0 ? active + 1 : active - 1);
  };

  return (
    <section
      className="relative py-20 md:py-32 overflow-hidden text-white select-none z-30 shadow-[0_-20px_50px_rgba(0,0,0,0.5)]"
      style={{
        background: "#050c08",
        minHeight: "640px",
      }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Ambient background */}
      <AnimatePresence mode="wait">
        <AmbientBg key={accent} accent={accent} />
      </AnimatePresence>

      {/* Subtle radial from top */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_80%_40%_at_50%_0%,rgba(255,255,255,0.03)_0%,transparent_100%)]" />

      {/* Floating decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
        <motion.div 
          animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[10%] left-[8%] text-white/5"
        >
          <Leaf size={48} style={{ color: accent }} />
        </motion.div>
        <motion.div 
          animate={{ y: [0, 20, 0], rotate: [0, -15, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[15%] left-[12%] text-white/5"
        >
          <Leaf size={64} style={{ color: accent }} />
        </motion.div>
        <motion.div 
          animate={{ y: [0, -25, 0], rotate: [0, 12, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-[20%] right-[10%] text-white/5"
        >
          <Leaf size={56} style={{ color: accent }} />
        </motion.div>
        <motion.div 
          animate={{ y: [0, 15, 0], rotate: [0, -8, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute bottom-[20%] right-[8%] text-white/5"
        >
          <Leaf size={40} style={{ color: accent }} />
        </motion.div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl font-serif text-center mb-16 md:mb-24 font-normal tracking-wide"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Our Collection
        </motion.h2>

        {/* Stage */}
        <div
          className="relative flex items-center justify-center"
          style={{ height: "clamp(440px, 55vw, 520px)", perspective: "1400px" }}
        >
          <Arrow dir="left" onClick={() => goTo(active - 1)} accent={accent} />

          {(products as Product[]).map((product, i) => (
            <div
              key={product.id}
              ref={(el) => { wrapperRefs.current[i] = el; }}
              className="absolute"
              style={{
                width: "clamp(180px, 22vw, 248px)",
                height: "clamp(320px, 40vw, 420px)",
                transformStyle: "preserve-3d",
                willChange: "transform, opacity",
              }}
            >
              <ProductCard product={product} isCenter={i === active} />
            </div>
          ))}

          <Arrow dir="right" onClick={() => goTo(active + 1)} accent={accent} />
        </div>

        {/* Dot indicators */}
        <div className="flex items-center justify-center gap-2 mt-10">
          {(products as Product[]).map((p, i) => {
            const a = p.color ?? FALLBACK_ACCENT;
            return (
              <button
                key={p.id}
                onClick={() => goTo(i)}
                aria-label={`Go to ${p.name}`}
                className="rounded-full transition-all duration-400"
                style={{
                  width: i === active ? "22px" : "6px",
                  height: "6px",
                  background: i === active ? a : "rgba(255,255,255,0.22)",
                  boxShadow: i === active ? `0 0 8px ${a}88` : "none",
                }}
              />
            );
          })}
        </div>

        {/* Active product info */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="text-center mt-7"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35 }}
          >
            <p className="text-sm text-white/40 uppercase tracking-[0.2em] font-bold">
              {(products[active] as Product).sub}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
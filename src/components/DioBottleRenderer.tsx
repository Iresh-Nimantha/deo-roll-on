import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../data';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface DioBottleRendererProps {
  product: Product;
  isCapLifted: boolean;
  className?: string; // For positioning
  direction?: number; // 1 for next, -1 for prev
}

// Hardcoded defaults (previously from MobileAdjustContext)
const MOBILE_SETTINGS = {
  bottleScale: 1.0,
  bottleX: 0,
  bottleY: 0,
  capScale: 0.8,
  capX: 0,
  capY: -32,
};

export const DioBottleRenderer = ({ product, isCapLifted, className, direction }: DioBottleRendererProps) => {
  const capRef = useRef<HTMLImageElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 768;

  useEffect(() => {
    if (capRef.current) {
      gsap.to(capRef.current, {
        y: isCapLifted ? -100 : 0,
        duration: 0.6,
        ease: "power2.out"
      });
    }
  }, [isCapLifted]);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '60vw' : '-60vw',
      scale: 0.7,
      opacity: 0,
      rotate: direction > 0 ? 15 : -15,
    }),
    center: {
      x: 0,
      y: 0,
      scale: 1,
      opacity: 1,
      rotate: 0,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? '-60vw' : '60vw',
      scale: 0.7,
      opacity: 0,
      rotate: direction > 0 ? -15 : 15,
    }),
  };

  return (
    <div className={`relative ${className} w-full h-full flex items-center justify-center`} ref={containerRef}>
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={product.id}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            duration: 0.75,
            ease: [0.16, 1, 0.3, 1]
          }}
          style={{ transformOrigin: 'bottom center' }}
          className="absolute main-bottle"
        >
          {/* Bottle Image */}
          <img
            src={product.bottle}
            alt={product.name}
            className="w-full h-auto drop-shadow-2xl transition-all duration-100 ease-out"
            referrerPolicy="no-referrer"
            style={{
              transform: isMobile ? `scale(${MOBILE_SETTINGS.bottleScale}) translate(${MOBILE_SETTINGS.bottleX}px, ${MOBILE_SETTINGS.bottleY}px)` : undefined,
              transformOrigin: 'bottom center'
            }}
          />

          {/* Cap Wrapper & Image */}
          <div
            style={isMobile ? {
              transform: `scale(${MOBILE_SETTINGS.capScale}) translate(${MOBILE_SETTINGS.capX}px, ${MOBILE_SETTINGS.capY}px)`,
              transformOrigin: 'bottom center',
              transition: 'transform 0.1s ease-out'
            } : undefined}
            className="absolute top-0 left-[-15px] md:left-0 w-[122px] md:w-[127px] h-[134.7px] md:h-[139.7px]"
          >
            <img
              ref={capRef}
              src={product.cap}
              alt={product.name}
              className={`w-full h-full pl-[3px] ${product.capOffset} mt-[9px] drop-shadow-lg bottle-cap`}
              referrerPolicy="no-referrer"
              style={{
                transformOrigin: 'bottom center'
              }}
            />
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

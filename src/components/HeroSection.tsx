import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { products } from '../data';
import { useProduct } from '../context/ProductContext';
import { useState, useEffect, useRef } from 'react';

interface HeroSectionProps {
    isLoaded: boolean;
}

export function HeroSection({ isLoaded }: HeroSectionProps) {
    const { index, setIndex, product, setDirection } = useProduct();
    const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);
    const [showNav, setShowNav] = useState(true);
    const lastScrollY = useRef(0);

    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            if (currentScrollY <= 80) {
                setShowNav(true);
            } else if (currentScrollY > lastScrollY.current) {
                setShowNav(false);
            } else {
                setShowNav(true);
            }
            lastScrollY.current = currentScrollY;
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const changeProduct = (newIndex: number) => {
        let dir = newIndex - index;
        if (newIndex === 0 && index === products.length - 1) dir = 1;
        else if (newIndex === products.length - 1 && index === 0) dir = -1;
        setDirection(dir > 0 ? 1 : -1);
        setIndex((newIndex + products.length) % products.length);
    };

    const isMobile = windowWidth < 768;

    return (
        <div className="relative min-h-screen md:h-screen transition-all duration-700 flex flex-col overflow-hidden text-white main-hero-section">

            {/* Background Video (Layer 1 - Slowest) */}
            <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover z-0 scale-[1.12] origin-center hero-bg-layer"
            >
                <source src="https://raw.githubusercontent.com/Iresh-Nimantha/test-img-upload/main/diaro/Animate_river.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-black/35 z-[1] pointer-events-none"></div>

            {/* Section Merging Bottom Gradient */}
            <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#f4f7f5] via-[#f4f7f5]/80 to-transparent z-[1.5] pointer-events-none" />

            {/* Foreground Layer (Layer 2 - Medium) */}
            <img
                src="https://raw.githubusercontent.com/Iresh-Nimantha/test-img-upload/refs/heads/main/diaro/herobg.png"
                alt="Foreground nature elements"
                className="absolute inset-0 w-full h-full object-cover z-[2] pointer-events-none scale-[1.18] origin-bottom hero-fg-layer"
                referrerPolicy="no-referrer"
            />



            {/* Main Content Container (Flex column on mobile, grid on desktop) */}
            <div className="flex-grow relative w-full max-w-7xl mx-auto flex flex-col md:grid md:grid-cols-3 justify-center items-center z-10 pt-28 sm:pt-24 md:pt-20 pb-8 px-6 lg:px-8 gap-4 md:gap-0 select-none">

                {/* Left Content */}
                <div className="flex flex-col justify-center items-center md:items-start gap-3 lg:gap-5 text-center md:text-left order-1 md:order-1 mt-4 md:mt-0 hero-left-content">
                    <motion.span
                        initial={{ opacity: 0, x: -20 }}
                        animate={isLoaded ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        style={{ color: product.color }}
                        className="text-xs tracking-[0.25em] uppercase font-semibold filter drop-shadow-[0_0_8px_rgba(255,255,255,0.15)]"
                    >
                        Luxury Collection
                    </motion.span>
                    <motion.h1
                        key={product.id + 'name'}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isLoaded ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="font-serif text-3xl sm:text-4xl lg:text-6xl tracking-tight leading-none text-center md:text-left"
                    >
                        {product.name}
                    </motion.h1>
                    <motion.p
                        key={product.id + 'sub'}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isLoaded ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="font-sans text-xs sm:text-sm lg:text-base text-white/80 tracking-wide leading-relaxed max-w-md text-center md:text-left"
                    >
                        Experience the ultimate in freshness and luxury. {product.sub}.
                    </motion.p>
                    <motion.div 
                        initial={{ opacity: 0, y: 15 }}
                        animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="flex flex-wrap gap-2 mt-2 w-full justify-center md:justify-start z-20"
                    >
                        <button
                            style={{ borderColor: `${product.color}50` }}
                            className="px-4 py-2 border rounded-full text-[10px] sm:text-xs font-semibold uppercase tracking-wider hover:text-black transition-all duration-300 cursor-pointer"
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = product.color;
                                e.currentTarget.style.borderColor = product.color;
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = 'transparent';
                                e.currentTarget.style.borderColor = `${product.color}50`;
                            }}
                        >
                            Discover
                        </button>
                        <button
                            style={{ backgroundColor: `${product.color}15`, color: product.color }}
                            className="px-4 py-2 rounded-full text-[10px] sm:text-xs font-semibold uppercase tracking-wider hover:bg-opacity-30 transition-all duration-300 cursor-pointer"
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = `${product.color}30`;
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = `${product.color}15`;
                            }}
                        >
                            Explore Notes
                        </button>
                    </motion.div>
                </div>

                {/* Center Bottle Anchor (Layer 3 - Fastest) */}
                <div className="relative w-full h-[240px] sm:h-[300px] md:h-[450px] lg:h-[500px] flex items-center justify-center order-2 md:order-2">
                    <button
                        onClick={() => changeProduct(index - 1)}
                        className="flex absolute left-2 lg:left-0 p-2 sm:p-2.5 md:p-3 rounded-full bg-white/10 backdrop-blur z-20 hover:bg-white/20 transition-all text-white cursor-pointer"
                        style={{ border: `1px solid ${product.color}30` }}
                    >
                        <ChevronLeft className="w-5 h-5 md:w-7 md:h-7" />
                    </button>
                    <div id="hero-bottle-anchor" className="w-[clamp(145px,20vw,192px)] h-[clamp(195px,28vw,256px)] flex items-center justify-center filter drop-shadow-2xl transition-transform duration-300 translate-y-[5px] md:translate-y-0" />
                    <button
                        onClick={() => changeProduct(index + 1)}
                        className="flex absolute right-2 lg:right-0 p-2 sm:p-2.5 md:p-3 rounded-full bg-white/10 backdrop-blur z-20 hover:bg-white/20 transition-all text-white cursor-pointer"
                        style={{ border: `1px solid ${product.color}30` }}
                    >
                        <ChevronRight className="w-5 h-5 md:w-7 md:h-7" />
                    </button>
                </div>

                {/* Right Details Panel */}
                <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={isLoaded ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="flex flex-col justify-center items-center md:items-end text-center md:text-right gap-1.5 md:gap-3 order-3 mt-2 md:mt-0 hero-right-content"
                >
                    <div className="text-3xl lg:text-6xl font-serif text-white/40 font-bold leading-none">0{index + 1}</div>
                    <div className="text-[10px] lg:text-sm tracking-widest uppercase text-white/90">Collection: {product.name}</div>
                    <div className="w-12 h-0.5" style={{ backgroundColor: product.color }}></div>
                    <p className="text-[10px] italic text-white/50 max-w-xs">{product.sub}</p>
                    <div className="w-full max-w-[150px] md:max-w-[200px] h-0.5 bg-white/10 rounded-full mt-1.5">
                        <div className="h-full rounded-full transition-all duration-300" style={{ width: `${((index + 1) / products.length) * 100}%`, backgroundColor: product.color }}></div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

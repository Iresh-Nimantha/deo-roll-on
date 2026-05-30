import { motion } from 'framer-motion';
import { Droplets, Wind, Sparkles } from 'lucide-react';
import { useProduct } from '../context/ProductContext';
import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function FragranceStory() {
  const { product } = useProduct();
  const accent = product.color;

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.fragrance-story-section',
        {
          yPercent: 12,
          opacity: 0.9,
        },
        {
          yPercent: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.fragrance-story-section',
            start: 'top bottom',
            end: 'top top',
            scrub: 0.8,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const notes = [
    {
      name: 'Aqua Fresh',
      icon: Droplets,
    },
    {
      name: 'Lavender Essence',
      icon: Sparkles,
    },
    {
      name: 'Soft Musk',
      icon: Wind,
    },
  ];

  return (
    <section
      className="
        fragrance-story-section
        relative
        min-h-screen
        grid
        grid-cols-1
        lg:grid-cols-2
        overflow-hidden
        text-white
        bg-[radial-gradient(circle_at_top_left,#122019_0%,#080c0d_45%,#050607_100%)]
        z-30
        shadow-[0_-20px_50px_rgba(0,0,0,0.55)]
      "
    >
      {/* Ambient Glow */}
      <div
        className="
          absolute
          right-0
          top-1/2
          -translate-y-1/2
          w-[700px]
          h-[700px]
          rounded-full
          blur-[180px]
          pointer-events-none
        "
        style={{
          background: `${accent}15`,
        }}
      />

      {/* LEFT SIDE IMAGE */}
      <div className="relative h-[50vh] lg:h-full overflow-hidden">
        {/* Background Image */}
        <div
          className="
            absolute
            inset-0
            bg-cover
            bg-center
            scale-105
            transition-transform
            duration-1000
          "
          style={{
            backgroundImage:
              "url('https://raw.githubusercontent.com/Iresh-Nimantha/test-img-upload/refs/heads/main/diaro/aboutleft.png')",
          }}
        />

        {/* Cinematic Overlay */}
        <div className="absolute inset-0 bg-black/20" />

        {/* Vignette */}
        <div
          className="
            absolute
            inset-0
            bg-[radial-gradient(circle_at_center,transparent_35%,rgba(0,0,0,0.55)_100%)]
          "
        />

        {/* Desktop Right Blend */}
        <div
          className="
            hidden
            lg:block
            absolute
            top-0
            right-0
            h-full
            w-80
            bg-gradient-to-r
            from-transparent
            via-[#080c0d]/70
            to-[#080c0d]
          "
        />

        {/* Mobile Bottom Blend */}
        <div
          className="
            lg:hidden
            absolute
            bottom-0
            left-0
            w-full
            h-32
            bg-gradient-to-b
            from-transparent
            via-[#080c0d]/60
            to-[#080c0d]
          "
        />
      </div>

      {/* RIGHT CONTENT */}
      <div
        className="
          relative
          flex
          flex-col
          justify-center
          px-8
          sm:px-12
          lg:px-20
          xl:px-28
          py-16
          lg:py-0
        "
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <span
            className="
              block
              uppercase
              tracking-[0.25em]
              text-xs
              font-medium
            "
            style={{ color: accent }}
          >
            Inspired By Nature
          </span>

          <h2
            className="
              font-serif
              text-[3rem]
              md:text-[4.5rem]
              xl:text-[5.5rem]
              leading-[0.95]
              font-light
              tracking-[-0.04em]
            "
          >
            Freshness Born
            <br />
            From Nature
          </h2>

          <p
            className="
              max-w-xl
              text-gray-400
              text-base
              md:text-lg
              leading-8
              font-light
            "
          >
            Discover the pure essence of nature, meticulously captured
            in every drop. Inspired by untamed landscapes, our fragrance
            combines delicate floral notes with refreshing aquatic
            clarity, creating a sanctuary for your senses.
          </p>
        </motion.div>

        {/* NOTE CARDS */}
        <div className="grid grid-cols-3 gap-4 lg:gap-6 mt-12">
          {notes.map((note, index) => (
            <motion.div
              key={note.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.15,
                duration: 0.5,
              }}
              className="
                group
                relative
                overflow-hidden
                rounded-3xl
                border
                border-white/10
                bg-white/[0.03]
                backdrop-blur-xl
                p-5
                lg:p-7
                text-center
                cursor-pointer
                transition-all
                duration-500
                hover:-translate-y-1
              "
            >
              {/* Glow */}
              <div
                className="
                  absolute
                  inset-0
                  opacity-0
                  group-hover:opacity-100
                  transition-opacity
                  duration-500
                "
                style={{
                  boxShadow: `0 0 50px ${accent}40`,
                }}
              />

              <div className="relative z-10 flex flex-col items-center gap-4">
                <note.icon
                  size={28}
                  style={{
                    color: accent,
                  }}
                />

                <span
                  className="
                    text-xs
                    lg:text-sm
                    font-medium
                    text-white/90
                  "
                >
                  {note.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
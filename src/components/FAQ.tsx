import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqItems = [
  { q: "How long does your fragrance last?", a: "Our scents are carefully crafted to be long-lasting, typically ranging from 8 to 12 hours depending on skin type and application." },
  { q: "Are your products vegan?", a: "Yes, we are committed to cruelty-free practices and all our ingredients are ethically sourced and 100% vegan." },
  { q: "Do you offer international shipping?", a: "Yes, we ship globally. Shipping costs and delivery times are calculated at checkout." },
  { q: "Can I return a scent if it's not for me?", a: "We offer hassle-free returns within 30 days of purchase, provided the product is in its original condition." },
  { q: "How do I choose the right fragrance for me?", a: "We recommend starting with our discovery set, which includes our best-selling scents so you can experience them all." },
];

export function FAQ() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section className="relative z-30 py-20 md:py-24 bg-[#090910] text-white">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-serif text-center mb-12 md:mb-16">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqItems.map((item, i) => (
            <div key={i} className="border-b border-white/10 pb-4">
              <button 
                className="w-full flex items-center justify-between py-4 text-left text-lg font-medium"
                onClick={() => setActive(active === i ? null : i)}
              >
                {item.q}
                {active === i ? <Minus size={20} className="shrink-0 ml-4" /> : <Plus size={20} className="shrink-0 ml-4" />}
              </button>
              <AnimatePresence>
                {active === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="text-gray-400"
                  >
                    <p className="pb-4">{item.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

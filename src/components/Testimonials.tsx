import { motion } from 'framer-motion';

const testimonials = [
  { text: "The scent is absolutely divine. I get compliments every time I wear it.", author: "Sarah J." },
  { text: "Sophisticated, long-lasting, and truly unique. A new masterpiece.", author: "Marcus R." },
  { text: "Finally, a fragrance that feels personal and luxurious.", author: "Elena V." },
];

export function Testimonials() {
  return (
    <section className="relative z-30 py-20 md:py-24 bg-[#090910] text-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-serif text-center mb-12 md:mb-16">Stories from Our Users</h2>
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((t, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="p-6 md:p-8 rounded-3xl bg-white/[0.03] border border-white/5"
            >
              <p className="text-gray-300 italic mb-6">"{t.text}"</p>
              <p className="font-bold tracking-widest text-sm">— {t.author}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

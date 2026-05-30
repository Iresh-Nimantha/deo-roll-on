import { motion } from 'framer-motion';

export function FinalCTA() {
  return (
    <footer className="relative z-30 min-h-[60vh] flex flex-col justify-end bg-black text-white p-12 lg:p-24 overflow-hidden">
      {/* Background Atmosphere */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2000')] bg-cover bg-center opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

      {/* CTA Content */}
      <div className="relative z-10 text-center mb-24">
        <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-6xl font-serif mb-6"
        >
            Stay Fresh. Stay Confident.
        </motion.h2>
        <div className="flex gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-black rounded-full hover:bg-gray-200 transition">Shop Now</button>
            <button className="px-8 py-4 bg-transparent border border-white/30 rounded-full hover:bg-white/10 transition">Explore Collection</button>
        </div>
      </div>

      {/* Footer Links */}
      <div className="relative z-10 border-t border-white/10 pt-12 grid grid-cols-1 lg:grid-cols-3 gap-8 text-sm text-gray-400">
        <div>
            <h3 className="text-xl font-serif text-white mb-4">DEARO</h3>
            <p>Premium protection inspired by nature.</p>
        </div>
        <div className="flex justify-center gap-8">
            {['Home', 'About', 'Collection', 'Contact'].map(link => <a key={link} href="#" className="hover:text-white transition">{link}</a>)}
        </div>
        <div className="text-right">
            <input type="email" placeholder="Email Newsletter" className="bg-white/5 p-2 rounded-lg mb-2 w-full max-w-xs" />
            <div className="flex gap-4 justify-end">
                {/* Social icons placeholder */}
                <span>IG</span> <span>FB</span>
            </div>
        </div>
      </div>
    </footer>
  );
}

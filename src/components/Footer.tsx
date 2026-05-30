import { Instagram, Twitter, Facebook } from 'lucide-react';

export function Footer() {
  return (
    <footer className="py-16 md:py-20 bg-[#06060c] text-white border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <h3 className="text-2xl font-serif font-bold">DIOS</h3>
          <p className="text-sm text-gray-500 italic">Redefining luxury fragrance.</p>
        </div>
        
        <div className="space-y-4">
          <h4 className="font-bold uppercase tracking-widest text-sm">Shop</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="#" className="hover:text-white">New Arrivals</a></li>
            <li><a href="#" className="hover:text-white">Best Sellers</a></li>
            <li><a href="#" className="hover:text-white">All Scents</a></li>
          </ul>
        </div>
        
        <div className="space-y-4">
          <h4 className="font-bold uppercase tracking-widest text-sm">Support</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="#" className="hover:text-white">Shipping</a></li>
            <li><a href="#" className="hover:text-white">Returns</a></li>
            <li><a href="#" className="hover:text-white">Contact</a></li>
          </ul>
        </div>
        
        <div className="space-y-4">
          <h4 className="font-bold uppercase tracking-widest text-sm">Stay Connected</h4>
          <div className="flex gap-4">
            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-[#d4af37] transition"><Instagram size={18} /></a>
            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-[#d4af37] transition"><Twitter size={18} /></a>
            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-[#d4af37] transition"><Facebook size={18} /></a>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/5 text-center text-xs text-gray-600">
        &copy; {new Date().getFullYear()} DIOS Fragrance. All rights reserved.
      </div>
    </footer>
  );
}

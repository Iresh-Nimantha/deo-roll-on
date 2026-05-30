import { motion } from 'motion/react';
import { products } from '../data';

export function Loader() {
  const product = products[0];

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-purple-950"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="relative w-[210px]"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: [0.5, 1, 2], opacity: [0, 1, 1] }}
        transition={{ duration: 3.5, times: [0, 0.2, 1], ease: "easeOut" }}
      >
        <motion.img 
            src={product.cap} 
            alt="cap"
            className={`absolute top-0 left-0 z-50 w-[132px] pl-[3px] ${product.capOffset} h-[144.7px] mt-[14px] drop-shadow-lg bottle-cap translate-x-[8px]`}
            initial={{ y: -200, opacity: 0, rotate: -45 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            transition={{ duration: 1, ease: [0.6, 0.05, -0.01, 0.9] }}
        />
        <motion.img 
            src={product.bottle} 
            alt="bottle"
            className="w-full h-auto drop-shadow-2xl pointer-events-none"
            initial={{ y: 200, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.6, 0.05, -0.01, 0.9] }}
        />
      </motion.div>
    </motion.div>
  );
}

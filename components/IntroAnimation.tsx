import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

interface IntroAnimationProps {
  onComplete: () => void;
}

const IntroAnimation: React.FC<IntroAnimationProps> = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 3500); // Animation duration + buffer
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.8, delay: 2.8, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 text-white"
    >
      <div className="relative w-32 h-32 mb-8">
        {/* Stylized P Logo Animation */}
        <svg viewBox="0 0 100 100" className="w-full h-full stroke-blue-500 stroke-[4] fill-none">
          <motion.path
            d="M 30 80 V 20 H 60 C 80 20 80 50 60 50 H 30"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
        </svg>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="text-center"
      >
        <h1 className="text-4xl font-bold tracking-wider mb-2 text-white">PathshalaX</h1>
        <p className="text-slate-400 text-sm tracking-widest uppercase">Transform Your Learning Journey</p>
      </motion.div>
    </motion.div>
  );
};

export default IntroAnimation;
"use client";
import React from 'react';
import { motion } from 'framer-motion';
const Dot = ({ delay = 0 }) => (
  <motion.span
    className="block w-3 h-3 bg-green-500 rounded-full"
    animate={{ 
      y: [0, -10, 0], 
    }}
    transition={{
      duration: 1.2,
      ease: "easeInOut",
      repeat: Infinity,
      delay,
    }}
  />
);

const Spinner = ({ text = "Loading..." }) => {
  return (
    <div className="flex flex-col items-center justify-center w-full py-10">
      
      <div className="flex gap-2.5">
        <Dot delay={0} />
        <Dot delay={0.2} />
        <Dot delay={0.4} />
      </div>

      <p className="mt-6 text-gray-400 text-sm tracking-wide">{text}</p>
    </div>
  );
};

export default Spinner;
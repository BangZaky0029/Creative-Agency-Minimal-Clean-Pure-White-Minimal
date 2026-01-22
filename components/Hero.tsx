
import React from 'react';
import { motion } from 'framer-motion';
import { siteData } from '../data/dummy';

const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-6">
      <div className="max-w-4xl w-full text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight leading-[1.1] mb-8"
        >
          {siteData.hero.title}
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto mb-10 font-inter"
        >
          {siteData.hero.subtitle}
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button className="px-8 py-4 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-all duration-300 w-full sm:w-auto text-sm font-medium tracking-wide">
            {siteData.hero.cta}
          </button>
          <button className="px-8 py-4 border border-gray-200 text-gray-900 rounded-full hover:bg-gray-50 transition-all duration-300 w-full sm:w-auto text-sm font-medium tracking-wide">
            {siteData.hero.secondaryCta}
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

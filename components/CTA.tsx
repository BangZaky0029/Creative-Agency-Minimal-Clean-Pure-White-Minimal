
import React from 'react';
import { motion } from 'framer-motion';
import { siteData } from '../data/dummy';

const CTA: React.FC = () => {
  return (
    <section id="contact" className="py-32 px-6 bg-gray-50">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-medium leading-tight mb-8">
            {siteData.cta.title}
          </h2>
          <p className="text-lg md:text-xl text-gray-500 font-inter mb-12 max-w-2xl mx-auto">
            {siteData.cta.description}
          </p>
          <button className="px-12 py-5 bg-gray-900 text-white rounded-full hover:bg-gray-800 hover:scale-105 transition-all duration-300 text-sm font-medium tracking-wide shadow-xl shadow-gray-200">
            {siteData.cta.buttonText}
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;

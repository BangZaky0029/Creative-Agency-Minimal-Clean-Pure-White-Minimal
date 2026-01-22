
import React from 'react';
import { motion } from 'framer-motion';
import { siteData } from '../data/dummy';

const Process: React.FC = () => {
  return (
    <section id="process" className="py-24 px-6 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto">
        <div className="mb-20 text-center">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-gray-500 mb-4 block">Workflow</span>
          <h2 className="text-3xl md:text-4xl font-medium">How We Work</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative">
          {/* Subtle vertical/horizontal line for visual connection could go here */}
          {siteData.process.map((step, index) => (
            <motion.div 
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative"
            >
              <span className="text-7xl font-light text-gray-800 absolute -top-12 -left-4 z-0 pointer-events-none">
                {step.step}
              </span>
              <div className="relative z-10 pt-4">
                <h3 className="text-xl font-medium mb-4">{step.title}</h3>
                <p className="text-gray-400 font-inter leading-relaxed text-sm">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;

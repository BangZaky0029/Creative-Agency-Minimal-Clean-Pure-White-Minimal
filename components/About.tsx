
import React from 'react';
import { motion } from 'framer-motion';
import { siteData } from '../data/dummy';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-gray-400 mb-6 block">
              {siteData.about.badge}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium leading-tight mb-8">
              {siteData.about.title}
            </h2>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-12"
          >
            <p className="text-lg text-gray-600 font-inter leading-relaxed">
              {siteData.about.description}
            </p>
            
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-100">
              {siteData.about.stats.map((stat, index) => (
                <div key={index}>
                  <p className="text-3xl font-medium mb-1">{stat.value}</p>
                  <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

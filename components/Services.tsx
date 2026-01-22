
import React from 'react';
import { motion } from 'framer-motion';
import { siteData } from '../data/dummy';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 px-6 bg-gray-50/50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-gray-400 mb-4 block">Our Expertise</span>
          <h2 className="text-3xl md:text-4xl font-medium">Core Solutions</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {siteData.services.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="p-10 bg-white border border-gray-100 hover:shadow-xl hover:shadow-gray-200/40 transition-all duration-500 group"
            >
              <div className="text-3xl mb-6 text-gray-300 group-hover:text-gray-900 transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-medium mb-4">{service.title}</h3>
              <p className="text-gray-500 font-inter leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

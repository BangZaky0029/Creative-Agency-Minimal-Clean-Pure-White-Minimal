
import React from 'react';
import { motion } from 'framer-motion';
import { siteData } from '../data/dummy';

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-gray-400 mb-4 block">Feedback</span>
          <h2 className="text-3xl font-medium">What Clients Say</h2>
        </div>
        
        <div className="grid grid-cols-1 gap-12">
          {siteData.testimonials.map((testimonial, index) => (
            <motion.div 
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center group"
            >
              <div className="mb-8 flex justify-center">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <p className="text-2xl md:text-3xl font-light italic leading-relaxed text-gray-600 mb-8 font-inter">
                "{testimonial.content}"
              </p>
              <div>
                <h4 className="font-medium text-lg">{testimonial.name}</h4>
                <p className="text-sm text-gray-400 uppercase tracking-widest mt-1">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

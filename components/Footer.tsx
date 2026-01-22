
import React from 'react';
import { siteData } from '../data/dummy';

const Footer: React.FC = () => {
  return (
    <footer className="py-20 px-6 bg-white border-t border-gray-100">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold tracking-tighter mb-6">{siteData.footer.logo}</h3>
            <p className="text-gray-400 font-inter max-w-xs leading-relaxed">
              Design driven by simplicity. Purpose driven by results. 
              Based in {siteData.footer.address}.
            </p>
          </div>
          
          <div>
            <h4 className="text-xs uppercase tracking-widest font-semibold text-gray-900 mb-6">Navigation</h4>
            <ul className="space-y-4 font-inter text-sm text-gray-500">
              <li><a href="#" className="hover:text-gray-900 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-gray-900 transition-colors">About</a></li>
              <li><a href="#portfolio" className="hover:text-gray-900 transition-colors">Works</a></li>
              <li><a href="#contact" className="hover:text-gray-900 transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-xs uppercase tracking-widest font-semibold text-gray-900 mb-6">Connect</h4>
            <ul className="space-y-4 font-inter text-sm text-gray-500">
              {siteData.footer.links.map((link, index) => (
                <li key={index}>
                  <a href={link.url} className="hover:text-gray-900 transition-colors">{link.name}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-400 font-inter">
            {siteData.footer.copyright}
          </p>
          <div className="flex gap-6 text-xs text-gray-400 font-inter">
            <a href="#" className="hover:text-gray-900">Privacy Policy</a>
            <a href="#" className="hover:text-gray-900">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

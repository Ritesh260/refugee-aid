import React from "react";
import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10" id="contact">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        
      
        <div>
          <h2 className="text-2xl font-bold text-white">RefugeeAid</h2>
          <p className="mt-3 text-sm leading-relaxed">
            Empowering refugees with shelter, food, healthcare, education, and
            opportunities through a transparent and efficient digital platform.
          </p>
        </div>
 
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">About</li>
            <li className="hover:text-white cursor-pointer">Services</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
          </ul>
        </div>

        
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Contact</h3>
          <p className="text-sm">support@refugeeaid.org</p>
          <p className="text-sm">+91 1234567899</p>
          <p className="text-sm mt-2">Mumbai, India</p>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm">
        <p className="flex items-center justify-center gap-1">
          © {new Date().getFullYear()} RefugeeAid — Design & Developed by Ritesh Mali<Heart size={14} />
        </p>
      </div>
    </footer>
  );
};

export default Footer;
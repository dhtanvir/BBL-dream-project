import React from "react";
import cricketLogo from '../../assets/logo-footer.png'

const Footer = () => {
  return (
    <>
      <footer className="relative bg-[#071328] text-gray-300 font-sans mt-24">
      {/* 1. White Top Area */}
      <div className="absolute top-0 left-0 w-full h-24 bg-white z-0"></div>

      {/* Container to center content */}
      <div className="container mx-auto px-4 lg:px-20 relative z-10 pt-1">
        {/* 2. Overlapping Newsletter Card */}
        <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 w-[90%] md:w-200 h-36 bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-xl z-20 overflow-hidden border border-white/40">
          
          {/* Subtle gradient glow effect inside card */}
          <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-pink-100/50 blur-3xl"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-blue-100/50 blur-3xl"></div>

          <div className="relative flex flex-col sm:flex-row items-center justify-between gap-4 h-full">
            <div className="text-center sm:text-left grow">
              <h2 className="text-2xl font-bold text-gray-900 leading-tight">
                Subscribe to our Newsletter
              </h2>
              <p className="text-gray-600 mt-1">
                Get the latest updates and news right in your inbox!
              </p>
            </div>
            
            <div className="flex gap-2 w-full sm:w-auto mt-4 sm:mt-0">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="grow sm:grow-0 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-200 placeholder-gray-400"
              />
              <button 
                className="px-6 py-2 rounded-lg font-semibold text-gray-800"
                style={{
                  background: 'linear-gradient(to right, #f8a8b8, #fdd998)'
                }}
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Adjusting top margin to accommodate card overflow */}
        <div className="pt-32"></div>

        {/* 3. Central Cricket Logo */}
        <div className="flex flex-col items-center mb-16 relative z-10">
          <img src={cricketLogo} alt="Cricket Logo" className="h-16" />
          <p className="text-sm font-medium tracking-wide mt-1 text-gray-200">
            CRICKET
          </p>
        </div>

        {/* 4. Three Columns and Bottom Footer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16 pb-4 border-b border-gray-700">
          
          {/* Column 1: About Us */}
          <div className="md:col-span-1">
            <h3 className="text-lg font-semibold text-white mb-4">
              About Us
            </h3>
            <p className="text-gray-400 leading-relaxed max-w-sm">
              We are a passionate team dedicated to providing the best services to our customers.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-1 md:flex md:justify-center">
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">
                Quick Links
              </h3>
              <ul className="space-y-3 text-gray-400">
                {['Home', 'Services', 'About', 'Contact'].map(link => (
                  <li key={link} className="flex items-center gap-2">
                    <span className="text-xs text-gray-600">•</span>
                    <a href="#" className="hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 3: Subscribe */}
          <div className="md:col-span-1">
            <h3 className="text-lg font-semibold text-white mb-4">
              Subscribe
            </h3>
            <p className="text-gray-400 mb-6">
              Subscribe to our newsletter for the latest updates.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-2 mt-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="grow sm:grow-0 px-4 py-2 border border-gray-700 bg-transparent rounded-lg focus:outline-none focus:ring-1 focus:ring-pink-300 placeholder-gray-500 text-white"
              />
              <button 
                className="px-6 py-2 rounded-lg font-semibold text-gray-800"
                style={{
                  background: 'linear-gradient(to right, #f8a8b8, #fdd998)'
                }}
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Footer: Bottom Content */}
        <div className="text-center py-8 text-sm text-gray-600">
          <p>
            @2024 Your Company All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
    </>
  );
};

export default Footer;


import React from 'react';

const Navigation: React.FC = () => {
  const whatsappUrl = "https://wa.me/2349033597562?text=Hello%20Uncle%20Blessing%20Research%20Institute,%20I%20would%20like%20to%20inquire%20about%20your%20services.";

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] bg-white/80 backdrop-blur-lg border-b border-emerald-100 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-700 rounded-xl flex items-center justify-center shadow-md shadow-emerald-200">
              <i className="fas fa-leaf text-white text-lg"></i>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-black text-emerald-900 leading-none tracking-tight">UNCLE BLESSING</span>
              <span className="text-[10px] font-bold text-emerald-600 tracking-[0.2em] uppercase">Research Institute</span>
            </div>
          </div>
          
          <div className="hidden md:flex space-x-10">
            <a href="#services" className="text-slate-600 hover:text-emerald-700 font-semibold transition-colors text-sm uppercase tracking-wider">Services</a>
            <a href="#about" className="text-slate-600 hover:text-emerald-700 font-semibold transition-colors text-sm uppercase tracking-wider">About</a>
            <a href="#consultation-section" className="text-slate-600 hover:text-emerald-700 font-semibold transition-colors text-sm uppercase tracking-wider">AI Advisor</a>
            <a href="#testimonials" className="text-slate-600 hover:text-emerald-700 font-semibold transition-colors text-sm uppercase tracking-wider">Clients</a>
          </div>

          <div className="flex items-center gap-4">
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100 flex items-center gap-2 transform active:scale-95"
            >
              <i className="fab fa-whatsapp text-lg"></i>
              <span className="hidden sm:inline">Order Now</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;

import React from 'react';
import { Link } from 'react-router-dom';

export default function CallToAction() {
  return (
    <section className="relative w-full py-32 md:py-48 flex items-center justify-center overflow-hidden bg-[#0a0a0a]">
      {/* Blurry Animated Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[70%] bg-blue-900/40 blur-[140px] rounded-full mix-blend-screen animate-pulse" style={{ animationDuration: '10s' }} />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[70%] bg-emerald-900/30 blur-[140px] rounded-full mix-blend-screen animate-pulse" style={{ animationDuration: '12s' }} />
        <div className="absolute top-[20%] right-[20%] w-[40%] h-[50%] bg-purple-900/30 blur-[120px] rounded-full mix-blend-screen animate-pulse" style={{ animationDuration: '8s' }} />
      </div>
      
      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl lg:text-[56px] font-display font-medium text-white mb-6 leading-[1.1] tracking-tight">
          Architecting the future of AI and digital ecosystems.
        </h2>
        <p className="text-base md:text-lg text-white/60 mb-10 max-w-2xl mx-auto font-medium tracking-wide">
          Open to visionary collaborations, strategic investments, and groundbreaking projects.
        </p>
        <Link 
          to="/contact"
          className="inline-flex items-center justify-center px-8 py-3.5 border border-white/40 text-white rounded-full text-sm font-semibold hover:bg-white hover:text-black hover:scale-105 transition-all duration-300"
        >
          Connect with Vijay
        </Link>
      </div>
    </section>
  );
}

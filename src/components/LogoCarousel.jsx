import React, { useEffect, useRef } from "react";
import gsap from "gsap";

import aishaala from "../assets/Images/Aishaala.png";
import agritoai from "../assets/Images/AgritoAi.png";
import oneops from "../assets/Images/1OPS.png";
import aitota from "../assets/Images/Aitota.png";
import assetland from "../assets/Images/Assetland.png";
import airuter from "../assets/Images/Airuter.png";

const LOGOS = [
  aishaala,
  agritoai,
  oneops,
  aitota,
  assetland,
  airuter,
  // Duplicate for seamless infinite loop
  aishaala,
  agritoai,
  oneops,
  aitota,
  assetland,
  airuter,
];

export default function LogoCarousel() {
  const rowRef = useRef(null);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;

    // We use GSAP to animate the X position for an infinite seamless loop
    const totalWidth = row.scrollWidth / 2; // Since we duplicated the array
    
    gsap.to(row, {
      x: -totalWidth,
      ease: "none",
      duration: 25,
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize((x) => parseFloat(x) % totalWidth)
      }
    });

  }, []);

  return (
    <section className="w-full bg-white py-16 overflow-hidden border-b border-gray-100">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 mb-10 text-center">
        <p className="text-gray-400 text-sm font-medium tracking-wide uppercase">
          Our ongoing in-house projects and innovations:
        </p>
      </div>

      <div className="relative w-full flex overflow-hidden">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        
        <div 
          ref={rowRef} 
          className="flex items-center gap-16 md:gap-24 pl-16 md:pl-24 will-change-transform"
        >
          {LOGOS.map((logo, idx) => (
            <div key={idx} className="flex-shrink-0 w-32 h-16 sm:w-40 sm:h-20 flex items-center justify-center transition-transform duration-300 hover:scale-105">
              <img 
                src={logo} 
                alt="Partner Logo" 
                className="max-w-full max-h-full object-contain"
              />
            </div>
          ))}
        </div>

        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
      </div>
    </section>
  );
}

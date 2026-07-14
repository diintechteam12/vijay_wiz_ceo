import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronRight } from "lucide-react";

import residentImg from "../assets/Images/resident_in_spaces.png";
import longevityImg from "../assets/Images/longevity_future.png";
import satelliteImg from "../assets/Images/satellite_sunlight.png";
import aiTrafficImg from "../assets/Images/ai_traffic_system.png";

gsap.registerPlugin(ScrollTrigger);

const CONCEPTS = [
  {
    title: "Resident In Spaces",
    desc: "Developing self-sustaining, luxurious habitats for humanity's future in outer space.",
    image: residentImg,
    link: "#",
  },
  {
    title: "Longevity",
    desc: "Pioneering advanced medical technologies and genetic engineering to extend human life and vitality.",
    image: longevityImg,
    link: "#",
  },
  {
    title: "Satelight Based on demand sun light",
    desc: "A revolutionary orbital infrastructure beaming concentrated solar energy to cities during the night.",
    image: satelliteImg,
    link: "#",
  },
  {
    title: "Ai powered Traffic Management System",
    desc: "Smart city grids that seamlessly coordinate autonomous vehicles and aerial traffic for zero congestion.",
    image: aiTrafficImg,
    link: "#",
  }
];

export default function FutureConcepts() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    cardsRef.current.forEach((el, index) => {
      gsap.fromTo(el,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: index * 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
          }
        }
      );
    });
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-white py-24 border-t border-gray-100">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-medium text-[#111] mb-16 tracking-tight max-w-4xl">
          Future Concepts being developed for tomorrow
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-16">
          {CONCEPTS.map((concept, idx) => (
            <div 
              key={idx} 
              ref={el => cardsRef.current[idx] = el}
              className="flex flex-col sm:flex-row gap-6 group cursor-pointer"
            >
              {/* Image Container */}
              <div className="w-full sm:w-[45%] flex-shrink-0 rounded-xl overflow-hidden shadow-sm border border-gray-100 relative">
                <div className="aspect-[16/10] sm:aspect-[4/3] w-full">
                  <img 
                    src={concept.image} 
                    alt={concept.title} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
                {/* Overlay for branding/logo if needed like the template */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Text Content */}
              <div className="flex flex-col justify-center sm:w-[55%]">
                <h3 className="text-xl sm:text-2xl font-display font-medium text-[#111] leading-snug mb-3 group-hover:text-blue-600 transition-colors">
                  {concept.title}
                </h3>
                <p className="text-[15px] text-gray-500 leading-relaxed mb-6">
                  {concept.desc}
                </p>
                
                <Link 
                  to={concept.link} 
                  className="inline-flex items-center text-[13px] font-semibold text-[#111] hover:text-blue-600 transition-colors mt-auto"
                >
                  Learn more <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

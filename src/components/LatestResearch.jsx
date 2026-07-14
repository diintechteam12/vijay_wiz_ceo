import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

import agritoai from "../assets/Images/AgritoAi.png";
import oneops from "../assets/Images/1OPS.png";

import diAishaalaImg from "../assets/Images/di_aishaala.png";
import diAitotaImg from "../assets/Images/di_aitota.png";

gsap.registerPlugin(ScrollTrigger);

const RESEARCH_PROJECTS = [
  {
    name: "Aitota",
    video: null,
    image: diAitotaImg,
    logo: null,
    desc: "Intelligent conversational agents for enterprise. Aitota provides real-time AI capabilities that let you build fully custom conversational interfaces with comprehensive control over tone and knowledge.",
  },
  {
    name: "Aishaala",
    video: null,
    image: diAishaalaImg,
    logo: null,
    desc: "Revolutionizing learning with intelligent AI tutors. Built to understand and adapt to individual learning paces, creating a deeply personalized educational environment without bounds.",
  },
  {
    name: "AgritoAi",
    video: null,
    logo: agritoai,
    desc: "Precision agriculture powered by deep learning. Transform crop management with our state-of-the-art vision models built to simulate and optimize real-world farming outcomes.",
  },
  {
    name: "1OPS",
    video: null,
    logo: oneops,
    desc: "Unified AIOps for modern infrastructure. Providing deep insights and automated remediation for complex IT ecosystems, reducing downtime and scaling efficiency.",
  }
];

// Interactive Logo Component for non-video projects
const AnimatedLogoContainer = ({ logo, name, isActive }) => {
  const logoRef = useRef(null);

  useEffect(() => {
    if (!isActive) return;
    const ctx = gsap.context(() => {
      gsap.to(logoRef.current, {
        y: -15,
        rotation: 3,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    });
    return () => ctx.revert();
  }, [isActive]);

  return (
    <div className="w-full h-full bg-gradient-to-br from-blue-50/80 via-indigo-50/80 to-purple-50/80 flex items-center justify-center relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:24px_24px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-white/40 blur-3xl rounded-full" />
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] rounded-full border border-blue-500/10 animate-[spin_10s_linear_infinite]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full border border-purple-500/10 animate-[spin_15s_linear_infinite_reverse]" />

      <img 
        ref={logoRef}
        src={logo} 
        alt={name}
        className="w-48 h-48 lg:w-64 lg:h-64 object-contain relative z-10 filter drop-shadow-2xl"
      />
    </div>
  );
};

export default function LatestResearch() {
  const containerRef = useRef(null);
  const textRefs = useRef([]);
  const mediaRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Create ScrollTriggers for each text block to update the active index
      textRefs.current.forEach((el, index) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top center",
          end: "bottom center",
          onToggle: (self) => {
            if (self.isActive) {
              setActiveIndex(index);
            }
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    // Crossfade animation for media when activeIndex changes
    mediaRefs.current.forEach((media, idx) => {
      if (idx === activeIndex) {
        gsap.to(media, { opacity: 1, duration: 0.6, ease: "power2.out", zIndex: 10 });
      } else {
        gsap.to(media, { opacity: 0, duration: 0.6, ease: "power2.out", zIndex: 0 });
      }
    });
  }, [activeIndex]);

  return (
    <section ref={containerRef} className="w-full bg-white relative">
      
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-24 pb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h2 className="text-4xl md:text-5xl lg:text-[56px] font-display font-medium text-[#111] tracking-tight max-w-3xl">
            Our latest Research and Products
          </h2>
          <Link 
            to="/di-labs"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#111] text-white rounded-lg text-sm font-medium hover:bg-black hover:shadow-lg transition-all duration-300 group shrink-0"
          >
            Latest Project Review
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Main Layout Container */}
      <div className="flex flex-col lg:flex-row max-w-[1400px] mx-auto px-6 md:px-12 relative pb-24">
        
        {/* Left: Sticky Media Container (Hidden on small mobile, sticky on large) */}
        <div className="hidden lg:block w-1/2 h-[80vh] sticky top-[10vh] rounded-[32px] overflow-hidden shadow-2xl bg-gray-50 border border-gray-100">
          {RESEARCH_PROJECTS.map((project, idx) => (
            <div 
              key={`media-${idx}`}
              ref={el => mediaRefs.current[idx] = el}
              className="absolute inset-0 w-full h-full opacity-0"
            >
              {project.video ? (
                <video autoPlay muted loop playsInline className="w-full h-full object-cover">
                  <source src={project.video} type="video/mp4" />
                </video>
              ) : project.image ? (
                <img src={project.image} alt={project.name} className="w-full h-full object-cover" />
              ) : (
                <AnimatedLogoContainer logo={project.logo} name={project.name} isActive={activeIndex === idx} />
              )}
            </div>
          ))}
        </div>

        {/* Right: Scrolling Text Content */}
        <div className="w-full lg:w-1/2 lg:pl-24 flex flex-col">
          {RESEARCH_PROJECTS.map((project, idx) => (
            <div 
              key={`text-${idx}`}
              ref={el => textRefs.current[idx] = el}
              className="min-h-[60vh] lg:min-h-[80vh] flex flex-col justify-center py-12 lg:py-0"
            >
              
              {/* Mobile Fallback Image (Only visible on small screens) */}
              <div className="lg:hidden w-full h-[400px] rounded-[24px] overflow-hidden shadow-xl mb-10 relative">
                {project.video ? (
                  <video autoPlay muted loop playsInline className="w-full h-full object-cover">
                    <source src={project.video} type="video/mp4" />
                  </video>
                ) : project.image ? (
                  <img src={project.image} alt={project.name} className="w-full h-full object-cover" />
                ) : (
                  <AnimatedLogoContainer logo={project.logo} name={project.name} isActive={true} />
                )}
              </div>

              {/* Text */}
              <div className={`transition-opacity duration-500 ${activeIndex === idx ? 'opacity-100' : 'lg:opacity-30'}`}>
                <h3 className="text-4xl sm:text-5xl lg:text-6xl font-display font-medium text-[#111] mb-6 leading-[1.1] tracking-tight">
                  {project.name}
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed mb-10 max-w-lg">
                  {project.desc}
                </p>
                <div>
                  <Link 
                    to="/di-labs"
                    className="inline-flex items-center justify-center px-8 py-4 bg-white border border-gray-200 text-[#111] rounded-full text-sm font-semibold hover:border-gray-900 transition-all duration-300"
                  >
                    Learn more
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

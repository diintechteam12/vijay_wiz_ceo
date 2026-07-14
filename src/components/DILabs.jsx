import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight } from "lucide-react";

import aishaala from "../assets/Images/Aishaala.png";
import agritoai from "../assets/Images/AgritoAi.png";
import kitabai from "../assets/Images/KitabAi.jpeg";
import ailocity from "../assets/Images/Ailocity.jpeg";
import airuter from "../assets/Images/Airuter.png";
import aitota from "../assets/Images/Aitota.png";
import assetland from "../assets/Images/Assetland.png";
import magnifai from "../assets/Images/MagnifAi.jpeg";
import oneops from "../assets/Images/1OPS.png";
import thirdai from "../assets/Images/3rd AIcitizen.png";
import aicreator from "../assets/Images/AI Creator.png";
import mains from "../assets/Images/mAins.png";

const PROJECTS = [
  { name: "Aishaala", category: "Education AI", desc: "Revolutionizing learning with intelligent AI tutors.", logo: aishaala },
  { name: "AgritoAi", category: "AgriTech AI", desc: "Precision agriculture powered by deep learning.", logo: agritoai },
  { name: "KitabAi", category: "Literary Tech", desc: "Transforming how we read and interact with books.", logo: kitabai },
  { name: "Ailocity", category: "Logistics AI", desc: "Next-gen supply chain optimization and velocity.", logo: ailocity },
  { name: "Airuter", category: "Network AI", desc: "Smart routing and intelligent networking protocols.", logo: airuter },
  { name: "Aitota", category: "Conversational AI", desc: "Intelligent conversational agents for enterprise.", logo: aitota },
  { name: "Assetland", category: "PropTech", desc: "AI driven real estate and asset valuation.", logo: assetland },
  { name: "MagnifAi", category: "Data Analytics", desc: "Deep magnification of complex datasets.", logo: magnifai },
  { name: "1OPS", category: "IT Operations", desc: "Unified AIOps for modern infrastructure.", logo: oneops },
  { name: "3rd AIcitizen", category: "Digital Humans", desc: "Autonomous virtual citizens for the metaverse.", logo: thirdai },
  { name: "AI Creator", category: "Generative AI", desc: "Pushing the boundaries of AI content creation.", logo: aicreator },
  { name: "mAins", category: "Core Infra", desc: "The foundational power grid for AI systems.", logo: mains }
];

export default function DILabs() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const el = sectionRef.current;
    
    gsap.fromTo(headerRef.current.children,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 75%",
        }
      }
    );

    gsap.fromTo(cardsRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.05,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 60%",
        }
      }
    );
  }, []);

  return (
    <section ref={sectionRef} id="dilabs" className="relative w-full bg-[#030303] py-32 overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        
        <div ref={headerRef} className="max-w-4xl mx-auto text-center mb-24">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-sm font-medium text-white/80 uppercase tracking-widest">DI Labs</span>
          </div>
          <h2 className="text-4xl md:text-6xl lg:text-[72px] font-display font-medium text-white leading-[1.1] mb-8 tracking-tight">
            The Innovation Engine of <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500">
              Future Technologies.
            </span>
          </h2>
          <p className="text-xl text-white/60 leading-relaxed max-w-2xl mx-auto">
            We research, prototype, and launch category-defining AI products that solve real-world problems at scale. Explore our active portfolio of intelligence.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {PROJECTS.map((project, i) => (
            <div 
              key={project.name}
              ref={el => cardsRef.current[i] = el}
              className="group relative rounded-3xl overflow-hidden bg-[#111] border border-white/5 hover:border-white/20 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-500/10 flex flex-col h-full cursor-pointer"
            >
              {/* Logo Container */}
              <div className="w-full aspect-video bg-white/[0.02] flex items-center justify-center p-8 relative overflow-hidden">
                {/* Glow behind logo */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20 z-0" />
                
                <img 
                  src={project.logo} 
                  alt={project.name}
                  className="relative z-10 w-full h-full object-contain filter group-hover:scale-110 transition-transform duration-700 ease-out"
                />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow bg-gradient-to-b from-transparent to-black/50">
                <span className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-2">
                  {project.category}
                </span>
                <h4 className="text-xl font-display font-medium text-white mb-2">
                  {project.name}
                </h4>
                <p className="text-sm text-white/50 leading-relaxed mb-6">
                  {project.desc}
                </p>
                
                <div className="mt-auto flex items-center text-sm font-medium text-white/40 group-hover:text-white transition-colors">
                  Explore Project <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

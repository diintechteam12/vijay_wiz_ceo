import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight } from "lucide-react";
import img2 from "../assets/Images/img2.png";
import img3 from "../assets/Images/img3.png";

const STARTUPS = [
  { name: "NovaLabs", desc: "Next-gen generative models for creative professionals.", img: img2 },
  { name: "QuantumScale", desc: "Enterprise infrastructure scaling powered by autonomous AI.", img: img3 },
  { name: "AuraHealth", desc: "Predictive analytics and personalized AI for global healthcare.", img: img2 },
];

export default function Startups() {
  const sectionRef = useRef(null);
  const marqueeRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const el = sectionRef.current;
    
    // Infinite Marquee
    gsap.to(marqueeRef.current, {
      xPercent: -50,
      ease: "none",
      duration: 20,
      repeat: -1
    });

    // Card Reveal
    gsap.fromTo(cardsRef.current,
      { opacity: 0, y: 100 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 60%",
        }
      }
    );
  }, []);

  return (
    <section ref={sectionRef} id="startups" className="relative w-full bg-black py-32 section-spacing overflow-hidden border-t border-white/5">
      
      {/* Infinite Marquee */}
      <div className="w-full overflow-hidden flex whitespace-nowrap mb-24 opacity-50">
        <div ref={marqueeRef} className="flex gap-16 text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.2)' }}>
          {/* Duplicate content for infinite effect */}
          <span>STARTUPS — INNOVATION — ECOSYSTEM — FUTURE — </span>
          <span>STARTUPS — INNOVATION — ECOSYSTEM — FUTURE — </span>
          <span>STARTUPS — INNOVATION — ECOSYSTEM — FUTURE — </span>
          <span>STARTUPS — INNOVATION — ECOSYSTEM — FUTURE — </span>
        </div>
      </div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {STARTUPS.map((startup, i) => (
            <div 
              key={startup.name}
              ref={el => cardsRef.current[i] = el}
              className="group relative rounded-[2rem] overflow-hidden glass-panel h-[500px] cursor-pointer"
            >
              {/* Image with Parallax & Zoom effect */}
              <div className="absolute inset-0 overflow-hidden">
                <img 
                  src={startup.img} 
                  alt={startup.name} 
                  className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-all duration-1000 scale-100 group-hover:scale-110"
                />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              
              {/* Hover Glow Border */}
              <div className="absolute inset-0 border-2 border-white/0 group-hover:border-white/20 rounded-[2rem] transition-all duration-500 pointer-events-none" />

              <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h4 className="text-3xl font-display font-medium text-white mb-3">{startup.name}</h4>
                <p className="text-white/60 leading-relaxed mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  {startup.desc}
                </p>
                <div className="flex items-center space-x-2 text-white font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                  <span>Explore</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

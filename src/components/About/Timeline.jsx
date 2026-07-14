import { useEffect, useRef } from "react";
import gsap from "gsap";

const TIMELINE_DATA = [
  { year: "2018", title: "The Inception", desc: "Started experimenting with AI models and early machine learning frameworks." },
  { year: "2021", title: "First Breakthrough", desc: "Launched the first proprietary AI tool processing thousands of requests daily." },
  { year: "2023", title: "DI Labs Formed", desc: "Structured the innovation lab to build, scale, and spin off AI startups." },
  { year: "2026+", title: "Global Scale", desc: "Architecting the infrastructure for the next billion AI interactions." }
];

export default function Timeline() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    const el = sectionRef.current;
    
    // Animate the vertical line
    gsap.fromTo(lineRef.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top 60%",
          end: "bottom 80%",
          scrub: true
        }
      }
    );

    // Fade in timeline items
    itemsRef.current.forEach((item, index) => {
      gsap.fromTo(item,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
          }
        }
      );
    });
  }, []);

  return (
    <div ref={sectionRef} id="timeline" className="relative w-full max-w-4xl mx-auto pl-4 md:pl-0">
      
      {/* Background Line */}
      <div className="absolute left-[15px] md:left-1/2 top-0 bottom-0 w-[1px] bg-white/10" />
      
      {/* Animated Line */}
      <div 
        ref={lineRef}
        className="absolute left-[15px] md:left-1/2 top-0 bottom-0 w-[1px] bg-white origin-top shadow-[0_0_10px_rgba(255,255,255,0.5)] z-10" 
      />

      <div className="space-y-16 py-10">
        {TIMELINE_DATA.map((item, index) => {
          const isEven = index % 2 === 0;
          return (
            <div 
              key={item.year}
              ref={el => itemsRef.current[index] = el}
              className={`relative flex flex-col md:flex-row items-start md:items-center w-full ${isEven ? 'md:justify-start' : 'md:justify-end'}`}
            >
              {/* Dot */}
              <div className="absolute left-0 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-black border border-white/30 z-20 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-white" />
              </div>

              {/* Content Card */}
              <div className={`w-full md:w-[45%] pl-12 md:pl-0 ${isEven ? 'md:pr-12 md:text-right' : 'md:pl-12 text-left'}`}>
                <div className="glass-panel p-8 rounded-3xl hover:bg-white/5 premium-transition">
                  <span className="text-sm font-medium text-white/50 uppercase tracking-widest block mb-2">{item.year}</span>
                  <h4 className="text-xl font-display font-medium text-white mb-3">{item.title}</h4>
                  <p className="text-white/60 leading-relaxed text-sm">{item.desc}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

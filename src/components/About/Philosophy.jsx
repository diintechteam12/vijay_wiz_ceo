import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Philosophy() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const el = sectionRef.current;
    
    gsap.fromTo(cardsRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 75%",
        }
      }
    );
  }, []);

  const principles = [
    {
      title: "Think in Decades",
      desc: "We don't chase short-term hype. We build robust architectures designed to scale and remain relevant for the next ten years."
    },
    {
      title: "Design is Function",
      desc: "Aesthetic perfection is not a luxury; it's a necessity. If a tool doesn't feel like magic, it's not finished."
    },
    {
      title: "Absolute Ownership",
      desc: "From the database schema to the final pixel on the screen, we take responsibility for the entire user experience."
    }
  ];

  return (
    <div ref={sectionRef} id="philosophy" className="w-full">
      <h2 className="text-sm font-medium text-white/50 uppercase tracking-[0.2em] mb-12 text-center">Core Philosophy</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {principles.map((p, i) => (
          <div 
            key={p.title}
            ref={el => cardsRef.current[i] = el}
            className="glass-panel p-10 rounded-3xl hover:bg-white/5 premium-transition group relative overflow-hidden"
          >
            {/* Hover Gradient */}
            <div className="absolute -inset-[100%] bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none blur-2xl" />
            
            <h4 className="text-xl font-display font-medium text-white mb-4 relative z-10">{p.title}</h4>
            <p className="text-white/60 leading-relaxed relative z-10">{p.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

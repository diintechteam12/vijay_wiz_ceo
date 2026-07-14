import { useEffect, useRef } from "react";
import gsap from "gsap";

import founderImg from "../../assets/Images/img4.png";

export default function Journey() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    
    gsap.fromTo(imageRef.current,
      { opacity: 0, scale: 1.1, filter: "blur(10px)" },
      {
        opacity: 1,
        scale: 1,
        filter: "blur(0px)",
        duration: 1.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 70%",
        }
      }
    );

    gsap.fromTo(textRef.current.children,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 60%",
        }
      }
    );
  }, []);

  return (
    <div ref={sectionRef} id="journey" className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <div className="order-2 lg:order-1 relative rounded-3xl overflow-hidden glass-panel group">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
        <img 
          ref={imageRef}
          src={founderImg} 
          alt="Vijay Wiz Journey" 
          className="w-full h-[600px] object-cover transition-transform duration-1000 group-hover:scale-105"
        />
      </div>
      
      <div ref={textRef} className="order-1 lg:order-2 flex flex-col justify-center">
        <h2 className="text-sm font-medium text-white/50 uppercase tracking-[0.2em] mb-6">The Journey</h2>
        <h3 className="text-3xl md:text-4xl font-display font-medium text-white leading-tight mb-8">
          From solving small problems to architecting global ecosystems.
        </h3>
        <p className="text-lg text-white/70 leading-relaxed mb-6">
          Every great innovation starts with a single line of code and an impossible idea. I started building when AI was just a buzzword. Today, we are deploying systems that process millions of interactions daily.
        </p>
        <p className="text-lg text-white/70 leading-relaxed">
          The goal has never been to build software. The goal is to build companies, tools, and platforms that move humanity forward.
        </p>
      </div>
    </div>
  );
}

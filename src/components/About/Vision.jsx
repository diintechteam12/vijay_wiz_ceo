import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Vision() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    
    gsap.fromTo(textRef.current.children, 
      { opacity: 0, y: 30 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 1, 
        stagger: 0.1, 
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
        }
      }
    );
  }, []);

  return (
    <div ref={sectionRef} id="vision" className="max-w-4xl">
      <div ref={textRef}>
        <h2 className="text-sm font-medium text-white/50 uppercase tracking-[0.2em] mb-6">The Vision</h2>
        <h3 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium text-white leading-[1.1] mb-8">
          We don't just predict the future. <br className="hidden md:block" />
          <span className="text-white/40">We write the code for it.</span>
        </h3>
        <p className="text-xl text-white/70 leading-relaxed max-w-2xl">
          AI is not a trend; it's the new operating system for humanity. My mission is to build intelligent platforms that solve global challenges, elevate human potential, and redefine what's possible.
        </p>
      </div>
    </div>
  );
}

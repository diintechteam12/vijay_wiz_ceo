import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollProgress() {
  const progressRef = useRef(null);

  useEffect(() => {
    const el = progressRef.current;
    
    gsap.to(el, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.1,
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-[2px] z-[90] bg-white/10 origin-left">
      <div 
        ref={progressRef}
        className="w-full h-full bg-white origin-left scale-x-0 shadow-[0_0_10px_rgba(255,255,255,0.5)]"
      />
    </div>
  );
}

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Loader({ onComplete }) {
  const loaderRef = useRef(null);
  const textRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        if (onComplete) onComplete();
      }
    });

    // Animate progress bar
    tl.to(progressRef.current, {
      scaleX: 1,
      duration: 1.5,
      ease: "power2.inOut"
    })
    // Fade out text
    .to(textRef.current, {
      opacity: 0,
      y: -20,
      duration: 0.5,
      ease: "power2.out"
    }, "-=0.2")
    // Slide loader up
    .to(loaderRef.current, {
      yPercent: -100,
      duration: 1,
      ease: "expo.inOut"
    });

  }, [onComplete]);

  return (
    <div 
      ref={loaderRef}
      className="fixed inset-0 z-[200] bg-black flex flex-col items-center justify-center"
    >
      <div className="overflow-hidden mb-8">
        <h1 
          ref={textRef} 
          className="text-white text-3xl md:text-5xl font-display font-medium tracking-tight"
        >
          VIJAY WIZ
        </h1>
      </div>
      
      <div className="w-64 h-[1px] bg-white/20 overflow-hidden">
        <div 
          ref={progressRef}
          className="w-full h-full bg-white origin-left scale-x-0 shadow-[0_0_10px_rgba(255,255,255,0.8)]"
        />
      </div>
    </div>
  );
}

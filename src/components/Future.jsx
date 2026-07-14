import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Future() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const circleRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    
    // Parallax background circle
    gsap.to(circleRef.current, {
      yPercent: 50,
      ease: "none",
      scrollTrigger: {
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });

    // Fade in text
    gsap.fromTo(textRef.current.children,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1.5,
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
    <section ref={sectionRef} id="future" className="relative w-full bg-black py-40 min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Abstract Animated Glow */}
      <div 
        ref={circleRef}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full border border-white/5 bg-gradient-to-b from-blue-900/20 to-transparent blur-3xl pointer-events-none"
      />

      <div className="container-custom relative z-10 text-center max-w-5xl">
        <div ref={textRef}>
          <h2 className="text-sm font-medium text-white/50 uppercase tracking-[0.3em] mb-8">The Future</h2>
          <h3 className="text-5xl md:text-7xl lg:text-8xl font-display font-medium text-white leading-tight mb-8">
            Designing <br/>
            <span className="italic text-white/60 font-serif">what's next.</span>
          </h3>
          <p className="text-xl md:text-2xl text-white/70 leading-relaxed max-w-3xl mx-auto">
            We are not waiting for the future to happen. We are actively writing its source code. By merging advanced AI with intuitive design, we are building ecosystems that will define the next decade of digital interaction.
          </p>
        </div>
      </div>
    </section>
  );
}

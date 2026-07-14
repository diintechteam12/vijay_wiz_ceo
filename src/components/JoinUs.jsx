import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight } from "lucide-react";

export default function JoinUs() {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    
    // Parallax background
    gsap.to(bgRef.current, {
      yPercent: 20,
      ease: "none",
      scrollTrigger: {
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });

    gsap.fromTo(el.querySelectorAll(".animate-up"),
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 70%",
        }
      }
    );
  }, []);

  return (
    <section ref={sectionRef} id="join-us" className="relative w-full py-40 overflow-hidden">
      {/* Cinematic Gradient Background */}
      <div 
        ref={bgRef}
        className="absolute inset-0 z-0 bg-gradient-to-br from-blue-900 via-black to-purple-900 scale-125"
      />
      <div className="absolute inset-0 bg-black/60 z-10" />

      <div className="container-custom relative z-20 text-center max-w-4xl">
        <h2 className="animate-up text-sm font-medium text-white/70 uppercase tracking-[0.3em] mb-8">Careers</h2>
        <h3 className="animate-up text-5xl md:text-7xl font-display font-medium text-white leading-tight mb-8">
          Let's build the <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-300">future together.</span>
        </h3>
        <p className="animate-up text-xl text-white/80 leading-relaxed mb-12 max-w-2xl mx-auto">
          We are always looking for exceptional engineers, designers, and visionaries. If you want to work on problems that matter, join us.
        </p>
        
        <div className="animate-up flex flex-col sm:flex-row items-center justify-center gap-6">
          <button className="magnetic flex items-center space-x-2 bg-white text-black px-10 py-5 rounded-full font-semibold hover:scale-105 premium-transition w-full sm:w-auto justify-center">
            <span>View Open Roles</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

import heroVideo from "../assets/Videos/video.mp4";

export default function Hero() {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const linksRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 }); // Wait for loader

    tl.fromTo(containerRef.current, 
      { opacity: 0, scale: 0.98, y: 20 },
      { opacity: 1, scale: 1, y: 0, duration: 1.2, ease: "power3.out" }
    )
    .fromTo(textRef.current.children,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power2.out" },
      "-=0.6"
    )
    .fromTo(linksRef.current.children,
      { opacity: 0, x: 20 },
      { opacity: 1, x: 0, duration: 0.8, stagger: 0.1, ease: "power2.out" },
      "-=0.6"
    );

  }, []);

  const rightLinks = [
    { title: "DI Labs", path: "/di-labs" },
    { title: "Genesis Concepts", path: "/genesis-concepts" },
    { title: "Startups", path: "/startups" },
    { title: "Vfund Ecosystem", path: "/vfund" }
  ];

  return (
    <section className="w-full pt-28 px-4 pb-4 md:px-6 md:pb-6 min-h-[100vh] lg:min-h-[100vh] h-[100vh] flex flex-col">
      <div 
        ref={containerRef}
        className="relative w-full flex-grow rounded-[2rem] overflow-hidden shadow-2xl"
      >
        {/* Background Video */}
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        
        {/* Gradient Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-black/30" />

        <div className="absolute inset-0 flex flex-col lg:flex-row justify-between lg:items-end p-8 md:p-12 lg:p-20 z-10">
          
          {/* Left Content */}
          <div ref={textRef} className="flex flex-col justify-end max-w-3xl h-full lg:h-auto mb-12 lg:mb-0">
            <h1 className="text-4xl md:text-5xl lg:text-[72px] font-display font-medium text-white mb-6 leading-[1.05] tracking-tight">
              I am Vijay Kumar Singh <br />
              <span className="text-white/70">aka</span> Vijay Wiz
            </h1>
            
            <p className="text-xl text-white/90 font-medium tracking-wide mb-10">
              CEO of DIIN Technology & Founder of MagnifAI.
            </p>
            
            <div className="flex">
              <Link 
                to="/about" 
                className="magnetic flex items-center space-x-2 bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-100 premium-transition"
              >
                <span>Discover Our Vision</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Links */}
          <div ref={linksRef} className="flex flex-col space-y-5 lg:mb-4">
            {rightLinks.map((link) => (
              <a 
                key={link.title} 
                href={link.path} 
                className="group flex items-center justify-between lg:justify-start space-x-4 text-white hover:text-white/70 premium-transition cursor-pointer"
              >
                <span className="text-lg md:text-xl font-medium tracking-tight">{link.title}</span>
                <ChevronRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-2" />
              </a>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

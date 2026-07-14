import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Vision from "./Vision";
import Journey from "./Journey";
import Philosophy from "./Philosophy";
import Timeline from "./Timeline";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const containerRef = useRef(null);

  useEffect(() => {
    // We can add global about-section animations here if needed,
    // but specific scroll triggers are handled inside sub-components.
  }, []);

  return (
    <section ref={containerRef} id="about" className="relative w-full bg-black py-32 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/10 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="container-custom relative z-10 space-y-32">
        <Vision />
        <Journey />
        <Philosophy />
        <Timeline />
      </div>
    </section>
  );
}

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Cursor() {
  const cursorRef = useRef(null);
  const cursorDotRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const cursorDot = cursorDotRef.current;

    // Set initial position out of view
    gsap.set([cursor, cursorDot], { xPercent: -50, yPercent: -50, opacity: 0 });

    let mouseX = 0;
    let mouseY = 0;
    
    // Smooth follow for the outer ring
    const updatePosition = () => {
      gsap.to(cursor, {
        x: mouseX,
        y: mouseY,
        duration: 0.8,
        ease: "power3.out",
      });
      gsap.to(cursorDot, {
        x: mouseX,
        y: mouseY,
        duration: 0.1,
        ease: "none",
      });
    };

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // Reveal on first move
      if (cursor.style.opacity === "0") {
        gsap.to([cursor, cursorDot], { opacity: 1, duration: 0.3 });
      }
      
      requestAnimationFrame(updatePosition);
    };

    // Magnetic effect for buttons and links
    const handleMouseOver = (e) => {
      if (e.target.closest("a, button, .magnetic")) {
        gsap.to(cursor, {
          scale: 2.5,
          backgroundColor: "rgba(255,255,255,0.1)",
          borderColor: "transparent",
          duration: 0.3,
        });
        gsap.to(cursorDot, { scale: 0, duration: 0.3 });
      }
    };

    const handleMouseOut = (e) => {
      if (e.target.closest("a, button, .magnetic")) {
        gsap.to(cursor, {
          scale: 1,
          backgroundColor: "transparent",
          borderColor: "rgba(255,255,255,0.5)",
          duration: 0.3,
        });
        gsap.to(cursorDot, { scale: 1, duration: 0.3 });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-10 h-10 border border-white/50 rounded-full pointer-events-none z-[100] mix-blend-difference hidden md:block"
      />
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 w-2 h-2 bg-white rounded-full pointer-events-none z-[100] mix-blend-difference hidden md:block"
      />
    </>
  );
}

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const JOURNEY_DATA = [
  {
    year: '2018',
    title: 'The Inception',
    desc: 'Started experimenting with AI models and early machine learning frameworks.',
  },
  {
    year: '2021',
    title: 'First Breakthrough',
    desc: 'Launched the first proprietary AI tool processing thousands of requests daily.',
  },
  {
    year: '2023',
    title: 'Building DIIN Technology',
    desc: 'Founded DIIN Technology to scale AI solutions for global enterprises and streamline infrastructure.',
  },
  {
    year: '2024',
    title: 'Genesis of MagnifAI',
    desc: 'Created MagnifAI to revolutionize the digital influence and marketing ecosystem through generative AI.',
  },
];

export default function Journey() {
  const containerRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      itemsRef.current.forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="w-full bg-slate-50 py-32 px-6 overflow-hidden border-b border-gray-100">
      <div className="max-w-[1000px] mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-5xl font-display font-medium text-slate-900 mb-6 tracking-tight">
            The Journey
          </h2>
          <p className="text-slate-600 text-lg">
            Milestones of innovation and perseverance.
          </p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-slate-200 md:-translate-x-1/2" />

          <div className="flex flex-col gap-12 md:gap-24">
            {JOURNEY_DATA.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div 
                  key={idx}
                  ref={el => itemsRef.current[idx] = el}
                  className={`relative flex items-center justify-between md:justify-normal ${
                    isEven ? 'md:flex-row-reverse' : 'md:flex-row'
                  }`}
                >
                  {/* Center Dot */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-slate-900 rounded-full md:-translate-x-1/2 ring-4 ring-slate-50 z-10" />
                  <div className="absolute left-4 md:left-1/2 w-10 h-10 rounded-full border-2 border-slate-200 md:-translate-x-1/2 -translate-y-1/2 top-1/2 z-0" />

                  {/* Empty space for desktop alternating layout */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* Card Content */}
                  <div className={`w-full pl-12 md:pl-0 md:w-1/2 ${isEven ? 'md:pr-16 text-left md:text-right' : 'md:pl-16 text-left'}`}>
                    <div className="bg-white border border-slate-200 shadow-xl rounded-2xl p-8 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300">
                      <span className="text-blue-600 text-sm font-black tracking-wider mb-2 block uppercase">
                        {item.year}
                      </span>
                      <h3 className="text-2xl font-display font-semibold text-slate-900 mb-4">
                        {item.title}
                      </h3>
                      <p className="text-slate-600 leading-relaxed text-[15px] font-medium">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from "react";
import gsap from "gsap";
import img4 from "../assets/Images/img4.png";

const BLOGS = [
  {
    title: "The Architecture of Tomorrow's AI",
    category: "Engineering",
    date: "Oct 12, 2026",
    img: img4
  },
  {
    title: "Why Most AI Startups Fail (And How to Succeed)",
    category: "Entrepreneurship",
    date: "Sep 28, 2026",
    img: img4
  }
];

export default function Blogs() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const el = sectionRef.current;
    
    gsap.fromTo(cardsRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 70%",
        }
      }
    );
  }, []);

  return (
    <section ref={sectionRef} id="blogs" className="relative w-full bg-black py-32 section-spacing">
      <div className="container-custom relative z-10">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <h2 className="text-sm font-medium text-white/50 uppercase tracking-[0.2em] mb-6">Editorial</h2>
            <h3 className="text-4xl md:text-5xl font-display font-medium text-white leading-tight">
              Thoughts on <br className="hidden md:block"/> innovation.
            </h3>
          </div>
          <button className="magnetic w-fit px-8 py-3 rounded-full border border-white/20 text-white hover:bg-white hover:text-black premium-transition">
            View All Essays
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {BLOGS.map((blog, i) => (
            <div 
              key={blog.title}
              ref={el => cardsRef.current[i] = el}
              className="group cursor-pointer"
            >
              <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden mb-6">
                <img 
                  src={blog.img} 
                  alt={blog.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent premium-transition" />
              </div>
              
              <div className="flex items-center space-x-4 mb-4 text-sm font-medium">
                <span className="text-white px-3 py-1 bg-white/10 rounded-full">{blog.category}</span>
                <span className="text-white/40">{blog.date}</span>
              </div>
              
              <h4 className="text-2xl md:text-3xl font-display font-medium text-white group-hover:text-blue-400 premium-transition leading-snug">
                {blog.title}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

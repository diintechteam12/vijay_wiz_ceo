import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Mail, MapPin, Send } from "lucide-react";

export default function Contact() {
  const sectionRef = useRef(null);
  const formRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    
    gsap.fromTo(el.children,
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
    <section ref={sectionRef} id="contact" className="relative w-full bg-black py-32 section-spacing">
      <div className="container-custom relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        
        {/* Contact Info */}
        <div>
          <h2 className="text-sm font-medium text-white/50 uppercase tracking-[0.2em] mb-6">Contact</h2>
          <h3 className="text-5xl lg:text-7xl font-display font-medium text-white leading-tight mb-8">
            Start a <br/> conversation.
          </h3>
          <p className="text-lg text-white/60 mb-12 max-w-md">
            Whether you are a founder looking for funding, an enterprise needing AI architecture, or media, reach out.
          </p>
          
          <div className="space-y-8">
            <div className="flex items-center space-x-6 group cursor-pointer">
              <div className="w-14 h-14 rounded-full glass-panel flex items-center justify-center group-hover:bg-white group-hover:text-black premium-transition">
                <Mail className="w-6 h-6 text-white group-hover:text-black premium-transition" />
              </div>
              <div>
                <span className="block text-sm text-white/50 mb-1">Email</span>
                <span className="text-xl text-white font-medium">hello@vijaywiz.com</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-6 group cursor-pointer">
              <div className="w-14 h-14 rounded-full glass-panel flex items-center justify-center group-hover:bg-white group-hover:text-black premium-transition">
                <MapPin className="w-6 h-6 text-white group-hover:text-black premium-transition" />
              </div>
              <div>
                <span className="block text-sm text-white/50 mb-1">Location</span>
                <span className="text-xl text-white font-medium">Global Headquarters</span>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="glass-panel p-10 md:p-14 rounded-[2.5rem] relative overflow-hidden">
          {/* Subtle Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full pointer-events-none" />
          
          <form ref={formRef} className="relative z-10 flex flex-col space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div className="flex flex-col space-y-2">
              <label className="text-sm text-white/60 font-medium ml-4">Full Name</label>
              <input 
                type="text" 
                placeholder="John Doe" 
                className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 text-white placeholder-white/30 focus:outline-none focus:border-white/40 focus:bg-white/10 premium-transition"
              />
            </div>
            <div className="flex flex-col space-y-2">
              <label className="text-sm text-white/60 font-medium ml-4">Email Address</label>
              <input 
                type="email" 
                placeholder="john@example.com" 
                className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 text-white placeholder-white/30 focus:outline-none focus:border-white/40 focus:bg-white/10 premium-transition"
              />
            </div>
            <div className="flex flex-col space-y-2">
              <label className="text-sm text-white/60 font-medium ml-4">Message</label>
              <textarea 
                rows={4}
                placeholder="How can we help?" 
                className="w-full bg-white/5 border border-white/10 rounded-[2rem] px-6 py-6 text-white placeholder-white/30 focus:outline-none focus:border-white/40 focus:bg-white/10 premium-transition resize-none"
              />
            </div>
            
            <button className="magnetic flex items-center justify-center space-x-2 bg-white text-black w-full py-5 rounded-full font-semibold hover:bg-gray-200 premium-transition mt-4">
              <span>Send Message</span>
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}

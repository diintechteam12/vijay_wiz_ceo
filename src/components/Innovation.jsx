import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import bgImage from "../assets/Images/background.webp";

const researchItems = [
  {
    id: 1,
    title: "Genesis-1",
    description: "A state-of-the-art innovation model built to interact with the real world. And a major step towards universal startup simulation.",
    path: "/genesis-concepts"
  },
  {
    id: 2,
    title: "V-Scale 4.5",
    description: "The world's best scaling model, featuring state-of-the-art growth quality, market adherence and ecosystem fidelity.",
    path: "/startups"
  },
  {
    id: 3,
    title: "General Investment Models",
    description: "Our long-term research effort to build funding systems that understand the startup world and its dynamics.",
    path: "/vfund"
  }
];

export default function Innovation() {
  return (
    <section className="w-full bg-[#0a0a0a] py-8 px-4 sm:px-6 lg:px-8">
      <div 
        className="relative w-full rounded-[2.5rem] overflow-hidden py-12 px-6 md:px-16 lg:px-24 mx-auto max-w-[1600px]"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Dark overlay to ensure text readability */}
        <div className="absolute inset-0 bg-black/40 z-0"></div>
        
        <div className="relative z-10 max-w-[1400px] mx-auto flex flex-col lg:flex-row justify-between gap-16 lg:gap-24">
        
        {/* Left Content */}
        <div className="w-full lg:w-1/2 flex flex-col">
          <p className="text-white text-sm font-semibold tracking-wide mb-6">
            Vijay Wiz Innovation
          </p>
          
          <h2 className="text-4xl md:text-5xl lg:text-[56px] font-display font-medium text-white mb-10 leading-[1.1] tracking-tight">
            The next frontier of business success.
          </h2>
          
          <Link 
            to="/about"
            className="inline-flex items-center justify-center border border-white/30 text-white px-5 py-2 rounded-lg w-max text-sm font-semibold hover:bg-white/10 transition-colors"
          >
            Learn more
          </Link>
        </div>

        {/* Right Content - List */}
        <div className="w-full lg:w-1/2 flex flex-col mt-8 lg:mt-0">
          <div className="border-t border-white/20"></div>
          {researchItems.map((item, index) => (
            <Link 
              key={item.id} 
              to={item.path}
              className="group block border-b border-white/20 py-5 -mx-6 px-6 hover:bg-white/5 transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-2xl font-display text-white group-hover:text-white/90 transition-colors">
                  {item.title}
                </h3>
                <ArrowUpRight className="w-5 h-5 text-white/70 group-hover:text-white group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
              </div>
              <p className="text-white/60 text-[15px] leading-relaxed max-w-[90%]">
                {item.description}
              </p>
            </Link>
          ))}
        </div>
        
      </div>
      </div>
    </section>
  );
}

import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle, Briefcase, Code } from "lucide-react";

const FOOTER_LINKS = [
  {
    title: "Company",
    links: [
      { name: "About", path: "/#about" },
      { name: "Vision", path: "/#vision" },
      { name: "Journey", path: "/#journey" },
      { name: "Philosophy", path: "/#philosophy" }
    ]
  },
  {
    title: "Innovation",
    links: [
      { name: "DI Labs", path: "/#dilabs" },
      { name: "Future", path: "/#future" },
      { name: "Startups", path: "/#startups" },
      { name: "VFund", path: "/#vfund" }
    ]
  },
  {
    title: "Resources",
    links: [
      { name: "Blogs", path: "/#blogs" },
      { name: "Join Us", path: "/#join-us" },
      { name: "Contact", path: "/#contact" }
    ]
  }
];

export default function Footer() {
  return (
    <footer className="relative bg-black pt-24 pb-12 border-t border-white/10 overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-white/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-20">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 flex flex-col items-start">
            <Link to="/" className="text-3xl font-display font-medium tracking-tight text-white mb-6">
              VIJAY WIZ
            </Link>
            <p className="text-white/60 text-sm max-w-sm mb-8 leading-relaxed">
              Disrupting today, innovating tomorrow. Building the future of AI products, startups, and global innovations.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center hover:bg-white/10 premium-transition">
                <MessageCircle className="w-4 h-4 text-white" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center hover:bg-white/10 premium-transition">
                <Briefcase className="w-4 h-4 text-white" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center hover:bg-white/10 premium-transition">
                <Code className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          {FOOTER_LINKS.map((group) => (
            <div key={group.title} className="flex flex-col">
              <h4 className="text-white font-medium mb-6 text-sm uppercase tracking-wider">{group.title}</h4>
              <ul className="space-y-4">
                {group.links.map((link) => (
                  <li key={link.name}>
                    <a href={link.path} className="text-white/60 hover:text-white text-sm premium-transition flex items-center group">
                      <span className="group-hover:translate-x-1 transition-transform">{link.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter & Copyright */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Vijay Wiz. All rights reserved.
          </p>
          <div className="flex items-center space-x-6 text-sm text-white/40">
            <a href="#" className="hover:text-white premium-transition">Privacy Policy</a>
            <a href="#" className="hover:text-white premium-transition">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

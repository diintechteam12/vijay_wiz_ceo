import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { cn } from "../utils/cn";

const NAV_LINKS = [
  { name: "DI Labs", path: "/di-labs" },
  { name: "Genesis Concepts", path: "/genesis-concepts" },
  { name: "Startups", path: "/startups" },
  { name: "Vfund", path: "/vfund" },
];

const ABOUT_LINKS = [
  { name: "Vision", path: "/about#vision" },
  { name: "Journey", path: "/about#journey" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false); // Mobile accordion state

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-300",
        isScrolled ? "bg-white py-3 shadow-sm" : "bg-white py-4"
      )}
    >
      <div className="container-custom flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-display font-bold tracking-tight text-black z-50">
          VIJAY WIZ
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-8">
          {/* Dropdown for About */}
          <div className="relative group">
            <button className="flex items-center space-x-1 text-[11px] font-bold text-black hover:text-black/70 transition-colors cursor-pointer py-2 tracking-widest uppercase">
              <span>About</span>
              <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
            </button>
            <div className="absolute top-full left-0 mt-2 w-48 py-2 bg-white border border-gray-100 rounded-xl opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto premium-transition shadow-xl">
              {ABOUT_LINKS.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="block px-4 py-2 text-xs font-semibold text-gray-700 hover:text-black hover:bg-gray-50 transition-colors uppercase tracking-wider"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-[11px] font-bold text-black hover:text-black/70 transition-colors py-2 tracking-widest uppercase"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="hidden lg:flex items-center space-x-2">
          <Link to="/contact" className="px-4 py-2 bg-[#F1F1F3] hover:bg-gray-200 text-black text-[13px] font-semibold rounded-lg transition-colors">
            Join Us
          </Link>
          <Link to="/blogs" className="px-4 py-2 bg-[#F1F1F3] hover:bg-gray-200 text-black text-[13px] font-semibold rounded-lg transition-colors">
            Blogs
          </Link>
          <Link
            to="/contact"
            className="px-4 py-2 bg-[#1A1A1A] hover:bg-black text-white text-[13px] font-semibold rounded-lg transition-colors"
          >
            Contact
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden text-black z-50"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-0 bg-white/98 backdrop-blur-xl z-40 lg:hidden flex flex-col pt-24 px-6 premium-transition",
          isMobileMenuOpen ? "opacity-100 pointer-events-auto translate-y-0" : "opacity-0 pointer-events-none -translate-y-4"
        )}
      >
        <div className="flex flex-col space-y-6 overflow-y-auto pb-20">
          
          {/* Mobile Accordion for About */}
          <div>
            <button 
              onClick={() => setIsAboutOpen(!isAboutOpen)}
              className="flex items-center justify-between w-full text-left text-2xl font-display font-bold text-black uppercase tracking-tight"
            >
              <span>About</span>
              <ChevronDown className={cn("w-6 h-6 transition-transform duration-300", isAboutOpen && "rotate-180")} />
            </button>
            <div 
              className={cn(
                "flex flex-col space-y-4 overflow-hidden transition-all duration-300",
                isAboutOpen ? "max-h-[200px] mt-4 opacity-100" : "max-h-0 opacity-0"
              )}
            >
              {ABOUT_LINKS.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-semibold text-gray-500 hover:text-black transition-colors pl-4 border-l border-gray-200 uppercase tracking-widest"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-2xl font-display font-bold text-black uppercase tracking-tight"
            >
              {link.name}
            </Link>
          ))}
          
          <div className="h-[1px] w-full bg-gray-200 my-4" />
          
          <Link
            to="/contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-2xl font-display font-bold text-black uppercase tracking-tight"
          >
            Join Us
          </Link>
          <Link
            to="/blogs"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-2xl font-display font-bold text-black uppercase tracking-tight"
          >
            Blogs
          </Link>
          <Link
            to="/contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="mt-6 px-6 py-4 rounded-xl bg-black text-white text-center text-lg font-semibold uppercase tracking-widest"
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}

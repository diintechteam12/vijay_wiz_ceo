import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Cursor from "../components/Cursor";
import ScrollProgress from "../components/ScrollProgress";
import Loader from "../components/Loader";

export default function MainLayout({ children }) {
  // Check sessionStorage to see if we've already shown the loader in this session
  const [isLoading, setIsLoading] = useState(() => {
    return !sessionStorage.getItem("hasLoaded");
  });

  const handleLoaderComplete = () => {
    setIsLoading(false);
    sessionStorage.setItem("hasLoaded", "true");
  };

  return (
    <>
      {isLoading && <Loader onComplete={handleLoaderComplete} />}
      
      <div className={`relative min-h-screen bg-black text-white selection:bg-white/30 selection:text-white ${isLoading ? 'h-screen overflow-hidden' : ''}`}>
        <Cursor />
        <ScrollProgress />
        <Navbar />
        
        <main className="relative w-full z-10">
          {children}
        </main>
        
        <Footer />
        
        {/* Global Noise Overlay */}
        <div className="noise-overlay" />
      </div>
    </>
  );
}

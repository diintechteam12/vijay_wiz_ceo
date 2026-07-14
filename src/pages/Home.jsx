import Hero from "../components/Hero";
import LogoCarousel from "../components/LogoCarousel";
import Features from "../components/Features";
import Innovation from "../components/Innovation";
import LatestResearch from "../components/LatestResearch";
import Journey from "../components/Journey";
import FutureConcepts from "../components/FutureConcepts";
import VFund from "../components/VFund";
import CallToAction from "../components/CallToAction";
import bannerImg from "../assets/Images/image.png";

export default function Home() {
  return (
    <div className="w-full flex flex-col bg-white">
      <Hero />
      <LogoCarousel />
      <Journey />
      <Features />
      <Innovation />
      <LatestResearch />
      <div className="w-full h-[600px]">
        <img src={bannerImg} alt="Banner" className="w-full h-full object-cover" />
      </div>
      <FutureConcepts />
      <VFund />
      <CallToAction />
    </div>
  );
}

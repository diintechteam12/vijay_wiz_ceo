import React from 'react';
import { ChevronRight } from 'lucide-react';
import spaceResidencyImg from '../assets/Images/space_residency.png';
import longevityImg from '../assets/Images/longevity.png';
import satelliteImg from '../assets/Images/satellite_sunlight.png';
import aiTrafficImg from '../assets/Images/ai_traffic.png';
import perpetualLifeImg from '../assets/Images/perpetual_life.png';

const concepts = [
  {
    id: 1,
    title: "Resident In Spaces",
    description: "A visionary leap into the cosmos, establishing sustainable and thriving human habitats in outer space.",
    image: spaceResidencyImg,
  },
  {
    id: 2,
    title: "Longevity",
    description: "Pushing the boundaries of biological sciences and technology to dramatically extend the human lifespan and enhance quality of life.",
    image: longevityImg,
  },
  {
    id: 3,
    title: "Satellite Based On-Demand Sunlight",
    description: "Harnessing orbital mirrors and advanced satellites to direct concentrated sunlight anywhere on Earth, on demand.",
    image: satelliteImg,
  },
  {
    id: 4,
    title: "AI Powered Traffic Management System",
    description: "Revolutionizing urban mobility with hyper-intelligent AI systems that perfectly synchronize traffic flows and autonomous fleets.",
    image: aiTrafficImg,
  },
  {
    id: 5,
    title: "Theory of Perpetual Life",
    description: "A profound philosophical and scientific framework exploring the infinite continuation and evolution of consciousness and existence.",
    image: perpetualLifeImg,
  }
];

export default function GenesisConceptsPage() {
  return (
    <div className="w-full min-h-screen bg-white pt-32 pb-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium text-[#111] mb-6 tracking-tight">
            Genesis Concepts
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl leading-relaxed">
            Discover our boldest visions for the future. From space habitats to perpetual life, these are the pioneering concepts we are actively researching and developing to redefine humanity's potential.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-x-12 gap-y-16">
          {concepts.map((concept) => (
            <div key={concept.id} className="flex flex-col sm:flex-row gap-8 group cursor-pointer">
              <div className="w-full sm:w-[280px] shrink-0 aspect-video sm:aspect-[4/3] rounded-xl overflow-hidden bg-gray-100">
                <img 
                  src={concept.image} 
                  alt={concept.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-center">
                <h3 className="text-xl md:text-[24px] font-display font-medium text-[#111] leading-tight mb-3">
                  {concept.title}
                </h3>
                <p className="text-[15px] text-gray-500 mb-6 leading-relaxed">
                  {concept.description}
                </p>
                <div className="mt-auto flex items-center text-[14px] font-bold text-[#111] hover:text-black transition-colors">
                  Learn more <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

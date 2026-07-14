import { Link } from "react-router-dom";
import img1 from "../assets/Images/img1.jpeg";
import img2 from "../assets/Images/img2.png";
import img3 from "../assets/Images/img3.png";
import img4 from "../assets/Images/img4.png";

const featuresData = [
  {
    id: 1,
    image: img1,
    title: "DI Labs: The Innovation Hub",
    description: "Pioneering research and development. Building the foundational technologies for the next generation of digital products.",
    path: "/di-labs"
  },
  {
    id: 2,
    image: img2,
    title: "Genesis Concepts: Shaping Ideas",
    description: "From conception to reality. Transforming visionary ideas into tangible, high-impact concepts and interactive prototypes.",
    path: "/genesis-concepts"
  },
  {
    id: 3,
    image: img3,
    title: "Startups: Scaling the Future",
    description: "Empowering visionary founders. Providing the ecosystem, resources, and mentorship to scale startups globally.",
    path: "/startups"
  },
  {
    id: 4,
    image: img4,
    title: "VFund: Fueling Growth",
    description: "Strategic capital for disruptive technologies. Investing in the future of AI, robotics, and global technology ecosystems.",
    path: "/vfund"
  }
];

export default function Features() {
  return (
    <section className="bg-white py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-[1400px] mx-auto">
        {/* Main Heading */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium text-[#111] mb-20 leading-[1.1] tracking-tight max-w-4xl">
          Changing how visionary concepts are built.
        </h2>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuresData.map((feature) => (
            <div key={feature.id} className="flex flex-col group">
              {/* Image Container */}
              <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden mb-6 bg-gray-100">
                <img 
                  src={feature.image} 
                  alt={feature.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Text Content */}
              <h3 className="text-2xl font-display font-medium text-[#111] mb-6 leading-snug">
                {feature.title}
              </h3>

              {/* Action Buttons */}
              <div className="flex items-center space-x-3 mt-auto">
                <Link 
                  to={feature.path}
                  className="px-5 py-2 bg-[#1A1A1A] hover:bg-black text-white text-sm font-semibold rounded-lg transition-colors"
                >
                  Explore
                </Link>
                <Link 
                  to={feature.path}
                  className="px-5 py-2 bg-white border border-gray-300 hover:bg-gray-50 text-black text-sm font-semibold rounded-lg transition-colors"
                >
                  Learn more
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

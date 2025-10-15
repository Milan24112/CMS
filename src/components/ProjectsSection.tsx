import React, { useState, useEffect, useRef } from 'react';
import { Camera } from 'lucide-react';

interface ProjectsSectionProps {
  onNavigateToProjectsPage: (page: string, projectId?: number | null) => void;
}

const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onNavigateToProjectsPage }) => {
  const [showBottomCards, setShowBottomCards] = useState(false);
  const topRowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let inThrottle = false;

    const handleScroll = () => {
      if (!inThrottle) {
        if (topRowRef.current) {
          const topRowRect = topRowRef.current.getBoundingClientRect();
          const topRowBottom = topRowRect.bottom;
          const windowHeight = window.innerHeight;

          if (topRowBottom < windowHeight * 0.5) {
            setShowBottomCards(true);
          } else {
            setShowBottomCards(false);
          }
        }
        inThrottle = true;
        setTimeout(() => inThrottle = false, 16);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      id: 4,
      title: "Onderhoud en herstelwerk aan het dak uitgevoerd, inclusief controle van dakpannen en houtwerk",
      category: "RENOVATIE",
      image: "https://0nvdltydlv.ufs.sh/f/2oa21xe7EOKqJ81xSo7rgX3LzSHEeVlvFbDYZMfmtUokjiQa",
      alt: "Complete woning renovatie met moderne afwerking door Klussenbedrijf Emil Broers",
      description: "Volledige renovatie van eengezinswoning inclusief nieuwe kozijnen, isolatie en stucwerk"
    },
    {
      id: 3,
      title: "Professionele Airconditioning Installatie Buitenunit",
      category: "INSTALLATIE",
      image: "https://0nvdltydlv.ufs.sh/f/2oa21xe7EOKqPlsGcdnRWNzaTxsXAOQ4mrdvp0BZ9JfeSHuo",
      alt: "Vakkundige installatie van airconditioning buitenunit door Klussenbedrijf Emil Broers",
      description: "Installatie van moderne airconditioning unit met professionele montage en afwerking"
    }
  ];

  return (
    <div className="px-4 sm:px-6 lg:px-12 py-12 sm:py-16 bg-gradient-to-br from-gray-50 via-white to-gray-50 border-b border-gray-100 relative overflow-hidden">
      {/* Luxury background pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute top-32 left-24 w-40 h-40 border-2 border-black rotate-45 blur-[1px]"></div>
        <div className="absolute top-20 right-20 w-28 h-28 border-2 border-[#FF4600] -rotate-12 rounded-full blur-[1px]"></div>
        <div className="absolute bottom-20 left-1/3 w-32 h-32 border border-black rotate-12 blur-[1px]"></div>
      </div>

      {/* Header section */}
      <div className="mb-12 sm:mb-16 relative z-10">
        <div className="flex justify-between items-start">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 leading-tight"
              style={{
                fontFamily: 'Playfair Display, Georgia, serif',
                letterSpacing: '-0.02em'
              }}>
            Recent Uitgevoerd Werk
          </h2>
          <div className="text-right text-gray-600 hidden md:block">
            <div className="flex items-center text-sm">
              <span className="mr-2">📞</span>
              <span className="font-medium">0492 - 523 246</span>
            </div>
          </div>
        </div>
      </div>

      {/* Projects grid */}
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Project cards - Both cards same size, perfectly aligned */}
        <div ref={topRowRef} className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-6 sm:mb-8">
          {/* Left project card */}
          <div className="flex items-start w-full">
            <div className="relative group cursor-pointer w-full transform-gpu">
              {/* Main image container - Professional full coverage */}
              <div className="relative h-56 sm:h-64 md:h-80 lg:h-96 xl:h-[400px] rounded-lg overflow-hidden shadow-lg will-change-transform">
                {/* Category label */}
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-30">
                  <span className="bg-gradient-to-r from-black to-gray-800 text-white px-2 py-1 sm:px-3 text-xs sm:text-sm font-medium shadow-[0_4px_12px_rgba(0,0,0,0.4)]">
                    {projects[0].category}
                  </span>
                </div>

                {/* Professional image with smart positioning */}
                <div
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat will-change-transform"
                  style={{
                    backgroundImage: `url(${projects[0].image})`,
                    backgroundSize: 'contain',
                    backgroundPosition: 'center center',
                    backgroundColor: 'white'
                  }}
                >
                </div>
              </div>

              {/* White overlay content block */}
              <div className="absolute bottom-0 left-0 bg-white p-3 sm:p-4 lg:p-6 shadow-lg transform translate-y-2 sm:translate-y-3 lg:translate-y-4 group-hover:translate-y-1 sm:group-hover:translate-y-2 transition-all duration-300 relative overflow-hidden will-change-transform" style={{ width: '90%', maxWidth: '85%' }}>
                {/* Blue hover line */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-black to-gray-800 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out will-change-transform shadow-[0_0_8px_rgba(0,0,0,0.6)]"></div>
                <h3 className="text-sm sm:text-base lg:text-lg xl:text-xl font-bold text-gray-800 mb-2 sm:mb-3 leading-tight"
                    style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                  {projects[0].title}
                </h3>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onNavigateToProjectsPage('projects', projects[0].id);
                  }}
                  className="bg-gradient-to-r from-black to-gray-800 hover:from-gray-800 hover:to-black text-white px-3 sm:px-4 lg:px-6 py-1.5 sm:py-2 text-xs sm:text-sm font-medium transition-all duration-300 flex items-center rounded-full will-change-transform shadow-[0_4px_12px_rgba(0,0,0,0.3)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.5)]"
                >
                  bekijk alle foto's
                  <Camera className="ml-2 w-3 h-3 sm:w-4 sm:h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right project card - perfectly aligned with left card */}
          <div className="flex items-start w-full">
            <div className="relative group cursor-pointer w-full transform-gpu">
              {/* Main image container - Professional full coverage */}
              <div className="relative h-56 sm:h-64 md:h-80 lg:h-96 xl:h-[400px] rounded-lg overflow-hidden shadow-lg will-change-transform">
                {/* Category label */}
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-30">
                  <span className="bg-gradient-to-r from-[#FF4600] to-[#E03D00] text-white px-2 py-1 sm:px-3 text-xs sm:text-sm font-medium shadow-[0_4px_12px_rgba(255,70,0,0.4)]">
                    {projects[1].category}
                  </span>
                </div>

                {/* Professional image with smart positioning */}
                <div
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat will-change-transform"
                  style={{
                    backgroundImage: `url(${projects[1].image})`,
                    backgroundSize: 'contain',
                    backgroundPosition: 'center center',
                    backgroundColor: 'white'
                  }}
                >
                </div>
              </div>

              {/* White overlay content block */}
              <div className="absolute bottom-0 left-0 bg-white p-3 sm:p-4 lg:p-6 shadow-lg transform translate-y-2 sm:translate-y-3 lg:translate-y-4 group-hover:translate-y-1 sm:group-hover:translate-y-2 transition-all duration-300 relative overflow-hidden will-change-transform" style={{ width: '90%', maxWidth: '85%' }}>
                {/* Green hover line */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#FF4600] to-[#E03D00] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out will-change-transform shadow-[0_0_8px_rgba(255,70,0,0.6)]"></div>
                <h3 className="text-sm sm:text-base lg:text-lg xl:text-xl font-bold text-gray-800 mb-2 sm:mb-3 leading-tight"
                    style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                  {projects[1].title}
                </h3>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onNavigateToProjectsPage('projects', projects[1].id);
                  }}
                  className="bg-gradient-to-r from-[#FF4600] to-[#E03D00] hover:from-[#FF5500] hover:to-[#FF4600] text-white px-3 sm:px-4 lg:px-6 py-1.5 sm:py-2 text-xs sm:text-sm font-medium transition-all duration-300 flex items-center rounded-full will-change-transform shadow-[0_4px_12px_rgba(255,70,0,0.3)] hover:shadow-[0_6px_20px_rgba(255,70,0,0.5)]"
                >
                  bekijk alle foto's
                  <Camera className="ml-2 w-3 h-3 sm:w-4 sm:h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* More projects button */}
        <div className="flex justify-center mt-12 sm:mt-16">
          <button
            onClick={() => onNavigateToProjectsPage('projects')}
            className="bg-gradient-to-r from-[#FF4600] to-[#E03D00] hover:from-[#FF5500] hover:to-[#FF4600] text-white px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base lg:text-lg font-medium transition-all duration-300 rounded-full will-change-transform shadow-[0_8px_24px_rgba(255,70,0,0.3)] hover:shadow-[0_12px_32px_rgba(255,70,0,0.5)] hover:-translate-y-1"
          >
            Bekijk Meer Werk
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectsSection;

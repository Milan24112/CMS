import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroSliderProps {
  children: React.ReactNode;
  onNavigateToPage: (page: string) => void;
}

const HeroSlider: React.FC<HeroSliderProps> = ({ children, onNavigateToPage }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Detect screen size to switch image
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Slides with desktop and mobile images
  const slides = [
    {
      id: 1,
      image: 'https://0nvdltydlv.ufs.sh/f/2oa21xe7EOKqJ81xSo7rgX3LzSHEeVlvFbDYZMfmtUokjiQa',
      mobileImage: 'https://0nvdltydlv.ufs.sh/f/2oa21xe7EOKq6zMmMMVXQjGepsTYnh3Sacq2mROEAZJ9fxkI',
      alt: 'Professionele installatie door Klussenbedrijf Emil Broers'
    },
    {
      id: 2,
      image: 'https://0nvdltydlv.ufs.sh/f/2oa21xe7EOKqVfzhpd1CI7Ez29ASxpsB0lJTtRfk1db8ZVPc',
      mobileImage: 'https://0nvdltydlv.ufs.sh/f/2oa21xe7EOKqYvexN60P972XVsCIO61jlv0fPogdFJTi3EGb',
      alt: 'Vakkundige werkzaamheden door Klussenbedrijf Emil Broers'
    },
    {
      id: 3,
      image: 'https://0nvdltydlv.ufs.sh/f/2oa21xe7EOKqBbNns0G0QJyzp4hG7VXCRHY3Pnt5jLcISxe8',
      mobileImage: 'https://0nvdltydlv.ufs.sh/f/2oa21xe7EOKqXVu67wzHbxLFwmNyXuSV9U2vWQTE6Mp4q0e7',
      alt: 'Complete klussen door Klussenbedrijf Emil Broers'
    },
    {
      id: 4,
      image: 'https://0nvdltydlv.ufs.sh/f/2oa21xe7EOKquss4qn9Ak3UcEV6CBlrW9ZtmnyT7Yx5K0NqQ',
      mobileImage: 'https://0nvdltydlv.ufs.sh/f/2oa21xe7EOKqB6l8lUG0QJyzp4hG7VXCRHY3Pnt5jLcISxe8',
      alt: 'Professioneel vakmanschap door Klussenbedrijf Emil Broers'
    }
  ];

  const nextSlide = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setTimeout(() => setIsTransitioning(false), 1000);
  }, [isTransitioning, slides.length]);

  const prevSlide = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setTimeout(() => setIsTransitioning(false), 1000);
  }, [isTransitioning, slides.length]);

  // Auto-slide every 7 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 7000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <div className="relative h-[100vh] sm:h-[85vh] sm:rounded-br-lg overflow-hidden shadow-lg">
      {/* Background images */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div 
              className="absolute inset-0 bg-center bg-no-repeat bg-cover sm:bg-contain sm:bg-top md:bg-cover md:bg-center"
              style={{
                backgroundImage: `url(${isMobile ? slide.mobileImage : slide.image})`
              }}
              aria-label={slide.alt}
            />
          </div>
        ))}
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-25 z-10"></div>

      {/* Slide content */}
      {children}

      {/* Arrows */}
      <div className="absolute inset-0 z-[60] items-center justify-between px-4 sm:px-6 lg:px-8 pointer-events-none hidden sm:flex">
        <button
          onClick={prevSlide}
          disabled={isTransitioning}
          className="pointer-events-auto group bg-black/20 hover:bg-black/40 backdrop-blur-sm rounded-full p-2 sm:p-3 transition-all duration-300 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Vorige afbeelding"
        >
          <ChevronLeft
            className="text-white w-5 h-5 sm:w-6 sm:h-6 group-hover:text-[#FF4600] transition-colors duration-300"
            strokeWidth={2.5}
          />
        </button>
        <button
          onClick={nextSlide}
          disabled={isTransitioning}
          className="pointer-events-auto group bg-black/20 hover:bg-black/40 backdrop-blur-sm rounded-full p-2 sm:p-3 transition-all duration-300 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Volgende afbeelding"
        >
          <ChevronRight
            className="text-white w-5 h-5 sm:w-6 sm:h-6 group-hover:text-[#FF4600] transition-colors duration-300"
            strokeWidth={2.5}
          />
        </button>
      </div>
    </div>
  );
};

export default HeroSlider;

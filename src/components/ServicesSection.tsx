import React, { useState, useEffect, useRef } from 'react';
import { Building, Home, Factory, Wrench, ArrowRight, Hammer, Users, Award, Paintbrush, Thermometer, Wind, Settings, Droplet, Zap, FlameKindling, Grid3x3, Box } from 'lucide-react';

interface ServicesSectionProps {
  onNavigateToServicesPage: (sectionId: string) => void;
  onNavigateToPage: (page: string) => void;
}

const ServicesSection: React.FC<ServicesSectionProps> = ({ onNavigateToServicesPage, onNavigateToPage }) => {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const services = [
    {
      id: 1,
      title: "Klein Onderhoud",
      description: "Vakkundig klein onderhoud voor uw woning. Van kleine reparaties tot regulier onderhoud, wij pakken het professioneel aan.",
      icon: <Wrench className="w-7 h-7" />,
      sectionId: "timmerwerk"
    },
    {
      id: 2,
      title: "Gevelisolatie",
      description: "Professionele gevelisolatie voor een energiezuinige woning. Bespaar op uw energiekosten met hoogwaardige isolatie.",
      icon: <Home className="w-7 h-7" />,
      sectionId: "renovatie"
    },
    {
      id: 3,
      title: "Keralit Bekleding",
      description: "Duurzame en onderhoudsarme Keralit gevelbekleding. Voor een moderne uitstraling die jarenlang meegaat.",
      icon: <Paintbrush className="w-7 h-7" />,
      sectionId: "renovatie"
    },
    {
      id: 4,
      title: "Warmtepompen",
      description: "Hybride en all-electric warmtepompen. Inclusief waterzijdig inregelen voor maximale energiebesparing tot 35%.",
      icon: <Thermometer className="w-7 h-7" />,
      sectionId: "renovatie"
    },
    {
      id: 5,
      title: "Luchtverwarming",
      description: "Efficiënte luchtverwarming voor optimaal comfort. Gelijkmatige warmteverdeling door uw hele woning.",
      icon: <Wind className="w-7 h-7" />,
      sectionId: "renovatie"
    },
    {
      id: 6,
      title: "CV-installaties Inregelen",
      description: "Waterzijdig inregelen van cv-installaties. Energiebesparingen van 10% tot 35% door optimale regeling.",
      icon: <Settings className="w-7 h-7" />,
      sectionId: "renovatie"
    },
    {
      id: 7,
      title: "Zehnder WTW-installaties",
      description: "Zehnder WTW-installaties voor gezonde binnenlucht. Energiezuinige ventilatie met warmteterugwinning.",
      icon: <Wind className="w-7 h-7" />,
      sectionId: "renovatie"
    },
    {
      id: 8,
      title: "Zinkengoten",
      description: "Duurzame zinkengoten voor optimale waterafvoer. Professionele installatie en onderhoud van goten.",
      icon: <Droplet className="w-7 h-7" />,
      sectionId: "timmerwerk"
    },
    {
      id: 9,
      title: "Plat-dakwerk",
      description: "Professioneel plat-dakwerk. Van nieuw dakbedekking tot reparaties en onderhoud van platte daken.",
      icon: <Building className="w-7 h-7" />,
      sectionId: "timmerwerk"
    },
    {
      id: 10,
      title: "Kleinhuishoudelijke Elektra",
      description: "Kleinhuishoudelijke elektrische werkzaamheden. Stopcontacten, schakelaars en kleine aanpassingen.",
      icon: <Zap className="w-7 h-7" />,
      sectionId: "renovatie"
    },
    {
      id: 11,
      title: "PVC Vloeren",
      description: "Professionele PVC vloeren. Onderhoudsvriendelijk en verkrijgbaar in vele stijlen en uitvoeringen.",
      icon: <Grid3x3 className="w-7 h-7" />,
      sectionId: "renovatie"
    },
    {
      id: 12,
      title: "Vloerverwarming",
      description: "Waterzijdige vloerverwarming voor comfortabel wonen. Energiezuinig en gelijkmatige warmteverdeling.",
      icon: <FlameKindling className="w-7 h-7" />,
      sectionId: "renovatie"
    },
    {
      id: 13,
      title: "Kozijnen",
      description: "Houten kozijnen (Nederlands fabrikaat) en kunststof kozijnen (Europees fabrikaat). Vakkundige plaatsing en afwerking.",
      icon: <Box className="w-7 h-7" />,
      sectionId: "timmerwerk"
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setVisibleCards(prev => [...new Set([...prev, index])]);
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    cardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="px-4 sm:px-6 lg:px-12 py-16 sm:py-20 bg-gradient-to-br from-white via-gray-50 to-white border-b border-gray-100 relative overflow-hidden">
      {/* Luxury background pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute top-20 left-20 w-32 h-32 border-2 border-[#FF4600] rotate-45 blur-[1px]"></div>
        <div className="absolute top-40 right-32 w-24 h-24 border-2 border-black rotate-12 rounded-full blur-[1px]"></div>
        <div className="absolute bottom-32 left-1/4 w-28 h-28 border border-[#FF4600] -rotate-12 blur-[1px]"></div>
        <div className="absolute bottom-40 right-1/3 w-36 h-36 border-2 border-black rotate-45 rounded-full blur-[1px]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
          <span className="text-[#FF4600] text-sm font-semibold tracking-wider uppercase mb-4 block">
            ONZE SPECIALISMEN
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-6"
              style={{
                fontFamily: 'Playfair Display, Georgia, serif',
                letterSpacing: '-0.02em'
              }}>
            Echt Allround Klussenbedrijf Met Kennis Van Zaken
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed max-w-3xl mx-auto"
             style={{ fontFamily: 'sans-serif' }}>
            Van gevelisolatie en kozijnen tot warmtepompen en vloerverwarming. Wij leveren complete oplossingen voor al uw klussen.
            Denken tien stappen vooruit om problemen te voorkomen vóórdat ze ontstaan. Veelzijdig en oplossingsgericht.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <div
              key={service.id}
              ref={(el) => cardRefs.current[index] = el}
              data-index={index}
              className={`group cursor-pointer transition-all duration-700 transform-gpu will-change-transform ${
                visibleCards.includes(index)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              onClick={() => onNavigateToServicesPage(service.sectionId)}
            >
              <div className="bg-white p-6 shadow-xl hover:shadow-[0_16px_48px_rgba(255,70,0,0.15)] transition-all duration-300 hover:-translate-y-2 border-t-4 border-[#FF4600] h-full flex flex-col will-change-transform rounded-lg relative overflow-hidden">
                {/* Subtle gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#FF4600]/5 via-transparent to-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Icon */}
                <div className="text-[#FF4600] mb-4 group-hover:scale-110 transition-transform duration-300 will-change-transform relative z-10">
                  {service.icon}
                </div>

                {/* Content */}
                <div className="flex-1 relative z-10">
                  <h3 className="text-lg font-bold text-gray-800 mb-3 group-hover:text-[#FF4600] transition-colors duration-300"
                      style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm mb-4">
                    {service.description}
                  </p>
                </div>

                {/* CTA */}
                <div className="flex items-center text-[#FF4600] font-semibold group-hover:text-black transition-colors duration-300 relative z-10">
                  <span className="text-xs">Meer informatie</span>
                  <ArrowRight className="ml-2 w-3 h-3 group-hover:translate-x-1 transition-transform duration-300 will-change-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-br from-[#FF4600]/10 via-white to-black/10 p-8 lg:p-12 rounded-lg border border-[#FF4600]/30 shadow-[0_8px_32px_rgba(255,70,0,0.15)] relative overflow-hidden">
            {/* Subtle animated gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FF4600]/5 to-transparent opacity-50"></div>

            <div className="relative z-10">
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-4"
                  style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                Heeft u klussen die aangepakt moeten worden?
              </h3>
              <p className="text-gray-700 text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
                Neem dan contact met ons op en ontdek wat wij voor u kunnen betekenen.
                Bij Klussenbedrijf Emil Broers pakken we uw klus volledig en professioneel aan.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => onNavigateToPage('contact')}
                  className="bg-gradient-to-r from-[#FF4600] to-[#E03D00] hover:from-[#FF5500] hover:to-[#FF4600] text-white px-8 py-4 font-semibold transition-all duration-300 hover:shadow-[0_8px_32px_rgba(255,70,0,0.4)] hover:-translate-y-1 flex items-center justify-center group will-change-transform rounded-lg"
                >
                  <span>Neem contact op</span>
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300 will-change-transform" />
                </button>
                <button
                  onClick={() => onNavigateToPage('projects')}
                  className="border-2 border-black text-black hover:bg-gradient-to-r hover:from-black hover:to-gray-800 hover:text-white px-8 py-4 font-semibold transition-all duration-300 hover:shadow-[0_8px_32px_rgba(0,0,0,0.4)] hover:-translate-y-1 will-change-transform rounded-lg"
                >
                  Bekijk onze projecten
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesSection;

import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Hammer, Home, Wrench, Bath, Building } from 'lucide-react';

interface ServicesDropdownProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
  onSelectService: (sectionId: string) => void;
}

const ServicesDropdown: React.FC<ServicesDropdownProps> = ({ isOpen, onToggle, onClose, onSelectService }) => {
  const dropdownRef = useRef<HTMLDivElement>(null);

  const services = [
    {
      name: 'Klein Onderhoud',
      description: 'Vakkundig klein onderhoud voor uw woning',
      icon: <Wrench className="w-5 h-5" />,
      sectionId: 'klein-onderhoud'
    },
    {
      name: 'Gevelisolatie',
      description: 'Energiezuinige gevelisolatie',
      icon: <Home className="w-5 h-5" />,
      sectionId: 'gevelisolatie'
    },
    {
      name: 'Keralit Bekleding',
      description: 'Duurzame onderhoudsarme gevelbekleding',
      icon: <Home className="w-5 h-5" />,
      sectionId: 'keralit-bekleding'
    },
    {
      name: 'Warmtepompen',
      description: 'Hybride en all-electric warmtepompen',
      icon: <Home className="w-5 h-5" />,
      sectionId: 'warmtepompen'
    },
    {
      name: 'Luchtverwarming',
      description: 'Efficiënte luchtverwarming systemen',
      icon: <Home className="w-5 h-5" />,
      sectionId: 'luchtverwarming'
    },
    {
      name: 'CV-installaties Inregelen',
      description: 'Inregelen van cv-installaties',
      icon: <Home className="w-5 h-5" />,
      sectionId: 'cv-installaties'
    },
    {
      name: 'Zehnder WTW',
      description: 'WTW-installaties voor gezonde lucht',
      icon: <Home className="w-5 h-5" />,
      sectionId: 'zehnder-wtw'
    },
    {
      name: 'Zinkengoten',
      description: 'Duurzame zinkengoten installatie',
      icon: <Home className="w-5 h-5" />,
      sectionId: 'zinkengoten'
    },
    {
      name: 'Plat-dakwerk',
      description: 'Professioneel plat-dakwerk',
      icon: <Building className="w-5 h-5" />,
      sectionId: 'plat-dakwerk'
    },
    {
      name: 'Kleinhuishoudelijke Elektra',
      description: 'Elektra werkzaamheden in huis',
      icon: <Home className="w-5 h-5" />,
      sectionId: 'kleinhuishoudelijke-elektra'
    },
    {
      name: 'PVC Vloeren',
      description: 'Professionele PVC vloeren plaatsing',
      icon: <Home className="w-5 h-5" />,
      sectionId: 'pvc-vloeren'
    },
    {
      name: 'Vloerverwarming',
      description: 'Waterzijdige vloerverwarming',
      icon: <Home className="w-5 h-5" />,
      sectionId: 'vloerverwarming'
    },
    {
      name: 'Kozijnen',
      description: 'Houten en kunststof kozijnen',
      icon: <Home className="w-5 h-5" />,
      sectionId: 'kozijnen'
    }
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  const handleServiceClick = (sectionId: string) => {
    onSelectService(sectionId);
    onClose();
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={onToggle}
        className="text-gray-800 text-xs xl:text-sm font-medium hover:text-[#FF4600] hover:drop-shadow-[0_0_8px_rgba(255,70,0,0.3)] transition-all duration-300 flex items-center h-full"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        DIENSTEN
        <ChevronDown
          className={`ml-1 w-4 h-4 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      <div
        className={`absolute top-full left-0 mt-2 w-80 bg-gradient-to-br from-gray-900 via-black to-gray-900 shadow-2xl border-t-4 border-[#FF4600] z-[110] transition-all duration-300 ease-out max-h-[calc(100vh-120px)] flex flex-col overflow-hidden ${
          isOpen
            ? 'opacity-100 visible transform translate-y-0'
            : 'opacity-0 invisible transform -translate-y-2'
        }`}
        style={{
          boxShadow: '0 20px 25px -5px rgba(255, 70, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.4)'
        }}
      >
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden opacity-10">
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-[#FF4600] rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#FF4600] rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        {/* Header */}
        <div className="relative z-10 px-6 py-4 border-b border-white/10 bg-gradient-to-r from-[#FF4600]/20 to-transparent flex-shrink-0">
          <h3 className="text-lg font-bold text-white mb-1"
              style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
            Onze Diensten
          </h3>
          <p className="text-sm text-[#FF4600] font-semibold">
            Vakmanschap sinds 2010
          </p>
        </div>

        {/* Services List */}
        <div className="relative z-10 py-2 overflow-y-auto flex-1">
          {services.map((service, index) => (
            <button
              key={index}
              onClick={() => handleServiceClick(service.sectionId)}
              className="group flex items-start px-6 py-4 hover:bg-gradient-to-r hover:from-[#FF4600]/20 hover:to-transparent transition-all duration-200 border-l-4 border-transparent hover:border-[#FF4600] w-full text-left"
            >
              <div className="flex-shrink-0 mr-4 mt-1">
                <div className="w-10 h-10 bg-white/5 group-hover:bg-[#FF4600] rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
                  <div className="text-[#FF4600] group-hover:text-white transition-colors duration-300">
                    {service.icon}
                  </div>
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <h4 className="text-base font-semibold text-white group-hover:text-[#FF4600] transition-colors duration-200 mb-1">
                  {service.name}
                </h4>
                <p className="text-sm text-gray-400 group-hover:text-white/80 leading-relaxed transition-colors duration-200">
                  {service.description}
                </p>
              </div>

              <div className="flex-shrink-0 ml-2 mt-2">
                <div className="w-2 h-2 bg-[#FF4600] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 group-hover:animate-pulse"></div>
              </div>
            </button>
          ))}
        </div>

        {/* Footer */}
        <div className="relative z-10 px-6 py-4 bg-gradient-to-r from-[#FF4600]/20 to-transparent border-t border-white/10 flex-shrink-0">
          <button
            onClick={() => {
              onSelectService('all-services');
              onClose();
            }}
            className="w-full text-center py-3 bg-gradient-to-r from-[#FF4600] to-[black] text-white font-bold rounded-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            Bekijk alle diensten
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServicesDropdown;

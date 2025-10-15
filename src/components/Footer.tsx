import React from 'react';
import { Phone, Mail, MapPin, Clock, ArrowRight, Wrench, Home as HomeIcon, Briefcase, MessageCircle } from 'lucide-react';

interface FooterProps {
  onNavigateToPage: (page: string) => void;
  onNavigateToServicesPage: (sectionId: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigateToPage, onNavigateToServicesPage }) => {
  const services = [
    { name: 'Klein Onderhoud', page: 'klein-onderhoud' },
    { name: 'Gevelisolatie', page: 'gevelisolatie' },
    { name: 'Keralit Bekleding', page: 'keralit-bekleding' },
    { name: 'Warmtepompen', page: 'warmtepompen' },
    { name: 'Luchtverwarming', page: 'luchtverwarming' },
    { name: 'CV-installaties', page: 'cv-installaties' },
    { name: 'Zehnder WTW', page: 'zehnder-wtw' },
    { name: 'Zinkengoten', page: 'zinkengoten' },
    { name: 'Plat-dakwerk', page: 'plat-dakwerk' },
    { name: 'Kleinhuishoudelijke Elektra', page: 'kleinhuishoudelijke-elektra' },
    { name: 'PVC Vloeren', page: 'pvc-vloeren' },
    { name: 'Vloerverwarming', page: 'vloerverwarming' },
    { name: 'Kozijnen', page: 'kozijnen' },
    { name: 'Timmerwerk', page: 'timmerwerk' }
  ];

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#FF4600] rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 -right-24 w-96 h-96 bg-[#FF4600] rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute -bottom-24 left-1/3 w-96 h-96 bg-[#FF4600] rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Geometric Patterns */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 border-2 border-[#FF4600] rotate-45"></div>
        <div className="absolute top-40 right-20 w-24 h-24 border-2 border-white rotate-12"></div>
        <div className="absolute bottom-40 left-1/4 w-28 h-28 border-2 border-[#FF4600] -rotate-12"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-16">

        {/* Top Section - Logo & CTA */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16 pb-16 border-b border-white/10">

          {/* Left - Logo & Description */}
          <div>
            <div className="mb-6">
              <img
                src="/Foto 05-10-2025 om 18.png"
                alt="Klussenbedrijf Emil Broers"
                className="h-28 w-auto object-contain brightness-0 invert"
              />
            </div>
            <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-[#FF4600] to-white bg-clip-text text-transparent">
              Klussenbedrijf Emil Broers
            </h3>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              Uw betrouwbare partner voor nieuwbouw, renovatie en onderhoud.
              Vakmanschap en kwaliteit in elk project sinds 2010.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-[#FF4600] to-[#cc3700] p-4 rounded-xl">
                <div className="text-3xl font-bold">15+</div>
                <div className="text-sm text-white/80">Jaar Ervaring</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm p-4 rounded-xl border border-white/10">
                <div className="text-3xl font-bold">500+</div>
                <div className="text-sm text-white/80">Projecten</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm p-4 rounded-xl border border-white/10">
                <div className="text-3xl font-bold">100%</div>
                <div className="text-sm text-white/80">Vakmanschap</div>
              </div>
            </div>
          </div>

          {/* Right - Contact Cards */}
          <div className="space-y-4">
            <h4 className="text-2xl font-bold mb-6">Neem Contact Op</h4>

            {/* Phone Card */}
            <div className="group bg-gradient-to-r from-[#FF4600] to-[#cc3700] p-6 rounded-2xl hover:shadow-2xl hover:shadow-[#FF4600]/20 transition-all duration-300 hover:scale-105">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-white/20 rounded-xl group-hover:rotate-12 transition-transform duration-300">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-white/80 text-sm font-medium mb-1">Bel Ons Direct</p>
                  <a
                    href="tel:0653407268"
                    className="text-white text-xl font-bold hover:underline"
                  >
                    06-53 40 72 68
                  </a>
                </div>
              </div>
            </div>

            {/* Email Card */}
            <div className="group bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-2xl hover:bg-white/10 hover:border-white/30 transition-all duration-300 hover:scale-105">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-[#FF4600]/20 rounded-xl group-hover:rotate-12 transition-transform duration-300">
                  <Mail className="w-6 h-6 text-[#FF4600]" />
                </div>
                <div>
                  <p className="text-white/60 text-sm font-medium mb-1">Email Ons</p>
                  <a
                    href="mailto:emilbroers@gmail.com"
                    className="text-white text-lg font-bold hover:text-[#FF4600] transition-colors break-all"
                  >
                    emilbroers@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Address Card */}
            <div className="group bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-2xl hover:bg-white/10 hover:border-white/30 transition-all duration-300 hover:scale-105">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-[#FF4600]/20 rounded-xl group-hover:rotate-12 transition-transform duration-300">
                  <MapPin className="w-6 h-6 text-[#FF4600]" />
                </div>
                <div>
                  <p className="text-white/60 text-sm font-medium mb-1">Bezoek Ons</p>
                  <p className="text-white font-bold">
                    De Wieken 8, 1622 GK Hoorn
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Section - Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">

          {/* Services Column 1 */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-[#FF4600] rounded-lg">
                <Wrench className="w-5 h-5 text-white" />
              </div>
              <h4 className="text-lg font-bold text-white uppercase tracking-wider">Onze Diensten</h4>
            </div>
            <ul className="space-y-3">
              {services.slice(0, 7).map((service) => (
                <li key={service.page}>
                  <button
                    onClick={() => onNavigateToPage(service.page)}
                    className="group flex items-center space-x-2 text-gray-400 hover:text-[#FF4600] transition-colors"
                  >
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    <span className="text-sm">{service.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column 2 */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-white/10 rounded-lg border border-white/20">
                <Wrench className="w-5 h-5 text-white" />
              </div>
              <h4 className="text-lg font-bold text-white uppercase tracking-wider">Meer Diensten</h4>
            </div>
            <ul className="space-y-3">
              {services.slice(7).map((service) => (
                <li key={service.page}>
                  <button
                    onClick={() => onNavigateToPage(service.page)}
                    className="group flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
                  >
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    <span className="text-sm">{service.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-[#FF4600] rounded-lg">
                <Clock className="w-5 h-5 text-white" />
              </div>
              <h4 className="text-lg font-bold text-white uppercase tracking-wider">Openingstijden</h4>
            </div>
            <div className="space-y-3">
              <div className="bg-white/5 backdrop-blur-sm p-4 rounded-xl border border-white/10">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-400 text-sm">Maandag - Vrijdag</span>
                  <span className="text-white font-bold text-sm">7:00 - 18:00</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-400 text-sm">Zaterdag</span>
                  <span className="text-[#FF4600] font-bold text-sm">Op Afspraak</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm">Zondag</span>
                  <span className="text-gray-500 font-bold text-sm">Gesloten</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-white/10 rounded-lg border border-white/20">
                <HomeIcon className="w-5 h-5 text-white" />
              </div>
              <h4 className="text-lg font-bold text-white uppercase tracking-wider">Navigatie</h4>
            </div>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => onNavigateToPage('home')}
                  className="group flex items-center space-x-3 w-full bg-white/5 hover:bg-[#FF4600] p-3 rounded-xl transition-all duration-300"
                >
                  <HomeIcon className="w-4 h-4 text-[#FF4600] group-hover:text-white transition-colors" />
                  <span className="text-sm text-gray-300 group-hover:text-white font-medium">Home</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateToPage('about')}
                  className="group flex items-center space-x-3 w-full bg-white/5 hover:bg-white/10 p-3 rounded-xl transition-all duration-300"
                >
                  <Briefcase className="w-4 h-4 text-white/60 group-hover:text-white transition-colors" />
                  <span className="text-sm text-gray-300 group-hover:text-white font-medium">Over Ons</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateToPage('projects')}
                  className="group flex items-center space-x-3 w-full bg-white/5 hover:bg-white/10 p-3 rounded-xl transition-all duration-300"
                >
                  <Wrench className="w-4 h-4 text-white/60 group-hover:text-white transition-colors" />
                  <span className="text-sm text-gray-300 group-hover:text-white font-medium">Projecten</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateToPage('contact')}
                  className="group flex items-center space-x-3 w-full bg-white/5 hover:bg-white/10 p-3 rounded-xl transition-all duration-300"
                >
                  <MessageCircle className="w-4 h-4 text-white/60 group-hover:text-white transition-colors" />
                  <span className="text-sm text-gray-300 group-hover:text-white font-medium">Contact</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            <div className="text-center lg:text-left">
              <p className="text-white font-bold mb-1">
                © 2025 Klussenbedrijf Emil Broers
              </p>
              <p className="text-gray-500 text-xs">
                KVK: 51249103 • BTW: NL0021002 • IBAN: NL59 RABO 0158 486 420
              </p>
            </div>

            <div className="flex items-center space-x-2">
              <div className="px-4 py-2 bg-[#FF4600]/10 border border-[#FF4600]/30 rounded-full">
                <span className="text-[#FF4600] text-xs font-bold uppercase tracking-wider">Premium Vakmanschap</span>
              </div>
              <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-full">
                <span className="text-white/80 text-xs font-bold uppercase tracking-wider">15+ Jaar Ervaring</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

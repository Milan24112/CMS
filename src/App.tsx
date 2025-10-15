import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import CookieConsent from './components/CookieConsent';
import AudioPlayer from './components/AudioPlayer';
import HeroSlider from './components/HeroSlider';
import ServicesSection from './components/ServicesSection';
import ProjectsSection from './components/ProjectsSection';
import ReviewsSection from './components/ReviewsSection';
import ServicesDropdown from './components/ServicesDropdown';
import AboutUsPage from './components/AboutUsPage';
import ContactPage from './components/ContactPage';
import ProjectsPage from './components/ProjectsPage';
import AllServicesPage from './components/AllServicesPage';
import TimmerwerkPage from './components/TimmerwerkPage';
import RenovatiePage from './components/RenovatiePage';
import GevelisolatiePage from './components/GevelisolatiePage';
import KleinOnderhoudPage from './components/KleinOnderhoudPage';
import KeralitBekledingPage from './components/KeralitBekledingPage';
import WarmtepompenPage from './components/WarmtepompenPage';
import LuchtverwarmingPage from './components/LuchtverwarmingPage';
import CVInstallatiesPage from './components/CVInstallatiesPage';
import ZehnderWTWPage from './components/ZehnderWTWPage';
import ZinkengotenPage from './components/ZinkengotenPage';
import PlatDakwerkPage from './components/PlatDakwerkPage';
import KleinhuishoudelijkeElektraPage from './components/KleinhuishoudelijkeElektraPage';
import PVCVloerenPage from './components/PVCVloerenPage';
import VloerverwarmingPage from './components/VloerverwarmingPage';
import KozijnenPage from './components/KozijnenPage';
import Footer from './components/Footer';
import { Phone, MessageCircle, Menu, X, Facebook, Instagram, Mail } from 'lucide-react';

function App() {
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);

  // Initialize page based on URL path
  useEffect(() => {
    const initializePageFromURL = () => {
      const path = window.location.pathname;
      
      // Map URL paths to page states
      const pathToPageMap: { [key: string]: string } = {
        '/': 'home',
        '/timmerwerk/': 'timmerwerk',
        '/renovatie/': 'renovatie',
        '/over-ons/': 'about',
        '/projecten/': 'projects',
        '/contact/': 'contact'
      };
      
      const page = pathToPageMap[path] || 'home';
      setCurrentPage(page);
    };

    // Initialize on mount
    initializePageFromURL();

    // Listen for browser back/forward navigation
    const handlePopState = () => {
      initializePageFromURL();
    };

    window.addEventListener('popstate', handlePopState);
    
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);
  
  const handleNavigateToServicesPage = (sectionId: string) => {
    setCurrentPage(sectionId);
    setIsServicesDropdownOpen(false);
    setIsMobileMenuOpen(false);
    
    // Update URL without page reload
    const sectionToPathMap: { [key: string]: string } = {
      'timmerwerk': '/timmerwerk/',
      'renovatie': '/renovatie/'
    };
    
    const newPath = sectionToPathMap[sectionId] || '/';
    if (window.location.pathname !== newPath) {
      window.history.pushState({ page: sectionId }, '', newPath);
    }
  };

  const handleNavigateToPage = (page: string, projectId?: number | null) => {
    setCurrentPage(page);
    setSelectedProjectId(projectId || null);
    setIsMobileMenuOpen(false);
    setIsServicesDropdownOpen(false);
    
    // Update URL without page reload
    const pageToPathMap: { [key: string]: string } = {
      'home': '/',
      'timmerwerk': '/timmerwerk/',
      'renovatie': '/renovatie/',
      'about': '/over-ons/',
      'projects': '/projecten/',
      'contact': '/contact/'
    };
    
    const newPath = pageToPathMap[page] || '/';
    if (window.location.pathname !== newPath) {
      window.history.pushState({ page, projectId }, '', newPath);
    }
  };

  const handleCloseProjectDetail = () => {
    setSelectedProjectId(null);
  };

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  return (
    <div className="min-h-screen bg-white">
      {/* Dynamic SEO based on current page */}
      <Helmet>
        {currentPage === 'home' && (
          <>
            <title>Klussenbedrijf Emil Broers | Hoorn | Complete verbouwingen & installatietechniek</title>
            <meta name="description" content="✓ Complete verbouwingen ✓ Installatietechniek ✓ Isolatiewerkzaamheden ✓ Klein onderhoud ✓ Sinds 2010 | Klussenbedrijf Emil Broers in Hoorn | Bel 0492-523246" />
            <link rel="canonical" href="https://klussenbedrijfemilbroers.nl/" />
            <meta property="og:url" content="https://klussenbedrijfemilbroers.nl/" />
            <meta property="og:title" content="Klussenbedrijf Emil Broers | Hoorn | Complete verbouwingen & installatietechniek" />
            <meta property="og:description" content="✓ Complete verbouwingen ✓ Installatietechniek ✓ Isolatiewerkzaamheden ✓ Klein onderhoud ✓ Sinds 2010 | Klussenbedrijf Emil Broers in Hoorn | Bel 0492-523246" />
            <meta property="og:image" content="https://klussenbedrijfemilbroers.nl/305919370_506801501446505_8883076680220977533_n.png" />
            <meta property="twitter:title" content="Klussenbedrijf Emil Broers | Hoorn | Complete verbouwingen & installatietechniek" />
            <meta property="twitter:description" content="✓ Complete verbouwingen ✓ Installatietechniek ✓ Isolatiewerkzaamheden ✓ Klein onderhoud ✓ Sinds 2010 | Klussenbedrijf Emil Broers in Hoorn | Bel 0492-523246" />
            <meta property="twitter:image" content="https://klussenbedrijfemilbroers.nl/305919370_506801501446505_8883076680220977533_n.png" />
            
            {/* BreadcrumbList Schema */}
            <script type="application/ld+json">
              {JSON.stringify({
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": "https://klussenbedrijfemilbroers.nl/"
                  }
                ]
              })}
            </script>
            
            {/* Schema Markup for Website and Organization */}
            <script type="application/ld+json">
              {JSON.stringify({
                "@context": "https://schema.org",
                "@graph": [
                  {
                    "@type": "WebSite",
                    "@id": "https://klussenbedrijfemilbroers.nl/#website",
                    "url": "https://klussenbedrijfemilbroers.nl/",
                    "name": "Klussenbedrijf Emil Broers",
                    "description": "Professioneel klussenbedrijf in Hoorn. Gespecialiseerd in complete verbouwingen, installatietechniek, isolatiewerkzaamheden en klein onderhoud. Emil Broers staat voor kwaliteit en vakmanschap sinds 2010.",
                    "publisher": {
                      "@id": "https://klussenbedrijfemilbroers.nl/#organization"
                    },
                    "potentialAction": [
                      {
                        "@type": "SearchAction",
                        "target": {
                          "@type": "EntryPoint",
                          "urlTemplate": "https://klussenbedrijfemilbroers.nl/?s={search_term_string}"
                        },
                        "query-input": "required name=search_term_string"
                      }
                    ],
                    "inLanguage": "nl-NL"
                  },
                  {
                    "@type": "Organization",
                    "@id": "https://klussenbedrijfemilbroers.nl/#organization",
                    "name": "Klussenbedrijf Emil Broers",
                    "url": "https://klussenbedrijfemilbroers.nl/",
                    "logo": {
                      "@type": "ImageObject",
                      "inLanguage": "nl-NL",
                      "@id": "https://klussenbedrijfemilbroers.nl/#/schema/logo/image/",
                      "url": "https://klussenbedrijfemilbroers.nl/305919370_506801501446505_8883076680220977533_n.png",
                      "contentUrl": "https://klussenbedrijfemilbroers.nl/305919370_506801501446505_8883076680220977533_n.png",
                      "width": 400,
                      "height": 400,
                      "caption": "Klussenbedrijf Emil Broers"
                    },
                    "image": {
                      "@id": "https://klussenbedrijfemilbroers.nl/#/schema/logo/image/"
                    },
                    "sameAs": [
                      "https://www.instagram.com/emil_broers/"
                    ],
                    "areaServed": [
                      {
                        "@type": "City",
                        "name": "Hoorn"
                      },
                      {
                        "@type": "City",
                        "name": "Alkmaar"
                      },
                      {
                        "@type": "City",
                        "name": "Enkhuizen"
                      },
                      {
                        "@type": "City",
                        "name": "Medemblik"
                      }
                    ],
                    "contactPoint": {
                      "@type": "ContactPoint",
                      "telephone": "+31-492-523246",
                      "contactType": "customer service",
                      "areaServed": "NL-NH",
                      "availableLanguage": "Dutch",
                      "hoursAvailable": {
                        "@type": "OpeningHoursSpecification",
                        "dayOfWeek": [
                          "Monday",
                          "Tuesday",
                          "Wednesday",
                          "Thursday",
                          "Friday"
                        ],
                        "opens": "08:00",
                        "closes": "18:00"
                      }
                    }
                  }
                ]
              })}
            </script>
          </>
        )}
        
        {currentPage === 'timmerwerk' && (
          <>
            <title>Timmerwerk | Vakkundig Maatwerk | Klussenbedrijf Emil Broers</title>
            <meta name="description" content="Professioneel timmerwerk door Klussenbedrijf Emil Broers. Van kozijnen tot dakkapellen, van vloeren tot trappen. Ervaren timmerlieden met oog voor detail. Vraag vrijblijvend advies." />
            <link rel="canonical" href="https://klussenbedrijfemilbroers.nl/timmerwerk/" />
          </>
        )}

        {currentPage === 'renovatie' && (
          <>
            <title>Renovatie | Complete Woningrenovatie | Klussenbedrijf Emil Broers</title>
            <meta name="description" content="Complete renovaties door Klussenbedrijf Emil Broers. Van badkamer tot complete woning. Ervaren specialisten met oog voor detail. Minimale overlast en maximaal resultaat. Vraag vrijblijvend advies." />
            <link rel="canonical" href="https://klussenbedrijfemilbroers.nl/renovatie/" />
          </>
        )}
        
        {currentPage === 'projects' && (
          <>
            <title>Projecten | Gerealiseerde Werken | Klussenbedrijf Emil Broers</title>
            <meta name="description" content="Bekijk onze gerealiseerde projecten: ✓ Droomhuizen ✓ Verbouwingen ✓ Timmerwerk ✓ Renovaties | Inspiratie voor uw project | Klussenbedrijf Emil Broers" />
            <link rel="canonical" href="https://klussenbedrijfemilbroers.nl/projecten/" />
            <meta property="og:url" content="https://klussenbedrijfemilbroers.nl/projecten/" />
            <meta property="og:title" content="Projecten | Gerealiseerde Werken | Klussenbedrijf Emil Broers" />
            <meta property="og:description" content="Bekijk onze gerealiseerde projecten: ✓ Droomhuizen ✓ Verbouwingen ✓ Timmerwerk ✓ Renovaties | Inspiratie voor uw project | Klussenbedrijf Emil Broers" />
            <meta property="og:type" content="article" />
            <meta property="og:image" content="https://klussenbedrijfemilbroers.nl/305919370_506801501446505_8883076680220977533_n.png" />
            <meta property="twitter:title" content="Projecten | Gerealiseerde Werken | Klussenbedrijf Emil Broers" />
            <meta property="twitter:description" content="Bekijk onze gerealiseerde projecten: ✓ Droomhuizen ✓ Verbouwingen ✓ Timmerwerk ✓ Renovaties | Inspiratie voor uw project | Klussenbedrijf Emil Broers" />
            <meta property="twitter:image" content="https://klussenbedrijfemilbroers.nl/305919370_506801501446505_8883076680220977533_n.png" />
            
            {/* BreadcrumbList Schema */}
            <script type="application/ld+json">
              {JSON.stringify({
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": "https://klussenbedrijfemilbroers.nl/"
                  },
                  {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "Projecten",
                    "item": "https://klussenbedrijfemilbroers.nl/projecten/"
                  }
                ]
              })}
            </script>
          </>
        )}
        
        {currentPage === 'contact' && (
          <>
            <title>Contact | Bel 0492-523246 | Klussenbedrijf Emil Broers</title>
            <meta name="description" content="✓ Gratis advies ✓ Vrijblijvende offerte ✓ Bel 0492-523246 ✓ Contactformulier | Klussenbedrijf Emil Broers | Hoorn en omgeving" />
            <link rel="canonical" href="https://klussenbedrijfemilbroers.nl/contact/" />
            <meta property="og:url" content="https://klussenbedrijfemilbroers.nl/contact/" />
            <meta property="og:title" content="Contact | Bel 0492-523246 | Klussenbedrijf Emil Broers" />
            <meta property="og:description" content="✓ Gratis advies ✓ Vrijblijvende offerte ✓ Bel 0492-523246 ✓ Contactformulier | Klussenbedrijf Emil Broers | Hoorn en omgeving" />
            <meta property="og:type" content="article" />
            <meta property="og:image" content="https://klussenbedrijfemilbroers.nl/305919370_506801501446505_8883076680220977533_n.png" />
            <meta property="twitter:title" content="Contact | Bel 0492-523246 | Klussenbedrijf Emil Broers" />
            <meta property="twitter:description" content="✓ Gratis advies ✓ Vrijblijvende offerte ✓ Bel 0492-523246 ✓ Contactformulier | Klussenbedrijf Emil Broers | Hoorn en omgeving" />
            <meta property="twitter:image" content="https://klussenbedrijfemilbroers.nl/305919370_506801501446505_8883076680220977533_n.png" />
            
            {/* BreadcrumbList Schema */}
            <script type="application/ld+json">
              {JSON.stringify({
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": "https://klussenbedrijfemilbroers.nl/"
                  },
                  {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "Contact",
                    "item": "https://klussenbedrijfemilbroers.nl/contact/"
                  }
                ]
              })}
            </script>
          </>
        )}
        
        {currentPage === 'about' && (
          <>
            <title>Over Ons | Emil Broers | Klussenbedrijf Emil Broers</title>
            <meta name="description" content="✓ Persoonlijk contact ✓ Betrouwbare partner ✓ Tevreden klanten ✓ Vakmanschap & kwaliteit | Klussenbedrijf Emil Broers | Hoorn" />
            <link rel="canonical" href="https://klussenbedrijfemilbroers.nl/over-ons/" />
            <meta property="og:url" content="https://klussenbedrijfemilbroers.nl/over-ons/" />
            <meta property="og:title" content="Over Ons | Emil Broers | Klussenbedrijf Emil Broers" />
            <meta property="og:description" content="✓ Persoonlijk contact ✓ Betrouwbare partner ✓ Tevreden klanten ✓ Vakmanschap & kwaliteit | Klussenbedrijf Emil Broers | Hoorn" />
            <meta property="og:type" content="article" />
            <meta property="og:image" content="https://klussenbedrijfemilbroers.nl/305919370_506801501446505_8883076680220977533_n.png" />
            <meta property="twitter:title" content="Over Ons | Emil Broers | Klussenbedrijf Emil Broers" />
            <meta property="twitter:description" content="✓ Persoonlijk contact ✓ Betrouwbare partner ✓ Tevreden klanten ✓ Vakmanschap & kwaliteit | Klussenbedrijf Emil Broers | Hoorn" />
            <meta property="twitter:image" content="https://klussenbedrijfemilbroers.nl/305919370_506801501446505_8883076680220977533_n.png" />
            
            {/* BreadcrumbList Schema */}
            <script type="application/ld+json">
              {JSON.stringify({
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": "https://klussenbedrijfemilbroers.nl/"
                  },
                  {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "Over Ons",
                    "item": "https://klussenbedrijfemilbroers.nl/over-ons/"
                  }
                ]
              })}
            </script>
          </>
        )}
        
      </Helmet>
      
      {/* Navigation - Fixed with higher z-index */}
      <nav className="fixed top-0 left-0 right-0 z-[100] bg-white shadow-[0_4px_20px_rgba(255,70,0,0.15)]">
        {/* Top accent line - Orange with glow */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#FF4600] to-transparent shadow-[0_0_15px_rgba(255,70,0,0.5)]">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FF5500] to-transparent animate-pulse opacity-50"></div>
        </div>

        {/* Bottom accent line - Black */}
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-black to-transparent shadow-[0_0_10px_rgba(0,0,0,0.3)]"></div>

        {/* Subtle orange glow effect behind navbar */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FF4600]/5 via-transparent to-[#FF4600]/5 pointer-events-none"></div>
        
        <div>
          <div className="relative z-10 flex items-center justify-between h-16 sm:h-20 px-2 sm:px-4 lg:px-12">
            {/* Logo */}
            <div className="flex-shrink-0 -ml-2 sm:ml-0">
              <button
                onClick={() => handleNavigateToPage('home')}
                className="flex items-center group"
              >
                <img
                  src="/Foto 05-10-2025 om 18.png"
                  alt="Klussenbedrijf Emil Broers - Logo"
                  className="h-20 sm:h-24 lg:h-28 w-auto object-contain drop-shadow-lg"
                />
              </button>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
              <button
                onClick={() => handleNavigateToPage('home')}
                className={`text-xs xl:text-sm font-medium transition-all duration-300 ${
                  currentPage === 'home' ? 'text-[#FF4600] drop-shadow-[0_0_8px_rgba(255,70,0,0.4)]' : 'text-gray-800 hover:text-[#FF4600] hover:drop-shadow-[0_0_8px_rgba(255,70,0,0.3)]'
                }`}
              >
                HOME
              </button>

              <ServicesDropdown
                isOpen={isServicesDropdownOpen}
                onToggle={() => setIsServicesDropdownOpen(!isServicesDropdownOpen)}
                onClose={() => setIsServicesDropdownOpen(false)}
                onSelectService={handleNavigateToServicesPage}
              />

              <button
                onClick={() => handleNavigateToPage('about')}
                className={`text-xs xl:text-sm font-medium transition-all duration-300 ${
                  currentPage === 'about' ? 'text-[#FF4600] drop-shadow-[0_0_8px_rgba(255,70,0,0.4)]' : 'text-gray-800 hover:text-[#FF4600] hover:drop-shadow-[0_0_8px_rgba(255,70,0,0.3)]'
                }`}
              >
                OVER ONS
              </button>

              <button
                onClick={() => handleNavigateToPage('projects')}
                className={`text-xs xl:text-sm font-medium transition-all duration-300 ${
                  currentPage === 'projects' ? 'text-[#FF4600] drop-shadow-[0_0_8px_rgba(255,70,0,0.4)]' : 'text-gray-800 hover:text-[#FF4600] hover:drop-shadow-[0_0_8px_rgba(255,70,0,0.3)]'
                }`}
              >
                PROJECTEN
              </button>

              <button
                onClick={() => handleNavigateToPage('contact')}
                className={`text-xs xl:text-sm font-medium transition-all duration-300 ${
                  currentPage === 'contact' ? 'text-[#FF4600] drop-shadow-[0_0_8px_rgba(255,70,0,0.4)]' : 'text-gray-800 hover:text-[#FF4600] hover:drop-shadow-[0_0_8px_rgba(255,70,0,0.3)]'
                }`}
              >
                CONTACT
              </button>
            </div>

            {/* Contact Info & Mobile Menu */}
            <div className="flex items-center space-x-1 sm:space-x-2 md:space-x-4">
              {/* Contact buttons - responsive visibility */}
              <div className="hidden lg:flex items-center space-x-2 xl:space-x-3">
                <a
                  href="tel:0653407268"
                  className="flex items-center text-gray-700 hover:text-[#FF4600] transition-all duration-300 text-xs xl:text-sm font-medium group hover:drop-shadow-[0_0_6px_rgba(255,70,0,0.3)]"
                >
                  <Phone className="w-3 h-3 xl:w-4 xl:h-4 mr-1 xl:mr-2 group-hover:scale-110 transition-transform duration-300" />
                  <span className="hidden lg:inline">06 - 53 40 72 68</span>
                </a>
                <a
                  href="mailto:emilbroers@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-gray-700 hover:text-[#FF4600] transition-all duration-300 text-xs xl:text-sm font-medium group hover:drop-shadow-[0_0_6px_rgba(255,70,0,0.3)]"
                >
                  <Mail className="w-3 h-3 xl:w-4 xl:h-4 mr-1 xl:mr-2 group-hover:scale-110 transition-transform duration-300" />
                  <span className="hidden lg:inline">emilbroers@gmail.com</span>
                </a>
              </div>

              {/* Professional divider */}
              <div className="hidden lg:block">
                <div className="w-px h-6 bg-gradient-to-b from-[#FF4600]/30 via-gray-400 to-[#FF4600]/30"></div>
              </div>

              {/* Social Media Icons - Desktop */}
              <div className="hidden lg:flex items-center space-x-2 xl:space-x-3">
                <a
                  href="https://www.instagram.com/emil_broers/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-2 rounded-full hover:bg-[#FF4600]/10 transition-all duration-300 hover:shadow-[0_0_12px_rgba(255,70,0,0.3)]"
                  aria-label="Volg ons op Instagram"
                >
                  <Instagram className="w-3 h-3 xl:w-4 xl:h-4 text-gray-700 group-hover:text-[#FF4600] group-hover:scale-110 transition-all duration-300" />
                </a>
              </div>

              {/* Mobile Contact & Social Icons - Visible on mobile/tablet only */}
              <div className="flex lg:hidden items-center space-x-1">
                {/* Contact Icons */}
                <a
                  href="tel:0653407268"
                  className="group p-2 rounded-full hover:bg-[#FF4600]/10 transition-all duration-300 hover:shadow-[0_0_10px_rgba(255,70,0,0.3)]"
                  aria-label="Bel ons direct"
                >
                  <Phone className="w-4 h-4 text-gray-700 group-hover:text-[#FF4600] group-hover:scale-110 transition-all duration-300" />
                </a>

                {/* Email Icon */}
                <a
                  href="mailto:emilbroers@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-2 rounded-full hover:bg-[#FF4600]/10 transition-all duration-300 hover:shadow-[0_0_10px_rgba(255,70,0,0.3)]"
                  aria-label="Stuur ons een e-mail"
                >
                  <Mail className="w-4 h-4 text-gray-700 group-hover:text-[#FF4600] group-hover:scale-110 transition-all duration-300" />
                </a>

                {/* Professional separator */}
                <div className="w-px h-5 bg-gradient-to-b from-[#FF4600]/30 via-gray-400 to-[#FF4600]/30 mx-1"></div>

                {/* Instagram Icon */}
                <a
                  href="https://www.instagram.com/emil_broers/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-2 rounded-full hover:bg-[#FF4600]/10 transition-all duration-300 hover:shadow-[0_0_10px_rgba(255,70,0,0.3)]"
                  aria-label="Volg ons op Instagram"
                >
                  <Instagram className="w-4 h-4 text-gray-700 group-hover:text-[#FF4600] group-hover:scale-110 transition-all duration-300" />
                </a>
              </div>

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden text-gray-800 hover:text-[#FF4600] transition-all duration-300 p-2 relative z-[110] hover:drop-shadow-[0_0_8px_rgba(255,70,0,0.4)]"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="lg:hidden bg-white shadow-2xl border-t border-gray-200 absolute left-0 right-0 top-full">
              <div className="px-2 sm:px-4 py-4 sm:py-6 space-y-3 sm:space-y-4 max-h-[calc(100vh-4rem)] overflow-y-auto">
                <button
                  onClick={() => handleNavigateToPage('home')}
                  className={`block w-full text-left text-sm sm:text-base font-medium transition-all duration-300 ${
                    currentPage === 'home' ? 'text-[#FF4600] drop-shadow-[0_0_6px_rgba(255,70,0,0.3)]' : 'text-gray-800 hover:text-[#FF4600]'
                  }`}
                >
                  HOME
                </button>

                <div className="space-y-1 sm:space-y-2">
                  <div className="text-gray-800 text-sm sm:text-base font-medium">DIENSTEN</div>
                  <div className="pl-3 sm:pl-4 space-y-1 sm:space-y-2">
                    <button
                      onClick={() => handleNavigateToServicesPage('timmerwerk')}
                      className="block text-gray-600 hover:text-[#FF4600] transition-all duration-300 text-sm"
                    >
                      Timmerwerk
                    </button>
                    <button
                      onClick={() => handleNavigateToServicesPage('renovatie')}
                      className="block text-gray-600 hover:text-[#FF4600] transition-all duration-300 text-sm"
                    >
                      Renovatie
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => handleNavigateToPage('about')}
                  className={`block w-full text-left text-sm sm:text-base font-medium transition-all duration-300 ${
                    currentPage === 'about' ? 'text-[#FF4600] drop-shadow-[0_0_6px_rgba(255,70,0,0.3)]' : 'text-gray-800 hover:text-[#FF4600]'
                  }`}
                >
                  OVER ONS
                </button>

                <button
                  onClick={() => handleNavigateToPage('projects')}
                  className={`block w-full text-left text-sm sm:text-base font-medium transition-all duration-300 ${
                    currentPage === 'projects' ? 'text-[#FF4600] drop-shadow-[0_0_6px_rgba(255,70,0,0.3)]' : 'text-gray-800 hover:text-[#FF4600]'
                  }`}
                >
                  PROJECTEN
                </button>

                <button
                  onClick={() => handleNavigateToPage('contact')}
                  className={`block w-full text-left text-sm sm:text-base font-medium transition-all duration-300 ${
                    currentPage === 'contact' ? 'text-[#FF4600] drop-shadow-[0_0_6px_rgba(255,70,0,0.3)]' : 'text-gray-800 hover:text-[#FF4600]'
                  }`}
                >
                  CONTACT
                </button>

                {/* Mobile contact buttons */}
                <div className="pt-3 sm:pt-4 border-t border-gray-200 space-y-2 sm:space-y-3">
                  <a
                    href="tel:0653407268"
                    className="flex items-center text-gray-700 hover:text-[#FF4600] transition-all duration-300 text-sm sm:text-base font-medium group hover:drop-shadow-[0_0_6px_rgba(255,70,0,0.3)]"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Phone className="w-4 h-4 mr-2 sm:mr-3 group-hover:scale-110 transition-transform duration-300" />
                    06 - 53 40 72 68
                  </a>

                  {/* Mobile email section */}
                  <a
                    href="mailto:emilbroers@gmail.com"
                    className="flex items-center text-gray-700 hover:text-[#FF4600] transition-all duration-300 text-sm sm:text-base font-medium group hover:drop-shadow-[0_0_6px_rgba(255,70,0,0.3)]"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Mail className="w-4 h-4 mr-2 sm:mr-3 group-hover:scale-110 transition-transform duration-300" />
                    emilbroers@gmail.com
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Page Content */}
      <div className="pt-16 sm:pt-20">
        {currentPage === 'home' && (
          <>
            <HeroSlider onNavigateToPage={handleNavigateToPage}>
              {/* Hero Content - ORIGINELE VERSIE MET LOGO IN HET MIDDEN */}
              <div className="relative z-20 h-full flex flex-col items-center justify-center text-center">
                <div className="px-4 sm:px-6 lg:px-12 w-full">
                  <div className="max-w-4xl mx-auto">
                    {/* Bedrijfsnaam onder het logo - BankGothic font */}
                    <div className="mb-8">
                      <div className="relative">
                        {/* Subtle background accent */}
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/10 via-blue-800/5 to-blue-900/10 blur-3xl transform scale-110"></div>
                        
                        <h1
                          className="relative text-2xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-black tracking-wider leading-none mb-4"
                          style={{
                            fontFamily: 'Orbitron, "Bank Gothic", "Eurostile", "Microgramma", "Futura", sans-serif',
                            letterSpacing: '0.05em',
                            textShadow: '0 2px 8px rgba(0,0,0,0.8)',
                            fontWeight: '900',
                            color: 'white'
                          }}
                        >
                          Klussenbedrijf Emil Broers
                        </h1>
                        
                        {/* Decorative underline */}
                        <div className="flex justify-center mt-4">
                          <div className="w-24 sm:w-32 lg:w-40 h-1 bg-gradient-to-r from-transparent via-[#FF4600] to-transparent rounded-full shadow-[0_0_20px_rgba(91,168,70,0.6)]"></div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Ondertitel */}
                    <div className="mb-12">
                      <p 
                        className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl text-white font-bold leading-tight"
                        style={{
                          fontFamily: 'Orbitron, "Bank Gothic", "Eurostile", "Microgramma", "Futura", sans-serif',
                          letterSpacing: '0.08em',
                          fontWeight: '600',
                          textShadow: '0 2px 12px rgba(0,0,0,0.8)'
                        }}
                      >
                        Echt allround, met kennis van zaken en oplossingsgerichte werkwijze!
                      </p>
                    </div>
                    
                    {/* Beschrijving */}
                    <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white leading-relaxed mb-8 max-w-4xl mx-auto"
                       style={{
                         fontFamily: 'Orbitron, "Bank Gothic", "Eurostile", "Microgramma", "Futura", sans-serif',
                         fontWeight: '500',
                         textShadow: '0 2px 12px rgba(0,0,0,0.8)',
                         letterSpacing: '0.02em'
                       }}>
                      <span className="block sm:hidden">
                        Van klein onderhoud tot complete installaties. Werkzaamheden die anderen beter kunnen, pakken wij samen met collega's op.
                        Veelzijdig en oplossingsgericht: houdt van diversiteit en wil een totaalpakket bieden voor al uw klussen.
                      </span>
                      <span className="hidden sm:block">
                        Van klein onderhoud tot complete installaties. Werkzaamheden die anderen beter kunnen, pakken wij samen met collega's op.
                        Veelzijdig en oplossingsgericht: houdt van diversiteit en wil een totaalpakket bieden voor al uw klussen.
                      </span>
                    </p>
                    
                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center">
                      <button
                        onClick={() => handleNavigateToPage('contact')}
                        className="bg-gradient-to-r from-[#FF4600] to-[#E03D00] hover:from-[#FF5500] hover:to-[#FF4600] text-white px-4 py-3 text-sm sm:px-6 sm:py-3 md:px-8 md:py-4 md:text-base lg:text-lg font-semibold transition-all duration-300 hover:shadow-[0_8px_32px_rgba(91,168,70,0.4)] hover:-translate-y-1 flex items-center justify-center group rounded-lg"
                      >
                        <span>Neem contact op</span>
                        <Phone className="ml-2 sm:ml-3 w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform duration-300" />
                      </button>

                      <button
                        onClick={() => handleNavigateToPage('projects')}
                        className="border-2 border-white text-white hover:bg-gradient-to-r hover:from-[black] hover:to-[gray-800] hover:border-[black] px-4 py-3 text-sm sm:px-6 sm:py-3 md:px-8 md:py-4 md:text-base lg:text-lg font-semibold transition-all duration-300 hover:shadow-[0_8px_32px_rgba(52,111,177,0.4)] hover:-translate-y-1 backdrop-blur-sm rounded-lg"
                      >
                        Bekijk onze projecten
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </HeroSlider>
            <ServicesSection onNavigateToServicesPage={handleNavigateToServicesPage} onNavigateToPage={handleNavigateToPage} />
            <ProjectsSection onNavigateToProjectsPage={handleNavigateToPage} />
            <ReviewsSection onNavigateToPage={handleNavigateToPage} />
          </>
        )}

        {currentPage === 'timmerwerk' && <TimmerwerkPage onNavigateToPage={handleNavigateToPage} />}

        {currentPage === 'renovatie' && <RenovatiePage onNavigateToPage={handleNavigateToPage} />}

        {currentPage === 'klein-onderhoud' && <KleinOnderhoudPage onNavigateToPage={handleNavigateToPage} />}

        {currentPage === 'gevelisolatie' && <GevelisolatiePage onNavigateToPage={handleNavigateToPage} />}

        {currentPage === 'keralit-bekleding' && <KeralitBekledingPage onNavigateToPage={handleNavigateToPage} />}

        {currentPage === 'warmtepompen' && <WarmtepompenPage onNavigateToPage={handleNavigateToPage} />}

        {currentPage === 'luchtverwarming' && <LuchtverwarmingPage onNavigateToPage={handleNavigateToPage} />}

        {currentPage === 'cv-installaties' && <CVInstallatiesPage onNavigateToPage={handleNavigateToPage} />}

        {currentPage === 'zehnder-wtw' && <ZehnderWTWPage onNavigateToPage={handleNavigateToPage} />}

        {currentPage === 'zinkengoten' && <ZinkengotenPage onNavigateToPage={handleNavigateToPage} />}

        {currentPage === 'plat-dakwerk' && <PlatDakwerkPage onNavigateToPage={handleNavigateToPage} />}

        {currentPage === 'kleinhuishoudelijke-elektra' && <KleinhuishoudelijkeElektraPage onNavigateToPage={handleNavigateToPage} />}

        {currentPage === 'pvc-vloeren' && <PVCVloerenPage onNavigateToPage={handleNavigateToPage} />}

        {currentPage === 'vloerverwarming' && <VloerverwarmingPage onNavigateToPage={handleNavigateToPage} />}

        {currentPage === 'kozijnen' && <KozijnenPage onNavigateToPage={handleNavigateToPage} />}

        {currentPage === 'all-services' && <AllServicesPage onNavigateToPage={handleNavigateToPage} />}

        {currentPage === 'about' && <AboutUsPage onNavigateToPage={handleNavigateToPage} />}

        {currentPage === 'projects' && (
          <ProjectsPage
            onNavigateContact={() => setCurrentPage('contact')}
            initialProjectId={selectedProjectId}
          />
        )}

        {currentPage === 'contact' && <ContactPage />}
      </div>

      {/* Footer - Always visible on all pages */}
      <Footer onNavigateToPage={handleNavigateToPage} onNavigateToServicesPage={handleNavigateToServicesPage} />

      {/* Cookie Consent Modal */}
      <CookieConsent />

      {/* Audio Player */}
      <AudioPlayer />
    </div>
  );
}

export default App;
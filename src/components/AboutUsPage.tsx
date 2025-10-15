import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Users, Award, CheckCircle, Star, ArrowRight, Shield, Heart, Phone, MessageCircle, Lightbulb, Target, Wrench } from 'lucide-react';

interface AboutUsPageProps {
  onNavigateToPage: (page: string) => void;
}

const AboutUsPage: React.FC<AboutUsPageProps> = ({ onNavigateToPage }) => {
  const values = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Transparantie",
      description: "Heldere communicatie en openheid in alle fases van het project. U weet altijd waar u aan toe bent."
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Duidelijkheid",
      description: "Geen verrassingen achteraf. Afspraken zijn afspraken en kwaliteit staat voorop."
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Kwaliteit",
      description: "Uitsluitend hoogwaardige materialen en vakmanschap voor duurzame oplossingen."
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Creativiteit",
      description: "Oplossingsgericht denken met oog voor detail en innovatieve aanpak."
    }
  ];

  const services = [
    "Complete verbouwingen",
    "Installatietechniek",
    "Isolatiewerkzaamheden",
    "Herstel kozijnen",
    "Lekkages opsporen",
    "Schilderwerk",
    "Airless latex spuiten",
    "PVC-laminaat leggen",
    "Binnenzonwering"
  ];

  const stats = [
    { icon: <Users className="w-8 h-8" />, number: "2010", label: "Sinds" },
    { icon: <Award className="w-8 h-8" />, number: "15+", label: "Jaar ervaring" },
    { icon: <Wrench className="w-8 h-8" />, number: "Allround", label: "Specialist" },
    { icon: <Star className="w-8 h-8" />, number: "Maatwerk", label: "Elke opdracht" }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Over Ons | Klussenbedrijf Emil Broers | Vakmanschap & Kwaliteit</title>
        <meta name="description" content="✓ Klussenbedrijf Emil Broers ✓ Sinds 2010 ✓ Gevestigd in Hoorn ✓ Complete verbouwingen ✓ Installatietechniek ✓ Transparantie & kwaliteit ✓ Persoonlijk contact | De Wieken 8" />
        <link rel="canonical" href="https://klussenbedrijfemilbroers.nl/over-ons/" />

        {/* Schema Markup for Organization */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AboutPage",
            "mainEntity": {
              "@type": "Organization",
              "name": "Klussenbedrijf Emil Broers",
              "description": "Klussenbedrijf Emil Broers is een eenmansbedrijf opgericht in oktober 2010 door Emil Broers, een gepassioneerde vakman met oog voor detail, creativiteit en oplossingsgericht werken.",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "De Wieken 8",
                "addressLocality": "Hoorn",
                "postalCode": "1622 GK",
                "addressCountry": "NL"
              },
              "telephone": "+31-492523246",
              "url": "https://klussenbedrijfemilbroers.nl/"
            }
          })}
        </script>
      </Helmet>

      {/* Hero Section */}
      <div className="relative overflow-hidden border-b border-gray-100">
        {/* Background pattern */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 50%, rgba(255,70,0,0.15) 0%, transparent 50%),
              radial-gradient(circle at 80% 80%, rgba(0,0,0,0.15) 0%, transparent 50%)
            `
          }}
        ></div>

        <div className="relative px-4 sm:px-6 lg:px-12 py-16 sm:py-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-sm font-semibold tracking-wider uppercase mb-4 block bg-gradient-to-r from-[#FF4600] to-[black] bg-clip-text text-transparent">
                OVER KLUSSENBEDRIJF EMIL BROERS
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight mb-6"
                  style={{
                    fontFamily: 'Playfair Display, Georgia, serif',
                    letterSpacing: '-0.02em'
                  }}>
                Vakmanschap Met<br />
                <span className="bg-gradient-to-r from-[#FF4600] to-[black] bg-clip-text text-transparent">Oog Voor Detail</span>
              </h1>
              <p className="text-gray-700 text-lg leading-relaxed max-w-3xl mx-auto">
                Welkom bij Klussenbedrijf Emil Broers, gevestigd aan De Wieken 8 in Hoorn. Sinds oktober 2010
                staat dit eenmansbedrijf onder leiding van Emil Broers, een gepassioneerde vakman met oog voor
                detail, creativiteit en oplossingsgericht werken.
              </p>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              {stats.map((stat, index) => (
                <div key={index} className="text-center group">
                  <div className="bg-gradient-to-br from-[#FF4600]/10 to-[black]/10 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-2xl group-hover:shadow-[#FF4600]/30 transition-all duration-500 border border-[#FF4600]/20 group-hover:border-[#FF4600] group-hover:scale-110 group-hover:rotate-3">
                    <div className="text-[#FF4600] group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                      {stat.icon}
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-800 mb-2 group-hover:text-[#FF4600] transition-colors">{stat.number}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Company Story Section */}
      <div className="px-4 sm:px-6 lg:px-12 py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Content */}
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-8"
                  style={{
                    fontFamily: 'Playfair Display, Georgia, serif',
                    letterSpacing: '-0.02em'
                  }}>
                Over Ons
              </h2>

              <div className="prose prose-lg max-w-none mb-8">
                <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                  Klussenbedrijf Emil Broers levert <strong>maatwerk in complete verbouwingen</strong> aan woonhuizen
                  én biedt deskundige hulp bij kleinere klussen. Wat ons onderscheidt, is het persoonlijke contact
                  en de betrokkenheid tijdens elk project.
                </p>

                <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                  Emil denkt mee en kijkt verder dan standaard oplossingen: <strong>elk detail telt</strong>, en samen
                  wordt het totaalplaatje gerealiseerd dat perfect aansluit bij de wensen van de klant. Van sloop tot
                  afwerking, met oog voor praktische én esthetische details.
                </p>

                <p className="text-gray-700 leading-relaxed text-lg">
                  Bij Klussenbedrijf Emil Broers staan <strong>transparantie, duidelijkheid en kwaliteit centraal</strong>.
                  Elk project – groot of klein – wordt uitgevoerd met volledige aandacht voor de wensen van de klant.
                  Emil is geen standaardklusser, maar werkt juist met een frisse blik en oplossingsgericht karakter.
                </p>
              </div>

              {/* Services List */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-800 mb-4"
                    style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                  Onze Diensten:
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {services.map((service, index) => (
                    <div key={index} className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-[#FF4600] mr-3 flex-shrink-0" />
                      <span className="text-gray-700 font-medium">{service}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Team Image Placeholder */}
            <div className="relative">
              <div className="relative h-96 sm:h-[500px] lg:h-[600px] rounded-lg overflow-hidden shadow-2xl bg-gradient-to-br from-gray-100 to-gray-200">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <Users className="w-24 h-24 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500 text-xl font-semibold">Hier komt afbeelding</p>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>

                {/* Badge */}
                <div className="absolute bottom-6 left-6 right-6 bg-gradient-to-br from-[#FF4600] to-[black] backdrop-blur-sm p-6 rounded-lg shadow-2xl">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white mb-2" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>Emil Broers</div>
                    <div className="text-sm text-white font-semibold">Eigenaar Klussenbedrijf Emil Broers</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Section */}
      <div className="px-4 sm:px-6 lg:px-12 py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-6"
                style={{
                  fontFamily: 'Playfair Display, Georgia, serif',
                  letterSpacing: '-0.02em'
                }}>
              Waarom kiezen voor Emil Broers?
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed max-w-3xl mx-auto">
              Klussenbedrijf Emil Broers onderscheidt zich door persoonlijke betrokkenheid, oog voor detail
              en een oplossingsgericht karakter bij elk project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="group bg-gradient-to-br from-[#FF4600]/5 to-white p-8 rounded-xl shadow-lg border-l-4 border-[#FF4600] hover:shadow-2xl hover:shadow-[#FF4600]/20 hover:border-black hover:scale-105 transition-all duration-500">
              <div className="flex items-start mb-4">
                <div className="bg-[#FF4600]/10 p-3 rounded-xl mr-4 group-hover:bg-[#FF4600] group-hover:rotate-6 group-hover:scale-110 transition-all duration-300">
                  <CheckCircle className="w-6 h-6 text-[#FF4600] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                    Persoonlijk Contact
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Direct contact met Emil Broers. Persoonlijke betrokkenheid en een duidelijke werkwijze.
                  </p>
                </div>
              </div>
            </div>

            <div className="group bg-gradient-to-br from-white to-[#FF4600]/5 p-8 rounded-xl shadow-lg border-l-4 border-[#FF4600] hover:shadow-2xl hover:shadow-[#FF4600]/20 hover:border-black hover:scale-105 transition-all duration-500">
              <div className="flex items-start mb-4">
                <div className="bg-[#FF4600]/10 p-3 rounded-xl mr-4 group-hover:bg-[#FF4600] group-hover:rotate-6 group-hover:scale-110 transition-all duration-300">
                  <CheckCircle className="w-6 h-6 text-[#FF4600] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                    Oog Voor Detail
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Elk detail telt. Emil werkt met precisie en creativiteit aan het perfecte eindresultaat.
                  </p>
                </div>
              </div>
            </div>

            <div className="group bg-gradient-to-br from-[#FF4600]/5 to-white p-8 rounded-xl shadow-lg border-l-4 border-[#FF4600] hover:shadow-2xl hover:shadow-[#FF4600]/20 hover:border-black hover:scale-105 transition-all duration-500">
              <div className="flex items-start mb-4">
                <div className="bg-[#FF4600]/10 p-3 rounded-xl mr-4 group-hover:bg-[#FF4600] group-hover:rotate-6 group-hover:scale-110 transition-all duration-300">
                  <CheckCircle className="w-6 h-6 text-[#FF4600] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                    Complete Verbouwingen
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Van complete verbouwingen tot kleine klussen. Maatwerk in installatietechniek, isolatie en meer.
                  </p>
                </div>
              </div>
            </div>

            <div className="group bg-gradient-to-br from-white to-[#FF4600]/5 p-8 rounded-xl shadow-lg border-l-4 border-[#FF4600] hover:shadow-2xl hover:shadow-[#FF4600]/20 hover:border-black hover:scale-105 transition-all duration-500">
              <div className="flex items-start mb-4">
                <div className="bg-[#FF4600]/10 p-3 rounded-xl mr-4 group-hover:bg-[#FF4600] group-hover:rotate-6 group-hover:scale-110 transition-all duration-300">
                  <CheckCircle className="w-6 h-6 text-[#FF4600] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                    Oplossingsgericht Werken
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Emil denkt mee en zoekt altijd naar de beste oplossing. Een frisse blik op elk project.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Company Info Section */}
      <div className="px-4 sm:px-6 lg:px-12 py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-gray-50 to-white p-8 sm:p-12 rounded-lg shadow-lg border border-gray-200">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-8 text-center"
                  style={{
                    fontFamily: 'Playfair Display, Georgia, serif',
                    letterSpacing: '-0.02em'
                  }}>
                Bedrijfsinformatie
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="group bg-gradient-to-br from-[#FF4600]/5 to-white p-6 rounded-xl shadow-lg border-l-4 border-[#FF4600] hover:shadow-2xl hover:shadow-[#FF4600]/20 hover:scale-105 transition-all duration-300">
                  <div className="text-sm text-gray-600 font-semibold mb-2">Bedrijfsnaam</div>
                  <div className="text-gray-800 font-bold group-hover:text-[#FF4600] transition-colors">Klussenbedrijf Emil Broers</div>
                </div>

                <div className="group bg-gradient-to-br from-white to-[#FF4600]/5 p-6 rounded-xl shadow-lg border-l-4 border-[#FF4600] hover:shadow-2xl hover:shadow-[#FF4600]/20 hover:scale-105 transition-all duration-300">
                  <div className="text-sm text-gray-600 font-semibold mb-2">KVK-nummer</div>
                  <div className="text-gray-800 font-bold group-hover:text-[#FF4600] transition-colors">51249103</div>
                </div>

                <div className="group bg-gradient-to-br from-[#FF4600]/5 to-white p-6 rounded-xl shadow-lg border-l-4 border-[#FF4600] hover:shadow-2xl hover:shadow-[#FF4600]/20 hover:scale-105 transition-all duration-300">
                  <div className="text-sm text-gray-600 font-semibold mb-2">Adres</div>
                  <div className="text-gray-800 font-bold group-hover:text-[#FF4600] transition-colors">De Wieken 8, 1622 GK Hoorn</div>
                </div>

                <div className="group bg-gradient-to-br from-white to-[#FF4600]/5 p-6 rounded-xl shadow-lg border-l-4 border-[#FF4600] hover:shadow-2xl hover:shadow-[#FF4600]/20 hover:scale-105 transition-all duration-300">
                  <div className="text-sm text-gray-600 font-semibold mb-2">Telefoon</div>
                  <a href="tel:0653407268" className="text-gray-800 font-bold hover:text-[#FF4600] transition-colors">
                    0492-523246
                  </a>
                </div>

                <div className="group bg-gradient-to-br from-[#FF4600]/5 to-white p-6 rounded-xl shadow-lg border-l-4 border-[#FF4600] hover:shadow-2xl hover:shadow-[#FF4600]/20 hover:scale-105 transition-all duration-300 sm:col-span-2">
                  <div className="text-sm text-gray-600 font-semibold mb-2">Opgericht</div>
                  <div className="text-gray-800 font-bold group-hover:text-[#FF4600] transition-colors">Oktober 2010</div>
                </div>
              </div>

              <div className="mt-8 text-center">
                <p className="text-gray-700 leading-relaxed">
                  <strong>Eigenaar:</strong> Emil Broers
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About Emil Section */}
      <div className="px-4 sm:px-6 lg:px-12 py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Image Placeholder */}
            <div className="relative order-2 lg:order-1">
              <div className="relative h-96 sm:h-[500px] lg:h-[600px] rounded-lg overflow-hidden shadow-2xl bg-gradient-to-br from-gray-100 to-gray-200">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <Award className="w-24 h-24 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500 text-xl font-semibold">Hier komt afbeelding</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-8"
                  style={{
                    fontFamily: 'Playfair Display, Georgia, serif',
                    letterSpacing: '-0.02em'
                  }}>
                Over Emil Broers
              </h2>

              <div className="prose prose-lg max-w-none">
                <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                  Emil Broers studeerde aan de <strong>Technische School Hoorn</strong>, waar hij zijn liefde
                  voor techniek en vakmanschap ontwikkelde. Na aanvullende scholing aan het Hout- en Meubileringscollege
                  breidde hij zijn expertise uit richting woninginrichting en houtbewerking.
                </p>

                <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                  Emil is een <strong>ervaren vakman die sinds 2010 zelfstandig werkt</strong> als klusser en
                  alles-in-1 specialist op het gebied van renovatie, onderhoud en verbouwing. Zijn technische
                  achtergrond en oog voor detail maken elk project uniek.
                </p>

                <p className="text-gray-700 leading-relaxed text-lg">
                  Naast zijn werkzaamheden in het klusbedrijf is hij tevens actief in groene energie-projecten
                  en benut zijn technische achtergrond voor <strong>innovatieve oplossingen</strong>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="px-4 sm:px-6 lg:px-12 py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-6" 
                style={{ 
                  fontFamily: 'Playfair Display, Georgia, serif',
                  letterSpacing: '-0.02em'
                }}>
              Onze Waarden
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed max-w-3xl mx-auto">
              Deze kernwaarden sturen ons en maken ons tot de betrouwbare partner voor al uw klussen.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="group">
                <div className="bg-gradient-to-br from-white to-[#FF4600]/5 p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:shadow-[#FF4600]/30 transition-all duration-500 hover:-translate-y-2 hover:scale-105 border-t-4 border-[#FF4600] hover:border-black h-full">
                  <div className="bg-[#FF4600]/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#FF4600] group-hover:rotate-6 group-hover:scale-110 transition-all duration-300">
                    <div className="text-[#FF4600] group-hover:text-white transition-colors">
                      {value.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4"
                      style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="px-4 sm:px-6 lg:px-12 py-16 sm:py-20 bg-gradient-to-br from-[#FF4600] via-[#E03D00] to-[black] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6" 
              style={{ 
                fontFamily: 'Playfair Display, Georgia, serif',
                letterSpacing: '-0.02em'
              }}>
            Klaar om kennis te maken?
          </h2>
          <p className="text-white/90 text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
            Neem gerust contact op voor een kennismaking of vrijblijvend advies
            over uw verbouwing, renovatie of klusproject.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:0653407268"
              className="bg-white text-black hover:bg-gray-100 px-8 py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center group hover:shadow-2xl hover:scale-105"
            >
              <Phone className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
              <span>Bel direct: 0492-523246</span>
            </a>
            <button
              onClick={() => onNavigateToPage('contact')}
              className="border-2 border-white text-white hover:bg-white hover:text-[#FF4600] px-8 py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center group hover:shadow-2xl hover:scale-105"
            >
              <MessageCircle className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
              <span>Stuur een bericht</span>
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUsPage;
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Phone, MessageCircle, Home, Award, Clock, Shield, Star } from 'lucide-react';

interface GevelisolatiePageProps {
  onNavigateToPage: (page: string) => void;
}

const GevelisolatiePage: React.FC<GevelisolatiePageProps> = ({ onNavigateToPage }) => {
  const features = [
    {
      icon: <Home className="w-6 h-6" />,
      title: "Energiebesparing",
      description: "Tot 30% besparing op uw energiekosten"
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Hoogwaardige Materialen",
      description: "Kwalitatieve isolatie die jarenlang meegaat"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Snelle Installatie",
      description: "Efficiënte uitvoering met minimale overlast"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Garantie",
      description: "Volledige garantie op materiaal en uitvoering"
    }
  ];

  const advantages = [
    "Professionele gevelisolatie",
    "Energiezuinige woning",
    "Lagere stookkosten",
    "Betere warmte-isolatie",
    "Minder condensatie",
    "Verhoogd wooncomfort",
    "Duurzame oplossing",
    "Advies op maat"
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Gevelisolatie | Energiezuinige Woning | Klussenbedrijf Emil Broers</title>
        <meta name="description" content="Professionele gevelisolatie door Klussenbedrijf Emil Broers. Bespaar tot 30% op energiekosten. Hoogwaardige isolatie voor een comfortabele woning." />
      </Helmet>

      <div className="px-4 sm:px-6 lg:px-12 pt-6">
        <button
          onClick={() => onNavigateToPage('all-services')}
          className="flex items-center text-[#FF4600] hover:text-black transition-colors duration-300 group"
        >
          <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform duration-300" />
          <span className="font-medium">Terug naar alle diensten</span>
        </button>
      </div>

      <div className="relative overflow-hidden border-b border-gray-100">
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
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div>
                <div className="mb-6">
                  <span className="text-sm font-semibold tracking-wider uppercase mb-4 block bg-gradient-to-r from-[#FF4600] to-[black] bg-clip-text text-transparent">
                    GEVELISOLATIE
                  </span>
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight mb-6"
                      style={{
                        fontFamily: 'Playfair Display, Georgia, serif',
                        letterSpacing: '-0.02em'
                      }}>
                    Professionele Gevelisolatie<br />
                    <span className="bg-gradient-to-r from-[#FF4600] to-[black] bg-clip-text text-transparent">Voor Een Energiezuinige Woning</span>
                  </h1>
                </div>

                <div className="prose prose-lg max-w-none mb-8">
                  <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                    Bij Klussenbedrijf Emil Broers verzorgen we professionele gevelisolatie
                    voor een energiezuinige en comfortabele woning. Met hoogwaardige isolatiematerialen
                    en vakkundige installatie zorgen we voor optimale warmte-isolatie en lagere energiekosten.
                  </p>

                  <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                    Bespaar tot 30% op uw energierekening en verhoog het wooncomfort met
                    professionele gevelisolatie. Emil adviseert u graag over de beste oplossing voor uw woning.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                  {features.map((feature, index) => (
                    <div key={index} className="group">
                      <div className="bg-gradient-to-br from-[#FF4600]/5 to-[black]/5 p-6 rounded-lg border-l-4 border-[#FF4600] hover:shadow-xl hover:scale-105 transition-all duration-500">
                        <div className="text-[#FF4600] mb-3 group-hover:scale-110 group-hover:text-[black] transition-all duration-300">
                          {feature.icon}
                        </div>
                        <h3 className="text-lg font-bold text-gray-800 mb-2"
                            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                          {feature.title}
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="relative h-96 sm:h-[500px] lg:h-[600px] rounded-lg overflow-hidden shadow-2xl">
                  <img
                    src="https://0nvdltydlv.ufs.sh/f/2oa21xe7EOKqFvq2QhTtVUNBxli1j9h83z6qR5o0unEIkKTP"
                    alt="Gevelisolatie door Klussenbedrijf Emil Broers"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>

                  <div className="absolute top-6 right-6 bg-gradient-to-br from-[#FF4600] to-[black] backdrop-blur-sm p-4 rounded-lg shadow-2xl">
                    <div className="text-center">
                      <Home className="w-8 h-8 text-white mx-auto mb-2" />
                      <div className="text-sm text-white font-medium">Gevelisolatie</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-6 lg:px-12 py-16 sm:py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6"
                style={{
                  fontFamily: 'Playfair Display, Georgia, serif',
                  letterSpacing: '-0.02em'
                }}>
              Voordelen van Gevelisolatie
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {advantages.map((advantage, index) => (
              <div key={index} className="group">
                <div className="bg-gradient-to-br from-[#FF4600]/5 to-[black]/5 p-6 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 border-l-4 border-[#FF4600] h-full flex items-center">
                  <div className="flex items-center w-full">
                    <Star className="w-5 h-5 text-[#FF4600] mr-4 flex-shrink-0 group-hover:scale-110 group-hover:text-[black] transition-all duration-300" />
                    <span className="text-gray-300 font-medium leading-relaxed">{advantage}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-6 lg:px-12 py-16 sm:py-20 bg-gradient-to-br from-[#FF4600] via-[#E03D00] to-[black] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6"
              style={{
                fontFamily: 'Playfair Display, Georgia, serif',
                letterSpacing: '-0.02em'
              }}>
            Klaar voor gevelisolatie?
          </h2>
          <p className="text-white/90 text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
            Neem contact op voor een vrijblijvend adviesgesprek over gevelisolatie.
            Emil helpt u graag verder.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:0653407268"
              className="bg-white text-black hover:bg-gray-50 px-8 py-4 font-semibold transition-all duration-300 flex items-center justify-center group hover:shadow-2xl hover:-translate-y-1"
            >
              <Phone className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
              <span>Bel direct</span>
            </a>
            <button
              onClick={() => onNavigateToPage('contact')}
              className="border-2 border-white text-white hover:bg-white hover:text-[#FF4600] px-8 py-4 font-semibold transition-all duration-300 flex items-center justify-center group hover:shadow-2xl hover:-translate-y-1"
            >
              <MessageCircle className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
              <span>Stuur een bericht</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GevelisolatiePage;

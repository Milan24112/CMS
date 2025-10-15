import React from 'react';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Phone, MessageCircle, Wrench, Award, Clock, Shield, Star } from 'lucide-react';

interface KleinOnderhoudPageProps {
  onNavigateToPage: (page: string) => void;
}

const KleinOnderhoudPage: React.FC<KleinOnderhoudPageProps> = ({ onNavigateToPage }) => {
  const features = [
    {
      icon: <Wrench className="w-6 h-6" />,
      title: "Snelle Service",
      description: "Direct actie bij kleine reparaties en onderhoud"
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Ervaren Vakman",
      description: "Jarenlange ervaring in alle soorten onderhoud"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Flexibele Planning",
      description: "We plannen in op een moment dat u uitkomt"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Kwaliteit Gegarandeerd",
      description: "Betrouwbaar werk dat lang meegaat"
    }
  ];

  const advantages = [
    "Kleine reparaties snel uitgevoerd",
    "Preventief onderhoud aan woning",
    "Schilderwerk en kleine renovaties",
    "Laminaat en vloeren herstellen",
    "Kozijnen en deuren afstellen",
    "Stopcontacten en schakelaars vervangen",
    "Dakgoten reinigen en repareren",
    "Geen klus te klein"
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Klein Onderhoud | Snelle Service | Klussenbedrijf Emil Broers</title>
        <meta name="description" content="Professioneel klein onderhoud door Klussenbedrijf Emil Broers. Van kleine reparaties tot regulier onderhoud. Geen klus te klein. Vraag vrijblijvend advies." />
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
                    KLEIN ONDERHOUD
                  </span>
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight mb-6"
                      style={{
                        fontFamily: 'Playfair Display, Georgia, serif',
                        letterSpacing: '-0.02em'
                      }}>
                    Vakkundig Klein Onderhoud<br />
                    <span className="bg-gradient-to-r from-[#FF4600] to-[black] bg-clip-text text-transparent">Voor Uw Woning</span>
                  </h1>
                </div>

                <div className="prose prose-lg max-w-none mb-8">
                  <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                    Bij Klussenbedrijf Emil Broers zijn geen klussen te klein. Van het vervangen
                    van een stopcontact tot het repareren van een deur - Emil pakt het professioneel
                    aan. Met jarenlange ervaring en oog voor detail zorgt hij ervoor dat kleine
                    klusjes snel en netjes worden opgelost.
                  </p>

                  <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                    Snel, efficiënt en betrouwbaar - dat is waar Emil voor staat. Hij denkt mee,
                    werkt netjes en zorgt dat u weer verder kunt met uw dagelijkse bezigheden.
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
                    src="https://0nvdltydlv.ufs.sh/f/2oa21xe7EOKqJ81xSo7rgX3LzSHEeVlvFbDYZMfmtUokjiQa"
                    alt="Klein onderhoud door Klussenbedrijf Emil Broers"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>

                  <div className="absolute top-6 right-6 bg-gradient-to-br from-[#FF4600] to-[black] backdrop-blur-sm p-4 rounded-lg shadow-2xl">
                    <div className="text-center">
                      <Wrench className="w-8 h-8 text-white mx-auto mb-2" />
                      <div className="text-sm text-white font-medium">Klein</div>
                      <div className="text-sm text-white font-medium">Onderhoud</div>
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
              Waarom Kiezen voor Klussenbedrijf Emil Broers?
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed max-w-3xl mx-auto">
              Geen klus te klein voor professionele service.
            </p>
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
            Klaar voor uw onderhoud?
          </h2>
          <p className="text-white/90 text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
            Neem contact op voor een vrijblijvend gesprek over uw onderhoudswerkzaamheden.
            Emil staat voor u klaar.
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

export default KleinOnderhoudPage;

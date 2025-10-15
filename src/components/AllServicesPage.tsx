import React from 'react';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Wrench, Home, Hammer, Thermometer, Wind, Settings, Fan, Droplets, Building, Zap, Layers, FlameKindling, DoorOpen } from 'lucide-react';

interface AllServicesPageProps {
  onNavigateToPage: (page: string) => void;
}

const AllServicesPage: React.FC<AllServicesPageProps> = ({ onNavigateToPage }) => {
  const services = [
    {
      name: 'Klein Onderhoud',
      description: 'Van kleine reparaties tot regulier onderhoud. Geen klus te klein.',
      icon: <Wrench className="w-8 h-8" />,
      sectionId: 'klein-onderhoud',
      image: 'https://0nvdltydlv.ufs.sh/f/2oa21xe7EOKqJ81xSo7rgX3LzSHEeVlvFbDYZMfmtUokjiQa'
    },
    {
      name: 'Gevelisolatie',
      description: 'Professionele gevelisolatie voor optimale isolatie en energiebesparing.',
      icon: <Home className="w-8 h-8" />,
      sectionId: 'gevelisolatie',
      image: 'https://0nvdltydlv.ufs.sh/f/2oa21xe7EOKqFvq2QhTtVUNBxli1j9h83z6qR5o0unEIkKTP'
    },
    {
      name: 'Keralit Bekleding',
      description: 'Duurzame, onderhoudsarme gevelbekleding voor een strakke uitstraling.',
      icon: <Layers className="w-8 h-8" />,
      sectionId: 'keralit-bekleding',
      image: 'https://0nvdltydlv.ufs.sh/f/2oa21xe7EOKqPZwroCsnRWNzaTxsXAOQ4mrdvp0BZ9JfeSHu'
    },
    {
      name: 'Warmtepompen',
      description: 'Hybride en all-electric warmtepompen met waterzijdig inregelen.',
      icon: <Thermometer className="w-8 h-8" />,
      sectionId: 'warmtepompen',
      image: 'https://0nvdltydlv.ufs.sh/f/2oa21xe7EOKq4ElKhj6ZIGBb7iVERQtxXCnN0ouOfKU8p3vD'
    },
    {
      name: 'Luchtverwarming',
      description: 'Efficiënte luchtverwarming systemen voor optimaal comfort.',
      icon: <Wind className="w-8 h-8" />,
      sectionId: 'luchtverwarming',
      image: 'https://0nvdltydlv.ufs.sh/f/2oa21xe7EOKq9RmUxnBThaVjbYi5y0NvLQoqp1gXJ7rRmPMZ'
    },
    {
      name: 'CV-installaties Inregelen',
      description: 'Waterzijdig inregelen van cv-installaties voor optimale prestaties.',
      icon: <Settings className="w-8 h-8" />,
      sectionId: 'cv-installaties',
      image: 'https://0nvdltydlv.ufs.sh/f/2oa21xe7EOKqshOUUolzd9KYCilkUR3FwM8sm4Jec2rAN65x'
    },
    {
      name: 'Zehnder WTW',
      description: 'WTW-installaties voor gezonde lucht en optimale ventilatie.',
      icon: <Fan className="w-8 h-8" />,
      sectionId: 'zehnder-wtw',
      image: 'https://0nvdltydlv.ufs.sh/f/2oa21xe7EOKqVfzhpd1CI7Ez29ASxpsB0lJTtRfk1db8ZVPc'
    },
    {
      name: 'Zinkengoten',
      description: 'Duurzame zinkengoten installatie voor perfecte waterafvoer.',
      icon: <Droplets className="w-8 h-8" />,
      sectionId: 'zinkengoten',
      image: 'https://0nvdltydlv.ufs.sh/f/2oa21xe7EOKqtS4w5fNe0SQwsPpyvLN34WE1MK9VYDRFjhBG'
    },
    {
      name: 'Plat-dakwerk',
      description: 'Professioneel plat-dakwerk met EPDM en andere materialen.',
      icon: <Building className="w-8 h-8" />,
      sectionId: 'plat-dakwerk',
      image: 'https://0nvdltydlv.ufs.sh/f/2oa21xe7EOKqeDzK5T5dacuqifARxMzye9NZbCSrQw32tnFD'
    },
    {
      name: 'Kleinhuishoudelijke Elektra',
      description: 'Veilige en vakkundige elektra werkzaamheden in uw woning.',
      icon: <Zap className="w-8 h-8" />,
      sectionId: 'kleinhuishoudelijke-elektra',
      image: 'https://0nvdltydlv.ufs.sh/f/2oa21xe7EOKqi7pVs4qRADr580eU9fIwjbyMczRYaZovulT3'
    },
    {
      name: 'PVC Vloeren',
      description: 'Professionele PVC vloeren plaatsing voor duurzame vloeren.',
      icon: <Layers className="w-8 h-8" />,
      sectionId: 'pvc-vloeren',
      image: 'https://0nvdltydlv.ufs.sh/f/2oa21xe7EOKqSg7skzD3hGA5JZIMWmDr6nzdOPHVsSXa4CBq'
    },
    {
      name: 'Vloerverwarming',
      description: 'Waterzijdige vloerverwarming voor optimaal comfort.',
      icon: <FlameKindling className="w-8 h-8" />,
      sectionId: 'vloerverwarming',
      image: 'https://0nvdltydlv.ufs.sh/f/2oa21xe7EOKqzYl7gZ9EkcT0SaCBMxlyeQ1mUXJgi5Ft8Ybo'
    },
    {
      name: 'Kozijnen',
      description: 'Houten en kunststof kozijnen op maat gemaakt en geplaatst.',
      icon: <DoorOpen className="w-8 h-8" />,
      sectionId: 'kozijnen',
      image: 'https://0nvdltydlv.ufs.sh/f/2oa21xe7EOKquZ18lAk3UcEV6CBlrW9ZtmnyT7Yx5K0NqQiO'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Alle Diensten | Klussenbedrijf Emil Broers</title>
        <meta name="description" content="Ontdek alle diensten van Klussenbedrijf Emil Broers: van gevelisolatie tot warmtepompen, van klein onderhoud tot complete verbouwingen. Vakmanschap sinds 2010." />
        <link rel="canonical" href="https://klussenbedrijfemilbroers.nl/diensten/" />
      </Helmet>

      <div className="px-4 sm:px-6 lg:px-12 pt-6">
        <button
          onClick={() => onNavigateToPage('home')}
          className="flex items-center text-[#FF4600] hover:text-black transition-colors duration-300 group"
        >
          <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform duration-300" />
          <span className="font-medium">Terug naar home</span>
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
          <div className="max-w-7xl mx-auto text-center">
            <span className="text-sm font-semibold tracking-wider uppercase mb-4 block bg-gradient-to-r from-[#FF4600] to-[black] bg-clip-text text-transparent">
              ONZE DIENSTEN
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight mb-6"
                style={{
                  fontFamily: 'Playfair Display, Georgia, serif',
                  letterSpacing: '-0.02em'
                }}>
              Alle Diensten van<br />
              <span className="bg-gradient-to-r from-[#FF4600] to-[black] bg-clip-text text-transparent">Klussenbedrijf Emil Broers</span>
            </h1>
            <p className="text-gray-700 leading-relaxed text-lg max-w-3xl mx-auto">
              Van klein onderhoud tot complete installaties. Ontdek ons volledige dienstenaanbod
              en laat u inspireren door wat wij voor u kunnen betekenen.
            </p>
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-6 lg:px-12 py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                onClick={() => onNavigateToPage(service.sectionId)}
                className="group cursor-pointer bg-white rounded-lg overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100"
              >
                <div className="relative h-72 overflow-hidden bg-white">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  <div className="absolute top-6 right-6 w-14 h-14 bg-gradient-to-br from-[#FF4600] to-[black] rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                    <div className="text-white">
                      {service.icon}
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-white border-t border-gray-100">
                  <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-[#FF4600] transition-colors duration-300"
                      style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                    {service.name}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-4 text-sm">
                    {service.description}
                  </p>
                  <div className="flex items-center text-[#FF4600] font-semibold text-sm group-hover:translate-x-2 transition-transform duration-300">
                    <span>Meer informatie</span>
                    <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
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
            Meer informatie nodig?
          </h2>
          <p className="text-white/90 text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
            Neem vrijblijvend contact met ons op voor advies op maat.
            Emil helpt u graag verder.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:0653407268"
              className="bg-white text-black hover:bg-gray-50 px-8 py-4 font-semibold transition-all duration-300 flex items-center justify-center group hover:shadow-2xl hover:-translate-y-1"
            >
              <span>Bel 06 - 53 40 72 68</span>
            </a>
            <button
              onClick={() => onNavigateToPage('contact')}
              className="border-2 border-white text-white hover:bg-white hover:text-[#FF4600] px-8 py-4 font-semibold transition-all duration-300 flex items-center justify-center group hover:shadow-2xl hover:-translate-y-1"
            >
              <span>Stuur een bericht</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllServicesPage;

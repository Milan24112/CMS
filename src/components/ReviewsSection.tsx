import React, { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

interface ReviewsSectionProps {
  onNavigateToPage: (page: string) => void;
}

interface Review {
  id: number;
  name: string;
  initials: string;
  rating: number;
  date: string;
  text: string;
  project: string;
}

const ReviewsSection: React.FC<ReviewsSectionProps> = ({ onNavigateToPage }) => {
  const reviews: Review[] = [
    {
      id: 1,
      name: "Mark van den Berg",
      initials: "MB",
      rating: 5,
      date: "2 weken geleden",
      text: "Klussenbedrijf Emil Broers heeft onze complete badkamer gerenoveerd en het resultaat overtreft al onze verwachtingen. Emil is een echte vakman die perfectionistisch te werk gaat. Hij denkt actief mee, levert uitstekend advies en is altijd bereikbaar. De communicatie was helder en transparant, geen verrassingen achteraf. Absoluut een aanrader!",
      project: "Badkamerrenovatie"
    },
    {
      id: 2,
      name: "Linda Janssen",
      initials: "LJ",
      rating: 5,
      date: "1 maand geleden",
      text: "We hebben Klussenbedrijf Emil Broers ingeschakeld voor diverse klussen in huis. Van begin tot eind perfect geregeld! Emil werkte netjes, hield zich aan de planning en het eindresultaat is prachtig. De kwaliteit van het werk is top en hij ruimt alles keurig op. Een betrouwbaar bedrijf waar je op kunt vertrouwen.",
      project: "Diverse klussen in huis"
    },
    {
      id: 3,
      name: "Robert de Vries",
      initials: "RV",
      rating: 5,
      date: "1 maand geleden",
      text: "Onze keuken is aangepakt door Klussenbedrijf Emil Broers en we zijn er enorm blij mee. Emil werkte keurig, professioneel en met oog voor detail. Hij kwam met slimme oplossingen voor onverwachte uitdagingen en het resultaat is prachtig geworden. De samenwerking verliep soepel en prettig. Top!",
      project: "Keukenklussen"
    },
    {
      id: 4,
      name: "Sandra Vermeulen",
      initials: "SV",
      rating: 5,
      date: "2 maanden geleden",
      text: "Voor de renovatie van onze woonkamer en het plaatsen van een nieuwe vloer hebben we Emil gevraagd. Hij werkte snel, efficiënt en zonder rommel. Het vakmanschap straalt ervan af en het resultaat is precies zoals we het voor ogen hadden. Emil is vriendelijk, betrouwbaar en levert kwalitatief hoogwaardig werk.",
      project: "Woonkamerrenovatie"
    },
    {
      id: 5,
      name: "Peter Willemsen",
      initials: "PW",
      rating: 5,
      date: "3 maanden geleden",
      text: "Klussenbedrijf Emil Broers heeft bij ons verschillende werkzaamheden uitgevoerd: laminaat leggen, schilderwerk en enkele timmerwerkzaamheden. Alles is tot in de puntjes verzorgd. Emil is betrouwbaar, werkt netjes en denkt proactief mee. De prijs-kwaliteitverhouding is uitstekend. We zullen hem zeker weer inschakelen!",
      project: "Diverse onderhoudswerkzaamheden"
    },
    {
      id: 6,
      name: "Emma Konings",
      initials: "EK",
      rating: 5,
      date: "4 maanden geleden",
      text: "Wij zijn super tevreden over het werk van Klussenbedrijf Emil Broers! Emil heeft diverse klussen voor ons uitgevoerd met veel aandacht voor detail. De planning was strak, de communicatie vlekkeloos en het resultaat overtreft onze verwachtingen. Emil is een vakbekwame en prettige persoon om mee samen te werken. Aanrader!",
      project: "Diverse werkzaamheden"
    }
  ];

  const [currentReviewIndex, setCurrentReviewIndex] = useState(0);

  const nextReview = () => {
    setCurrentReviewIndex((prev) => (prev + 1) % reviews.length);
  };

  const previousReview = () => {
    setCurrentReviewIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const getVisibleReviews = () => {
    const visible = [];
    for (let i = 0; i < 3; i++) {
      visible.push(reviews[(currentReviewIndex + i) % reviews.length]);
    }
    return visible;
  };

  return (
    <div className="relative px-4 sm:px-6 lg:px-12 py-20 sm:py-28 bg-gradient-to-b from-gray-50 via-white to-gray-50 overflow-hidden">
      {/* Luxury background pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute top-20 left-20 w-40 h-40 border-2 border-[#FF4600] rotate-45 blur-[1px]"></div>
        <div className="absolute top-40 right-32 w-32 h-32 border-2 border-black rotate-12 rounded-full blur-[1px]"></div>
        <div className="absolute bottom-32 left-1/4 w-28 h-28 border border-[#FF4600] -rotate-12 blur-[1px]"></div>
        <div className="absolute bottom-40 right-1/3 w-36 h-36 border-2 border-black rotate-45 rounded-full blur-[1px]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center mb-6">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#FF4600] shadow-[0_0_8px_rgba(255,70,0,0.4)]"></div>
            <Star className="w-6 h-6 mx-4 text-[#FF4600] fill-current" />
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#FF4600] shadow-[0_0_8px_rgba(255,70,0,0.4)]"></div>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6"
              style={{
                fontFamily: '"Playfair Display", Georgia, serif',
                letterSpacing: '-0.02em'
              }}>
            Wat klanten zeggen
          </h2>

          <p className="text-gray-600 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto mb-8">
            Lees de ervaringen van onze tevreden klanten met Klussenbedrijf Emil Broers
          </p>

          <div className="flex items-center justify-center gap-3 mb-12">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-7 h-7 text-amber-400 fill-current" />
              ))}
            </div>
            <div className="flex flex-col items-start">
              <span className="text-3xl font-bold text-gray-900">5.0</span>
              <span className="text-sm text-gray-600">gemiddelde score</span>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="hidden lg:grid lg:grid-cols-3 gap-8 mb-12">
            {getVisibleReviews().map((review, index) => (
              <div
                key={review.id}
                className={`bg-white rounded-2xl shadow-xl hover:shadow-[0_16px_48px_rgba(91,168,70,0.15)] transition-all duration-500 overflow-hidden border border-gray-100 ${
                  index === 1 ? 'transform scale-105 z-10' : 'opacity-90'
                }`}
              >
                <div className="p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#FF4600] to-[#E03D00] flex items-center justify-center text-white font-bold text-lg shadow-[0_4px_16px_rgba(255,70,0,0.4)]">
                        {review.initials}
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 text-lg">{review.name}</h3>
                        <p className="text-sm text-gray-500">{review.date}</p>
                      </div>
                    </div>
                    <Quote className="w-8 h-8 text-[#FF4600]/10" />
                  </div>

                  <div className="flex mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-amber-400 fill-current" />
                    ))}
                  </div>

                  <p className="text-gray-700 leading-relaxed mb-6 min-h-[180px]">
                    {review.text}
                  </p>

                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-sm font-semibold text-black">{review.project}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:hidden space-y-6 mb-12">
            {getVisibleReviews().slice(0, 1).map((review) => (
              <div
                key={review.id}
                className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100"
              >
                <div className="p-6 sm:p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#FF4600] to-[#E03D00] flex items-center justify-center text-white font-bold text-lg shadow-[0_4px_16px_rgba(255,70,0,0.4)]">
                        {review.initials}
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 text-lg">{review.name}</h3>
                        <p className="text-sm text-gray-500">{review.date}</p>
                      </div>
                    </div>
                    <Quote className="w-8 h-8 text-[#FF4600]/10" />
                  </div>

                  <div className="flex mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-amber-400 fill-current" />
                    ))}
                  </div>

                  <p className="text-gray-700 leading-relaxed mb-6">
                    {review.text}
                  </p>

                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-sm font-semibold text-black">{review.project}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-4">
            <button
              onClick={previousReview}
              className="group p-3 rounded-full bg-white hover:bg-gradient-to-br hover:from-[#FF4600] hover:to-[#E03D00] border-2 border-[#FF4600] transition-all duration-300 shadow-lg hover:shadow-[0_8px_24px_rgba(255,70,0,0.3)]"
              aria-label="Vorige review"
            >
              <ChevronLeft className="w-6 h-6 text-[#FF4600] group-hover:text-white transition-colors" />
            </button>

            <div className="flex gap-2">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentReviewIndex(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentReviewIndex
                      ? 'w-8 bg-[#FF4600] shadow-[0_0_8px_rgba(255,70,0,0.6)]'
                      : 'w-2 bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Ga naar review ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextReview}
              className="group p-3 rounded-full bg-white hover:bg-gradient-to-br hover:from-[#FF4600] hover:to-[#E03D00] border-2 border-[#FF4600] transition-all duration-300 shadow-lg hover:shadow-[0_8px_24px_rgba(255,70,0,0.3)]"
              aria-label="Volgende review"
            >
              <ChevronRight className="w-6 h-6 text-[#FF4600] group-hover:text-white transition-colors" />
            </button>
          </div>
        </div>

        <div className="mt-20 text-center">
          <div className="bg-gradient-to-br from-[#FF4600] via-[#E03D00] to-black rounded-3xl p-12 sm:p-16 shadow-[0_16px_64px_rgba(255,70,0,0.3)] relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-10 left-10 w-20 h-20 border-2 border-white rotate-45"></div>
              <div className="absolute bottom-10 right-10 w-32 h-32 border-2 border-white rounded-full"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-white rotate-12"></div>
            </div>

            <div className="relative z-10">
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6"
                  style={{ fontFamily: '"Playfair Display", Georgia, serif' }}>
                Klaar om te starten?
              </h3>
              <p className="text-white/90 text-lg sm:text-xl leading-relaxed mb-10 max-w-2xl mx-auto">
                Ervaar zelf de kwaliteit en betrouwbaarheid waar onze klanten zo enthousiast over zijn.
                Neem vrijblijvend contact met ons op.
              </p>

              <button
                onClick={() => onNavigateToPage('contact')}
                className="group relative bg-white text-[#FF4600] hover:bg-gray-50 px-10 py-5 text-lg font-bold transition-all duration-300 hover:shadow-[0_16px_48px_rgba(0,0,0,0.2)] hover:scale-105 rounded-xl overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FF4600]/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                <span className="relative">Neem contact op</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewsSection;

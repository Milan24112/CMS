import { Helmet } from 'react-helmet-async';
import { useState, useEffect } from 'react';
import { ArrowLeft, Mail, Phone } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Nieuw cv- en boilersysteem geplaatst',
    description: 'Volledige installatie van twee warmwaterboilers en cv-unit, inclusief leidingwerk en expansievat voor een energiezuinig verwarmingssysteem.',
    image: 'https://0nvdltydlv.ufs.sh/f/2oa21xe7EOKqJmO7P6rgX3LzSHEeVlvFbDYZMfmtUokjiQaA',
    category: 'CV & Verwarming'
  },
  {
    id: 2,
    title: 'Nieuwe vloer met coating',
    description: 'De vloer is strak afgewerkt met een duurzame coating voor een nette en onderhoudsvriendelijke ruimte.',
    image: 'https://0nvdltydlv.ufs.sh/f/2oa21xe7EOKqb53ElZsORWy1kYI7tTMuFz9rgj8aAcvJqLxn',
    category: 'Onderhoud'
  },
  {
    id: 3,
    title: 'Plaatsing warmtepomp buitenunit',
    description: 'Nieuwe Midea warmtepomp geplaatst en netjes aangesloten voor een energiezuinige verwarmingsoplossing.',
    image: 'https://0nvdltydlv.ufs.sh/f/2oa21xe7EOKqPlsGcdnRWNzaTxsXAOQ4mrdvp0BZ9JfeSHuo',
    category: 'CV & Verwarming'
  },
  {
    id: 4,
    title: 'Dakwerk en onderhoud woning',
    description: 'Onderhoud en herstelwerk aan het dak uitgevoerd, inclusief controle van dakpannen en houtwerk.',
    image: 'https://0nvdltydlv.ufs.sh/f/2oa21xe7EOKqXygm5dzHbxLFwmNyXuSV9U2vWQTE6Mp4q0e7',
    category: 'Dakwerk'
  },
  {
    id: 5,
    title: 'Nieuwe cv- en warmtepompinstallatie',
    description: 'Complete installatie van een hybride systeem met cv-ketel en warmtepomp, netjes aangesloten voor maximale efficiëntie.',
    image: 'https://0nvdltydlv.ufs.sh/f/2oa21xe7EOKquKzCf0Ak3UcEV6CBlrW9ZtmnyT7Yx5K0NqQi',
    category: 'CV & Verwarming'
  },
  {
    id: 6,
    title: 'Dakkapel met nieuwe bekleding',
    description: 'Dakkapel vernieuwd met strakke Keralit bekleding en nette afwerking van dak en loodslabben.',
    image: 'https://0nvdltydlv.ufs.sh/f/2oa21xe7EOKq7recZ4UgHFkcphdNYPKVIiaeWO1M6RULu3n8',
    category: 'Dakwerk'
  },
  {
    id: 7,
    title: 'Schilderwerk schuur',
    description: 'De houten gevel is volledig vernieuwd en voorzien van een nieuwe laklaag voor een frisse, duurzame uitstraling.',
    image: 'https://0nvdltydlv.ufs.sh/f/2oa21xe7EOKqIQOZZ7W1QvukHUT2lE8ZpjaFSKm6ozYVtRer',
    category: 'Schilderwerk'
  },
  {
    id: 8,
    title: 'Dakrenovatie met hoogwerker',
    description: 'Dakwerk uitgevoerd met behulp van een hoogwerker voor veilige en vakkundige vervanging van dakpannen en loodwerk.',
    image: 'https://0nvdltydlv.ufs.sh/f/2oa21xe7EOKqpqVgOAyFe42S3yJct1Q8RWsnLCDZOga6ibGB',
    category: 'Dakwerk'
  },
  {
    id: 9,
    title: 'Warmtepompinstallatie binnenunit',
    description: 'Binnenunit van een warmtepomp geplaatst en aangesloten met nieuw koperwerk voor een betrouwbare en efficiënte werking.',
    image: 'https://0nvdltydlv.ufs.sh/f/2oa21xe7EOKqCJFtnf4xcPSX26Y0AdeF1ZTBJyan5biVKWGt',
    category: 'CV & Verwarming'
  },
  {
    id: 10,
    title: 'Op maat gemaakt meubel met audio-installatie',
    description: 'Luxe maatwerk meubel geplaatst rondom high-end geluidsinstallatie, volledig afgestemd op de woonkamer.',
    image: 'https://0nvdltydlv.ufs.sh/f/2oa21xe7EOKqZRngnI2c9uOk20jDH8AKBFQ5GYVILCPf7gp3',
    category: 'Maatwerk Meubels'
  }
];

const categories = ['Alle', 'CV & Verwarming', 'Dakwerk', 'Schilderwerk', 'Onderhoud', 'Maatwerk Meubels'];

interface ProjectsPageProps {
  onNavigateContact?: () => void;
  initialProjectId?: number | null;
}

export default function ProjectsPage({ onNavigateContact, initialProjectId }: ProjectsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('Alle');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const projectRefs = projects.reduce((acc, project) => {
    acc[project.id] = null;
    return acc;
  }, {} as Record<number, HTMLDivElement | null>);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 100);
  }, []);

  useEffect(() => {
    if (initialProjectId) {
      const project = projects.find(p => p.id === initialProjectId);
      if (project) {
        setSelectedProject(project);
      }
    }
  }, [initialProjectId]);

  useEffect(() => {
    if (selectedProject) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [selectedProject]);

  const handleBackToProjects = () => {
    const previousProjectId = selectedProject?.id;
    setSelectedProject(null);

    if (previousProjectId) {
      setTimeout(() => {
        const projectElement = document.getElementById(`project-${previousProjectId}`);
        if (projectElement) {
          projectElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 100);
    }
  };

  const filteredProjects = selectedCategory === 'Alle'
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  if (selectedProject) {
    return (
      <>
        <Helmet>
          <title>{selectedProject.title} - Klussenbedrijf Emil Broers</title>
          <meta name="description" content={selectedProject.description} />
        </Helmet>

        <div className="min-h-screen bg-white">
          {/* Navigation Bar */}
          <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <div className="flex items-center justify-between">
                <button
                  onClick={handleBackToProjects}
                  className="flex items-center gap-3 text-gray-700 hover:text-[#FF4600] transition-colors duration-300 group"
                >
                  <div className="w-10 h-10 rounded-full bg-gray-100 group-hover:bg-[#FF4600] flex items-center justify-center transition-all duration-300">
                    <ArrowLeft className="w-5 h-5 group-hover:text-white" />
                  </div>
                  <span className="font-bold text-sm uppercase tracking-wider hidden sm:block">Alle Projecten</span>
                </button>

                <button
                  onClick={onNavigateContact}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#FF4600] to-[#E03D00] text-white rounded-lg font-bold text-sm uppercase tracking-wider hover:shadow-lg hover:shadow-[#FF4600]/30 transition-all duration-300 hover:scale-105"
                >
                  <Mail className="w-4 h-4" />
                  <span className="hidden sm:block">Neem Contact Op</span>
                  <span className="sm:hidden">Contact</span>
                </button>
              </div>
            </div>
          </div>

          {/* Hero Image Section */}
          <div className="relative w-full h-[70vh] lg:h-[75vh] bg-gray-100">
            <img
              src={selectedProject.image}
              alt={selectedProject.title}
              className="w-full h-full object-contain"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white/30 via-transparent to-transparent pointer-events-none"></div>

            {/* Floating Badge */}
            <div className="absolute bottom-8 left-8">
              <span className="inline-block px-6 py-3 bg-[#FF4600] text-white rounded-xl text-sm font-black tracking-widest shadow-2xl uppercase">
                {selectedProject.category}
              </span>
            </div>
          </div>

          {/* Content Section */}
          <div className="relative">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
              {/* Title Section */}
              <div className="mb-12">
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-gray-900 mb-6 leading-tight tracking-tight"
                    style={{ fontFamily: 'Orbitron, sans-serif' }}>
                  {selectedProject.title}
                </h1>
                <div className="w-24 h-1.5 bg-gradient-to-r from-[#FF4600] to-[#E03D00] rounded-full"></div>
              </div>

              {/* Description */}
              <div className="prose prose-lg max-w-none mb-16">
                <p className="text-xl lg:text-2xl text-gray-700 leading-relaxed font-light">
                  {selectedProject.description}
                </p>
              </div>

              {/* Project Details Grid */}
              <div className="grid md:grid-cols-2 gap-6 mb-16">
                <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border border-gray-200 hover:border-[#FF4600] transition-all duration-300 hover:shadow-lg">
                  <div className="text-[#FF4600] font-black text-sm uppercase tracking-widest mb-3">Categorie</div>
                  <div className="text-gray-900 font-bold text-lg">{selectedProject.category}</div>
                </div>

                <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border border-gray-200 hover:border-[#FF4600] transition-all duration-300 hover:shadow-lg">
                  <div className="text-[#FF4600] font-black text-sm uppercase tracking-widest mb-3">Status</div>
                  <div className="text-gray-900 font-bold text-lg">Afgerond</div>
                </div>
              </div>

              {/* CTA Section */}
              <div className="relative bg-gradient-to-br from-gray-900 via-black to-gray-800 rounded-3xl p-12 lg:p-16 overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF4600] rounded-full blur-3xl opacity-20"></div>

                <div className="relative z-10">
                  <h3 className="text-3xl lg:text-4xl font-black text-white mb-4 tracking-tight"
                      style={{ fontFamily: 'Orbitron, sans-serif' }}>
                    Geïnteresseerd in <span className="text-[#FF4600]">ons werk</span>?
                  </h3>
                  <p className="text-gray-300 text-lg mb-8 max-w-2xl font-light">
                    Neem contact met ons op voor een vrijblijvende offerte of advies over uw project.
                  </p>

                  <div className="flex flex-wrap gap-4">
                    <button
                      onClick={onNavigateContact}
                      className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#FF4600] to-[#E03D00] text-white rounded-xl font-bold text-sm uppercase tracking-wider hover:shadow-2xl hover:shadow-[#FF4600]/40 transition-all duration-300 hover:scale-105"
                    >
                      <Mail className="w-5 h-5" />
                      Neem Contact Op
                    </button>

                    <a
                      href="tel:0622281022"
                      className="flex items-center gap-3 px-8 py-4 bg-white text-gray-900 rounded-xl font-bold text-sm uppercase tracking-wider hover:shadow-xl transition-all duration-300 hover:scale-105"
                    >
                      <Phone className="w-5 h-5 text-[#FF4600]" />
                      06 222 810 22
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Projecten - Klussenbedrijf Emil Broers</title>
        <meta name="description" content="Bekijk onze uitgevoerde projecten. Van cv-installaties tot dakwerk en timmerwerk. Vakmanschap van Klussenbedrijf Emil Broers." />
      </Helmet>

      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white py-32 overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 right-20 w-96 h-96 bg-[#FF4600] rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#FF4600] rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="inline-block mb-6">
                <span className="px-6 py-2 bg-[#FF4600]/20 text-[#FF4600] rounded-full text-sm font-bold tracking-widest border border-[#FF4600]/30 backdrop-blur-sm uppercase">
                  Portfolio
                </span>
              </div>
              <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight"
                  style={{ fontFamily: 'Orbitron, sans-serif' }}>
                Onze <span className="text-[#FF4600]">Projecten</span>
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-light">
                Vakmanschap in actie. Bekijk een selectie van onze afgeronde projecten en ontdek de kwaliteit die wij leveren.
              </p>
            </div>
          </div>
        </div>

        {/* Category Filter & Projects Grid */}
        <div className="relative bg-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Category Buttons */}
            <div className="flex flex-wrap gap-3 justify-center mb-16">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-8 py-4 rounded-lg font-bold text-sm tracking-wide transition-all duration-300 uppercase ${
                    selectedCategory === category
                      ? 'bg-gradient-to-r from-[#FF4600] to-[#E03D00] text-white shadow-lg shadow-[#FF4600]/30 scale-105'
                      : 'bg-white text-gray-700 hover:text-[#FF4600] border-2 border-gray-200 hover:border-[#FF4600] hover:shadow-md'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredProjects.map((project, index) => (
                <div
                  key={project.id}
                  id={`project-${project.id}`}
                  onClick={() => setSelectedProject(project)}
                  className={`group cursor-pointer transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100">
                    <div className="relative overflow-hidden aspect-[4/3]">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                      <div className="absolute top-4 right-4">
                        <span className="inline-block px-4 py-2 bg-[#FF4600] text-white rounded-lg text-xs font-bold tracking-wide shadow-lg">
                          {project.category}
                        </span>
                      </div>

                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                        <div className="text-white text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                          <div className="text-sm font-bold tracking-widest uppercase mb-2">Bekijk Project</div>
                          <div className="w-12 h-0.5 bg-[#FF4600] mx-auto"></div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#FF4600] transition-colors duration-300">
                        {project.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed line-clamp-2">
                        {project.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

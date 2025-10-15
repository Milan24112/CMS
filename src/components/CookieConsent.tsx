import React, { useState, useEffect } from 'react';
import { Cookie, X, Settings, Check } from 'lucide-react';

const CookieConsent: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [preferences, setPreferences] = useState({
    necessary: true,
    analytics: false,
    marketing: false
  });

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const handleAcceptAll = () => {
    const newPreferences = {
      necessary: true,
      analytics: true,
      marketing: true
    };
    saveConsent(newPreferences);
    setIsVisible(false);
  };

  const handleAcceptSelected = () => {
    saveConsent(preferences);
    setIsVisible(false);
    setShowSettings(false);
  };

  const handleRejectAll = () => {
    const minimalPreferences = {
      necessary: true,
      analytics: false,
      marketing: false
    };
    saveConsent(minimalPreferences);
    setIsVisible(false);
    setShowSettings(false);
  };

  const saveConsent = (prefs: typeof preferences) => {
    localStorage.setItem('cookie-consent', JSON.stringify({
      preferences: prefs,
      timestamp: new Date().toISOString(),
      version: '1.0'
    }));
  };


  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full z-[9999] bg-gradient-to-r from-gray-950 via-gray-900 to-gray-950 border-t-2 border-[#FF4600] shadow-2xl">
      {/* Luxury top accent line with orange gradient */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF4600] via-[#FF5500] to-[#FF4600] shadow-[0_0_10px_rgba(255,70,0,0.4)]"></div>

      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-2 left-10 w-8 h-8 border border-[#FF4600] rotate-45"></div>
        <div className="absolute top-3 right-20 w-6 h-6 border border-black rotate-12 rounded-full"></div>
        <div className="absolute bottom-2 left-1/4 w-4 h-4 border border-[#FF4600] -rotate-12"></div>
        <div className="absolute bottom-3 right-1/3 w-7 h-7 border border-black rotate-45 rounded-full"></div>
      </div>
      
      <div className="max-w-5xl mx-auto px-4 py-4 sm:px-6">
        {!showSettings ? (
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center flex-1">
              <div className="bg-[#FF4600]/20 backdrop-blur-sm p-3 rounded-full mr-4 flex-shrink-0 border border-[#FF4600]/30 shadow-[0_0_10px_rgba(255,70,0,0.2)]">
                <Cookie className="w-6 h-6 text-[#FF4600]" />
              </div>
              <div className="flex-1 text-sm text-white leading-relaxed">
                <span className="font-bold text-white" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                  Wij gebruiken cookies
                </span>
                <span className="text-gray-300"> om uw ervaring te verbeteren en voor analyse.</span>
                <button
                  onClick={() => setShowSettings(true)}
                  className="text-[#FF4600] hover:text-[#FF5500] underline ml-2 font-semibold transition-colors duration-300"
                >
                  Meer info
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 sm:flex-nowrap sm:items-center w-full sm:w-auto">
              <button
                onClick={() => setShowSettings(true)}
                className="text-gray-300 hover:text-white p-2 rounded-full hover:bg-gray-800/50 transition-all duration-300"
              >
                <Settings className="w-5 h-5" />
              </button>
              <button
                onClick={handleRejectAll}
                className="text-gray-300 hover:text-white px-4 py-2 text-xs font-semibold border-2 border-gray-700 hover:border-gray-600 hover:bg-gray-800/50 backdrop-blur-sm transition-all duration-300 flex-1 sm:flex-none"
              >
                Alleen noodzakelijk
              </button>
              <button
                onClick={handleAcceptAll}
                className="bg-gradient-to-r from-[#FF4600] to-[#E03D00] hover:from-[#FF5500] hover:to-[#FF4600] text-white px-6 py-2 text-xs font-bold transition-all duration-300 hover:shadow-[0_8px_24px_rgba(255,70,0,0.4)] hover:-translate-y-0.5 flex items-center justify-center flex-1 sm:flex-none rounded-lg"
              >
                <Check className="w-4 h-4 mr-2" />
                Accepteren
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6 relative z-10">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white flex items-center"
                  style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                <Settings className="w-6 h-6 text-[#FF4600] mr-3" />
                Cookie Voorkeuren
              </h3>
              <button
                onClick={() => setShowSettings(false)}
                className="text-gray-300 hover:text-white p-2 rounded-full hover:bg-gray-800/50 transition-all duration-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid gap-3">
              <div className="bg-gray-800/40 backdrop-blur-sm p-4 rounded-lg border-l-4 border-[#FF4600] border border-gray-700/30">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-bold text-sm text-white">Noodzakelijk</h4>
                  <span className="bg-[#FF4600] text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                    Altijd aan
                  </span>
                </div>
                <p className="text-xs text-gray-300">Nodig voor basisfuncties van de website</p>
              </div>

              <div className="bg-gray-800/40 backdrop-blur-sm p-4 rounded-lg border-l-4 border-black border border-gray-700/30">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-bold text-sm text-white">Analytics</h4>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={preferences.analytics}
                      onChange={(e) => setPreferences(p => ({ ...p, analytics: e.target.checked }))}
                      className="sr-only peer"
                    />
                    <div className="w-10 h-6 bg-gray-700 rounded-full peer peer-checked:after:translate-x-full after:absolute after:top-[2px] after:left-[2px] after:bg-white after:h-5 after:w-5 after:rounded-full after:transition-all after:shadow-lg peer-checked:bg-black"></div>
                  </label>
                </div>
                <p className="text-xs text-gray-300">Website statistieken en bezoekersgedrag</p>
              </div>

              <div className="bg-gray-800/40 backdrop-blur-sm p-4 rounded-lg border-l-4 border-[#FF4600] border border-gray-700/30">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-bold text-sm text-white">Marketing</h4>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={preferences.marketing}
                      onChange={(e) => setPreferences(p => ({ ...p, marketing: e.target.checked }))}
                      className="sr-only peer"
                    />
                    <div className="w-10 h-6 bg-gray-700 rounded-full peer peer-checked:after:translate-x-full after:absolute after:top-[2px] after:left-[2px] after:bg-white after:h-5 after:w-5 after:rounded-full after:transition-all after:shadow-lg peer-checked:bg-[#FF4600]"></div>
                  </label>
                </div>
                <p className="text-xs text-gray-300">Gepersonaliseerde advertenties en content</p>
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-4">
              <button
                onClick={handleAcceptAll}
                className="bg-gradient-to-r from-[#FF4600] to-[#E03D00] hover:from-[#FF5500] hover:to-[#FF4600] text-white px-6 py-3 text-sm font-bold transition-all duration-300 hover:shadow-[0_8px_24px_rgba(255,70,0,0.4)] hover:-translate-y-0.5 flex items-center justify-center group rounded-lg"
              >
                <Check className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-300" />
                Alles accepteren
              </button>
              <button
                onClick={handleAcceptSelected}
                className="border-2 border-black text-white hover:bg-black hover:border-black px-6 py-3 text-sm font-bold transition-all duration-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.4)] hover:-translate-y-0.5 flex items-center justify-center backdrop-blur-sm rounded-lg"
              >
                Selectie opslaan
              </button>
              <button
                onClick={handleRejectAll}
                className="border-2 border-gray-700 text-gray-300 hover:bg-gray-800/50 hover:text-white px-6 py-3 text-sm font-semibold transition-all duration-300 flex items-center justify-center backdrop-blur-sm rounded-lg"
              >
                Alleen noodzakelijk
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CookieConsent;
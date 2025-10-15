import { useState, useEffect } from 'react';
import { Pencil } from 'lucide-react';
import { useCMSStore } from '../../store/cms-store';

export function CMSLauncher() {
  const [showTooltip, setShowTooltip] = useState(false);
  const { isActive, isAuthenticated, setActive, verifySession } = useCMSStore();

  useEffect(() => {
    verifySession();
  }, [verifySession]);

  const handleClick = () => {
    setActive(!isActive);
  };

  return (
    <div data-cms-ignore="true" className="relative inline-block">
      <button
        onClick={handleClick}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className={`
          group relative flex items-center justify-center
          w-8 h-8 rounded-md
          transition-all duration-200 ease-in-out
          ${isActive
            ? 'bg-gray-800 hover:bg-gray-700 shadow-md'
            : 'bg-gray-700/80 hover:bg-gray-600/90 shadow-sm'
          }
          backdrop-blur-sm
        `}
        aria-label={isActive ? 'Close editor' : 'Edit site'}
      >
        <Pencil
          className={`w-3.5 h-3.5 transition-colors duration-200 ${
            isActive ? 'text-white' : 'text-gray-300'
          }`}
        />

        {showTooltip && (
          <div className="absolute bottom-full right-0 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded whitespace-nowrap shadow-md">
            CMS
          </div>
        )}
      </button>
    </div>
  );
}

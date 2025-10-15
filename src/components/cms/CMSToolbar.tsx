import { Save, FileText, LogOut, AlertCircle, CheckCircle, Loader2 } from 'lucide-react';
import { useCMSStore } from '../../store/cms-store';
import { motion } from 'framer-motion';
import { useState } from 'react';

export function CMSToolbar() {
  const { user, pendingChanges, saveChanges, logout, isSaving: storeSaving, lastSaveError } = useCMSStore();
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSave = async () => {
    setSaveSuccess(false);

    try {
      await saveChanges();
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 5000);
    } catch (error) {
      console.error('Save failed in toolbar:', error);
    }
  };

  const handleLogout = async () => {
    await logout();
  };

  return (
    <motion.div
      data-cms-ignore="true"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      exit={{ y: -100 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-[9998] bg-white/95 backdrop-blur-sm shadow-md"
    >
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                <Pencil className="w-4 h-4 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-gray-900">FlowEdit</h1>
                <p className="text-xs text-gray-500">Inline CMS</p>
              </div>
            </div>

            {user && (
              <div className="ml-6 px-3 py-1 bg-gray-100 rounded-lg">
                <p className="text-sm text-gray-700">{user.name}</p>
                <p className="text-xs text-gray-500">{user.role}</p>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            {pendingChanges.size > 0 && (
              <div className="flex items-center gap-2 px-3 py-1.5 bg-amber-50 border border-amber-200 rounded-lg">
                <AlertCircle className="w-4 h-4 text-amber-600" />
                <span className="text-sm text-amber-700">
                  {pendingChanges.size} unsaved change{pendingChanges.size > 1 ? 's' : ''}
                </span>
              </div>
            )}

            {saveSuccess && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2 px-3 py-1.5 bg-green-50 border border-green-200 rounded-lg"
              >
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-sm font-medium text-green-700">Published to live site!</span>
              </motion.div>
            )}

            {lastSaveError && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-2 px-3 py-1.5 bg-red-50 border border-red-200 rounded-lg"
              >
                <AlertCircle className="w-4 h-4 text-red-600" />
                <span className="text-sm text-red-700">{lastSaveError}</span>
              </motion.div>
            )}

            <button
              onClick={handleSave}
              disabled={storeSaving || pendingChanges.size === 0}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-sm hover:shadow-md"
            >
              {storeSaving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              <span className="text-sm font-medium">
                {storeSaving ? 'Publishing...' : 'Publish to Live Site'}
              </span>
            </button>

            <button
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <FileText className="w-4 h-4" />
              <span className="text-sm font-medium">Manage Pages</span>
            </button>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <LogOut className="w-4 h-4" />
              <span className="text-sm font-medium">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Pencil({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
      <path d="m15 5 4 4" />
    </svg>
  );
}

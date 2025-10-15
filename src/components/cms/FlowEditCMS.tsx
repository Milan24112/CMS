import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useCMSStore } from '../../store/cms-store';
import { CMSToolbar } from './CMSToolbar';
import { LoginModal } from './LoginModal';
import { EditableOverlay } from './EditableOverlay';

export function FlowEditCMS() {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const { isActive, isAuthenticated, verifySession } = useCMSStore();

  useEffect(() => {
    verifySession();
  }, [verifySession]);

  useEffect(() => {
    if (isActive && !isAuthenticated) {
      setShowLoginModal(true);
    }
  }, [isActive, isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated) {
      setShowLoginModal(false);
    }
  }, [isAuthenticated]);

  return (
    <>
      <AnimatePresence>
        {isActive && isAuthenticated && (
          <>
            <CMSToolbar />
            <EditableOverlay />
          </>
        )}
      </AnimatePresence>

      <LoginModal
        isOpen={showLoginModal}
        onClose={() => {
          setShowLoginModal(false);
          if (!isAuthenticated) {
            useCMSStore.getState().setActive(false);
          }
        }}
      />
    </>
  );
}

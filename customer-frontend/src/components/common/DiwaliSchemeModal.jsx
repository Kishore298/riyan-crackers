import React, { useEffect, useState, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { X, ArrowRight, Flame } from 'lucide-react';

const SESSION_STORAGE_KEY = 'diwaliSchemePopupDismissed';

/**
 * Displays the Diwali Savings Scheme poster popup once per browser session
 * when a visitor opens the customer website.
 */
const DiwaliSchemeModal = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // Do not show the popup if already dismissed this session or already on the scheme page
    const alreadyDismissed = sessionStorage.getItem(SESSION_STORAGE_KEY) === 'true';
    if (!alreadyDismissed && location.pathname !== '/diwali-savings-scheme') {
      setOpen(true);
    }
  }, [location.pathname]);

  const handleClose = useCallback(() => {
    sessionStorage.setItem(SESSION_STORAGE_KEY, 'true');
    setOpen(false);
  }, []);

  const handleViewDetails = () => {
    sessionStorage.setItem(SESSION_STORAGE_KEY, 'true');
    setOpen(false);
    navigate('/diwali-savings-scheme');
  };

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') handleClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, handleClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 lightbox-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Diwali Savings Scheme"
      onClick={handleClose}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      <div
        className="relative z-10 w-fit max-w-[min(92vw,440px)] max-h-[94vh] flex flex-col bg-white rounded-3xl shadow-2xl overflow-hidden border border-orange-200 lightbox-image"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close Diwali Savings Scheme popup"
          className="absolute top-3 right-3 z-20 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white transition-all shadow-md"
        >
          <X size={20} />
        </button>

        {/* Poster preview */}
        <div
          onClick={handleViewDetails}
          className="cursor-pointer flex items-center justify-center overflow-hidden"
          title="Click to view full Diwali Savings Scheme details"
        >
          <img
            src="/diwali-savings-scheme.jpeg"
            alt="Riyan Crackers Diwali Savings Scheme Poster"
            className="block w-auto max-w-full max-h-[75vh] object-contain"
          />
        </div>

        {/* Footer CTA */}
        <div className="p-4 sm:p-5 min-w-[280px] sm:min-w-[320px] bg-gradient-to-b from-orange-50/70 to-white border-t border-orange-100">
          <div className="flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary mb-2">
            <Flame size={14} className="fill-primary text-primary" />
            <span>Bonus Included + Free Door Delivery*</span>
          </div>

          <button
            type="button"
            onClick={handleViewDetails}
            className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-xl font-bold text-white shadow-lg shadow-orange-500/30 transition-all duration-200 hover:scale-[1.01] active:scale-[0.99]"
            style={{
              background: 'linear-gradient(135deg, #F97316 0%, #C2410C 100%)',
            }}
          >
            <span>View Full Scheme Details</span>
            <ArrowRight size={18} />
          </button>

          <button
            type="button"
            onClick={handleClose}
            className="w-full mt-2 py-1.5 text-xs font-medium text-text-secondary hover:text-text-primary transition-colors"
          >
            Continue to Shop
          </button>
        </div>
      </div>
    </div>
  );
};

export default DiwaliSchemeModal;

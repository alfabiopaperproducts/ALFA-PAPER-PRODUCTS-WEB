import React from 'react';
import { SOCIAL_URLS } from '../../data/socialLinks';
import { WhatsAppIcon } from '../common/SocialIcons';

interface FloatingContactProps {
  onOpenQuote?: () => void;
}

export const FloatingContact: React.FC<FloatingContactProps> = () => {
  const whatsappUrl = SOCIAL_URLS.whatsapp;

  return (
    <aside aria-label="Direct WhatsApp Contact" className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 group">
      {/* Hover Tooltip / Pill on Desktop */}
      <div className="hidden lg:flex items-center absolute right-full mr-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
        <div className="bg-charcoal-900 text-white text-xs font-semibold px-3 py-1.5 rounded-xl shadow-lg whitespace-nowrap flex items-center gap-1.5 border border-charcoal-700">
          <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
          <span>Chat on WhatsApp</span>
        </div>
      </div>

      {/* Main Floating WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Connect directly with ALFA Paper Products on WhatsApp"
        className="relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-110 active:scale-95 focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
      >
        {/* Soft pulse ripple ring */}
        <span
          className="absolute -inset-1 rounded-full bg-[#25D366] opacity-35 animate-ping pointer-events-none group-hover:opacity-0"
          style={{ animationDuration: '2.5s' }}
        />

        {/* Authentic WhatsApp SVG Icon */}
        <WhatsAppIcon className="w-7 h-7 sm:w-8 sm:h-8 drop-shadow-xs" />
      </a>
    </aside>
  );
};

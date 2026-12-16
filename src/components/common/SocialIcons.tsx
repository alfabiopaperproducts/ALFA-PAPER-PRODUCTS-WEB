import React from 'react';
import { socialLinks, type SocialPlatform } from '../../data/socialLinks';
import { cn } from '../../lib/utils';

interface IconProps {
  className?: string;
}

export const InstagramIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export const FacebookIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
  </svg>
);

export const WhatsAppIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M16 2C8.28 2 2 8.28 2 16c0 2.72.78 5.26 2.14 7.42L2.5 29.5l6.32-1.62C10.9 29.14 13.38 30 16 30c7.72 0 14-6.28 14-14S23.72 2 16 2zm0 25.64c-2.3 0-4.46-.68-6.28-1.84l-.46-.28-4.22 1.08 1.12-4.1-.3-.48C4.58 20.14 4 18.12 4 16 4 9.38 9.38 4 16 4s12 5.38 12 12-5.38 11.64-12 11.64zm6.6-8.74c-.36-.18-2.14-1.06-2.48-1.18-.32-.12-.56-.18-.8.18-.24.36-.92 1.18-1.14 1.42-.2.24-.42.28-.78.1-.36-.18-1.52-.56-2.9-1.8-1.08-.96-1.8-2.14-2.02-2.5-.2-.36-.02-.56.16-.74.16-.16.36-.42.54-.62.18-.2.24-.36.36-.6.12-.24.06-.44-.02-.62-.1-.18-.8-1.92-1.1-2.64-.3-.7-.58-.6-.8-.62-.2-.02-.44-.02-.68-.02-.24 0-.62.1-.94.44-.32.36-1.24 1.22-1.24 2.96s1.28 3.44 1.46 3.68c.18.24 2.5 3.82 6.06 5.36.84.36 1.5.58 2.02.74.86.28 1.64.24 2.26.14.7-.1 2.14-.88 2.44-1.72.3-.84.3-1.56.22-1.72-.1-.14-.3-.24-.66-.42z" />
  </svg>
);

export const SocialIcon: React.FC<{ platform: SocialPlatform; className?: string }> = ({
  platform,
  className,
}) => {
  switch (platform) {
    case 'instagram':
      return <InstagramIcon className={className} />;
    case 'facebook':
      return <FacebookIcon className={className} />;
    case 'whatsapp':
      return <WhatsAppIcon className={className} />;
  }
};

interface SocialLinksProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md';
  className?: string;
}

const platformAccentClasses: Record<SocialPlatform, string> = {
  instagram: 'hover:text-white hover:border-transparent',
  facebook: 'hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2]',
  whatsapp: 'hover:bg-[#25D366] hover:text-white hover:border-[#25D366]',
};

export const SocialLinks: React.FC<SocialLinksProps> = ({
  variant = 'dark',
  size = 'md',
  className = '',
}) => {
  const baseVariantClasses =
    variant === 'dark'
      ? 'bg-charcoal-800/80 text-charcoal-200 border-charcoal-700/80'
      : 'bg-kraft-50 text-charcoal-700 border-charcoal-200/80';

  const sizeClasses = size === 'sm' ? 'w-8 h-8 rounded-lg' : 'w-10 h-10 rounded-xl';
  const iconSizeClasses = size === 'sm' ? 'w-4 h-4' : 'w-[18px] h-[18px]';

  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      {socialLinks.map((social) => (
        <a
          key={social.id}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.ariaLabel}
          title={social.name}
          className={cn(
            'group relative overflow-hidden inline-flex items-center justify-center border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-brand-500',
            sizeClasses,
            baseVariantClasses,
            platformAccentClasses[social.id]
          )}
        >
          {social.id === 'instagram' && (
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            />
          )}
          <span className="relative z-10 flex items-center justify-center">
            <SocialIcon platform={social.id} className={iconSizeClasses} />
          </span>
        </a>
      ))}
    </div>
  );
};

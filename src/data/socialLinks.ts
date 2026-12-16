export type SocialPlatform = 'instagram' | 'facebook' | 'whatsapp';

export interface SocialLinkItem {
  id: SocialPlatform;
  name: string;
  handle: string;
  href: string;
  ariaLabel: string;
}

export const SOCIAL_URLS = {
  instagram: 'https://www.instagram.com/alfabio_dine/?hl=en',
  facebook: 'https://www.facebook.com/profile.php?id=100068362134864&ref=NONE_xav_ig_profile_page_web#',
  whatsapp:
    'https://wa.me/919895667040?text=Hello%20ALFA%20Paper%20Products%2C%20I%20am%20interested%20in%20your%20paper%20packaging%20products.',
} as const;

export const socialLinks: SocialLinkItem[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@alfabio_dine',
    href: SOCIAL_URLS.instagram,
    ariaLabel: 'Follow ALFA Paper Products on Instagram',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'ALFA Paper Products',
    href: SOCIAL_URLS.facebook,
    ariaLabel: 'Follow ALFA Paper Products on Facebook',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    handle: '+91 9895667040',
    href: SOCIAL_URLS.whatsapp,
    ariaLabel: 'Chat with ALFA Paper Products on WhatsApp',
  },
];

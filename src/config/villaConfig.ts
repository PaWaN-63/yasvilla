export type AmenityIconKey =
  | 'pool'
  | 'garden'
  | 'deck'
  | 'ac'
  | 'wifi'
  | 'kitchen'
  | 'caretaker'
  | 'parking'
  | 'bathtub'
  | 'dining'
  | 'firepit'
  | 'sound';

export interface AmenityItem {
  id: string;
  label: string;
  description: string;
  icon: AmenityIconKey;
  enabled: boolean;
}

export interface ExperiencePillar {
  label: string;
  value: string;
}

export interface HostContact {
  name: string;
  role: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
}

export const VILLA_CONFIG = {
  brand: {
    name: 'YasVilla',
    domain: 'yasvilla.com',
    stayType: 'Bali Themed Stay',
    bookingStatus: 'Open for Bookings',
    tagline: 'A Balinese Sanctuary, Crafted for Slow Living',
    subtitle:
      'An intimate private retreat framed by warm teak timber, honed limestone, and lush tropical stillness — thoughtfully created for unhurried mornings and lantern-lit evenings.',
    footerNote:
      'Inspired by the serene courtyard architecture of Ubud, YasVilla blends raw natural textures, open-air living, and heartfelt personal hospitality.',
  },
  hosts: [
    {
      name: 'Bhumika',
      role: 'Reservations & Host',
      phoneDisplay: '+91 70224 90755',
      phoneHref: 'tel:+917022490755',
      whatsappNumber: '917022490755',
    },
    {
      name: 'Girish',
      role: 'Bookings & Host',
      phoneDisplay: '+91 97418 65470',
      phoneHref: 'tel:+919741865470',
      whatsappNumber: '919741865470',
    },
  ] as HostContact[],
  contact: {
    hostName: 'Girish & Bhumika',
    phoneDisplay: '+91 70224 90755',
    phoneHref: 'tel:+917022490755',
    whatsappNumber: '917022490755', // default primary WhatsApp (Bhumika)
    whatsappDefaultMessage:
      'Hello YasVilla! I would love to inquire about availability and rates for an upcoming stay.',
    email: 'bhumika@yasvilla.com',
    instagramHandle: '@yas._.villa',
    instagramUrl: 'https://www.instagram.com/yas._.villa/',
    checkIn: '2:00 PM',
    checkOut: '11:00 AM',
    responseTime: 'Open for bookings · Quick direct host response',
  },
  location: {
    label: 'Tippasandra Hand Post · Kunigal Bypass',
    addressLine1: 'Tippasandra Hand Post,',
    addressLine2: 'Kunigal Bypass, Hassan Highway',
    coordinatesNote: 'Tap below to open exact directions to YasVilla in Google Maps.',
    mapsUrl: 'https://maps.app.goo.gl/hQUsfPckVJu7Ha437?g_st=ic',
    highlights: [
      'Just a 1.5-hour drive to the airport',
      'Peaceful tropical setting just off Kunigal Bypass, Hassan Highway',
      'Easy drive access with complimentary private gated parking on site',
    ],
  },
  story: {
    overline: 'The Vibe & Story',
    heading: 'Where Teak, Stone & Foliage Breathe Together',
    paragraphs: [
      'YasVilla was conceived as an antidote to hurried travel. Drawing from timeless Balinese pavilion architecture, every room opens effortlessly to light, birdsong, and the gentle scent of tropical greenery drifting across the pool deck.',
      'Hand-finished teak wood, breathable linen textures, plaster walls, and terracotta accents come together in a palette designed to quiet the senses. Whether you wake for a slow morning swim or unwind beneath the thatched gazebo at dusk, the villa belongs entirely to you.',
    ],
    foodNote:
      'Dining made effortless — fresh meals are available through our partnered restaurant nearby, with convenient delivery right to the villa.',
    pillars: [
      { value: '100%', label: 'Private Estate' },
      { value: 'Open-Air', label: 'Living Pavilion' },
      { value: 'Dedicated', label: 'Caretaker Support' },
      { value: '1.5 hr', label: 'Drive to Airport' },
    ] as ExperiencePillar[],
  },
  /**
   * Toggle `enabled` or edit labels/descriptions here to customize the Amenities grid.
   */
  amenities: [
    {
      id: 'pool',
      label: 'Private Pool',
      description: 'Crystal-blue private pool framed by palms, cabanas, and tropical mural.',
      icon: 'pool',
      enabled: true,
    },
    {
      id: 'garden',
      label: 'Lawn & Garden',
      description: 'Manicured lawn walkway with stepping stones and lush tropical foliage.',
      icon: 'garden',
      enabled: true,
    },
    {
      id: 'deck',
      label: 'Thatched Gazebo',
      description: 'Shaded Balinese alang-alang dining pavilion and poolside cabana bar.',
      icon: 'deck',
      enabled: true,
    },
    {
      id: 'ac',
      label: 'AC Suites',
      description: 'Air-conditioned bedrooms with warm wood, woven sconces, and pool views.',
      icon: 'ac',
      enabled: true,
    },
    {
      id: 'wifi',
      label: 'High-Speed Wi-Fi',
      description: 'Reliable connectivity across the living lounge, rooms, and pool deck.',
      icon: 'wifi',
      enabled: true,
    },
    {
      id: 'kitchen',
      label: 'Equipped Kitchen',
      description: 'Sage-tiled kitchen with fridge, cookware, glasses, and coffee setup.',
      icon: 'kitchen',
      enabled: true,
    },
    {
      id: 'caretaker',
      label: 'Caretaker Support',
      description: 'Friendly on-call host and caretaker support throughout your stay.',
      icon: 'caretaker',
      enabled: true,
    },
    {
      id: 'parking',
      label: 'Private Parking',
      description: 'Gated on-site parking right off Kunigal Bypass, Hassan Highway.',
      icon: 'parking',
      enabled: true,
    },
    {
      id: 'bathtub',
      label: 'Designer Baths',
      description: 'Emerald, aqua, and amber tiled walk-in rain showers with teak vanities.',
      icon: 'bathtub',
      enabled: true,
    },
    {
      id: 'dining',
      label: 'Food & Delivery',
      description: 'Meals available from a partnered nearby restaurant with villa delivery.',
      icon: 'dining',
      enabled: true,
    },
    {
      id: 'firepit',
      label: 'Sunken TV Lounge',
      description: 'Plush terracotta-tiled sunken living room made for movie nights.',
      icon: 'firepit',
      enabled: true,
    },
    {
      id: 'sound',
      label: 'Indoor Games',
      description: 'Air hockey table and carrom board for lively evenings together.',
      icon: 'sound',
      enabled: true,
    },
  ] as AmenityItem[],
  navLinks: [
    { label: 'The Villa', href: '#story' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Amenities', href: '#amenities' },
    { label: 'Location', href: '#location' },
    { label: 'Contact', href: '#contact' },
  ],
};

export function buildWhatsAppUrl(message?: string, phoneDigits?: string): string {
  const number = phoneDigits || VILLA_CONFIG.contact.whatsappNumber;
  const text = encodeURIComponent(message || VILLA_CONFIG.contact.whatsappDefaultMessage);
  return `https://wa.me/${number}?text=${text}`;
}

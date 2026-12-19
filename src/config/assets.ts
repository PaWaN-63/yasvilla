export type GalleryCategory =
  | 'All'
  | 'Pool & Outdoors'
  | 'Interiors'
  | 'Rooms'
  | 'Bathrooms';

export interface VillaPhoto {
  id: string;
  src: string;
  filename: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'All'>;
  featured?: 'hero' | 'story' | 'wide';
  order: number;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Pool & Outdoors',
  'Interiors',
  'Rooms',
  'Bathrooms',
];

interface CuratedMeta {
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'All'>;
  featured?: 'hero' | 'story' | 'wide';
  order: number;
}

/**
 * Curated metadata for the 28 real YasVilla photographs inside `src/assets/images/`.
 * Any additional photo dropped into `src/assets/images/` is automatically
 * discovered, titled, and categorized by Vite's `import.meta.glob`.
 */
const CURATED_METADATA: Record<string, CuratedMeta> = {
  // Featured Showcase Row 1 (2 x 6 cols)
  'hero-pool-deck': {
    title: 'Private Pool & Tropical Mural',
    caption:
      'Crystal-blue swimming pool framed by palm trees, thatched cabanas, and a vibrant flamingo beach mural.',
    category: 'Pool & Outdoors',
    featured: 'hero',
    order: 1,
  },
  'interior-great-room': {
    title: 'Sunken Living & Great Room',
    caption:
      'Expansive open-plan lounge featuring terracotta-patterned floor tiles, plush seating, air hockey, and kitchen access.',
    category: 'Interiors',
    featured: 'wide',
    order: 2,
  },

  // Highlight Row 2 (3 x 4 cols)
  'story-entrance-door': {
    title: 'YasVilla Private Entrance',
    caption:
      'Signature deep teak double doors framed by whitewashed lime-plaster walls, bougainvillea planters, and thatched roofline.',
    category: 'Pool & Outdoors',
    featured: 'story',
    order: 3,
  },
  'pool-thatched-gazebo': {
    title: 'Balinese Thatched Gazebo',
    caption:
      'Shaded alang-alang thatched pavilion with woven pendant lights and outdoor dining seating for group gatherings.',
    category: 'Pool & Outdoors',
    order: 4,
  },
  'room-terracotta-suite': {
    title: 'Terracotta Pool-View Suite',
    caption:
      'Warm earth-toned bedroom with woven sconces, handcrafted macramé, and sliding glass doors opening to the pool deck.',
    category: 'Rooms',
    order: 5,
  },

  // Highlight Row 3 (3 x 4 cols)
  'interior-sunken-lounge': {
    title: 'Media & Lounge Corner',
    caption:
      'Sunken seating surrounded by arched wall niches, warm woven sconces, and custom patterned floor tiles.',
    category: 'Interiors',
    order: 6,
  },
  'interior-sage-kitchen': {
    title: 'Sage-Tile Kitchen & Coffee Bar',
    caption:
      'Fully equipped kitchen with handcrafted olive-green tiles, open teak shelving, glassware, kettle, and coffee setup.',
    category: 'Interiors',
    order: 7,
  },
  'room-wood-suite': {
    title: 'Warm Wood Master Suite',
    caption:
      'Relaxing air-conditioned suite blending natural timber flooring, textured woven wall lights, and crisp bedding.',
    category: 'Rooms',
    order: 8,
  },

  // Highlight Row 4 (3 x 4 cols)
  'pool-flamingo-float': {
    title: 'Sun-Drenched Poolside',
    caption:
      'Clear blue pool waters and full-height sliding doors connecting straight into the indoor living sanctuary.',
    category: 'Pool & Outdoors',
    order: 9,
  },
  'bath-amber-suite': {
    title: 'Amber-Tile Rain Shower Suite',
    caption:
      'Warm wood-toned tilework, glass walk-in rain shower, backlit rope mirror, and vessel basin.',
    category: 'Bathrooms',
    order: 10,
  },
  'garden-lawn-walkway': {
    title: 'Lawn Stepping Stones',
    caption:
      'Lush manicured lawn bordered by tropical foliage, stone walkway pavers, and a dark-slate accent wall.',
    category: 'Pool & Outdoors',
    order: 11,
  },

  // Remaining Curated Gallery Photos (expanded via "View All 28 Photos" or category tabs)
  'pool-teak-dining': {
    title: 'Outdoor Teak Dining Table',
    caption:
      'Solid wood table and woven cane chairs under the cool shade of the thatched pavilion.',
    category: 'Pool & Outdoors',
    order: 12,
  },
  'pool-flamingo-mural': {
    title: 'Hand-Painted Tropical Mural',
    caption:
      'Colorful poolside backdrop of hibiscus blooms, palms, and flamingos beside the water.',
    category: 'Pool & Outdoors',
    order: 13,
  },
  'pool-cabana-bar': {
    title: 'Thatched Poolside Cabana Bar',
    caption:
      'Shaded tropical hangout spot with twin straw umbrellas right beside the swimming pool.',
    category: 'Pool & Outdoors',
    order: 14,
  },
  'pool-arch-planter': {
    title: 'Curved Arch & Garden Planter',
    caption:
      'Sculpted plaster arch and lush tropical palms casting morning shadows across the stone deck.',
    category: 'Pool & Outdoors',
    order: 15,
  },
  'interior-breakfast-bar': {
    title: 'Garden-View Breakfast Bar',
    caption:
      'High-top teak stools beside wide sunlit windows framing lush banana leaves outside.',
    category: 'Interiors',
    order: 16,
  },
  'interior-air-hockey': {
    title: 'Air Hockey & Game Zone',
    caption:
      'Indoor multi-game air hockey table ready for lively evenings with friends and family.',
    category: 'Interiors',
    order: 17,
  },
  'interior-sage-alcove': {
    title: 'Boho Lounge Alcove',
    caption:
      'Olive-green accent arch paired with floating timber shelves, pampas stems, and warm ambient lighting.',
    category: 'Interiors',
    order: 18,
  },
  'interior-boho-shelves': {
    title: 'Artisanal Wall Accents',
    caption:
      'Curated woven rattan, leaf wall hangings, and warm wood shelving throughout the stay.',
    category: 'Interiors',
    order: 19,
  },
  'room-wicker-suite': {
    title: 'Wicker Lamp Bedroom Suite',
    caption:
      'Calm queen suite illuminated by sculptural woven pendant lamps and earthy accent pillows.',
    category: 'Rooms',
    order: 20,
  },
  'room-olive-lounge': {
    title: 'Olive Sofa Reading Corner',
    caption:
      'Cozy in-suite lounge sofa set against warm rounded sage and taupe wall arches.',
    category: 'Rooms',
    order: 21,
  },
  'room-sage-nook': {
    title: 'Botanical Dressing Corner',
    caption:
      'Minimalist mirror nook with woven jute rug, indoor greenery, and soft sage wall detailing.',
    category: 'Rooms',
    order: 22,
  },
  'room-arch-wardrobe': {
    title: 'Curved Wood Wardrobe',
    caption:
      'Bespoke curved oak-and-ivory wardrobe with sunlit window seating and split air conditioning.',
    category: 'Rooms',
    order: 23,
  },
  'room-teak-wardrobe': {
    title: 'Modern Suite Storage',
    caption:
      'Sleek spacious wardrobe accented with rounded teak inlays and tropical palm window views.',
    category: 'Rooms',
    order: 24,
  },
  'bath-emerald-vanity': {
    title: 'Emerald Suite Vanity',
    caption:
      'Scalloped white wall tiles paired with a sculpted solid-wood mirror and vessel sink.',
    category: 'Bathrooms',
    order: 25,
  },
  'bath-emerald-shower': {
    title: 'Emerald-Tile Rain Shower',
    caption:
      'Deep forest-green glazed vertical tiles inside a glass-enclosed walk-in rain shower.',
    category: 'Bathrooms',
    order: 26,
  },
  'bath-aqua-vanity': {
    title: 'Aqua Suite Vanity',
    caption:
      'Bright arched-tile bathroom with organic teak mirror frame and warm linear vanity lighting.',
    category: 'Bathrooms',
    order: 27,
  },
  'bath-aqua-shower': {
    title: 'Aqua Arched-Tile Shower',
    caption:
      'Coastal blue patterned tiles and rainfall shower enclosure crafted for a refreshing rinse.',
    category: 'Bathrooms',
    order: 28,
  },
};

function getBaseName(filePath: string): string {
  const file = filePath.split('/').pop() ?? filePath;
  return file.replace(/\.[^.]+$/, '');
}

function toTitleCase(slug: string): string {
  return slug
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase())
    .trim();
}

function inferCategory(name: string): Exclude<GalleryCategory, 'All'> {
  const lower = name.toLowerCase();
  if (/(bath|tub|shower|vanity)/.test(lower)) {
    return 'Bathrooms';
  }
  if (/(room|bed|suite|wardrobe)/.test(lower)) {
    return 'Rooms';
  }
  if (/(pool|garden|deck|outdoor|patio|terrace|gazebo|cabana|lawn|entrance|hero)/.test(lower)) {
    return 'Pool & Outdoors';
  }
  return 'Interiors';
}

const imageModules = import.meta.glob<{ default: string }>(
  '../assets/images/*.{png,jpg,jpeg,webp,avif,PNG,JPG,JPEG,WEBP,AVIF}',
  { eager: true }
);

const allPhotos: VillaPhoto[] = Object.entries(imageModules)
  .map(([path, mod], index) => {
    const filename = path.split('/').pop() ?? path;
    const baseName = getBaseName(path);
    const meta = CURATED_METADATA[baseName];

    return {
      id: baseName,
      src: mod.default,
      filename,
      title: meta?.title ?? toTitleCase(baseName),
      caption: meta?.caption ?? 'A tranquil corner inside YasVilla, designed for unhurried living.',
      category: meta?.category ?? inferCategory(baseName),
      featured: meta?.featured,
      order: meta?.order ?? 100 + index,
    };
  })
  .sort((a, b) => a.order - b.order);

export const VILLA_PHOTOS: VillaPhoto[] = allPhotos;

export const HERO_PHOTO: VillaPhoto | undefined =
  allPhotos.find((p) => p.featured === 'hero') ??
  allPhotos.find((p) => /hero|wide|pool/i.test(p.id)) ??
  allPhotos[0];

export const STORY_PHOTO: VillaPhoto | undefined =
  allPhotos.find((p) => p.featured === 'story') ??
  allPhotos.find((p) => /story|entrance|arch|detail/i.test(p.id)) ??
  allPhotos[1] ??
  allPhotos[0];

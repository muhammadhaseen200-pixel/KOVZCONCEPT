export const BRAND_MAIN = 'KOVZ';
export const BRAND_TAG = '(CONCEPT)';
export const BRAND_FULL = 'KOVZ (CONCEPT)';

export const HERO_VIDEO_SRC =
  '/assets/aistudio/snapgram.io_download-file-q8joo9vg_cd018b0f.mp4';

export interface CreationItem {
  id: string;
  title: string | null;
  category: 'Beverages' | 'Sweets & Bakery' | 'Menu Board';
  subtitle: string;
  description: string;
  notes?: string;
  image: string;
  aspectClass: string;
  alt: string;
  featured?: boolean;
}

export const CREATIONS: CreationItem[] = [
  {
    id: 'cold-brew',
    title: 'Cold Brew',
    category: 'Beverages',
    subtitle: 'Signature · Drink of the Month',
    description:
      'Slow-steeped for over a day for a remarkably smooth, balanced cup without harsh bitterness—layered with bright mango and passionfruit notes and finished over ice with a dried blood orange slice.',
    notes: 'Mango & passionfruit aromatics · Dried blood orange',
    image: '/assets/aistudio/k2_4fed00d2.PNG',
    aspectClass: 'aspect-[611/756]',
    alt: 'Cold Brew signature beverage served in a matte dark KOVZ (CONCEPT) cup over ice with a dried blood orange slice',
    featured: true,
  },
  {
    id: 'hot-chocolate',
    title: 'Hot Chocolate',
    category: 'Beverages',
    subtitle: 'Winter Season Edition',
    description:
      'Served warm in the matte charcoal cup—crowned with a generous swirl of whipped cream, toasted-white mini marshmallows, and a fine dusting of cocoa.',
    notes: 'Whipped cream · Mini marshmallows · Cocoa dust',
    image: '/assets/aistudio/k1_b2a94c4f.PNG',
    aspectClass: 'aspect-[581/766]',
    alt: 'Hands holding a warm charcoal cup of Hot Chocolate topped with whipped cream and mini marshmallows',
    featured: true,
  },
  {
    id: 'kinder-brownies-cookies',
    title: 'Kinder and Brownies Cookies',
    category: 'Sweets & Bakery',
    subtitle: 'House Baked',
    description:
      'Thick, soft-centered cookies baked to golden and dark-cocoa perfection—alternating tender Kinder-studded dough with rich brownie cookies on house parchment.',
    notes: 'Served warm on ceramic · Four-piece presentation',
    image: '/assets/aistudio/k4_b419657b.PNG',
    aspectClass: 'aspect-[431/575]',
    alt: 'Four Kinder and Brownies Cookies arranged on a white ceramic plate lined with branded parchment in warm sunlight',
    featured: true,
  },
  {
    id: 'strawberry-white-chocolate',
    title: 'Strawberry White Chocolate',
    category: 'Sweets & Bakery',
    subtitle: 'Layered Cake',
    description:
      'Delicate sponge layered with whipped cream and crimson berry preserve, finished with fresh sliced strawberries and presented on a deep olive ceramic tray.',
    notes: 'Fresh strawberries · Layered cream & sponge',
    image: '/assets/aistudio/k3_9083fa38.PNG',
    aspectClass: 'aspect-square',
    alt: 'Slice of Strawberry White Chocolate layered cake topped with fresh sliced strawberries on a dark green ceramic tray',
    featured: true,
  },
  {
    id: 'table-pairing-study',
    title: null,
    category: 'Sweets & Bakery',
    subtitle: 'From the Café Floor',
    description:
      'Captured inside the café space: a dark layered chocolate pastry served alongside chilled citrus-topped coffee against the emerald tiled wall.',
    notes: 'Visual plate study · Café interior',
    image: '/assets/stills/still_choco_cake.jpg',
    aspectClass: 'aspect-[9/16]',
    alt: 'Dark layered chocolate cake on a deep green tray paired with an iced coffee topped with dried citrus against green tiles',
  },
  {
    id: 'house-menu-board',
    title: 'House Menu Board',
    category: 'Menu Board',
    subtitle: 'Hot · Iced · Filter · Matcha · Non-Coffee · Food & Sweets',
    description:
      'The café’s actual bilingual menu board featuring Hot and Iced espresso classics, V60 Filter pours from Ethiopia and Colombia, Matcha selections, Non-Coffee infusions, and Food & Sweets.',
    notes: 'Photographed café menu · Click to inspect full board',
    image: '/assets/aistudio/k5_f29a12ca.PNG',
    aspectClass: 'aspect-[435/628]',
    alt: 'Photographed bilingual café menu board listing Hot, Iced, Filter, Non-Coffee, Food and Sweets, and Matcha offerings',
  },
];

export interface ExperienceChapter {
  id: string;
  index: string;
  title: string;
  caption: string;
  detail: string;
  image: string;
  alt: string;
}

export const EXPERIENCE_CHAPTERS: ExperienceChapter[] = [
  {
    id: 'lounge',
    index: '01',
    title: 'Architectural Warmth',
    caption: 'Lounge & Lighting',
    detail:
      'Muted terracotta walls meet a coffered matte-dark ceiling, framed by curved floor lamps, recessed architectural wall glow, and woven crimson rugs underfoot.',
    image: '/assets/stills/still_wall_quote.jpg',
    alt: 'Interior café lounge featuring warm terracotta walls, curved floor lamp, recessed wall sconce, and plush seating on woven rugs',
  },
  {
    id: 'bar',
    index: '02',
    title: 'Precision Extraction',
    caption: 'The Espresso Bar',
    detail:
      'A sleek Rancilio espresso machine anchors the counter, paired with digital brew scales and glassware calibrated for balanced daily extractions.',
    image: '/assets/stills/still_espresso.jpg',
    alt: 'Close-up of a black and steel Rancilio espresso machine extracting espresso into a glass cup on a digital scale',
  },
  {
    id: 'seating',
    index: '03',
    title: 'Tactile Seating',
    caption: 'Materials & Comfort',
    detail:
      'Textured olive boucle armchairs, timber-framed sofas, and round walnut tables invite guests to linger over unhurried conversations.',
    image: '/assets/stills/still_chair.jpg',
    alt: 'Olive-toned textured boucle armchair resting on a patterned crimson rug beside a round wooden café table',
  },
  {
    id: 'curation',
    index: '04',
    title: 'Quiet Curation',
    caption: 'Objects & Literature',
    detail:
      'Warm walnut shelving holds thoughtfully chosen volumes, sculptural greenery, and small personal touches that lend the room a lived-in calm.',
    image: '/assets/stills/still_plaque.jpg',
    alt: 'Walnut wood café bookshelf holding curated hardcover books, indoor botanicals, and minimalist decor pieces',
  },
  {
    id: 'facade',
    index: '05',
    title: 'Evening Presence',
    caption: 'Storefront After Dusk',
    detail:
      'As evening settles, the illuminated Arabic wordmark glows softly above tall glass doors, revealing the emerald-tiled bar and warm interior light within.',
    image: '/assets/stills/still_night_facade.jpg',
    alt: 'Nighttime exterior view of the café storefront showing the glowing Arabic sign and warm interior lighting through tall glass windows',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Creations' | 'Interiors' | 'Atmosphere';
  image: string;
  aspectClass: string;
  alt: string;
  sourceLabel: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-cold-brew',
    title: 'Cold Brew — Signature',
    category: 'Creations',
    image: '/assets/aistudio/k2_4fed00d2.PNG',
    aspectClass: 'aspect-[611/756]',
    alt: 'Cold Brew signature beverage with dried blood orange slice',
    sourceLabel: 'Editorial Campaign',
  },
  {
    id: 'g-lounge',
    title: 'Terracotta Lounge & Lamp Glow',
    category: 'Interiors',
    image: '/assets/stills/still_wall_quote.jpg',
    aspectClass: 'aspect-[9/16]',
    alt: 'Interior seating area with curved floor lamp and warm terracotta wall',
    sourceLabel: 'Café Footage Still',
  },
  {
    id: 'g-strawberry-cake',
    title: 'Strawberry White Chocolate',
    category: 'Creations',
    image: '/assets/aistudio/k3_9083fa38.PNG',
    aspectClass: 'aspect-square',
    alt: 'Strawberry White Chocolate layered cake on olive ceramic tray',
    sourceLabel: 'Product Photography',
  },
  {
    id: 'g-espresso',
    title: 'Rancilio Extraction',
    category: 'Atmosphere',
    image: '/assets/stills/still_espresso.jpg',
    aspectClass: 'aspect-[9/16]',
    alt: 'Espresso extraction on the Rancilio bar machine',
    sourceLabel: 'Café Footage Still',
  },
  {
    id: 'g-cookies',
    title: 'Kinder and Brownies Cookies',
    category: 'Creations',
    image: '/assets/aistudio/k4_b419657b.PNG',
    aspectClass: 'aspect-[431/575]',
    alt: 'Kinder and Brownies Cookies in warm natural sunlight',
    sourceLabel: 'Product Photography',
  },
  {
    id: 'g-night-facade',
    title: 'After-Dusk Storefront',
    category: 'Interiors',
    image: '/assets/stills/still_night_facade.jpg',
    aspectClass: 'aspect-[9/16]',
    alt: 'Illuminated café facade at night',
    sourceLabel: 'Café Footage Still',
  },
  {
    id: 'g-hot-chocolate',
    title: 'Hot Chocolate — Winter Season',
    category: 'Creations',
    image: '/assets/aistudio/k1_b2a94c4f.PNG',
    aspectClass: 'aspect-[581/766]',
    alt: 'Hot Chocolate with whipped cream and marshmallows',
    sourceLabel: 'Seasonal Campaign',
  },
  {
    id: 'g-barista-tray',
    title: 'Table Service in Olive',
    category: 'Atmosphere',
    image: '/assets/stills/still_bookshelf.jpg',
    aspectClass: 'aspect-[9/16]',
    alt: 'Barista in embroidered olive shirt carrying wooden serving tray',
    sourceLabel: 'Café Footage Still',
  },
  {
    id: 'g-cake-brew',
    title: 'Afternoon Table Pairing',
    category: 'Atmosphere',
    image: '/assets/stills/still_cake_brew.jpg',
    aspectClass: 'aspect-[9/16]',
    alt: 'Strawberry cake and iced coffee on warm walnut table',
    sourceLabel: 'Café Footage Still',
  },
  {
    id: 'g-chair',
    title: 'Boucle & Woven Rug',
    category: 'Interiors',
    image: '/assets/stills/still_chair.jpg',
    aspectClass: 'aspect-[9/16]',
    alt: 'Olive boucle armchair on patterned rug',
    sourceLabel: 'Café Footage Still',
  },
  {
    id: 'g-cookie-table',
    title: 'Sunlit Wooden Table',
    category: 'Atmosphere',
    image: '/assets/stills/still_cookie_table.jpg',
    aspectClass: 'aspect-[9/16]',
    alt: 'Cookies and iced coffee on wooden table beside greenery',
    sourceLabel: 'Café Footage Still',
  },
  {
    id: 'g-bookshelf',
    title: 'Walnut Library Shelf',
    category: 'Interiors',
    image: '/assets/stills/still_plaque.jpg',
    aspectClass: 'aspect-[9/16]',
    alt: 'Curated walnut bookshelf inside the café',
    sourceLabel: 'Café Footage Still',
  },
];

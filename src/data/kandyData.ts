export interface HeroScene {
  id: string;
  title: string;
  caption: string;
  videoUrl: string;
  fallbackImage: string;
  elevation: string;
}

export interface VideoChapter {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  location: string;
  duration: string;
  description: string;
  videoUrl: string;
  posterImage: string;
  ambienceType: 'cinematic' | 'nature' | 'birds' | 'video';
}

export interface DestinationItem {
  id: string;
  name: string;
  subtitle: string;
  location: string;
  coordinates: string;
  bestTime: string;
  era: string;
  description: string;
  highlights: string[];
  image: string;
  fallbackImage: string;
}

export interface CultureItem {
  id: string;
  title: string;
  category: string;
  era: string;
  summary: string;
  details: string;
  image: string;
  fallbackImage: string;
  videoUrl?: string;
}

export type GalleryCategory =
  | 'All'
  | 'Sacred Heritage'
  | 'Nature & Highlands'
  | 'Festivals & Dance'
  | 'Architecture';

export interface GalleryPhoto {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  location: string;
  caption: string;
  credit: string;
  cameraMeta: string;
  aspect: 'landscape' | 'portrait' | 'wide';
  image: string;
  fallbackImage: string;
}

export const GENERATED_IMAGES = {
  sunriseAerial: '/src/assets/images/kandy_sunrise_aerial_1796747735731.jpg',
  sacredTooth: '/src/assets/images/temple_sacred_tooth_1796747736837.jpg',
  esalaPerahera: '/src/assets/images/kandy_esala_perahera_1796747737339.jpg',
  peradeniya: '/src/assets/images/peradeniya_gardens_1796747737532.jpg',
  hanthanaAmbuluwawa: '/src/assets/images/hanthana_ambuluwawa_mist_1796747738546.jpg',
  embekkaHeritage: '/src/assets/images/embekka_kandyan_heritage_1796747738813.jpg',
} as const;

export const LOCAL_WIKIMEDIA_IMAGES = {
  kandyLake: '/images/kandy/kandy-lake.jpg',
  bahirawakanda: '/images/kandy/bahirawakanda.jpg',
  udawattakele: '/images/kandy/udawattakele.jpg',
  gadaladeniya: '/images/kandy/gadaladeniya.jpg',
  lankatilaka: '/images/kandy/lankatilaka.jpg',
  kandyanDance: '/images/kandy/kandyan-dance.jpg',
} as const;

export const AUDIO_TRACKS = {
  cinematic: 'https://assets.mixkit.co/music/184/184.mp3',
  secondaryScore: 'https://assets.mixkit.co/music/614/614.mp3',
  waterfall: 'https://assets.mixkit.co/active_storage/sfx/2513/2513-preview.mp3',
  birds: 'https://assets.mixkit.co/active_storage/sfx/1210/1210-preview.mp3',
} as const;

export const HERO_SCENES: HeroScene[] = [
  {
    id: 'aerial-kandy',
    title: 'Aerial View of Kandy City',
    caption: 'Soaring above the emerald bowl of the last Sinhalese kingdom.',
    videoUrl: 'https://assets.mixkit.co/videos/49323/49323-720.mp4',
    fallbackImage: GENERATED_IMAGES.sunriseAerial,
    elevation: '500m ASL',
  },
  {
    id: 'sacred-tooth-hero',
    title: 'Temple of the Sacred Tooth Relic',
    caption: 'Golden eaves and sacred rituals echoing across the royal moat.',
    videoUrl: 'https://assets.mixkit.co/videos/11072/11072-720.mp4',
    fallbackImage: GENERATED_IMAGES.sacredTooth,
    elevation: '7°17′37″N',
  },
  {
    id: 'kandy-lake-hero',
    title: 'Kandy Lake (Kiri Muhuda)',
    caption: 'King Sri Wickrama Rajasinghe’s tranquil Sea of Milk at dawn.',
    videoUrl: 'https://assets.mixkit.co/videos/41546/41546-720.mp4',
    fallbackImage: LOCAL_WIKIMEDIA_IMAGES.kandyLake,
    elevation: '1807 AD',
  },
  {
    id: 'misty-mountains-hero',
    title: 'Misty Hanthana Highlands',
    caption: 'Cloud-draped mountain ridges framing the royal valley.',
    videoUrl: 'https://assets.mixkit.co/videos/25175/25175-720.mp4',
    fallbackImage: GENERATED_IMAGES.hanthanaAmbuluwawa,
    elevation: '1,160m ASL',
  },
  {
    id: 'sunrise-kandy-hero',
    title: 'Sunrise Over Kandy',
    caption: 'First golden light breaking through highland mist and palm canopies.',
    videoUrl: 'https://assets.mixkit.co/videos/1944/1944-720.mp4',
    fallbackImage: GENERATED_IMAGES.sunriseAerial,
    elevation: '06:04 AM',
  },
];

export const VIDEO_CHAPTERS: VideoChapter[] = [
  {
    id: 'vid-temple-tooth',
    number: '01',
    title: 'Temple of the Sacred Tooth Relic',
    subtitle: 'Sri Dalada Maligawa · Sacred Royal Sanctuary',
    location: 'Maligawa Square, Kandy',
    duration: '01:42',
    description:
      'Step inside the heart of Kandyan spirituality where centuries-old Thevava drumming rituals honor the sacred relic beneath a canopy of solid gold.',
    videoUrl: 'https://assets.mixkit.co/videos/20076/20076-720.mp4',
    posterImage: GENERATED_IMAGES.sacredTooth,
    ambienceType: 'cinematic',
  },
  {
    id: 'vid-kandy-lake',
    number: '02',
    title: 'Kandy Lake',
    subtitle: 'Kiri Muhuda · The Sea of Milk',
    location: 'Central Kandy Valley',
    duration: '01:18',
    description:
      'Gliding over mirror-still waters bordered by white Walakulu Bamma wave walls, Royal Summerhouse island, and ancient rain trees.',
    videoUrl: 'https://assets.mixkit.co/videos/30920/30920-720.mp4',
    posterImage: LOCAL_WIKIMEDIA_IMAGES.kandyLake,
    ambienceType: 'nature',
  },
  {
    id: 'vid-bahirawakanda',
    number: '03',
    title: 'Bahirawakanda Buddha Statue',
    subtitle: 'Sri Maha Bodhi Viharaya · Guardian Overlook',
    location: 'Bahirawakanda Hill, Kandy',
    duration: '01:25',
    description:
      'Rising 88 feet above Kandy’s skyline, the serene alabaster statue watches over the city’s red-tiled roofs and rolling emerald peaks.',
    videoUrl: 'https://assets.mixkit.co/videos/46229/46229-720.mp4',
    posterImage: LOCAL_WIKIMEDIA_IMAGES.bahirawakanda,
    ambienceType: 'cinematic',
  },
  {
    id: 'vid-udawattakele',
    number: '04',
    title: 'Udawattakele Forest Reserve',
    subtitle: 'The Forbidden Royal Forest Sanctuary',
    location: 'North Ridge of Dalada Maligawa',
    duration: '01:36',
    description:
      'Wander beneath towering lianas, endemic birdsong, and misty woodland trails once reserved exclusively for the Kandyan royal court.',
    videoUrl: 'https://assets.mixkit.co/videos/2179/2179-720.mp4',
    posterImage: LOCAL_WIKIMEDIA_IMAGES.udawattakele,
    ambienceType: 'birds',
  },
  {
    id: 'vid-peradeniya',
    number: '05',
    title: 'Peradeniya Botanical Gardens',
    subtitle: 'Royal Botanic Realm on the Mahaweli River',
    location: 'Peradeniya, 5.5 km West of Kandy',
    duration: '01:50',
    description:
      'Walk through cathedral-tall Royal Palm avenues, giant bamboo groves, and more than 4,000 tropical botanical species.',
    videoUrl: 'https://assets.mixkit.co/videos/47660/47660-720.mp4',
    posterImage: GENERATED_IMAGES.peradeniya,
    ambienceType: 'nature',
  },
  {
    id: 'vid-esala-perahera',
    number: '06',
    title: 'Kandy Esala Perahera',
    subtitle: 'The Grand Festival of the Sacred Tooth',
    location: 'Historic Streets of Kandy',
    duration: '02:05',
    description:
      'Witness Sri Lanka’s most magnificent nocturnal pageant: majestic tuskers draped in illuminated silk, whip-crackers, fire dancers, and Kandyan drummers.',
    videoUrl: 'https://assets.mixkit.co/videos/10998/10998-720.mp4',
    posterImage: GENERATED_IMAGES.esalaPerahera,
    ambienceType: 'cinematic',
  },
  {
    id: 'vid-hanthana',
    number: '07',
    title: 'Hanthana Mountain Range',
    subtitle: 'Seven Peaks of Mist & Ceylon Tea',
    location: 'Southern Skyline of Kandy',
    duration: '01:44',
    description:
      'Golden dawn sweeps across velvet tea terraces and dramatic seven-peak ridges rising into the morning cloud ceiling.',
    videoUrl: 'https://assets.mixkit.co/videos/49323/49323-720.mp4',
    posterImage: GENERATED_IMAGES.hanthanaAmbuluwawa,
    ambienceType: 'nature',
  },
  {
    id: 'vid-kandyan-culture',
    number: '08',
    title: 'Traditional Kandyan Culture',
    subtitle: 'Ves Dance, Hewisi Drums & Royal Craft',
    location: 'Kandyan Cultural Halls & Heritage Guilds',
    duration: '01:32',
    description:
      'Experience the athletic grace of Ves performers, silver chest ornaments, rhythmic Geta Bera drumming, and centuries-old living artistry.',
    videoUrl: 'https://assets.mixkit.co/videos/50787/50787-720.mp4',
    posterImage: LOCAL_WIKIMEDIA_IMAGES.kandyanDance,
    ambienceType: 'cinematic',
  },
];

export const DESTINATIONS: DestinationItem[] = [
  {
    id: 'dest-sacred-tooth',
    name: 'Temple of the Sacred Tooth Relic',
    subtitle: 'Sri Dalada Maligawa · UNESCO World Heritage',
    location: 'Sri Dalada Veediya, Kandy Central',
    coordinates: '7.2936° N, 80.6413° E',
    bestTime: '05:30 AM & 06:30 PM Thevava Offerings',
    era: '1595 AD · Kingdom of Kandy',
    description:
      'The spiritual crown of Sri Lanka housing the sacred tooth relic of the Buddha inside an exquisite Kandyan palace-temple complex with the iconic octagonal Pattirippuwa.',
    highlights: [
      'Golden-canopied inner sanctum and seven-casket shrine',
      'Hand-painted murals & carved ivory royal thresholds',
      'Dawn and twilight Hewisi ceremonial drumming rituals',
    ],
    image: GENERATED_IMAGES.sacredTooth,
    fallbackImage: GENERATED_IMAGES.sunriseAerial,
  },
  {
    id: 'dest-kandy-lake',
    name: 'Kandy Lake',
    subtitle: 'Kiri Muhuda · Built by King Sri Wickrama Rajasinghe',
    location: 'Heart of Kandy City',
    coordinates: '7.2912° N, 80.6409° E',
    bestTime: 'Sunrise (06:00 AM) or Sunset Promenade',
    era: '1807 AD · Last Royal Era',
    description:
      'An artificial royal lake framed by the scalloped cloud wall (Walakulu Bamma), ancient trees, and the historic Diyathilaka Mandapaya island pavilion.',
    highlights: [
      '3.4 km shaded lakeside heritage walkway',
      'Reflections of the Temple of the Tooth at twilight',
      'Rich waterbird sanctuary including pelicans and egrets',
    ],
    image: LOCAL_WIKIMEDIA_IMAGES.kandyLake,
    fallbackImage: GENERATED_IMAGES.sunriseAerial,
  },
  {
    id: 'dest-bahirawakanda',
    name: 'Bahirawakanda Buddha Statue',
    subtitle: 'Sri Maha Bodhi Viharaya · Panoramic Sanctuary',
    location: 'Bahirawakanda Hill, 2 km from City Center',
    coordinates: '7.2911° N, 80.6291° E',
    bestTime: '05:00 PM – 06:30 PM Golden Hour',
    era: '1972 – 1993 · Modern Sacred Monument',
    description:
      'Perched high atop Devil’s Hill, this monumental 26.8-meter seated Buddha statue offers a 360-degree amphitheater panorama of Kandy lake, temples, and distant peaks.',
    highlights: [
      'Elevated viewing gallery behind the statue halo',
      'Sweeping vista of Kandy valley & Bogambara',
      'Quiet evening chanting under highland breezes',
    ],
    image: LOCAL_WIKIMEDIA_IMAGES.bahirawakanda,
    fallbackImage: GENERATED_IMAGES.sunriseAerial,
  },
  {
    id: 'dest-peradeniya',
    name: 'Peradeniya Botanical Gardens',
    subtitle: 'Royal Botanic Gardens · 147 Acres of Living Wonder',
    location: 'Peradeniya, Mahaweli River Loop',
    coordinates: '7.2699° N, 80.5966° E',
    bestTime: '07:30 AM – 10:30 AM Morning Mist',
    era: '1371 AD Royal Pleasure Garden · 1821 Botanic Reserve',
    description:
      'Once the royal garden of Kandyan monarchs, bordered on three sides by the Mahaweli River and famed for its soaring Royal Palm Avenue, Giant Javan Fig tree, and Orchid House.',
    highlights: [
      'Over 4,000 species of tropical flora and medicinal spices',
      'Historic suspension footbridge across the Mahaweli',
      'Century-old Double Coconut (Coco de Mer) palms',
    ],
    image: GENERATED_IMAGES.peradeniya,
    fallbackImage: LOCAL_WIKIMEDIA_IMAGES.kandyLake,
  },
  {
    id: 'dest-udawattakele',
    name: 'Udawattakele Forest Reserve',
    subtitle: 'Royal Sanctuary Canopy Above the Palace',
    location: 'Hillside North of Temple of the Tooth',
    coordinates: '7.2989° N, 80.6426° E',
    bestTime: '06:30 AM – 09:30 AM Birdsong Walk',
    era: '14th Century Royal Forbidden Forest',
    description:
      'A 104-hectare primeval rainforest rising directly behind the royal palace, sheltering giant woody lianas, forest hermitage caves, and more than 80 bird species.',
    highlights: [
      'Senanayake Cave & Kodimale peak overlook',
      'Endemic Ceylon hanging parrots and barking deer',
      'Ancient giant Pus-wel (Entada pusaetha) vines',
    ],
    image: LOCAL_WIKIMEDIA_IMAGES.udawattakele,
    fallbackImage: GENERATED_IMAGES.peradeniya,
  },
  {
    id: 'dest-hanthana',
    name: 'Hanthana Mountain Range',
    subtitle: 'Seven Peaks of Emerald Tea & Highland Trails',
    location: 'Southwest of Kandy City',
    coordinates: '7.2556° N, 80.6258° E',
    bestTime: '05:45 AM Dawn Trek',
    era: 'Protected Highland Ridge · 1,160m Summit',
    description:
      'A dramatic seven-peaked mountain spine cradling Kandy from the south, weaving through historic Ceylon tea estates, misty grasslands, and panoramic ridgeline trails.',
    highlights: [
      'Uura Kanda peak with views across central highlands',
      'Ceylon Tea Museum at nearby Hantane Estate',
      'Cool cloud-forest biodiversity and crisp mountain air',
    ],
    image: GENERATED_IMAGES.hanthanaAmbuluwawa,
    fallbackImage: GENERATED_IMAGES.sunriseAerial,
  },
  {
    id: 'dest-ambuluwawa',
    name: 'Ambuluwawa Tower',
    subtitle: 'Spiral Sanctuary Above the Clouds',
    location: 'Gampola · 25 km South of Kandy',
    coordinates: '7.1631° N, 80.5469° E',
    bestTime: '07:00 AM – 09:00 AM Above the Cloud Layer',
    era: '2009 · Multi-Religious Biodiversity Complex',
    description:
      'An iconic 48-meter spiraling white conical tower crowning a solitary 1,087m peak, symbolizing harmony across Buddhism, Hinduism, Islam, and Christianity amidst sweeping mists.',
    highlights: [
      'Thrilling exterior spiral staircase to the sky spire',
      'Views reaching Adam’s Peak and Knuckles Range',
      'Biodiversity park with rare highland medicinal flora',
    ],
    image: GENERATED_IMAGES.hanthanaAmbuluwawa,
    fallbackImage: GENERATED_IMAGES.sunriseAerial,
  },
  {
    id: 'dest-gadaladeniya',
    name: 'Gadaladeniya Temple',
    subtitle: '14th-Century Gampola Era Stone Sanctuary',
    location: 'Pilimatalawa, 12 km West of Kandy',
    coordinates: '7.2512° N, 80.5536° E',
    bestTime: '08:00 AM – 11:00 AM',
    era: '1344 AD · King Bhuvanekabahu IV',
    description:
      'Built upon a flat granite outcrop by South Indian master architect Ganesvarachari, fusing Dravidian stone craftsmanship with Sinhalese Buddhist temple traditions.',
    highlights: [
      'Monolithic sculpted stone pillars and makara torana arch',
      'Seated golden Buddha & serene hillside courtyard',
      'Part of Kandy’s sacred Three-Temple Loop',
    ],
    image: LOCAL_WIKIMEDIA_IMAGES.gadaladeniya,
    fallbackImage: GENERATED_IMAGES.embekkaHeritage,
  },
  {
    id: 'dest-lankatilaka',
    name: 'Lankatilaka Temple',
    subtitle: 'Jewel of Lanka · Panhalgala Rock Crest',
    location: 'Hiyarapitiya, Udunuwara near Kandy',
    coordinates: '7.2356° N, 80.5642° E',
    bestTime: '04:00 PM – 06:00 PM Soft Sun',
    era: '1344 AD · Built by Minister Senadhilankara',
    description:
      'Crowning the steep granite summit of Panhalgala rock, Lankatilaka commands endless emerald paddy terraces with whitewashed tiered walls and ancient Kandyan murals.',
    highlights: [
      'Rock-carved Sinhala and Tamil royal inscriptions',
      'Multi-faith inner ambulatory blending Buddhist & Hindu shrines',
      '14th-century architectural masterpiece of the Gampola Kingdom',
    ],
    image: LOCAL_WIKIMEDIA_IMAGES.lankatilaka,
    fallbackImage: GENERATED_IMAGES.embekkaHeritage,
  },
  {
    id: 'dest-embekka',
    name: 'Embekka Devalaya',
    subtitle: 'Masterpiece of Kandyan Wood Carving',
    location: 'Embekka, Daulagala, Kandy District',
    coordinates: '7.2165° N, 80.5678° E',
    bestTime: '09:00 AM – 04:00 PM',
    era: '1370 AD · King Vikramabahu III',
    description:
      'Celebrated worldwide for its Drummer’s Hall (Hewisi Mandapaya), where 32 ironwood pillars bear over 500 unique carvings of mythical swans, wrestlers, dancers, and lotus rosettes.',
    highlights: [
      '128 intricate peg-joined roof rafters meeting at one madol kurupawa pin',
      'UNESCO-recognized pinnacle of Kandyan woodcraft',
      'Dedicated to Kataragama Deviyo in tranquil village surroundings',
    ],
    image: GENERATED_IMAGES.embekkaHeritage,
    fallbackImage: LOCAL_WIKIMEDIA_IMAGES.gadaladeniya,
  },
];

export const CULTURE_HERITAGE: CultureItem[] = [
  {
    id: 'cul-dance',
    title: 'Kandyan Dance (Udarata Natum)',
    category: 'Performing Arts',
    era: 'Royal Court Lineage · 16th Century',
    summary: 'Born in the Kohomba Kankariya ritual, Kandyan dance fuses explosive acrobatics with sacred storytelling.',
    details:
      'Accompanied by the thunderous Geta Bera double-headed drum and bronze Thalampata cymbals, performers execute rhythmic leaps inspired by eagles, cobras, and royal elephants.',
    image: LOCAL_WIKIMEDIA_IMAGES.kandyanDance,
    fallbackImage: GENERATED_IMAGES.esalaPerahera,
    videoUrl: 'https://assets.mixkit.co/videos/50787/50787-720.mp4',
  },
  {
    id: 'cul-costumes',
    title: 'Ves Regalia & Royal Costumes',
    category: 'Sacred Attire',
    era: 'Consecrated Craft · 64 Ornaments',
    summary: 'The shimmering silver Ves headdress and beaded breastplate represent decades of disciplined apprenticeship.',
    details:
      'Worn only after the sacred Ves Bandima initiation ceremony, the full costume features hammered silver headgear, pearl-knotted net vests, brass ankle bells (Silambu), and billowing white Uludaya drapes.',
    image: GENERATED_IMAGES.esalaPerahera,
    fallbackImage: LOCAL_WIKIMEDIA_IMAGES.kandyanDance,
  },
  {
    id: 'cul-perahera',
    title: 'Kandy Esala Perahera',
    category: 'Living Pageantry',
    era: 'Annual July / August Procession',
    summary: 'Ten moonlit nights of torchlight, caparisoned tuskers, whip-crackers, and four Devalaya processions.',
    details:
      'Beginning with the planting of the sacred Kap tree, the Esala Perahera honors the Sacred Tooth Relic and the four guardian deities Natha, Vishnu, Kataragama, and Pattini.',
    image: GENERATED_IMAGES.esalaPerahera,
    fallbackImage: GENERATED_IMAGES.sacredTooth,
    videoUrl: 'https://assets.mixkit.co/videos/10998/10998-720.mp4',
  },
  {
    id: 'cul-architecture',
    title: 'Ancient Kandyan Architecture',
    category: 'Built Heritage',
    era: '14th – 18th Century Royal Engineering',
    summary: 'Double-pitched terracotta roofs, octagonal pavilions, and joinery crafted without a single iron nail.',
    details:
      'From the Pattirippuwa octagon of Sri Dalada Maligawa to the carved ironwood pillars of Embekka Devalaya, Kandyan builders harmonized monsoon ventilation with sacred geometry.',
    image: GENERATED_IMAGES.embekkaHeritage,
    fallbackImage: LOCAL_WIKIMEDIA_IMAGES.lankatilaka,
  },
  {
    id: 'cul-art',
    title: 'Traditional Sri Lankan Art & Craft',
    category: 'Guild Artisanship',
    era: 'Pattal Hatara · Royal Four Guilds',
    summary: 'Muralists, brass founders, lacquer artists, and silver filigree masters preserve royal atelier traditions.',
    details:
      'Using mineral earth pigments and wild resins (Laksha), Kandyan artisans decorate temple ceilings with Jataka tales, ceremonial silver Sesatha fans, and intricate Dumbara woven textiles.',
    image: LOCAL_WIKIMEDIA_IMAGES.gadaladeniya,
    fallbackImage: GENERATED_IMAGES.embekkaHeritage,
  },
  {
    id: 'cul-heritage',
    title: 'Historical Heritage of Senkadagalapura',
    category: 'Last Sovereign Kingdom',
    era: '1469 – 1815 AD',
    summary: 'Sheltered by mountains and the Mahaweli River, Kandy stood resilient as Sri Lanka’s final independent monarchy.',
    details:
      'For over three centuries, Kandy defended island sovereignty against European colonial fleets before signing the Kandyan Convention of 1815 inside the historic Audience Hall (Magul Maduwa).',
    image: GENERATED_IMAGES.sacredTooth,
    fallbackImage: GENERATED_IMAGES.sunriseAerial,
  },
];

export const GALLERY_ITEMS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    title: 'Dawn Over Senkadagalapura',
    category: 'Nature & Highlands',
    location: 'Kandy Valley Overlook',
    caption: 'Morning mist lifting off Kandy Lake and the golden roof of Sri Dalada Maligawa.',
    credit: 'Kandy Heritage Collection',
    cameraMeta: '24mm · f/8 · 1/250s · ISO 100',
    aspect: 'wide',
    image: GENERATED_IMAGES.sunriseAerial,
    fallbackImage: LOCAL_WIKIMEDIA_IMAGES.kandyLake,
  },
  {
    id: 'gal-2',
    title: 'Twilight at the Sacred Moat',
    category: 'Sacred Heritage',
    location: 'Temple of the Sacred Tooth Relic',
    caption: 'Hundreds of brass oil lamps shimmering beside the octagonal Pattirippuwa.',
    credit: 'Kandy Heritage Collection',
    cameraMeta: '35mm · f/4 · 1/60s · ISO 400',
    aspect: 'landscape',
    image: GENERATED_IMAGES.sacredTooth,
    fallbackImage: GENERATED_IMAGES.sunriseAerial,
  },
  {
    id: 'gal-3',
    title: 'Royal Sea of Milk',
    category: 'Nature & Highlands',
    location: 'Kandy Lake Promenade',
    caption: 'Calm midday reflections framing the palace shore and surrounding woodland hills.',
    credit: 'Wikimedia Commons · CC-BY-SA',
    cameraMeta: '50mm · f/7.1 · 1/320s · ISO 125',
    aspect: 'landscape',
    image: LOCAL_WIKIMEDIA_IMAGES.kandyLake,
    fallbackImage: GENERATED_IMAGES.sunriseAerial,
  },
  {
    id: 'gal-4',
    title: 'Torchlight of the Esala Perahera',
    category: 'Festivals & Dance',
    location: 'Dalada Veediya, Kandy',
    caption: 'Ceremonial tuskers and Ves dancers illuminating the historic royal street.',
    credit: 'Kandy Heritage Collection',
    cameraMeta: '35mm · f/2.8 · 1/160s · ISO 1600',
    aspect: 'wide',
    image: GENERATED_IMAGES.esalaPerahera,
    fallbackImage: LOCAL_WIKIMEDIA_IMAGES.kandyanDance,
  },
  {
    id: 'gal-5',
    title: 'The White Guardian of Bahirawakanda',
    category: 'Sacred Heritage',
    location: 'Bahirawakanda Hill',
    caption: 'Monumental 88-foot Buddha statue watching peacefully over Kandy.',
    credit: 'Wikimedia Commons · CC-BY-SA',
    cameraMeta: '70mm · f/5.6 · 1/400s · ISO 100',
    aspect: 'portrait',
    image: LOCAL_WIKIMEDIA_IMAGES.bahirawakanda,
    fallbackImage: GENERATED_IMAGES.sacredTooth,
  },
  {
    id: 'gal-6',
    title: 'Royal Palm Cathedral',
    category: 'Nature & Highlands',
    location: 'Peradeniya Botanical Gardens',
    caption: 'Towering Roystonea regia palms lining the historic garden avenue.',
    credit: 'Kandy Heritage Collection',
    cameraMeta: '28mm · f/6.3 · 1/200s · ISO 160',
    aspect: 'landscape',
    image: GENERATED_IMAGES.peradeniya,
    fallbackImage: LOCAL_WIKIMEDIA_IMAGES.udawattakele,
  },
  {
    id: 'gal-7',
    title: 'Carved Timber of Embekka',
    category: 'Architecture',
    location: 'Embekka Devalaya',
    caption: '14th-century ironwood pillars displaying mythical swans, dancers, and lotus motifs.',
    credit: 'Kandy Heritage Collection',
    cameraMeta: '35mm · f/5 · 1/125s · ISO 250',
    aspect: 'landscape',
    image: GENERATED_IMAGES.embekkaHeritage,
    fallbackImage: LOCAL_WIKIMEDIA_IMAGES.gadaladeniya,
  },
  {
    id: 'gal-8',
    title: 'Ves Performers in Motion',
    category: 'Festivals & Dance',
    location: 'Kandyan Cultural Stage',
    caption: 'Traditional drummers and leaping dancers upholding royal court choreography.',
    credit: 'Wikimedia Commons · CC-BY-SA',
    cameraMeta: '85mm · f/2.8 · 1/500s · ISO 800',
    aspect: 'landscape',
    image: LOCAL_WIKIMEDIA_IMAGES.kandyanDance,
    fallbackImage: GENERATED_IMAGES.esalaPerahera,
  },
  {
    id: 'gal-9',
    title: 'Spire Above the Highland Mist',
    category: 'Nature & Highlands',
    location: 'Ambuluwawa & Hanthana',
    caption: 'Emerald Ceylon tea terraces ascending toward the spiral summit of Ambuluwawa.',
    credit: 'Kandy Heritage Collection',
    cameraMeta: '24mm · f/8 · 1/320s · ISO 100',
    aspect: 'landscape',
    image: GENERATED_IMAGES.hanthanaAmbuluwawa,
    fallbackImage: GENERATED_IMAGES.sunriseAerial,
  },
  {
    id: 'gal-10',
    title: 'Granite Arches of Gadaladeniya',
    category: 'Architecture',
    location: 'Pilimatalawa, Kandy',
    caption: 'Dravidian-influenced stone masonry overlooking the central valleys.',
    credit: 'Wikimedia Commons · CC-BY-SA',
    cameraMeta: '28mm · f/7.1 · 1/250s · ISO 100',
    aspect: 'landscape',
    image: LOCAL_WIKIMEDIA_IMAGES.gadaladeniya,
    fallbackImage: GENERATED_IMAGES.embekkaHeritage,
  },
  {
    id: 'gal-11',
    title: 'Crown of Panhalgala Rock',
    category: 'Architecture',
    location: 'Lankatilaka Vihara',
    caption: 'Whitewashed 14th-century sanctuary rising naturally from solid granite.',
    credit: 'Wikimedia Commons · CC-BY-SA',
    cameraMeta: '40mm · f/8 · 1/400s · ISO 100',
    aspect: 'landscape',
    image: LOCAL_WIKIMEDIA_IMAGES.lankatilaka,
    fallbackImage: GENERATED_IMAGES.embekkaHeritage,
  },
  {
    id: 'gal-12',
    title: 'Sanctuary & Rainforest Ridge',
    category: 'Sacred Heritage',
    location: 'Udawattakele & Dalada Palace',
    caption: 'Lush royal forest canopy sheltering the sacred temple complex below.',
    credit: 'Wikimedia Commons · CC-BY-SA',
    cameraMeta: '55mm · f/6.3 · 1/320s · ISO 160',
    aspect: 'landscape',
    image: LOCAL_WIKIMEDIA_IMAGES.udawattakele,
    fallbackImage: GENERATED_IMAGES.sunriseAerial,
  },
];

export const WHATSAPP_CONFIG = {
  localNumber: '0707380188',
  internationalNumber: '94707380188',
  prefilledMessage:
    'Hello Rusiru Thanuja! I visited your Kandy website and would like to contact you about your website development services.',
} as const;

export const CREATOR_PROFILE = {
  heading: 'WEBSITE CREATED BY',
  tagline: 'Designed and Developed with Passion',
  name: 'Rusiru Thanuja',
  role: 'Creative Web Developer & Digital Experience Architect',
  location: 'Sri Lanka',
  statement:
    'This website was designed and developed by Rusiru Thanuja, bringing the beauty, culture and heritage of Kandy to the digital world.',
  highlights: [
    'Bespoke Luxury Web Architecture',
    'Cinematic Motion & GSAP Choreography',
    'Interactive Soundscapes & Media Systems',
  ],
} as const;

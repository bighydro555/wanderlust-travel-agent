export interface ItineraryItem {
  time: string;
  title: string;
  description: string;
  type: 'flight' | 'hotel' | 'food' | 'activity' | 'transport';
}

export interface DayPlan {
  day: number;
  date: string;
  title: string;
  items: ItineraryItem[];
}

export interface BudgetItem {
  category: string;
  amount: number;
  color: string;
}

export interface GroupMember {
  name: string;
  avatar: string;
  status: 'confirmed' | 'pending' | 'maybe';
}

export interface Trip {
  id: string;
  city: string;
  country: string;
  tagline: string;
  description: string;
  gradient: string;
  heroGradient: string;
  price: number;
  duration: string;
  rating: number;
  reviews: number;
  vibes: string[];
  highlights: string[];
  bestTime: string;
  language: string;
  currency: string;
  timezone: string;
  itinerary: DayPlan[];
  budget: BudgetItem[];
  group: GroupMember[];
  weatherIcon: string;
  avgTemp: string;
}

export interface VibeResult {
  query: string;
  trips: string[];
  aiResponse: string;
}

export const trips: Trip[] = [
  {
    id: 'tokyo',
    city: 'Tokyo',
    country: 'Japan',
    tagline: 'Neon lights & ancient temples',
    description:
      'A mesmerizing blend of ultramodern technology and centuries-old tradition. From the electric buzz of Akihabara to the serene gardens of Meiji Shrine, Tokyo is a city that constantly reinvents itself while honoring its past.',
    gradient: 'from-rose-500 via-pink-500 to-purple-600',
    heroGradient: 'from-rose-600 via-pink-600 to-purple-700',
    price: 2900,
    duration: '5 days',
    rating: 4.9,
    reviews: 2847,
    vibes: ['Culture', 'Food', 'Nightlife', 'Tech'],
    highlights: ['Shibuya Crossing', 'teamLab Borderless', 'Tsukiji Outer Market', 'Senso-ji Temple'],
    bestTime: 'Mar - May, Sep - Nov',
    language: 'Japanese',
    currency: 'JPY (¥)',
    timezone: 'JST (UTC+9)',
    weatherIcon: '🌸',
    avgTemp: '18°C / 64°F',
    itinerary: [
      {
        day: 1,
        date: 'Mar 15',
        title: 'Arrival & Shibuya',
        items: [
          { time: '2:00 PM', title: 'Arrive at Narita Airport', description: 'Take Narita Express to Shibuya (90 min)', type: 'flight' },
          { time: '4:30 PM', title: 'Check in at TRUNK Hotel', description: 'Boutique hotel in Cat Street area', type: 'hotel' },
          { time: '6:00 PM', title: 'Shibuya Crossing & Scramble Square', description: 'Watch the famous crossing from the rooftop observatory', type: 'activity' },
          { time: '8:00 PM', title: 'Dinner at Ichiran Ramen', description: 'Iconic solo-booth tonkotsu ramen experience', type: 'food' },
        ],
      },
      {
        day: 2,
        date: 'Mar 16',
        title: 'Old Tokyo & Digital Art',
        items: [
          { time: '8:00 AM', title: 'Morning at Senso-ji Temple', description: 'Tokyo\'s oldest temple, explore Nakamise-dori street', type: 'activity' },
          { time: '10:30 AM', title: 'Asakusa neighborhood walk', description: 'Traditional craft shops, street food, and riverside views', type: 'activity' },
          { time: '12:30 PM', title: 'Lunch at Sometaro', description: 'DIY okonomiyaki in a 100-year-old house', type: 'food' },
          { time: '2:30 PM', title: 'teamLab Borderless', description: 'Immersive digital art museum — allow 3 hours', type: 'activity' },
          { time: '7:00 PM', title: 'Golden Gai bar hopping', description: 'Tiny bars in Shinjuku\'s legendary alley district', type: 'food' },
        ],
      },
      {
        day: 3,
        date: 'Mar 17',
        title: 'Markets & Harajuku',
        items: [
          { time: '6:00 AM', title: 'Tsukiji Outer Market', description: 'Fresh sushi breakfast, tamagoyaki, and matcha', type: 'food' },
          { time: '9:30 AM', title: 'Meiji Shrine & Yoyogi Park', description: 'Peaceful forest walk to Shinto shrine', type: 'activity' },
          { time: '12:00 PM', title: 'Harajuku & Takeshita Street', description: 'Fashion, crepes, and kawaii culture', type: 'activity' },
          { time: '2:00 PM', title: 'Omotesando designer district', description: 'Architectural gems and flagship stores', type: 'activity' },
          { time: '7:00 PM', title: 'Kaiseki dinner at Narisawa', description: 'Two Michelin-star innovative Japanese cuisine', type: 'food' },
        ],
      },
      {
        day: 4,
        date: 'Mar 18',
        title: 'Day Trip — Mt. Fuji Views',
        items: [
          { time: '7:30 AM', title: 'Shinkansen to Hakone', description: 'Bullet train experience (35 min to Odawara)', type: 'transport' },
          { time: '9:00 AM', title: 'Hakone Open-Air Museum', description: 'Sculpture park with mountain backdrop', type: 'activity' },
          { time: '12:00 PM', title: 'Lake Ashi cruise', description: 'Pirate ship with Mt. Fuji views (weather permitting)', type: 'activity' },
          { time: '2:00 PM', title: 'Owakudani volcanic valley', description: 'Black eggs and sulfur springs', type: 'activity' },
          { time: '4:00 PM', title: 'Onsen at Tenzan Tohji-kyo', description: 'Traditional hot spring bath in the mountains', type: 'activity' },
          { time: '7:00 PM', title: 'Return to Tokyo', description: 'Evening Romancecar back to Shinjuku', type: 'transport' },
        ],
      },
      {
        day: 5,
        date: 'Mar 19',
        title: 'Akihabara & Departure',
        items: [
          { time: '9:00 AM', title: 'Akihabara Electric Town', description: 'Anime, gaming, and electronics paradise', type: 'activity' },
          { time: '11:00 AM', title: 'Ueno Park & museums', description: 'National Museum or just enjoy the cherry blossoms', type: 'activity' },
          { time: '1:00 PM', title: 'Final ramen at Fuunji', description: 'Famous tsukemen (dipping noodles) in Shinjuku', type: 'food' },
          { time: '3:00 PM', title: 'Depart from Narita Airport', description: 'Narita Express from Shinjuku Station', type: 'flight' },
        ],
      },
    ],
    budget: [
      { category: 'Flights', amount: 850, color: '#007AFF' },
      { category: 'Hotels', amount: 1200, color: '#5856D6' },
      { category: 'Food & Drink', amount: 420, color: '#FF9500' },
      { category: 'Activities', amount: 280, color: '#34C759' },
      { category: 'Transport', amount: 150, color: '#FF2D55' },
    ],
    group: [
      { name: 'You', avatar: '👤', status: 'confirmed' },
      { name: 'Alex', avatar: '🧑‍💻', status: 'confirmed' },
      { name: 'Jordan', avatar: '🎨', status: 'confirmed' },
      { name: 'Sam', avatar: '📸', status: 'pending' },
    ],
  },
  {
    id: 'amalfi',
    city: 'Amalfi Coast',
    country: 'Italy',
    tagline: 'Cliffside villages & Mediterranean bliss',
    description:
      'Dramatic cliffs plunging into turquoise waters, pastel villages clinging to hillsides, and some of the best food on Earth. The Amalfi Coast is where la dolce vita comes alive.',
    gradient: 'from-cyan-400 via-blue-500 to-indigo-600',
    heroGradient: 'from-cyan-500 via-blue-600 to-indigo-700',
    price: 3400,
    duration: '6 days',
    rating: 4.8,
    reviews: 1923,
    vibes: ['Romance', 'Food', 'Beach', 'History'],
    highlights: ['Positano sunset', 'Path of the Gods hike', 'Ravello gardens', 'Limoncello tasting'],
    bestTime: 'May - Jun, Sep - Oct',
    language: 'Italian',
    currency: 'EUR (€)',
    timezone: 'CET (UTC+1)',
    weatherIcon: '☀️',
    avgTemp: '24°C / 75°F',
    itinerary: [
      {
        day: 1, date: 'Jun 8', title: 'Arrive in Naples & Transfer',
        items: [
          { time: '11:00 AM', title: 'Land at Naples Airport', description: 'Private transfer along the stunning coastal road', type: 'flight' },
          { time: '2:00 PM', title: 'Check in at Hotel Le Sirenuse', description: 'Iconic Positano hotel with sea views', type: 'hotel' },
          { time: '4:00 PM', title: 'Explore Positano', description: 'Wander colorful streets down to the beach', type: 'activity' },
          { time: '8:00 PM', title: 'Dinner at La Sponda', description: 'Candlelit dining with 400 candles', type: 'food' },
        ],
      },
      {
        day: 2, date: 'Jun 9', title: 'Path of the Gods',
        items: [
          { time: '7:00 AM', title: 'Breakfast on the terrace', description: 'Fresh pastries with a sea view', type: 'food' },
          { time: '8:30 AM', title: 'Hike Sentiero degli Dei', description: 'Legendary 7.8 km trail with cliffside panoramas', type: 'activity' },
          { time: '1:00 PM', title: 'Seafood lunch in Nocelle', description: 'Fresh catch at a family trattoria', type: 'food' },
          { time: '4:00 PM', title: 'Beach time at Fornillo', description: 'Positano\'s quieter, locals-favorite beach', type: 'activity' },
        ],
      },
      {
        day: 3, date: 'Jun 10', title: 'Amalfi & Ravello',
        items: [
          { time: '9:00 AM', title: 'Ferry to Amalfi town', description: 'Scenic 25-min boat ride along the coast', type: 'transport' },
          { time: '10:00 AM', title: 'Amalfi Cathedral & Paper Museum', description: 'Arab-Norman architecture and ancient papermaking', type: 'activity' },
          { time: '12:30 PM', title: 'Lunch at Trattoria da Gemma', description: 'Local classic since 1872', type: 'food' },
          { time: '3:00 PM', title: 'Ravello: Villa Rufolo & Villa Cimbrone', description: 'Gardens with infinity terrace views', type: 'activity' },
        ],
      },
      {
        day: 4, date: 'Jun 11', title: 'Capri Day Trip',
        items: [
          { time: '8:00 AM', title: 'Hydrofoil to Capri', description: '45 minutes across the Bay of Naples', type: 'transport' },
          { time: '10:00 AM', title: 'Blue Grotto boat tour', description: 'Otherworldly glowing blue sea cave', type: 'activity' },
          { time: '12:30 PM', title: 'Lunch at Il Riccio', description: 'Beach club restaurant, Michelin-starred', type: 'food' },
          { time: '3:00 PM', title: 'Chairlift to Monte Solaro', description: 'Highest point of Capri, 360° views', type: 'activity' },
        ],
      },
      {
        day: 5, date: 'Jun 12', title: 'Cooking & Limoncello',
        items: [
          { time: '9:00 AM', title: 'Lemon grove cooking class', description: 'Learn to make fresh pasta and lemon desserts', type: 'activity' },
          { time: '1:00 PM', title: 'Enjoy your creations for lunch', description: 'Eat what you made with local wine', type: 'food' },
          { time: '4:00 PM', title: 'Limoncello distillery tour', description: 'See how the famous liqueur is made', type: 'activity' },
          { time: '7:00 PM', title: 'Farewell dinner at Da Vincenzo', description: 'Family-run gem with homemade everything', type: 'food' },
        ],
      },
      {
        day: 6, date: 'Jun 13', title: 'Departure',
        items: [
          { time: '8:00 AM', title: 'Last breakfast by the sea', description: 'Cornetto and cappuccino with a view', type: 'food' },
          { time: '10:00 AM', title: 'Transfer to Naples Airport', description: 'One last look at the coastline', type: 'transport' },
          { time: '1:00 PM', title: 'Depart Naples', description: 'Arrivederci, Amalfi!', type: 'flight' },
        ],
      },
    ],
    budget: [
      { category: 'Flights', amount: 720, color: '#007AFF' },
      { category: 'Hotels', amount: 1600, color: '#5856D6' },
      { category: 'Food & Drink', amount: 550, color: '#FF9500' },
      { category: 'Activities', amount: 350, color: '#34C759' },
      { category: 'Transport', amount: 180, color: '#FF2D55' },
    ],
    group: [
      { name: 'You', avatar: '👤', status: 'confirmed' },
      { name: 'Taylor', avatar: '🌊', status: 'confirmed' },
    ],
  },
  {
    id: 'marrakech',
    city: 'Marrakech',
    country: 'Morocco',
    tagline: 'Spice markets & desert sunsets',
    description:
      'Step into a world of swirling colors, intoxicating aromas, and ancient medina alleyways. Marrakech overwhelms the senses in the best possible way — from Jemaa el-Fnaa\'s nightly spectacle to hidden riads draped in mosaics.',
    gradient: 'from-amber-400 via-orange-500 to-red-600',
    heroGradient: 'from-amber-500 via-orange-600 to-red-700',
    price: 1800,
    duration: '4 days',
    rating: 4.7,
    reviews: 1456,
    vibes: ['Adventure', 'Culture', 'Food', 'Shopping'],
    highlights: ['Jemaa el-Fnaa', 'Majorelle Garden', 'Atlas Mountains', 'Hammam spa'],
    bestTime: 'Mar - May, Sep - Nov',
    language: 'Arabic / French',
    currency: 'MAD (د.م.)',
    timezone: 'WET (UTC+1)',
    weatherIcon: '🌅',
    avgTemp: '26°C / 79°F',
    itinerary: [
      {
        day: 1, date: 'Oct 5', title: 'Arrival & Medina',
        items: [
          { time: '12:00 PM', title: 'Arrive at Menara Airport', description: 'Short taxi ride to the medina', type: 'flight' },
          { time: '1:30 PM', title: 'Check in at Riad Yasmine', description: 'Stunning pool riad with Instagram-famous courtyard', type: 'hotel' },
          { time: '3:00 PM', title: 'Guided medina walking tour', description: 'Navigate the labyrinth with a local guide', type: 'activity' },
          { time: '7:00 PM', title: 'Dinner on Jemaa el-Fnaa', description: 'Street food stalls, snake charmers, and storytellers', type: 'food' },
        ],
      },
      {
        day: 2, date: 'Oct 6', title: 'Gardens & Souks',
        items: [
          { time: '9:00 AM', title: 'Majorelle Garden & YSL Museum', description: 'Cobalt blue oasis built by Jacques Majorelle', type: 'activity' },
          { time: '11:30 AM', title: 'Souk shopping expedition', description: 'Leather, spices, ceramics — practice your haggling', type: 'activity' },
          { time: '1:00 PM', title: 'Lunch at Nomad', description: 'Modern Moroccan with rooftop views', type: 'food' },
          { time: '3:00 PM', title: 'Traditional hammam experience', description: 'Steam bath, black soap scrub, and argan oil massage', type: 'activity' },
          { time: '8:00 PM', title: 'Dinner at Le Jardin', description: 'Garden restaurant in a hidden riad', type: 'food' },
        ],
      },
      {
        day: 3, date: 'Oct 7', title: 'Atlas Mountains',
        items: [
          { time: '7:00 AM', title: 'Drive to Atlas Mountains', description: '90-minute scenic drive through Berber villages', type: 'transport' },
          { time: '9:30 AM', title: 'Guided mountain trek', description: 'Moderate hike with waterfall and valley views', type: 'activity' },
          { time: '12:30 PM', title: 'Berber village lunch', description: 'Traditional tagine cooked by local family', type: 'food' },
          { time: '3:00 PM', title: 'Ourika Valley exploration', description: 'Saffron gardens and local cooperatives', type: 'activity' },
          { time: '6:00 PM', title: 'Sunset from rooftop terrace', description: 'Back in Marrakech for golden hour cocktails', type: 'activity' },
        ],
      },
      {
        day: 4, date: 'Oct 8', title: 'Final Flavors & Departure',
        items: [
          { time: '8:00 AM', title: 'Moroccan cooking class', description: 'Learn tagine, couscous, and mint tea', type: 'activity' },
          { time: '12:00 PM', title: 'Farewell lunch', description: 'Enjoy your home-cooked Moroccan feast', type: 'food' },
          { time: '2:00 PM', title: 'Last souk run', description: 'Pick up final souvenirs and spices', type: 'activity' },
          { time: '5:00 PM', title: 'Depart Menara Airport', description: 'Ma\'a salama, Marrakech!', type: 'flight' },
        ],
      },
    ],
    budget: [
      { category: 'Flights', amount: 480, color: '#007AFF' },
      { category: 'Hotels', amount: 600, color: '#5856D6' },
      { category: 'Food & Drink', amount: 280, color: '#FF9500' },
      { category: 'Activities', amount: 320, color: '#34C759' },
      { category: 'Transport', amount: 120, color: '#FF2D55' },
    ],
    group: [
      { name: 'You', avatar: '👤', status: 'confirmed' },
      { name: 'Morgan', avatar: '🧭', status: 'confirmed' },
      { name: 'Casey', avatar: '📷', status: 'maybe' },
    ],
  },
  {
    id: 'iceland',
    city: 'Reykjavik',
    country: 'Iceland',
    tagline: 'Northern lights & volcanic landscapes',
    description:
      'A land of fire and ice where glaciers meet volcanoes, geysers erupt on schedule, and the northern lights paint the sky. Iceland is nature at its most dramatic and otherworldly.',
    gradient: 'from-emerald-400 via-teal-500 to-cyan-600',
    heroGradient: 'from-emerald-500 via-teal-600 to-cyan-700',
    price: 3200,
    duration: '5 days',
    rating: 4.9,
    reviews: 2134,
    vibes: ['Adventure', 'Nature', 'Photography', 'Wellness'],
    highlights: ['Northern Lights', 'Blue Lagoon', 'Golden Circle', 'Black sand beaches'],
    bestTime: 'Sep - Mar (lights), Jun - Aug (midnight sun)',
    language: 'Icelandic',
    currency: 'ISK (kr)',
    timezone: 'GMT (UTC+0)',
    weatherIcon: '🌌',
    avgTemp: '2°C / 36°F',
    itinerary: [
      {
        day: 1, date: 'Nov 10', title: 'Arrival & Blue Lagoon',
        items: [
          { time: '7:00 AM', title: 'Land at Keflavik Airport', description: 'Stark lava field landscape greets you', type: 'flight' },
          { time: '8:30 AM', title: 'Blue Lagoon geothermal spa', description: 'Milky blue waters surrounded by black lava', type: 'activity' },
          { time: '12:00 PM', title: 'Drive to Reykjavik', description: '45-min scenic drive to the capital', type: 'transport' },
          { time: '1:00 PM', title: 'Check in at Konsulat Hotel', description: 'Design hotel in the city center', type: 'hotel' },
          { time: '7:00 PM', title: 'Dinner at Dill', description: 'Iceland\'s only Michelin-starred restaurant', type: 'food' },
        ],
      },
      {
        day: 2, date: 'Nov 11', title: 'Golden Circle',
        items: [
          { time: '8:00 AM', title: 'Drive the Golden Circle', description: 'Iceland\'s most famous route, ~300 km loop', type: 'transport' },
          { time: '9:30 AM', title: 'Thingvellir National Park', description: 'Walk between tectonic plates, site of ancient parliament', type: 'activity' },
          { time: '12:00 PM', title: 'Geysir geothermal area', description: 'Watch Strokkur erupt every 5-8 minutes', type: 'activity' },
          { time: '2:00 PM', title: 'Gullfoss waterfall', description: 'Massive two-tiered falls plunging into a canyon', type: 'activity' },
          { time: '9:00 PM', title: 'Northern Lights hunt', description: 'Guided aurora tour away from city lights', type: 'activity' },
        ],
      },
      {
        day: 3, date: 'Nov 12', title: 'South Coast Adventure',
        items: [
          { time: '8:00 AM', title: 'Drive the South Coast', description: 'Waterfalls, glaciers, and black beaches', type: 'transport' },
          { time: '10:00 AM', title: 'Seljalandsfoss & Skogafoss', description: 'Two iconic waterfalls — walk behind one', type: 'activity' },
          { time: '1:00 PM', title: 'Reynisfjara Black Sand Beach', description: 'Dramatic basalt columns and crashing waves', type: 'activity' },
          { time: '3:00 PM', title: 'Glacier hike on Solheimajokull', description: 'Guided walk on ancient ice with crampons', type: 'activity' },
        ],
      },
      {
        day: 4, date: 'Nov 13', title: 'Snorkeling & Relaxation',
        items: [
          { time: '9:00 AM', title: 'Snorkel Silfra fissure', description: 'Crystal-clear water between tectonic plates', type: 'activity' },
          { time: '1:00 PM', title: 'Lunch at Friðheimar', description: 'Restaurant inside a tomato greenhouse', type: 'food' },
          { time: '3:00 PM', title: 'Sky Lagoon infinity pool', description: 'Oceanside geothermal pool with 7-step ritual', type: 'activity' },
          { time: '8:00 PM', title: 'Northern Lights second attempt', description: 'Another chance if the skies cooperate', type: 'activity' },
        ],
      },
      {
        day: 5, date: 'Nov 14', title: 'Reykjavik & Departure',
        items: [
          { time: '9:00 AM', title: 'Hallgrimskirkja & city walk', description: 'Iconic church, street art, harbor area', type: 'activity' },
          { time: '11:00 AM', title: 'Hlemmur Matholl food hall', description: 'Local food hall for brunch', type: 'food' },
          { time: '1:00 PM', title: 'Last souvenir shopping', description: 'Laugavegur main street, Icelandic design', type: 'activity' },
          { time: '4:00 PM', title: 'Depart Keflavik Airport', description: 'Bless bless, Iceland!', type: 'flight' },
        ],
      },
    ],
    budget: [
      { category: 'Flights', amount: 680, color: '#007AFF' },
      { category: 'Hotels', amount: 1400, color: '#5856D6' },
      { category: 'Food & Drink', amount: 480, color: '#FF9500' },
      { category: 'Activities', amount: 520, color: '#34C759' },
      { category: 'Transport', amount: 120, color: '#FF2D55' },
    ],
    group: [
      { name: 'You', avatar: '👤', status: 'confirmed' },
      { name: 'Riley', avatar: '🏔️', status: 'confirmed' },
      { name: 'Quinn', avatar: '🌌', status: 'pending' },
    ],
  },
  {
    id: 'bali',
    city: 'Bali',
    country: 'Indonesia',
    tagline: 'Rice terraces & spiritual retreats',
    description:
      'The Island of the Gods beckons with emerald rice paddies, volcanic peaks, sacred temples, and some of the world\'s best surf breaks. Bali balances spiritual depth with tropical paradise.',
    gradient: 'from-green-400 via-emerald-500 to-teal-600',
    heroGradient: 'from-green-500 via-emerald-600 to-teal-700',
    price: 2100,
    duration: '7 days',
    rating: 4.8,
    reviews: 3201,
    vibes: ['Wellness', 'Nature', 'Surf', 'Spiritual'],
    highlights: ['Tegallalang Rice Terraces', 'Uluwatu Temple', 'Ubud Monkey Forest', 'Mount Batur sunrise'],
    bestTime: 'Apr - Oct (dry season)',
    language: 'Indonesian / Balinese',
    currency: 'IDR (Rp)',
    timezone: 'WITA (UTC+8)',
    weatherIcon: '🌴',
    avgTemp: '28°C / 82°F',
    itinerary: [
      {
        day: 1, date: 'Jul 1', title: 'Arrive in Ubud',
        items: [
          { time: '10:00 AM', title: 'Land at Ngurah Rai Airport', description: 'Private driver to Ubud (90 min through rice fields)', type: 'flight' },
          { time: '12:30 PM', title: 'Check in at Bambu Indah', description: 'Eco-luxury bamboo suites in the jungle', type: 'hotel' },
          { time: '3:00 PM', title: 'Tegallalang Rice Terraces', description: 'Walk among iconic cascading green paddies', type: 'activity' },
          { time: '7:00 PM', title: 'Dinner at Locavore', description: 'Award-winning farm-to-table Indonesian tasting menu', type: 'food' },
        ],
      },
      {
        day: 2, date: 'Jul 2', title: 'Temples & Monkey Forest',
        items: [
          { time: '7:00 AM', title: 'Morning yoga at the resort', description: 'Open-air shala overlooking the river valley', type: 'activity' },
          { time: '9:30 AM', title: 'Sacred Monkey Forest', description: 'Ancient temple complex with playful macaques', type: 'activity' },
          { time: '12:00 PM', title: 'Lunch at Milk & Madu', description: 'Healthy bowls and fresh juices', type: 'food' },
          { time: '2:00 PM', title: 'Tirta Empul water temple', description: 'Purification ritual at the holy spring', type: 'activity' },
          { time: '5:00 PM', title: 'Traditional Balinese massage', description: '90-minute treatment with frangipani oil', type: 'activity' },
        ],
      },
      {
        day: 3, date: 'Jul 3', title: 'Mount Batur Sunrise',
        items: [
          { time: '2:00 AM', title: 'Drive to Mount Batur', description: 'Early start for the sunrise trek', type: 'transport' },
          { time: '3:30 AM', title: 'Trek to the summit', description: '2-hour hike up the active volcano', type: 'activity' },
          { time: '5:45 AM', title: 'Sunrise at the crater', description: 'Spectacular views over Lake Batur and Mt Agung', type: 'activity' },
          { time: '10:00 AM', title: 'Hot springs at Toya Devasya', description: 'Natural volcanic hot springs overlooking the lake', type: 'activity' },
          { time: '2:00 PM', title: 'Rest & pool time', description: 'Recharge at the resort after the early morning', type: 'activity' },
        ],
      },
      {
        day: 4, date: 'Jul 4', title: 'Move to Seminyak',
        items: [
          { time: '9:00 AM', title: 'Ubud Art Market', description: 'Handmade crafts, paintings, and textiles', type: 'activity' },
          { time: '11:00 AM', title: 'Drive to Seminyak', description: 'Transition from jungle to coast', type: 'transport' },
          { time: '1:00 PM', title: 'Check in at The Legian', description: 'Beachfront luxury with infinity pool', type: 'hotel' },
          { time: '4:00 PM', title: 'Seminyak beach & sunset', description: 'Lounge with a Bintang and watch the surf', type: 'activity' },
          { time: '8:00 PM', title: 'Dinner at Merah Putih', description: 'Grand Indonesian cuisine in a cathedral-like space', type: 'food' },
        ],
      },
      {
        day: 5, date: 'Jul 5', title: 'Surf & Uluwatu',
        items: [
          { time: '7:00 AM', title: 'Surf lesson at Kuta Beach', description: 'Gentle waves perfect for beginners', type: 'activity' },
          { time: '11:00 AM', title: 'Brunch at KYND Community', description: 'Famous acai bowls and plant-based eats', type: 'food' },
          { time: '2:00 PM', title: 'Drive to Uluwatu', description: 'Dramatic clifftop on the southern peninsula', type: 'transport' },
          { time: '3:00 PM', title: 'Uluwatu Temple', description: 'Clifftop temple with cheeky monkeys', type: 'activity' },
          { time: '6:00 PM', title: 'Kecak Fire Dance at sunset', description: 'Mesmerizing traditional performance on the cliff edge', type: 'activity' },
          { time: '8:00 PM', title: 'Seafood at Jimbaran Bay', description: 'Grilled fish on the beach by candlelight', type: 'food' },
        ],
      },
      {
        day: 6, date: 'Jul 6', title: 'Nusa Islands Day Trip',
        items: [
          { time: '7:00 AM', title: 'Speedboat to Nusa Penida', description: '30-min ride to the untouched island', type: 'transport' },
          { time: '9:00 AM', title: 'Kelingking Beach viewpoint', description: 'The famous T-Rex cliff — jaw-dropping', type: 'activity' },
          { time: '11:00 AM', title: 'Snorkeling with manta rays', description: 'Manta Point — swim with gentle giants', type: 'activity' },
          { time: '1:00 PM', title: 'Lunch at Penida Colada', description: 'Beachside seafood with island views', type: 'food' },
          { time: '4:00 PM', title: 'Return to Bali', description: 'Sunset speedboat ride back', type: 'transport' },
        ],
      },
      {
        day: 7, date: 'Jul 7', title: 'Final Day & Departure',
        items: [
          { time: '7:00 AM', title: 'Sunrise beach walk', description: 'Last peaceful morning on Seminyak beach', type: 'activity' },
          { time: '9:00 AM', title: 'Final brunch at Potato Head', description: 'Iconic beach club, great coffee', type: 'food' },
          { time: '12:00 PM', title: 'Last-minute shopping in Seminyak', description: 'Boutiques and surf shops', type: 'activity' },
          { time: '3:00 PM', title: 'Depart Ngurah Rai Airport', description: 'Sampai jumpa, Bali!', type: 'flight' },
        ],
      },
    ],
    budget: [
      { category: 'Flights', amount: 550, color: '#007AFF' },
      { category: 'Hotels', amount: 840, color: '#5856D6' },
      { category: 'Food & Drink', amount: 320, color: '#FF9500' },
      { category: 'Activities', amount: 260, color: '#34C759' },
      { category: 'Transport', amount: 130, color: '#FF2D55' },
    ],
    group: [
      { name: 'You', avatar: '👤', status: 'confirmed' },
      { name: 'Avery', avatar: '🧘', status: 'confirmed' },
      { name: 'Jamie', avatar: '🏄', status: 'confirmed' },
      { name: 'Drew', avatar: '🎒', status: 'confirmed' },
      { name: 'Sage', avatar: '🌺', status: 'maybe' },
    ],
  },
  {
    id: 'lisbon',
    city: 'Lisbon',
    country: 'Portugal',
    tagline: 'Tiled streets & pastel sunsets',
    description:
      'Seven hills of sun-drenched beauty where vintage trams rattle past azulejo-tiled facades, fado music drifts from hidden bars, and pastéis de nata are always within reach. Lisbon is Europe\'s coolest capital.',
    gradient: 'from-yellow-400 via-amber-500 to-orange-500',
    heroGradient: 'from-yellow-500 via-amber-600 to-orange-600',
    price: 1600,
    duration: '4 days',
    rating: 4.8,
    reviews: 1789,
    vibes: ['Culture', 'Food', 'Nightlife', 'History'],
    highlights: ['Tram 28 ride', 'Belém Tower', 'Time Out Market', 'Alfama fado night'],
    bestTime: 'Apr - Jun, Sep - Oct',
    language: 'Portuguese',
    currency: 'EUR (€)',
    timezone: 'WET (UTC+0)',
    weatherIcon: '🌤️',
    avgTemp: '22°C / 72°F',
    itinerary: [
      {
        day: 1, date: 'Sep 20', title: 'Arrival & Alfama',
        items: [
          { time: '11:00 AM', title: 'Land at Lisbon Airport', description: 'Metro to Baixa-Chiado (20 min)', type: 'flight' },
          { time: '12:30 PM', title: 'Check in at Memmo Alfama', description: 'Rooftop pool overlooking the Tagus', type: 'hotel' },
          { time: '2:00 PM', title: 'Wander Alfama district', description: 'Oldest neighborhood — narrow lanes, viewpoints, street art', type: 'activity' },
          { time: '4:00 PM', title: 'São Jorge Castle', description: 'Moorish castle with panoramic city views', type: 'activity' },
          { time: '8:00 PM', title: 'Fado night at Tasca do Chico', description: 'Raw, authentic fado in a tiny Bairro Alto bar', type: 'food' },
        ],
      },
      {
        day: 2, date: 'Sep 21', title: 'Belém & Pastéis',
        items: [
          { time: '9:00 AM', title: 'Tram 28 to Belém', description: 'Iconic yellow tram through the city\'s best streets', type: 'transport' },
          { time: '10:00 AM', title: 'Jerónimos Monastery', description: 'Stunning Manueline architecture, UNESCO site', type: 'activity' },
          { time: '11:30 AM', title: 'Pastéis de Belém', description: 'The original custard tart since 1837', type: 'food' },
          { time: '1:00 PM', title: 'MAAT & Belém Tower', description: 'Modern art museum and iconic fortress', type: 'activity' },
          { time: '4:00 PM', title: 'LX Factory', description: 'Creative hub with shops, food, and street art', type: 'activity' },
          { time: '8:00 PM', title: 'Dinner at Cervejaria Ramiro', description: 'Famous seafood restaurant — get the prawns', type: 'food' },
        ],
      },
      {
        day: 3, date: 'Sep 22', title: 'Sintra Day Trip',
        items: [
          { time: '8:00 AM', title: 'Train to Sintra', description: '40-min scenic ride from Rossio station', type: 'transport' },
          { time: '9:30 AM', title: 'Pena Palace', description: 'Whimsical hilltop castle in technicolor', type: 'activity' },
          { time: '12:00 PM', title: 'Quinta da Regaleira', description: 'Mysterious gardens with initiation well', type: 'activity' },
          { time: '2:00 PM', title: 'Lunch at Tascantiga', description: 'Petiscos (Portuguese tapas) in Sintra town', type: 'food' },
          { time: '4:00 PM', title: 'Cabo da Roca', description: 'Westernmost point of continental Europe', type: 'activity' },
        ],
      },
      {
        day: 4, date: 'Sep 23', title: 'Markets & Departure',
        items: [
          { time: '9:00 AM', title: 'Time Out Market', description: 'Lisbon\'s incredible food hall for brunch', type: 'food' },
          { time: '11:00 AM', title: 'Feira da Ladra flea market', description: 'Tuesday/Saturday treasure hunt', type: 'activity' },
          { time: '1:00 PM', title: 'Final ginjinha in Rossio', description: 'Cherry liqueur shot at a hole-in-the-wall bar', type: 'food' },
          { time: '3:00 PM', title: 'Depart Lisbon Airport', description: 'Até logo, Lisboa!', type: 'flight' },
        ],
      },
    ],
    budget: [
      { category: 'Flights', amount: 380, color: '#007AFF' },
      { category: 'Hotels', amount: 560, color: '#5856D6' },
      { category: 'Food & Drink', amount: 300, color: '#FF9500' },
      { category: 'Activities', amount: 240, color: '#34C759' },
      { category: 'Transport', amount: 120, color: '#FF2D55' },
    ],
    group: [
      { name: 'You', avatar: '👤', status: 'confirmed' },
      { name: 'Charlie', avatar: '🎵', status: 'confirmed' },
      { name: 'Robin', avatar: '🍷', status: 'confirmed' },
    ],
  },
];

export const vibeExamples = [
  'Somewhere warm with amazing street food under $2k',
  'A romantic getaway with incredible sunsets',
  'Adventure trip with hiking and natural wonders',
  'Cultural immersion with temples and markets',
  'Beach vibes with great nightlife and surf',
  'Cozy European city with history and wine',
];

export const vibeResults: Record<string, VibeResult> = {
  'warm street food': {
    query: 'Somewhere warm with amazing street food under $2k',
    trips: ['marrakech', 'bali', 'lisbon'],
    aiResponse: 'Based on your vibe, I\'d recommend these destinations with incredible street food scenes and warm weather. Marrakech is the best value with Jemaa el-Fnaa\'s legendary night market at just $1,800. Bali and Lisbon also offer world-class street food within reach of your budget.',
  },
  'romantic sunset': {
    query: 'A romantic getaway with incredible sunsets',
    trips: ['amalfi', 'bali', 'lisbon'],
    aiResponse: 'For romance and sunsets, the Amalfi Coast is unbeatable — cliffside dinner with the Mediterranean glowing gold. Bali\'s Uluwatu temple sunset is spiritual and dramatic. Lisbon\'s pastel-painted hills catch the evening light beautifully over the Tagus.',
  },
  'adventure hiking': {
    query: 'Adventure trip with hiking and natural wonders',
    trips: ['iceland', 'bali', 'marrakech'],
    aiResponse: 'For pure adventure, Iceland is hard to beat — glaciers, volcanoes, and the northern lights. Bali offers a sunrise volcano trek up Mount Batur. Marrakech gives you the Atlas Mountains with Berber village trekking.',
  },
  'culture temples': {
    query: 'Cultural immersion with temples and markets',
    trips: ['tokyo', 'marrakech', 'bali'],
    aiResponse: 'Tokyo blends ancient temples with cutting-edge culture unlike anywhere else. Marrakech immerses you in centuries-old medina life and vibrant souks. Bali\'s Hindu temples and traditional ceremonies offer deep spiritual culture.',
  },
};

export function getTripById(id: string): Trip | undefined {
  return trips.find((t) => t.id === id);
}

export function searchTrips(query: string): VibeResult {
  const lower = query.toLowerCase();
  for (const [key, result] of Object.entries(vibeResults)) {
    if (lower.includes(key) || key.split(' ').some((w) => lower.includes(w))) {
      return result;
    }
  }
  // Default: return all trips with generic response
  return {
    query,
    trips: trips.map((t) => t.id),
    aiResponse: `Great question! Based on "${query}", here are destinations that could be a perfect match. Each offers a unique experience — browse them to find your ideal trip.`,
  };
}

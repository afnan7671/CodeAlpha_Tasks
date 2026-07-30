import { Product } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'kb-01',
    name: 'Ergonomic Mechanical Keyboard',
    price: 299.00,
    originalPrice: 349.00,
    rating: 4.9,
    reviewsCount: 124,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=800&q=80'
    ],
    category: 'Featured',
    description: 'The future of typing comfort and sound mechanics. Crafted with a premium solid aluminum body, individual hot-swappable tactile switches, customized sound-absorbing foam layers, and customizable dynamic RGB visual animations to fit your perfect workspace.',
    tags: ['New In', 'Mechanical', 'Alloy'],
    colors: ['Space Gray', 'Chroma Silver', 'Cosmic Black'],
    specs: [
      { label: 'Battery', value: 'Up to 300 hrs (RGB off)', icon: 'battery_full' },
      { label: 'Latency', value: '0.5ms Ultra-low Response', icon: 'bolt' },
      { label: 'Acoustics', value: 'Gasket-mounted sound dampening', icon: 'volume_down' },
      { label: 'Switches', value: 'Pre-lubed tactile mechanical switches', icon: 'keyboard' }
    ],
    isTrending: true
  },
  {
    id: 'wa-05',
    name: 'Neo Watch 5',
    price: 399.00,
    originalPrice: 449.00,
    rating: 4.8,
    reviewsCount: 89,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=800&q=80'
    ],
    category: 'New In',
    description: 'An architectural statement for your wrist. Encased in high-grade surgical titanium with an ultra-bright always-on display, continuous health metrics telemetry tracking, and frictionless seamless smart-charging loop compatibility.',
    tags: ['Best Seller', 'Titanium', 'Smartwear'],
    colors: ['Satin Obsidian', 'Ice Platinum', 'Bronze Flare'],
    specs: [
      { label: 'Material', value: 'Aero-grade Titanium Body', icon: 'verified' },
      { label: 'Sensors', value: 'Continuous Bio-telemetry', icon: 'favorite' },
      { label: 'Power', value: '7-Day Active Cycle Duty', icon: 'power' },
      { label: 'Interface', value: 'Rotary Dial with Tactile Haptics', icon: 'watch' }
    ],
    isTrending: true
  },
  {
    id: 'ap-09',
    name: 'Aura Pods Pro',
    price: 199.00,
    rating: 4.7,
    reviewsCount: 215,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80'
    ],
    category: 'Featured',
    description: 'Immersive soundscape architecture designed for complete spatial isolation. Features state-of-the-art hybrid noise cancellation, auto-adaptive equalization curves, and responsive touch sensory pads built for effortless control.',
    tags: ['Acoustic', 'Premium', 'Wireless'],
    colors: ['Onyx Black', 'Polar White'],
    specs: [
      { label: 'Dampening', value: '-45dB Active Acoustic Shield', icon: 'noise_aware' },
      { label: 'Driver', value: '11mm High-excursion Dynamic Driver', icon: 'spatial_audio' },
      { label: 'Endurance', value: '36 hrs with Wireless Pod Case', icon: 'battery_full' },
      { label: 'Resistance', value: 'IPX4 Dust & Splash Shield', icon: 'water_drop' }
    ],
    isTrending: true
  },
  {
    id: 'pw-12',
    name: 'Prism Wallet',
    price: 89.00,
    rating: 4.6,
    reviewsCount: 64,
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80'
    ],
    category: 'On Sale',
    description: 'Sleek, minimalist security and functional elegance combined. Crafted from grade 5 titanium and carbon fiber layers with RFID protection blocks, integrated custom key holder loops, and an ultra-quick card-eject slide switch.',
    tags: ['Minimalist', 'Carbon', 'Security'],
    colors: ['Graphite', 'Desert Gold', 'Chroma Teal'],
    specs: [
      { label: 'Capacity', value: 'Holds up to 12 Cards securely', icon: 'token' },
      { label: 'Shielding', value: 'Full-spectrum RFID Protection', icon: 'lock' },
      { label: 'Profile', value: 'Thins to just 6mm empty', icon: 'straighten' },
      { label: 'Ejection', value: 'Dynamic spring loaded trigger', icon: 'bolt' }
    ],
    isTrending: true
  },
  {
    id: 'll-03',
    name: 'Lumina Smart Lamp',
    price: 149.00,
    originalPrice: 179.00,
    rating: 4.9,
    reviewsCount: 156,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1565814636199-ae8133055c1c?auto=format&fit=crop&w=800&q=80'
    ],
    category: 'New In',
    description: 'Sculpt your room atmosphere with intelligent smart lighting. Connects with home controllers, dynamically adapts to circadian rhythms, and features an integrated wireless phone charger in its warm, solid terrazzo stone base.',
    tags: ['Smart Home', 'Aesthetic', 'Circadian'],
    colors: ['Stone White', 'Midnight Slate'],
    specs: [
      { label: 'Output', value: 'Up to 1200 Lumens variable', icon: 'lightbulb' },
      { label: 'Charging', value: '15W Qi Fast-charging Base', icon: 'bolt' },
      { label: 'Color Range', value: '16 Million Colors + Warm Whites', icon: 'palette' },
      { label: 'Smart Link', value: 'Seamless Wi-Fi and Bluetooth Hub', icon: 'hub' }
    ],
    isTrending: true
  },
  {
    id: 'es-09',
    name: 'Essence N°9 Cologne',
    price: 125.00,
    rating: 4.5,
    reviewsCount: 42,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80'
    ],
    category: 'On Sale',
    description: 'A sensory architecture combining deep notes of rich amber, cedar wood chips, crushed pepper, and fresh Bergamot citrus oil. Handcrafted, slow-matured, and packaged in beautiful frosted-glass monolithic bottles.',
    tags: ['Aromatic', 'Artisan', 'Luxury'],
    colors: ['Amber Smoke', 'Clear Frosted'],
    specs: [
      { label: 'Longevity', value: 'Up to 12 Hours fragrance hold', icon: 'schedule' },
      { label: 'Sourcing', value: '100% Sustainably sourced essences', icon: 'nature' },
      { label: 'Volume', value: '100ml / 3.4 FL. OZ. Bottle', icon: 'local_drink' },
      { label: 'Concentration', value: 'Eau de Parfum premium scale', icon: 'opacity' }
    ],
    isTrending: true
  },
  {
    id: 'fg-22',
    name: 'Flux Monitor Stand',
    price: 179.00,
    rating: 4.8,
    reviewsCount: 78,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80'
    ],
    category: 'Featured',
    description: 'An elegant glass and anodized alloy platform that elevates your primary display to the perfect ergonomic eye height while offering dynamic desk storage organization under the panel.',
    tags: ['Ergonomics', 'Desktop', 'Minimalist'],
    colors: ['Frost Gray', 'Chroma Teal'],
    specs: [
      { label: 'Load Capacity', value: 'Up to 45 lbs safely supported', icon: 'fitness_center' },
      { label: 'Thickness', value: '8mm Reinforced Tempered Glass', icon: 'grid_view' },
      { label: 'Expansion', value: 'Side-mounted multi-hub tray', icon: 'input' }
    ]
  },
  {
    id: 'th-55',
    name: 'Titan Hydro Flask',
    price: 65.00,
    rating: 4.9,
    reviewsCount: 312,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80'
    ],
    category: 'New In',
    description: 'The highest standard in insulated liquid containment. Keeps ice solid for up to 36 hours and drinks steaming hot for 18 hours. Engineered with dual walls and magnetic lock cap.',
    tags: ['Active', 'Insulated', 'Titanium'],
    colors: ['Carbon Black', 'Titanium Silver'],
    specs: [
      { label: 'Insulation', value: 'Dual-wall vacuum chambers', icon: 'ac_unit' },
      { label: 'Cap', value: 'Magnetic lock leak-proof flip lid', icon: 'lock' },
      { label: 'Volume', value: '32 oz capacity metric standard', icon: 'local_drink' }
    ]
  },
  {
    id: 'oc-77',
    name: 'Orbital Desk Charge',
    price: 119.00,
    rating: 4.6,
    reviewsCount: 93,
    image: 'https://images.unsplash.com/photo-1622445262465-2481c4574875?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1622445262465-2481c4574875?auto=format&fit=crop&w=800&q=80'
    ],
    category: 'Featured',
    description: 'Clean up desk cord chaos. A beautiful magnetic 3-in-1 desktop hub that fuels your phone, active smartwatch, and noise pods concurrently with dedicated fast currents.',
    tags: ['Power', 'Desk Accessory', 'Magnetic'],
    colors: ['Sateen White', 'Midnight Slate'],
    specs: [
      { label: 'Standard', value: 'Full Qi2 Multi-Device Protocol', icon: 'flash_on' },
      { label: 'Angle', value: '60° Tilting Smart Display Stand', icon: 'desktop_windows' },
      { label: 'Input', value: 'USB-PD 45W Premium Input Charge', icon: 'input' }
    ]
  },
  {
    id: 'aw-34',
    name: 'Amethyst Wick Candle',
    price: 55.00,
    rating: 4.4,
    reviewsCount: 54,
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=80'
    ],
    category: 'On Sale',
    description: 'Slow-burning luxury soy wax infused with crushed amethyst crystals, relaxing French lavender extracts, and clean ocean breeze essence. Sets an instant calm.',
    tags: ['Calm', 'Artisan', 'Aromatherapy'],
    colors: ['Violet Velvet', 'Clear Glass'],
    specs: [
      { label: 'Burn Time', value: 'Approx. 65 hours total run', icon: 'schedule' },
      { label: 'Wax Base', value: '100% Non-toxic Organic Soy Base', icon: 'nature' },
      { label: 'Wick', value: 'Dual crackling organic wood wicks', icon: 'fireplace' }
    ]
  },
  {
    id: 'vs-99',
    name: 'Vector Laptop Sleeve',
    price: 75.00,
    rating: 4.7,
    reviewsCount: 82,
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80'
    ],
    category: 'Featured',
    description: 'High-density, water-repellent shell that shields your expensive tech from standard dings and drops. Slim profile fits into larger bags or stands alone comfortably.',
    tags: ['Tech Cover', 'Shield', 'Ergonomic'],
    colors: ['Industrial Gray', 'Cosmic Black'],
    specs: [
      { label: 'Sizing', value: 'Fits up to 14" Pro Laptop shells', icon: 'crop_free' },
      { label: 'Dampening', value: 'Shock-absorbing memory lining', icon: 'grid_view' },
      { label: 'Pockets', value: 'Hidden cable and accessory slot', icon: 'folder' }
    ]
  },
  {
    id: 'oc-11',
    name: 'Optic Core Sunglasses',
    price: 165.00,
    rating: 4.8,
    reviewsCount: 104,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80'
    ],
    category: 'New In',
    description: 'Engineered sunglasses with ultra-light flex memory titanium frames. Lenses protect eyes while enhancing contrast and visual metrics in bright environments.',
    tags: ['Optics', 'Minimalist', 'Summer'],
    colors: ['Onyx / Gold', 'Silver / Smoke'],
    specs: [
      { label: 'Protection', value: '100% UVA/UVB Filter Protection', icon: 'wb_sunny' },
      { label: 'Weight', value: 'Just 12.5 grams frame structure', icon: 'scale' },
      { label: 'Lenses', value: 'Premium Polarized Gradient Glass', icon: 'filter_b_and_w' }
    ]
  }
];

export const REVIEWS = [
  {
    id: 'rev-01',
    userName: 'Julian V.',
    userRole: 'Verified Architect',
    rating: 5,
    date: 'June 28, 2026',
    comment: 'An absolute masterpiece. The solid body and heavy key acoustics are perfect. The visual layout matches my clean concrete and glass studio workspace flawlessly. Strongly recommend this keyboard.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'rev-02',
    userName: 'Sarah M.',
    userRole: 'Visual Director',
    rating: 5,
    date: 'July 2, 2026',
    comment: 'The attention to detail in packaging and product finish is stellar. Fast shipping, and the keyboard sounds incredibly creamy. ShopEase customer service was very helpful when configuring settings.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80'
  }
];

export const CATEGORIES = ['All', 'New In', 'Featured', 'On Sale'];

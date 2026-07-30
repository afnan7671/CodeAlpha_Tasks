import { Product, Review, Coupon, User } from './types';

export const CATEGORIES = ['All', 'Electronics', 'Fashion', 'Home & Living', 'Accessories'];

export const PRESET_USERS: { customer: User; seller: User } = {
  customer: {
    id: 'cust_1',
    name: 'Aarav Sharma',
    email: 'aarav@shopease.in',
    role: 'customer',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
    phone: '+91 98765 43210',
    savedAddress: {
      fullName: 'Aarav Sharma',
      addressLine: 'Apt 4B, Skyview Towers, Sector 62',
      city: 'Noida',
      state: 'Uttar Pradesh',
      postalCode: '201301',
      phone: '+91 98765 43210'
    }
  },
  seller: {
    id: 'sell_1',
    name: 'Vikram Mehta (Apex Retail)',
    email: 'vikram@shopease.in',
    role: 'seller',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&q=80',
    phone: '+91 91234 56789'
  }
};

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod_1',
    name: 'Aether Sound Pro Wireless ANC',
    description: 'Immerse yourself in pure auditory bliss. Featuring state-of-the-art Active Noise Cancellation, custom-tuned high-excursion drivers, and an astonishing 45-hour battery life with glassmorphic touch-capacitive controls.',
    price: 14999,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
    rating: 4.8,
    reviewCount: 124,
    stock: 15,
    sellerId: 'sell_1',
    featured: true,
    specs: {
      'Driver Size': '40mm Dynamic',
      'Bluetooth Version': 'v5.3',
      'Battery Life': 'Up to 45 Hours',
      'ANC Depth': '-40dB'
    }
  },
  {
    id: 'prod_2',
    name: 'Vortex Mechanical Keyboard',
    description: 'A tactical typing masterpiece. Hot-swappable mechanical switches, premium PBT doubleshot keycaps, dynamic RGB backlight profiles, and a pristine brushed aluminum top frame.',
    price: 8499,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80',
    rating: 4.6,
    reviewCount: 89,
    stock: 22,
    sellerId: 'sell_1',
    featured: true,
    specs: {
      'Form Factor': '75% Layout',
      'Switches': 'Gateron Brown (Tactile)',
      'Connectivity': 'USB-C Wired',
      'Keycaps': 'PBT Doubleshot'
    }
  },
  {
    id: 'prod_3',
    name: 'NeoGlow Smart Ambient Lamp',
    description: 'Transform your room with beautiful, diffused gradient illumination. Controlled via a sleek app or touch commands, syncs dynamically with your music or screens to match your creative headspace.',
    price: 4299,
    category: 'Home & Living',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80',
    rating: 4.5,
    reviewCount: 45,
    stock: 30,
    sellerId: 'sell_1',
    specs: {
      'Light Output': '800 Lumens',
      'Color Range': '16 Million Colors',
      'Smart Assistant': 'Alexa & Google Home',
      'Power Source': '12V Adapter'
    }
  },
  {
    id: 'prod_4',
    name: 'Violet Nebula Designer Hoodie',
    description: 'Cozy meets avant-garde. Premium heavyweight organic cotton fleece featuring a custom cosmic nebula wash, drop shoulders, and reinforced minimal seams. Exquisitely soft and warm.',
    price: 3499,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80',
    rating: 4.7,
    reviewCount: 56,
    stock: 8,
    sellerId: 'sell_1',
    featured: true,
    specs: {
      'Material': '100% Organic Cotton',
      'Weight': '400 GSM',
      'Fit': 'Oversized',
      'Origin': 'Made in India'
    }
  },
  {
    id: 'prod_5',
    name: 'Prism Glass French Press',
    description: 'Brew the perfect morning cup. Heat-resistant borosilicate glass with custom rose-gold steel hardware and a dual-stage microfilter that delivers ultra-clean, flavor-dense coffee.',
    price: 1999,
    category: 'Home & Living',
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80',
    rating: 4.3,
    reviewCount: 34,
    stock: 18,
    sellerId: 'sell_1',
    specs: {
      'Capacity': '800ml (Approx 3 Cups)',
      'Material': 'Borosilicate Glass & Steel',
      'Filter': '3-Part Stainless Steel',
      'Dishwasher Safe': 'Yes'
    }
  },
  {
    id: 'prod_6',
    name: 'Cyberpunk Minimalist Sunglasses',
    description: 'Protect your eyes with future-proof style. Full UVA/UVB protective polarized lenses with a striking angular, wrap-around translucent violet acrylic composite frame.',
    price: 2499,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80',
    rating: 4.4,
    reviewCount: 67,
    stock: 40,
    sellerId: 'sell_1',
    specs: {
      'UV Protection': 'UV400 Polarized',
      'Frame Material': 'Violet Acetate',
      'Lens Color': 'Smoked Orchid Purple',
      'Weight': '28g'
    }
  },
  {
    id: 'prod_7',
    name: 'Chrono-Orbit Ceramic Watch',
    description: 'A masterpiece of sleek simplicity. Matte white scratch-resistant ceramic case, minimalist sundial indices, premium Japanese quartz movement, and a flexible silicone band.',
    price: 9999,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    reviewCount: 112,
    stock: 5,
    sellerId: 'sell_1',
    featured: true,
    specs: {
      'Case Diameter': '40mm',
      'Movement': 'Miyota Quartz',
      'Water Resistance': '50m (5 ATM)',
      'Strap Width': '20mm'
    }
  },
  {
    id: 'prod_8',
    name: 'Spectra Leather Crossbody Bag',
    description: 'Handcrafted genuine top-grain leather featuring a brilliant subtle iridescent finish. Designed with tailored geometric compartments, dual YKK zippers, and an adjustable utility strap.',
    price: 5999,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80',
    rating: 4.7,
    reviewCount: 42,
    stock: 12,
    sellerId: 'sell_1',
    specs: {
      'Material': 'Full-Grain Calfskin Leather',
      'Dimensions': '24cm x 18cm x 7cm',
      'Zippers': 'YKK Excella',
      'Lining': 'Waterproof Micro-Suede'
    }
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev_1',
    productId: 'prod_1',
    userName: 'Rohit K.',
    userRating: 5,
    comment: 'The ANC performance is phenomenal, easily matches premium headphones that cost twice as much. The violet metallic hinges look incredibly premium too! Highly recommended!',
    date: '2026-06-25',
    reply: 'Thank you Rohit! We put extra care into designing those glassmorphic touches. Glad you love the sound quality!'
  },
  {
    id: 'rev_2',
    productId: 'prod_1',
    userName: 'Priya Sen',
    userRating: 4,
    comment: 'Super comfortable for long Zoom meetings. Sound profile is warm and cozy. Wish the travel case was slightly smaller, but battery life is indeed mind-blowing.',
    date: '2026-07-02'
  },
  {
    id: 'rev_3',
    productId: 'prod_2',
    userName: 'Karan J.',
    userRating: 5,
    comment: 'Best keyboard I have ever owned. Gateron Brown switches have the perfect subtle tactile bump. Redefines premium typing. The lighting is ultra smooth.',
    date: '2026-07-05',
    reply: 'Awesome Karan! Happy clacking!'
  },
  {
    id: 'rev_4',
    productId: 'prod_4',
    userName: 'Ananya Roy',
    userRating: 5,
    comment: 'Absolutely in love with this lavender wash! Extremely cozy and heavy. Definitely has a designer high-fashion feel. Stays soft after washing.',
    date: '2026-07-10'
  }
];

export const INITIAL_COUPONS: Coupon[] = [
  {
    id: 'coup_1',
    code: 'SHOPEASE10',
    discountType: 'percentage',
    discountValue: 10,
    isActive: true
  },
  {
    id: 'coup_2',
    code: 'WELCOME500',
    discountType: 'fixed',
    discountValue: 500,
    minPurchase: 3000,
    isActive: true
  },
  {
    id: 'coup_3',
    code: 'FESTIVE20',
    discountType: 'percentage',
    discountValue: 20,
    minPurchase: 5000,
    isActive: true
  }
];

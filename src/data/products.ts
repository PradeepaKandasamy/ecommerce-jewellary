export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  avatar?: string;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: 'rings' | 'necklaces' | 'earrings' | 'bracelets';
  images: string[];
  description: string;
  specs: {
    material: string;
    purity: string;
    stone?: string;
    carat?: string;
    weight: string;
    origin: string;
  };
  features: string[];
  rating: number;
  reviewCount: number;
  reviews: Review[];
  isFeatured?: boolean;
  isTrending?: boolean;
  inStock: boolean;
}

export const products: Product[] = [
  {
    id: "lustra-001",
    name: "Aura Solitaire Ring",
    tagline: "18k Yellow Gold and Brilliant-Cut Diamond",
    price: 3450,
    category: "rings",
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1598560917505-59a3ad559071?w=800&auto=format&fit=crop&q=80"
    ],
    description: "The Aura Solitaire Ring is a masterpiece of timeless sophistication. Featuring a majestic, conflict-free, brilliant-cut diamond suspended gracefully in a solid 18-karat yellow gold band, it catches light from every conceivable angle. A perfect emblem of everlasting romance.",
    specs: {
      material: "Solid Gold",
      purity: "18 Karat",
      stone: "Brilliant-Cut Diamond",
      carat: "1.25 ct",
      weight: "4.8 grams",
      origin: "Conflict-Free, Antwerp Certified"
    },
    features: [
      "Handcrafted by Lustra Master Artisans",
      "Exceptional G IA Excellent Cut Grade",
      "Anti-scratch premium micro-polished band",
      "Includes premium velvet display box & certificate of authenticity"
    ],
    rating: 4.9,
    reviewCount: 42,
    reviews: [
      {
        id: "rev-1",
        author: "Victoria Sterling",
        rating: 5,
        date: "2026-04-12",
        comment: "This ring exceeded all my expectations. The diamond has incredible sparkle, and the gold feels solid yet elegant. Delivery was prompt and secure."
      },
      {
        id: "rev-2",
        author: "Marcus Vance",
        rating: 5,
        date: "2026-05-01",
        comment: "Proposed with this ring and she was absolutely blown away. The craftsmanship is flawless. Highly recommend Lustra!"
      }
    ],
    isFeatured: true,
    isTrending: true,
    inStock: true
  },
  {
    id: "lustra-002",
    name: "Elysian Pendant Necklace",
    tagline: "Rose Gold Celestial Emerald Drop",
    price: 4200,
    category: "necklaces",
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Suspended from a delicate 18-karat rose gold chain, the Elysian Pendant showcases a captivating pear-shaped Colombian emerald of the finest grade. Encircled by a halo of pavé-set diamonds, it evokes the romance of a bygone era with modern elegance.",
    specs: {
      material: "Rose Gold",
      purity: "18 Karat",
      stone: "Columbian Emerald & Accent Diamonds",
      carat: "2.10 ct (Emerald), 0.35 ct (Diamonds)",
      weight: "6.2 grams",
      origin: "Ethically Sourced Colombian Mine"
    },
    features: [
      "Secured with an elegant lobster clasp with adjustment loops",
      "Deep forest green emerald color depth (Grade AAA)",
      "Designed for seamless day-to-evening style",
      "Signed and numbered limited edition piece"
    ],
    rating: 4.8,
    reviewCount: 28,
    reviews: [
      {
        id: "rev-3",
        author: "Sophia Laurent",
        rating: 5,
        date: "2026-03-22",
        comment: "The emerald color is deep, rich, and breathtaking. I receive compliments every time I wear it. It pairs perfectly with black-tie attire."
      }
    ],
    isFeatured: true,
    isTrending: false,
    inStock: true
  },
  {
    id: "lustra-003",
    name: "Lumine Pearl Drop Earrings",
    tagline: "White Gold, South Sea Pearl, and Baguette Diamonds",
    price: 2850,
    category: "earrings",
    images: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1635767798638-3e25273a8236?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Lumine Earrings pair the soft, iridescent luster of perfectly round South Sea pearls with the modern geometry of vertical baguette diamonds. Handcrafted in 18-karat white gold, they catch the light with subtle, fluid movement.",
    specs: {
      material: "White Gold",
      purity: "18 Karat",
      stone: "South Sea Cultured Pearls & Diamonds",
      carat: "0.60 ct baguette diamonds",
      weight: "5.1 grams per pair",
      origin: "Australian Western Sea Coast"
    },
    features: [
      "Post backs with heavy luxury butterfly clutches",
      "AAA Grade high-luster round pearls (11mm diameter)",
      "Platinum electroplated finish for ultimate brightness",
      "Extremely comfortable for prolonged evening wear"
    ],
    rating: 4.9,
    reviewCount: 15,
    reviews: [
      {
        id: "rev-4",
        author: "Elena Rostova",
        rating: 5,
        date: "2026-04-29",
        comment: "The pearlescent glow is majestic. Perfect weight, sits beautifully on the ears without pulling down. Simply exquisite."
      }
    ],
    isFeatured: false,
    isTrending: true,
    inStock: true
  },
  {
    id: "lustra-004",
    name: "Helios Diamond Cuff",
    tagline: "18k Yellow Gold Structured Chevron Bracelet",
    price: 5900,
    category: "bracelets",
    images: [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800&auto=format&fit=crop&q=80"
    ],
    description: "The Helios Diamond Cuff is a bold statement of architectural luxury. Inspired by rays of the sun, this structured bracelet is crafted from solid 18k yellow gold and embedded with a sweeping row of hand-selected brilliant diamonds in a chevron sequence.",
    specs: {
      material: "Yellow Gold",
      purity: "18 Karat",
      stone: "Brilliant Diamonds",
      carat: "3.50 ct total weight",
      weight: "18.5 grams",
      origin: "Ethically refined metal and conflict-free stones"
    },
    features: [
      "Invisible lock system hidden on the inner cuff face",
      "Ergonomically shaped for a custom luxury wrist fit",
      "Hand-pavé diamond setting with ultra-low claws to prevent catching",
      "Lifetime cleaning and re-polishing warranty included"
    ],
    rating: 5.0,
    reviewCount: 19,
    reviews: [
      {
        id: "rev-5",
        author: "Charlotte Dupond",
        rating: 5,
        date: "2026-05-10",
        comment: "Absolute masterpiece. Feels incredibly luxurious. Solid weight, sparkling diamonds. It's the highlight of my collection."
      }
    ],
    isFeatured: true,
    isTrending: true,
    inStock: true
  },
  {
    id: "lustra-005",
    name: "Opulence Crown Ring",
    tagline: "18k Rose Gold with Marquise-Cut Sapphire & Diamonds",
    price: 3800,
    category: "rings",
    images: [
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1598560917505-59a3ad559071?w=800&auto=format&fit=crop&q=80"
    ],
    description: "Evoking the structural majesty of royalty, the Opulence Crown Ring features a stunning marquise-cut Ceylon sapphire, accented by a crowning tier of round-cut micro-diamonds. Styled in 18-karat rose gold for a romantic warm hue.",
    specs: {
      material: "Rose Gold",
      purity: "18 Karat",
      stone: "Blue Ceylon Sapphire & Micro Diamonds",
      carat: "1.75 ct (Sapphire), 0.45 ct (Diamonds)",
      weight: "5.3 grams",
      origin: "Sri Lankan Ethical Mining Guild"
    },
    features: [
      "Stunning deep blue sapphire clarity (VVS grade)",
      "Unique crown structure designed to stack seamlessly with simple bands",
      "Individually hand-engraved interior branding mark",
      "Delivered with GIA laboratory grading credentials"
    ],
    rating: 4.7,
    reviewCount: 11,
    reviews: [
      {
        id: "rev-6",
        author: "Arthur Pendelton",
        rating: 4,
        date: "2026-05-15",
        comment: "The design is very beautiful. The rose gold goes perfectly with the blue sapphire. Very pleasant purchasing experience."
      }
    ],
    isFeatured: false,
    isTrending: true,
    inStock: true
  },
  {
    id: "lustra-006",
    name: "Seraphina Link Bracelet",
    tagline: "White Gold Pave Link Masterpiece",
    price: 6400,
    category: "bracelets",
    images: [
      "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&auto=format&fit=crop&q=80"
    ],
    description: "The Seraphina Link Bracelet features bold, interlinked geometric nodes, individually encrusted with dense rows of pavé diamonds. Masterfully cast in premium 18-karat white gold, it drapes the wrist in continuous brilliance.",
    specs: {
      material: "White Gold",
      purity: "18 Karat",
      stone: "Pavé-Set Brilliant Diamonds",
      carat: "4.20 ct",
      weight: "22.1 grams",
      origin: "Antwerp, Belgium"
    },
    features: [
      "Durable hidden safety-clasp mechanisms",
      "Individually flexible link rows for premium tactile movement",
      "High-luster rhodium finish for unparalleled shine",
      "Numbered luxury certificate of craft"
    ],
    rating: 4.9,
    reviewCount: 31,
    reviews: [
      {
        id: "rev-7",
        author: "Amelia Thorne",
        rating: 5,
        date: "2026-05-02",
        comment: "Unmatched brilliance under both spotlight and natural sun. A masterpiece. Lustra's services were incredibly personal and elite."
      }
    ],
    isFeatured: false,
    isTrending: false,
    inStock: false
  }
];

export const couponCodes = [
  { code: "LUSTRA10", discount: 10, type: "percentage" },
  { code: "ROYALTY", discount: 500, type: "fixed" }
];

export const mockOrders = [
  {
    id: "ORD-92736",
    customer: "Victoria Sterling",
    date: "2026-05-24",
    status: "Delivered",
    itemsCount: 1,
    total: 3450,
    paymentMethod: "Razorpay (UPI)"
  },
  {
    id: "ORD-92735",
    customer: "Charlotte Dupond",
    date: "2026-05-25",
    status: "Processing",
    itemsCount: 2,
    total: 9700,
    paymentMethod: "Razorpay (Credit Card)"
  },
  {
    id: "ORD-92734",
    customer: "Marcus Vance",
    date: "2026-05-26",
    status: "Shipped",
    itemsCount: 1,
    total: 3450,
    paymentMethod: "Razorpay (Net Banking)"
  }
];

export const mockAnalytics = {
  totalRevenue: 135400,
  ordersCount: 38,
  conversionRate: 3.4,
  activeVisitors: 142,
  salesTrend: [
    { month: "Jan", sales: 12000 },
    { month: "Feb", sales: 19000 },
    { month: "Mar", sales: 15000 },
    { month: "Apr", sales: 27000 },
    { month: "May", sales: 34500 }
  ],
  categoryShare: [
    { name: "Rings", value: 40 },
    { name: "Necklaces", value: 30 },
    { name: "Bracelets", value: 20 },
    { name: "Earrings", value: 10 }
  ]
};

import { Product } from "@/types";

export const products: Product[] = [
  {
    id: "prod-001",
    slug: "airsound-pro-x1",
    name: "AirSound Pro X1",
    tagline: "Crystal-clear audio, all day comfort",
    description:
      "Premium true wireless earbuds with Hi-Fi sound, 32-hour battery life, and ergonomic design for all-day wear.",
    longDescription:
      "The AirSound Pro X1 delivers an exceptional listening experience with custom-tuned 10mm dynamic drivers and advanced audio processing. Engineered for comfort with three sizes of silicone ear tips and an IPX5 water resistance rating, these earbuds are perfect for your daily commute, workouts, and everything in between. Experience seamless connectivity with Bluetooth 5.3 and intuitive touch controls.",
    price: 49.99,
    compareAtPrice: 79.99,
    cost: 22,
    category: "premium",
    badge: "Best Seller",
    rating: 4.8,
    reviewCount: 2847,
    images: [
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2b46?w=800&h=800&fit=crop",
    ],
    features: [
      "10mm Hi-Fi dynamic drivers",
      "32-hour total battery life",
      "Bluetooth 5.3 with multipoint",
      "IPX5 water resistance",
      "Touch controls with voice assistant",
      "Low-latency gaming mode",
    ],
    specs: {
      driverSize: "10mm dynamic",
      batteryLife: "8h earbuds + 24h case",
      chargingCase: "USB-C, wireless Qi",
      bluetooth: "5.3, 10m range",
      waterResistance: "IPX5",
      weight: "4.2g per earbud",
      microphone: "Dual MEMS with ENC",
      codecs: "AAC, SBC",
    },
    inStock: true,
    bestSeller: true,
    featured: true,
  },
  {
    id: "prod-002",
    slug: "airsound-pro-x2",
    name: "AirSound Pro X2",
    tagline: "Next-gen sound with spatial audio",
    description:
      "Elevated audio experience with spatial audio, adaptive EQ, and premium build quality in a sleek titanium finish.",
    longDescription:
      "The AirSound Pro X2 represents the pinnacle of wireless audio engineering. Featuring spatial audio with head tracking, adaptive EQ that learns your listening preferences, and a stunning titanium-accented charging case. With 40-hour battery life and industry-leading call quality, the X2 is designed for audiophiles who demand the best.",
    price: 69.99,
    compareAtPrice: 109.99,
    cost: 32,
    category: "premium",
    badge: "New",
    rating: 4.9,
    reviewCount: 1523,
    images: [
      "https://images.unsplash.com/photo-1613040760907-01cdf42c107a?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1598331668826-d9aedd4ed2e2?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&h=800&fit=crop",
    ],
    features: [
      "Spatial audio with head tracking",
      "Adaptive EQ technology",
      "40-hour total battery life",
      "Titanium-accented design",
      "Bluetooth 5.3 multipoint",
      "Premium leather charging case",
    ],
    specs: {
      driverSize: "11mm planar magnetic",
      batteryLife: "10h earbuds + 30h case",
      chargingCase: "USB-C, wireless Qi",
      bluetooth: "5.3, 15m range",
      waterResistance: "IPX4",
      weight: "4.8g per earbud",
      microphone: "Triple beamforming",
      codecs: "LDAC, AAC, SBC",
    },
    inStock: true,
    featured: true,
  },
  {
    id: "prod-003",
    slug: "airsound-pro-max",
    name: "AirSound Pro Max",
    tagline: "The ultimate flagship experience",
    description:
      "Our flagship earbuds with studio-grade sound, titanium drivers, and the most advanced noise cancellation.",
    longDescription:
      "AirSound Pro Max is the crown jewel of our lineup. Featuring custom titanium-coated drivers, our most advanced hybrid ANC with 6 microphones, and lossless audio transmission. The ergonomic over-ear stem design ensures a secure fit during any activity. With 48-hour battery life and a premium aluminum charging case, the Max sets the standard for wireless audio excellence.",
    price: 99.99,
    compareAtPrice: 149.99,
    cost: 45,
    category: "premium",
    badge: "Flagship",
    rating: 4.9,
    reviewCount: 987,
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1487215273451-3fed1799987b?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=800&fit=crop",
    ],
    features: [
      "Titanium-coated drivers",
      "Hybrid ANC with 6 mics",
      "48-hour total battery life",
      "Lossless audio transmission",
      "Aluminum charging case",
      "Personalized sound profile",
    ],
    specs: {
      driverSize: "12mm titanium dynamic",
      batteryLife: "12h earbuds + 36h case",
      chargingCase: "USB-C, MagSafe, Qi",
      bluetooth: "5.4, 20m range",
      waterResistance: "IPX5",
      weight: "5.1g per earbud",
      microphone: "6-mic hybrid ANC array",
      codecs: "LDAC, aptX HD, AAC, SBC",
    },
    inStock: true,
    bestSeller: true,
    featured: true,
  },
  {
    id: "prod-004",
    slug: "airsound-pro-lite",
    name: "AirSound Pro Lite",
    tagline: "Essential sound, unbeatable value",
    description:
      "Lightweight everyday earbuds with great sound quality and 24-hour battery at an accessible price point.",
    longDescription:
      "AirSound Pro Lite proves that premium sound doesn't have to break the bank. These featherlight earbuds deliver crisp, balanced audio with 8mm drivers optimized for clarity. Perfect for students, commuters, and anyone seeking reliable wireless audio without the premium price tag. Includes a compact charging case that fits in any pocket.",
    price: 39.99,
    compareAtPrice: 59.99,
    cost: 19,
    category: "budget",
    badge: "Value Pick",
    rating: 4.6,
    reviewCount: 4521,
    images: [
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2b46?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&h=800&fit=crop",
    ],
    features: [
      "8mm clarity-optimized drivers",
      "24-hour total battery life",
      "Ultra-lightweight design",
      "Bluetooth 5.2",
      "IPX4 splash resistance",
      "One-touch pairing",
    ],
    specs: {
      driverSize: "8mm dynamic",
      batteryLife: "6h earbuds + 18h case",
      chargingCase: "USB-C",
      bluetooth: "5.2, 10m range",
      waterResistance: "IPX4",
      weight: "3.5g per earbud",
      microphone: "Single MEMS",
      codecs: "AAC, SBC",
    },
    inStock: true,
    bestSeller: true,
  },
  {
    id: "prod-005",
    slug: "airsound-pro-gaming",
    name: "AirSound Pro Gaming",
    tagline: "Dominate with ultra-low latency",
    description:
      "Purpose-built gaming earbuds with 20ms latency, 7.1 virtual surround, and a detachable boom mic.",
    longDescription:
      "AirSound Pro Gaming is engineered for competitive gamers who need every millisecond advantage. With an ultra-low 20ms latency mode via our proprietary 2.4GHz dongle, 7.1 virtual surround sound, and a detachable boom microphone with broadcast-quality clarity. RGB-accented charging case and 36-hour battery ensure you're always ready for the next match.",
    price: 79.99,
    compareAtPrice: 119.99,
    cost: 38,
    category: "gaming",
    badge: "Gaming",
    rating: 4.7,
    reviewCount: 1876,
    images: [
      "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1613040760907-01cdf42c107a?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop",
    ],
    features: [
      "20ms ultra-low latency mode",
      "7.1 virtual surround sound",
      "Detachable boom microphone",
      "2.4GHz gaming dongle included",
      "RGB-accented charging case",
      "36-hour total battery life",
    ],
    specs: {
      driverSize: "10mm gaming-tuned",
      batteryLife: "9h earbuds + 27h case",
      chargingCase: "USB-C with RGB",
      bluetooth: "5.3 + 2.4GHz dongle",
      waterResistance: "IPX4",
      weight: "5.5g per earbud",
      microphone: "Detachable boom + ENC",
      codecs: "AAC, SBC, proprietary 2.4GHz",
    },
    inStock: true,
    featured: true,
  },
  {
    id: "prod-006",
    slug: "airsound-pro-anc",
    name: "AirSound Pro ANC",
    tagline: "Silence the world, hear the music",
    description:
      "Industry-leading hybrid active noise cancellation with transparency mode and 44-hour battery life.",
    longDescription:
      "AirSound Pro ANC features our most advanced noise cancellation technology with 4 hybrid microphones that adapt to your environment in real-time. Switch seamlessly between full ANC, transparency mode, and off with a simple touch. The custom acoustic chamber design delivers rich, immersive sound while blocking up to 45dB of ambient noise. Perfect for travelers, office workers, and anyone who values peace and quiet.",
    price: 89.99,
    compareAtPrice: 139.99,
    cost: 42,
    category: "noise-cancelling",
    badge: "ANC Pro",
    rating: 4.8,
    reviewCount: 2134,
    images: [
      "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1598331668826-d9aedd4ed2e2?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&h=800&fit=crop",
    ],
    features: [
      "Hybrid ANC up to 45dB",
      "Adaptive transparency mode",
      "44-hour total battery life",
      "4-mic environmental sensing",
      "Wind noise reduction",
      "Pressure-free ear fit",
    ],
    specs: {
      driverSize: "11mm ANC-optimized",
      batteryLife: "11h ANC on + 33h case",
      chargingCase: "USB-C, wireless Qi",
      bluetooth: "5.3, 12m range",
      waterResistance: "IPX5",
      weight: "4.9g per earbud",
      microphone: "4-mic hybrid ANC",
      codecs: "LDAC, AAC, SBC",
    },
    inStock: true,
    bestSeller: true,
    featured: true,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, limit);
}

export function getBestSellers(limit = 4): Product[] {
  return products.filter((p) => p.bestSeller).slice(0, limit);
}

export function getFeaturedProducts(limit = 3): Product[] {
  return products.filter((p) => p.featured).slice(0, limit);
}

export const categories = [
  { value: "all", label: "All Products" },
  { value: "premium", label: "Premium" },
  { value: "budget", label: "Budget" },
  { value: "gaming", label: "Gaming" },
  { value: "noise-cancelling", label: "Noise Cancelling" },
] as const;

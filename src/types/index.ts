export type ProductCategory =
  | "all"
  | "premium"
  | "budget"
  | "gaming"
  | "noise-cancelling";

export interface ProductSpecs {
  driverSize: string;
  batteryLife: string;
  chargingCase: string;
  bluetooth: string;
  waterResistance: string;
  weight: string;
  microphone: string;
  codecs: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  price: number;
  compareAtPrice: number;
  cost: number;
  category: ProductCategory;
  badge?: string;
  rating: number;
  reviewCount: number;
  images: string[];
  features: string[];
  specs: ProductSpecs;
  inStock: boolean;
  bestSeller?: boolean;
  featured?: boolean;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  avatar: string;
  rating: number;
  title: string;
  content: string;
  date: string;
  verified: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export type SortOption =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "rating"
  | "name";

export interface ShippingInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface BillingInfo extends ShippingInfo {
  sameAsShipping: boolean;
}

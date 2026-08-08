export type CategoryId = 
  | 'detergents' 
  | 'paper_products' 
  | 'packaging' 
  | 'home_supplies' 
  | 'personal_care' 
  | 'b2b_wholesale';

export interface Category {
  id: CategoryId;
  name: string;
  arName: string;
  iconName: string;
  image: string;
  description: string;
  subcategories: string[];
  productCount: number;
}

export interface Brand {
  id: string;
  name: string;
  arName: string;
  logoUrl?: string;
  isPopular?: boolean;
}

export interface Product {
  id: string;
  name: string;
  arName: string;
  brand: string;
  categoryId: CategoryId;
  subcategory: string;
  description: string;
  price: number; // Retail Price in EGP
  wholesalePrice: number; // Wholesale Price in EGP
  minWholesaleQty: number; // Minimum Qty to qualify for wholesale
  unitSize: string; // e.g. "5 كجم", "1000 منديل", "1.5 لتر"
  stock: number;
  sku: string;
  rating: number;
  reviewsCount: number;
  image: string;
  galleryImages?: string[];
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isNew?: boolean;
  isWholesaleOnly?: boolean;
  tags?: string[];
  specs?: { [key: string]: string };
}

export interface CartItem {
  product: Product;
  quantity: number;
  isWholesaleRate?: boolean;
}

export interface EgyptianGovernorate {
  id: string;
  name: string;
  arName: string;
  shippingFee: number;
  estimatedDays: string;
}

export type PaymentMethod = 'cod' | 'vodafone_cash' | 'card';

export type OrderStatus = 
  | 'pending' 
  | 'confirmed' 
  | 'preparing' 
  | 'out_for_delivery' 
  | 'delivered' 
  | 'cancelled';

export interface TrackingStep {
  status: OrderStatus;
  label: string;
  timestamp: string;
  note?: string;
  completed: boolean;
}

export interface CustomerDetails {
  fullName: string;
  phone: string; // Egyptian phone number
  whatsappSameAsPhone?: boolean;
  email?: string;
  governorateId: string;
  governorateName: string;
  city: string;
  district: string;
  addressDetails: string;
  notes?: string;
  isBusinessAccount?: boolean;
  businessName?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  customer: CustomerDetails;
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: 'unpaid' | 'paid_on_delivery' | 'paid_wallet' | 'paid_card';
  status: OrderStatus;
  trackingHistory: TrackingStep[];
  adminNotes?: string;
}

export interface Coupon {
  code: string;
  discountPercentage: number;
  maxDiscount?: number;
  minSpend?: number;
  description: string;
  isActive: boolean;
}

export interface StoreBranch {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  workingHours: string;
  googleMapsUrl: string;
  isMainBranch?: boolean;
  imageUrl: string;
}

export interface StorePost {
  id: string;
  title: string;
  type: 'photo' | 'video' | 'review' | 'tip';
  imageUrl: string;
  caption: string;
  date: string;
  author: string;
  likesCount: number;
}

export interface WholesaleInquiry {
  id: string;
  date: string;
  companyName: string;
  contactPerson: string;
  phone: string;
  businessType: 'restaurant' | 'cafe' | 'supermarket' | 'office' | 'hotel' | 'other';
  governorate: string;
  estimatedMonthlyBudget?: string;
  requiredItemsDescription: string;
  status: 'new' | 'contacted' | 'fulfilled' | 'closed';
}

export interface FilterState {
  categoryId?: CategoryId | 'all';
  subcategory?: string | 'all';
  brand?: string | 'all';
  searchQuery?: string;
  priceRange: [number, number];
  inStockOnly: boolean;
  wholesaleOnly: boolean;
  sortBy: 'featured' | 'price_low' | 'price_high' | 'best_seller' | 'newest';
}

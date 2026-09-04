// ============================================================
// Taj Mahal Restaurant — Core Type Definitions
// ============================================================

export interface ItemSize {
  id?: string;
  name?: string;
  nameEn?: string;
  nameAr?: string;
  price: number;
}

export interface AddOn {
  id?: string;
  name?: string;
  nameEn?: string;
  nameAr?: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name?: string;
  nameEn: string;
  nameAr: string;
  description?: string;
  descriptionEn: string;
  descriptionAr: string;
  price: number;
  image: string;
  categoryId: string;
  popular: boolean;
  sizes?: ItemSize[];
  addOns?: AddOn[];
}

export interface Category {
  id: string;
  name?: string;
  nameEn: string;
  nameAr: string;
  icon: string;
  image: string;
  description?: string;
  descriptionEn: string;
  descriptionAr: string;
}

export interface CartItem {
  id: string;
  menuItem: MenuItem;
  quantity: number;
  selectedSize?: string | ItemSize;
  selectedAddOns?: string[] | AddOn[];
  specialInstructions?: string;
}

export interface User {
  uid: string;
  email?: string | null;
  phoneNumber?: string | null;
  displayName?: string | null;
  photoURL?: string | null;
  addresses?: Address[];
  favorites?: string[];
}

export interface Address {
  id: string;
  label: string;
  street: string;
  building: string;
  floor: string;
  apartment: string;
  area: string;
  city: string;
  notes?: string;
  isDefault?: boolean;
}

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "preparing"
  | "delivering"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";

export type PaymentMethod =
  | "visa"
  | "mastercard"
  | "meeza"
  | "vodafone_cash"
  | "cash"
  | "cash_on_delivery";

export interface Order {
  id: string;
  userId?: string;
  items: {
    name: string;
    nameAr?: string;
    quantity: number;
    price: number;
  }[];
  subtotal?: number;
  deliveryFee?: number;
  discount?: number;
  total: number;
  status: OrderStatus;
  paymentMethod?: PaymentMethod;
  paymentStatus?: "pending" | "paid" | "failed" | "refunded";
  address?: Address | string;
  notes?: string;
  createdAt?: string;
  date?: string;
  updatedAt?: string;
  estimatedDelivery?: string;
}

export interface PromoCode {
  code: string;
  discountPercent?: number;
  discountAmount?: number;
  minOrder: number;
  maxDiscount: number;
  expiresAt: string;
  active: boolean;
}

export type Language = "en" | "ar";
export type Theme = "light" | "dark";

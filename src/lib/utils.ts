import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return `${Number(price || 0).toFixed(2)} EGP`;
}

export function formatPriceAr(price: number): string {
  return `${Number(price || 0).toFixed(2)} ج.م`;
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 15);
}

export function getImagePlaceholder(category: string): string {
  const placeholders: Record<string, string> = {
    pizza: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop",
    fteer: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?w=400&h=300&fit=crop",
    sweet_pies: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=400&h=300&fit=crop",
    chicken: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400&h=300&fit=crop",
    grills: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop",
    meals: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    shawarma: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400&h=300&fit=crop",
    crepes: "https://images.unsplash.com/photo-1519676867240-f03562e64548?w=400&h=300&fit=crop",
    desserts: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop",
    drinks: "https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?w=400&h=300&fit=crop",
    kitchen: "https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=300&fit=crop",
  };
  return placeholders[category] || placeholders.meals;
}

export function truncateText(text: string, maxLength: number): string {
  if (!text) return "";
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + "...";
}

export function getOrderStatusColor(status: string): string {
  const colors: Record<string, string> = {
    pending: "text-yellow-500",
    confirmed: "text-blue-500",
    preparing: "text-orange-500",
    delivering: "text-purple-500",
    out_for_delivery: "text-purple-500",
    delivered: "text-green-500",
    cancelled: "text-red-500",
  };
  return colors[status] || "text-gray-500";
}

export type UserRole = 'cashier' | 'manager';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Category {
  id: string;
  name: string;
  color: string;
  icon: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  categoryId: string;
  image: string;
  stock: number;
  available: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type OrderStatus = 'pending' | 'paid' | 'cancelled';
export type PaymentMethod = 'cash' | 'card';

export interface Order {
  id: string;
  orderNumber: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  status: OrderStatus;
  paymentMethod?: PaymentMethod;
  createdAt: string;
  paidAt?: string;
  isExternal?: boolean;
}

export interface DashboardStats {
  todaySales: number;
  todayOrders: number;
  revenue: number;
  bestSellingItem: string;
}

export interface Settings {
  taxRate: number;
  currency: string;
  storeName: string;
  enableExternalOrders: boolean;
  soundEnabled: boolean;
}

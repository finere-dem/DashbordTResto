/**
 * Types attendus par le frontend POS
 * Ces types correspondent à l'interface utilisateur actuelle
 */

// ==================== AUTHENTIFICATION ====================

export type UserRole = 'cashier' | 'manager';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  restaurantId?: number; // Récupéré depuis le profil backend
}

// ==================== PRODUITS ====================

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  categoryId: string;
  image: string; // URL unique (première image de imageUrl[])
  stock: number; // ⚠️ Valeur par défaut (backend ne gère pas le stock)
  available: boolean;
  createdAt: string; // ⚠️ Valeur par défaut (backend ne fournit pas)
  updatedAt: string; // ⚠️ Valeur par défaut (backend ne fournit pas)
}

// ==================== CATÉGORIES ====================

export interface Category {
  id: string;
  name: string;
  color: string; // ⚠️ Généré depuis slug ou valeur par défaut
  icon: string; // ⚠️ Généré depuis slug ou valeur par défaut
  productCount: number; // ⚠️ Calculé côté frontend ou backend
}

// ==================== COMMANDES ====================

export type OrderStatus = 'pending' | 'paid' | 'cancelled';
export type PaymentMethod = 'cash' | 'card';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: string; // ⚠️ Généré depuis id : `ORD-${id.padStart(3,'0')}`
  items: CartItem[];
  subtotal: number;
  tax: number; // ⚠️ Calculé depuis subtotal * taxRate
  total: number;
  status: OrderStatus;
  paymentMethod?: PaymentMethod;
  createdAt: string;
  paidAt?: string;
  isExternal?: boolean;
}

// ==================== PARAMÈTRES ====================

export interface Settings {
  taxRate: number; // Par défaut 0.08 si non disponible
  currency: string;
  storeName: string;
  enableExternalOrders: boolean;
  soundEnabled: boolean;
}

// ==================== STATISTIQUES ====================

export interface DashboardStats {
  todaySales: number;
  todayOrders: number;
  revenue: number;
  bestSellingItem: string;
}

// ==================== ANALYTICS ====================

export interface Analytics {
  bestSellingProducts: Array<{
    productId: string;
    productName: string;
    totalSold: number;
    revenue: number;
  }>;
  revenueByCategory: Array<{
    categoryId: string;
    categoryName: string;
    revenue: number;
  }>;
  revenueByDate: Array<{
    date: string;
    revenue: number;
    orders: number;
  }>;
}

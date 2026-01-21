import { User, Product, Category, Order, Settings } from '@/types';

const KEYS = {
  USER: 'pos_user',
  PRODUCTS: 'pos_products',
  CATEGORIES: 'pos_categories',
  ORDERS: 'pos_orders',
  SETTINGS: 'pos_settings',
};

export const storage = {
  getUser: (): User | null => {
    if (typeof window === 'undefined') return null;
    const data = localStorage.getItem(KEYS.USER);
    return data ? JSON.parse(data) : null;
  },

  setUser: (user: User | null) => {
    if (typeof window === 'undefined') return;
    if (user) {
      localStorage.setItem(KEYS.USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(KEYS.USER);
    }
  },

  getProducts: (): Product[] => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(KEYS.PRODUCTS);
    return data ? JSON.parse(data) : [];
  },

  setProducts: (products: Product[]) => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(products));
  },

  getCategories: (): Category[] => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(KEYS.CATEGORIES);
    return data ? JSON.parse(data) : [];
  },

  setCategories: (categories: Category[]) => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(KEYS.CATEGORIES, JSON.stringify(categories));
  },

  getOrders: (): Order[] => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(KEYS.ORDERS);
    return data ? JSON.parse(data) : [];
  },

  setOrders: (orders: Order[]) => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(KEYS.ORDERS, JSON.stringify(orders));
  },

  getSettings: (): Settings => {
    if (typeof window === 'undefined') {
      return {
        taxRate: 0.08,
        currency: 'USD',
        storeName: 'My Restaurant',
        enableExternalOrders: true,
        soundEnabled: true,
      };
    }
    const data = localStorage.getItem(KEYS.SETTINGS);
    return data
      ? JSON.parse(data)
      : {
          taxRate: 0.08,
          currency: 'USD',
          storeName: 'My Restaurant',
          enableExternalOrders: true,
          soundEnabled: true,
        };
  },

  setSettings: (settings: Settings) => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
  },

  clear: () => {
    if (typeof window === 'undefined') return;
    localStorage.clear();
  },
};

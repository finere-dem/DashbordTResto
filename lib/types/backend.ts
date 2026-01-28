/**
 * Types DTO du backend MaliEats (Spring Boot)
 * Ces types correspondent exactement aux réponses du backend
 */

// ==================== AUTHENTIFICATION ====================

export interface AuthResponseDTO {
  access_token: string;
  refresh_token: string;
}

export interface ProfileDTO {
  id: number;
  nom: string;
  email: string;
  phone: string;
  role: {
    libelle: string;
  };
  userType: 'RESTAURANT' | 'DRIVER' | 'CLIENT';
}

// ==================== PRODUITS (FOOD) ====================

export interface FoodDTO {
  id: number;
  title: string; // ⚠️ "title" au lieu de "name"
  description: string;
  price: number; // BigDecimal en backend, number en JSON
  categoryId: number;
  imageUrl: string[]; // ⚠️ Liste d'URLs au lieu d'une seule
  isAvailable: boolean; // ⚠️ "isAvailable" au lieu de "available"
  time: string; // Temps de préparation (ex: "15 min")
  restaurantId: number;
  // stock: ❌ MANQUANT dans le backend
  // createdAt: ❌ MANQUANT dans le DTO
  // updatedAt: ❌ MANQUANT dans le DTO
}

export interface CreateFoodDTO {
  title: string;
  description: string;
  price: number;
  categoryId: number;
  imageUrl: string[];
  isAvailable: boolean;
  time: string;
  restaurantId: number;
}

export interface UpdateFoodDTO extends Partial<CreateFoodDTO> {}

// ==================== CATÉGORIES ====================

export interface CategoryDTO {
  id: number;
  title: string; // ⚠️ "title" au lieu de "name"
  slug: string;
  imageUrl: string; // ⚠️ "imageUrl" au lieu de "icon"/"color"
  // color: ❌ MANQUANT
  // icon: ❌ MANQUANT
  // productCount: ❌ MANQUANT (doit être calculé)
}

export interface CreateCategoryDTO {
  title: string;
  slug: string;
  imageUrl: string;
}

export interface UpdateCategoryDTO extends Partial<CreateCategoryDTO> {}

// ==================== COMMANDES ====================

export type StatutCommande = 'EN_ATTENTE' | 'EN_PREPARATION' | 'PRET' | 'EN_LIVRAISON' | 'LIVREE' | 'ANNULEE';
export type StatutPaiement = 'EN_ATTENTE' | 'PAYE' | 'REFUSE' | 'REMBOURSE';

export interface OrderItemDTO {
  id: number;
  foodId: number;
  foodTitle: string;
  quantity: number;
  price: number; // BigDecimal en backend, number en JSON
}

export interface OrderDTO {
  id: number;
  temporaryId: string; // ⚠️ Pas de "orderNumber" au format "ORD-001"
  securityCode: string;
  orderItems: OrderItemDTO[]; // ⚠️ "orderItems" au lieu de "items"
  orderTotal: number; // ⚠️ "orderTotal" au lieu de "subtotal" (BigDecimal en backend)
  deliveryFee: number; // BigDecimal en backend
  grandTotal: number; // ⚠️ "grandTotal" au lieu de "total" (BigDecimal en backend)
  orderStatus: StatutCommande; // ⚠️ Enum au lieu de string
  paymentMethod: string;
  paymentStatus: StatutPaiement;
  orderDate: string; // ⚠️ "orderDate" au lieu de "createdAt" (LocalDateTime en backend, ISO string en JSON)
  restaurantId: number;
  // isExternal: ❌ MANQUANT
  // paidAt: ❌ MANQUANT
  // tax: ❌ MANQUANT (doit être calculé)
}

export interface CreateOrderDTO {
  orderItems: Array<{
    productId: number;
    quantity: number;
  }>;
  paymentMethod: 'cash' | 'card';
  restaurantId: number;
  isExternal?: boolean;
}

export interface UpdateOrderStatusDTO {
  status: StatutCommande;
}

// ==================== SETTINGS (À créer côté backend - TODO) ====================

export interface SettingsDTO {
  taxRate: number;
  currency: string;
  storeName: string;
  enableExternalOrders: boolean;
  soundEnabled: boolean;
}

// ==================== STATISTIQUES (À créer côté backend - TODO) ====================

export interface TodayStatsDTO {
  todayRevenue: number;
  todayOrders: number;
  totalRevenue: number;
  totalOrders: number;
}

export interface BestSellingProductDTO {
  productId: number;
  productName: string;
  totalSold: number;
  revenue: number;
}

export interface RevenueByCategoryDTO {
  categoryId: number;
  categoryName: string;
  revenue: number;
}

export interface RevenueByDateDTO {
  date: string;
  revenue: number;
  orders: number;
}

export interface AnalyticsDTO {
  bestSellingProducts: BestSellingProductDTO[];
  revenueByCategory: RevenueByCategoryDTO[];
  revenueByDate: RevenueByDateDTO[];
}

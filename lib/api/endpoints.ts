/**
 * Constantes des endpoints API MaliEats
 * IMPORTANT: uniquement des PATHS relatifs.
 * Les URLs absolues sont construites par Axios via baseURL (cf. lib/api/http.ts).
 */

export const API_ENDPOINTS = {
  // Authentification
  AUTH: {
    LOGIN: `/connexion`,
    LOGOUT: `/deconnexion`,
    REFRESH: `/refresh-token`,
    PROFILE: `/profil`,
  },

  // Produits (Food)
  FOOD: {
    LIST: `/api/food`,
    GET_BY_ID: (id: string | number) => `/api/food/${id}`,
    CREATE: `/api/food`,
    UPDATE: (id: string | number) => `/api/food/update/${id}`,
    DELETE: (id: string | number) => `/api/food/${id}`,
    UPDATE_AVAILABILITY: (id: string | number) => `/api/food/${id}`,
    BY_RESTAURANT: (restaurantId: string | number) => `/api/food/restaurant/${restaurantId}`,
    SEARCH: `/api/food/search`,
    BY_CATEGORY: (categoryTitle: string) => `/api/food/category/${categoryTitle}`,
  },

  // Catégories
  CATEGORY: {
    LIST: `/api/category`,
    GET_BY_ID: (id: string | number) => `/api/category/${id}`,
    CREATE: `/api/category`,
    UPDATE: (id: string | number) => `/api/category/${id}`,
    DELETE: (id: string | number) => `/api/category/${id}`,
  },

  // Commandes
  ORDER: {
    LIST: `/api/order/orderslist`,
    GET_BY_ID: (id: string | number) => `/api/order/${id}`,
    CREATE: `/api/order`,
    UPDATE_STATUS: (id: string | number) => `/api/order/status/${id}`,
    BY_RESTAURANT: (restaurantId: string | number) => `/api/order/orderslist/${restaurantId}`,
  },

  // Settings (À créer côté backend - TODO)
  SETTINGS: {
    GET: `/api/settings`,
    UPDATE: `/api/settings`,
  },

  // Statistiques (À créer côté backend - TODO)
  STATS: {
    TODAY: `/api/order/stats/today`,
    ANALYTICS: `/api/order/analytics`,
  },

  // Webhooks (À créer côté backend - TODO)
  WEBHOOKS: {
    EXTERNAL_ORDERS: `/api/webhooks/external-orders`,
    GET_EXTERNAL_ORDERS: `/api/webhooks/external-orders`,
  },
} as const;

/**
 * Service de gestion des commandes
 * Gère le CRUD des commandes via l'API backend
 */

import http from '@/lib/api/http';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import { OrderDTO, CreateOrderDTO, UpdateOrderStatusDTO, StatutCommande } from '@/lib/types/backend';
import { Order, CartItem } from '@/lib/types/frontend';
import { mapOrderToFrontend, mapOrdersToFrontend } from '@/lib/mappers/orderMapper';

/**
 * Taux de taxe par défaut (sera remplacé par les settings quand disponibles)
 */
const DEFAULT_TAX_RATE = 0.08;

/**
 * Service des commandes
 */
export const orderService = {
  /**
   * Liste toutes les commandes
   * @param restaurantId L'ID du restaurant (optionnel, mais recommandé)
   * @param taxRate Le taux de taxe pour le calcul (optionnel)
   * @returns Liste des commandes
   */
  async list(restaurantId?: number | string, taxRate: number = DEFAULT_TAX_RATE): Promise<Order[]> {
    try {
      let url: string = API_ENDPOINTS.ORDER.LIST;
      if (restaurantId) {
        url = API_ENDPOINTS.ORDER.BY_RESTAURANT(restaurantId);
      }
      const response = await http.get<OrderDTO[]>(url);
      const orders = response.data;
      return mapOrdersToFrontend(orders, taxRate);
    } catch (error) {
      console.error('List orders error:', error);
      throw error;
    }
  },

  /**
   * Liste les commandes d'un restaurant
   * @param restaurantId L'ID du restaurant
   * @param taxRate Le taux de taxe pour le calcul (optionnel)
   * @returns Liste des commandes du restaurant
   */
  async listByRestaurant(
    restaurantId: number | string,
    taxRate: number = DEFAULT_TAX_RATE
  ): Promise<Order[]> {
    try {
      const response = await http.get<OrderDTO[]>(API_ENDPOINTS.ORDER.BY_RESTAURANT(restaurantId));
      const orders = response.data;
      return mapOrdersToFrontend(orders, taxRate);
    } catch (error) {
      console.error('List orders by restaurant error:', error);
      throw error;
    }
  },

  /**
   * Récupère une commande par son ID
   * @param id L'ID de la commande
   * @param taxRate Le taux de taxe pour le calcul (optionnel)
   * @returns La commande
   */
  async getById(id: string | number, taxRate: number = DEFAULT_TAX_RATE): Promise<Order> {
    try {
      const response = await http.get<OrderDTO>(API_ENDPOINTS.ORDER.GET_BY_ID(id));
      const order = response.data;
      return mapOrderToFrontend(order, taxRate);
    } catch (error) {
      console.error('Get order by id error:', error);
      throw error;
    }
  },

  /**
   * Crée une nouvelle commande
   * @param items Les items de la commande
   * @param paymentMethod La méthode de paiement
   * @param restaurantId L'ID du restaurant (requis)
   * @param isExternal Si la commande est externe (optionnel)
   * @returns La commande créée
   */
  async create(
    items: CartItem[],
    paymentMethod: 'cash' | 'card',
    restaurantId: number,
    isExternal: boolean = false
  ): Promise<Order> {
    try {
      const createDTO: CreateOrderDTO = {
        orderItems: items.map((item) => ({
          productId: parseInt(item.product.id),
          quantity: item.quantity,
        })),
        paymentMethod,
        restaurantId,
        isExternal,
      };

      const response = await http.post<OrderDTO>(API_ENDPOINTS.ORDER.CREATE, createDTO);
      const order = response.data;
      // Utiliser le taux de taxe par défaut (sera remplacé par settings plus tard)
      return mapOrderToFrontend(order, DEFAULT_TAX_RATE);
    } catch (error) {
      console.error('Create order error:', error);
      throw error;
    }
  },

  /**
   * Met à jour le statut d'une commande
   * @param id L'ID de la commande
   * @param status Le nouveau statut
   * @param taxRate Le taux de taxe pour le calcul (optionnel)
   * @returns La commande mise à jour
   */
  async updateStatus(
    id: string | number,
    status: 'pending' | 'paid' | 'cancelled',
    taxRate: number = DEFAULT_TAX_RATE
  ): Promise<Order> {
    try {
      // Mapper le statut frontend vers backend
      let backendStatus: StatutCommande;
      switch (status) {
        case 'cancelled':
          backendStatus = 'ANNULEE';
          break;
        case 'paid':
          // Pour "paid", on peut mettre EN_PREPARATION ou PRET selon la logique métier
          backendStatus = 'EN_PREPARATION';
          break;
        case 'pending':
        default:
          backendStatus = 'EN_ATTENTE';
          break;
      }

      const updateDTO: UpdateOrderStatusDTO = {
        status: backendStatus,
      };

      // ⚠️ Backend utilise POST /api/order/status/{id}?status=... au lieu de PUT
      const response = await http.post<OrderDTO>(
        `${API_ENDPOINTS.ORDER.UPDATE_STATUS(id)}?status=${backendStatus}`,
        updateDTO
      );
      const order = response.data;
      return mapOrderToFrontend(order, taxRate);
    } catch (error) {
      console.error('Update order status error:', error);
      throw error;
    }
  },
};

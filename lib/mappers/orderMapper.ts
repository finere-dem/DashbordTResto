/**
 * Mappers pour les commandes
 * Conversion entre OrderDTO (backend) et Order (frontend)
 */

import { OrderDTO, StatutCommande, StatutPaiement } from '@/lib/types/backend';
import { Order, OrderStatus, CartItem, Product } from '@/lib/types/frontend';

/**
 * Taux de taxe par défaut (8%) si non disponible dans les settings
 */
const DEFAULT_TAX_RATE = 0.08;

/**
 * Génère un numéro de commande depuis l'ID
 * @param id L'ID de la commande
 * @returns Le numéro de commande au format "ORD-001"
 */
function generateOrderNumber(id: number | string): string {
  const numId = typeof id === 'string' ? parseInt(id, 10) : id;
  return `ORD-${String(numId).padStart(3, '0')}`;
}

/**
 * Mappe le statut backend vers le statut frontend
 * @param orderStatus Le statut de commande backend
 * @param paymentStatus Le statut de paiement backend
 * @returns Le statut frontend
 */
function mapOrderStatus(orderStatus: StatutCommande, paymentStatus: StatutPaiement): OrderStatus {
  // Si annulée, retourner cancelled
  if (orderStatus === 'ANNULEE') {
    return 'cancelled';
  }
  // Si payé, retourner paid
  if (paymentStatus === 'PAYE') {
    return 'paid';
  }
  // Sinon, pending
  return 'pending';
}

/**
 * Mappe les orderItems backend vers items frontend
 * @param orderItems Les items DTO du backend
 * @returns Les items frontend (CartItem[])
 */
function mapOrderItemsToCartItems(orderItems: OrderDTO['orderItems']): CartItem[] {
  return orderItems.map((item) => {
    // Créer un Product minimal depuis les infos de l'item
    const product: Product = {
      id: item.foodId.toString(),
      name: item.foodTitle || 'Produit',
      description: '',
      price: typeof item.price === 'number' ? item.price : Number(item.price),
      categoryId: '', // Non disponible dans OrderItemDTO
      image: '', // Non disponible dans OrderItemDTO
      stock: 0,
      available: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return {
      product,
      quantity: item.quantity,
    };
  });
}

/**
 * Calcule la taxe depuis le subtotal et le taux
 * @param subtotal Le sous-total
 * @param taxRate Le taux de taxe (par défaut 0.08)
 * @returns La taxe calculée
 */
function calculateTax(subtotal: number, taxRate: number = DEFAULT_TAX_RATE): number {
  return subtotal * taxRate;
}

/**
 * Convertit OrderDTO (backend) vers Order (frontend)
 * @param order La commande DTO du backend
 * @param taxRate Le taux de taxe (optionnel, par défaut 0.08)
 * @returns La commande frontend
 */
export function mapOrderToFrontend(order: OrderDTO, taxRate: number = DEFAULT_TAX_RATE): Order {
  // Calculer les montants
  const subtotal = typeof order.orderTotal === 'number' ? order.orderTotal : Number(order.orderTotal);
  const tax = calculateTax(subtotal, taxRate);
  const total = typeof order.grandTotal === 'number' ? order.grandTotal : Number(order.grandTotal);

  // Mapper les items
  const items = mapOrderItemsToCartItems(order.orderItems);

  // Mapper le statut
  const status = mapOrderStatus(order.orderStatus, order.paymentStatus);

  // Générer le numéro de commande
  const orderNumber = generateOrderNumber(order.id);

  // Déterminer la date de paiement
  const paidAt = order.paymentStatus === 'PAYE' ? order.orderDate : undefined;

  return {
    id: order.id.toString(),
    orderNumber,
    items,
    subtotal,
    tax,
    total,
    status,
    paymentMethod: (order.paymentMethod as 'cash' | 'card') || 'cash',
    isExternal: false, // ⚠️ Par défaut (backend ne fournit pas ce champ)
    createdAt: order.orderDate,
    paidAt,
  };
}

/**
 * Convertit une liste de OrderDTO vers Order[]
 * @param orders Liste des commandes DTO du backend
 * @param taxRate Le taux de taxe (optionnel)
 * @returns Liste des commandes frontend
 */
export function mapOrdersToFrontend(orders: OrderDTO[], taxRate: number = DEFAULT_TAX_RATE): Order[] {
  return orders.map((order) => mapOrderToFrontend(order, taxRate));
}

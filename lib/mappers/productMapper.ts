/**
 * Mappers pour les produits (Food)
 * Conversion entre FoodDTO (backend) et Product (frontend)
 */

import { FoodDTO, CreateFoodDTO } from '@/lib/types/backend';
import { Product } from '@/lib/types/frontend';

/**
 * Valeur par défaut pour le stock (backend ne gère pas le stock)
 */
const DEFAULT_STOCK = 999;

/**
 * Convertit FoodDTO (backend) vers Product (frontend)
 * @param food Le produit DTO du backend
 * @returns Le produit frontend
 */
export function mapFoodToProduct(food: FoodDTO): Product {
  return {
    id: food.id.toString(),
    name: food.title, // ⚠️ "title" → "name"
    description: food.description || '',
    price: typeof food.price === 'number' ? food.price : Number(food.price),
    categoryId: food.categoryId.toString(),
    image: food.imageUrl?.[0] || '', // ⚠️ Prendre la première image de la liste
    stock: DEFAULT_STOCK, // ⚠️ Valeur par défaut (backend ne gère pas le stock)
    available: food.isAvailable, // ⚠️ "isAvailable" → "available"
    createdAt: new Date().toISOString(), // ⚠️ Valeur par défaut (backend ne fournit pas)
    updatedAt: new Date().toISOString(), // ⚠️ Valeur par défaut (backend ne fournit pas)
  };
}

/**
 * Convertit Product (frontend) vers CreateFoodDTO (backend)
 * @param product Le produit frontend
 * @param restaurantId L'ID du restaurant (requis par le backend)
 * @returns Le DTO de création backend
 */
export function mapProductToCreateFood(product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>, restaurantId: number): CreateFoodDTO {
  return {
    title: product.name, // ⚠️ "name" → "title"
    description: product.description,
    price: product.price,
    categoryId: parseInt(product.categoryId),
    imageUrl: product.image ? [product.image] : [], // ⚠️ Convertir en liste
    isAvailable: product.available, // ⚠️ "available" → "isAvailable"
    time: '15 min', // ⚠️ Valeur par défaut (backend requiert ce champ)
    restaurantId: restaurantId,
  };
}

/**
 * Convertit Product (frontend) vers UpdateFoodDTO (backend)
 * @param product Le produit frontend (peut être partiel pour update)
 * @param restaurantId L'ID du restaurant
 * @returns Le DTO de mise à jour backend
 */
export function mapProductToUpdateFood(
  product: Partial<Product>,
  restaurantId: number
): Partial<CreateFoodDTO> {
  const update: Partial<CreateFoodDTO> = {};

  if (product.name !== undefined) {
    update.title = product.name;
  }
  if (product.description !== undefined) {
    update.description = product.description;
  }
  if (product.price !== undefined) {
    update.price = product.price;
  }
  if (product.categoryId !== undefined) {
    update.categoryId = parseInt(product.categoryId);
  }
  if (product.image !== undefined) {
    update.imageUrl = product.image ? [product.image] : [];
  }
  if (product.available !== undefined) {
    update.isAvailable = product.available;
  }
  if (restaurantId !== undefined) {
    update.restaurantId = restaurantId;
  }

  return update;
}

/**
 * Convertit une liste de FoodDTO vers Product[]
 * @param foods Liste des produits DTO du backend
 * @returns Liste des produits frontend
 */
export function mapFoodsToProducts(foods: FoodDTO[]): Product[] {
  return foods.map(mapFoodToProduct);
}

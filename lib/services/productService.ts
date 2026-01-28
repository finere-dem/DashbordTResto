/**
 * Service de gestion des produits (Food)
 * Gère le CRUD des produits via l'API backend
 */

import http from '@/lib/api/http';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import { FoodDTO, CreateFoodDTO, UpdateFoodDTO } from '@/lib/types/backend';
import { Product } from '@/lib/types/frontend';
import { mapFoodToProduct, mapFoodsToProducts, mapProductToCreateFood, mapProductToUpdateFood } from '@/lib/mappers/productMapper';

/**
 * Service des produits
 */
export const productService = {
  /**
   * Liste tous les produits
   * @returns Liste des produits
   */
  async list(): Promise<Product[]> {
    try {
      const response = await http.get<FoodDTO[]>(API_ENDPOINTS.FOOD.LIST);
      const foods = response.data;
      return mapFoodsToProducts(foods);
    } catch (error) {
      console.error('List products error:', error);
      throw error;
    }
  },

  /**
   * Liste les produits d'un restaurant
   * @param restaurantId L'ID du restaurant
   * @returns Liste des produits du restaurant
   */
  async listByRestaurant(restaurantId: number | string): Promise<Product[]> {
    try {
      const response = await http.get<FoodDTO[]>(API_ENDPOINTS.FOOD.BY_RESTAURANT(restaurantId));
      const foods = response.data;
      return mapFoodsToProducts(foods);
    } catch (error) {
      console.error('List products by restaurant error:', error);
      throw error;
    }
  },

  /**
   * Récupère un produit par son ID
   * @param id L'ID du produit
   * @returns Le produit
   */
  async getById(id: string | number): Promise<Product> {
    try {
      const response = await http.get<FoodDTO>(API_ENDPOINTS.FOOD.GET_BY_ID(id));
      const food = response.data;
      return mapFoodToProduct(food);
    } catch (error) {
      console.error('Get product by id error:', error);
      throw error;
    }
  },

  /**
   * Crée un nouveau produit
   * @param product Le produit à créer (sans id, createdAt, updatedAt)
   * @param restaurantId L'ID du restaurant (requis par le backend)
   * @returns Le produit créé
   */
  async create(product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>, restaurantId: number): Promise<Product> {
    try {
      const createDTO = mapProductToCreateFood(product, restaurantId);
      const response = await http.post<FoodDTO>(API_ENDPOINTS.FOOD.CREATE, createDTO);
      const food = response.data;
      return mapFoodToProduct(food);
    } catch (error) {
      console.error('Create product error:', error);
      throw error;
    }
  },

  /**
   * Met à jour un produit
   * @param id L'ID du produit
   * @param product Les données à mettre à jour (partielles)
   * @param restaurantId L'ID du restaurant
   * @returns Le produit mis à jour
   */
  async update(
    id: string | number,
    product: Partial<Product>,
    restaurantId: number
  ): Promise<Product> {
    try {
      const updateDTO = mapProductToUpdateFood(product, restaurantId);
      const response = await http.put<FoodDTO>(API_ENDPOINTS.FOOD.UPDATE(id), updateDTO);
      const food = response.data;
      return mapFoodToProduct(food);
    } catch (error) {
      console.error('Update product error:', error);
      throw error;
    }
  },

  /**
   * Supprime un produit
   * @param id L'ID du produit
   */
  async delete(id: string | number): Promise<void> {
    try {
      await http.delete(API_ENDPOINTS.FOOD.DELETE(id));
    } catch (error) {
      console.error('Delete product error:', error);
      throw error;
    }
  },

  /**
   * Met à jour la disponibilité d'un produit
   * @param id L'ID du produit
   * @param isAvailable La nouvelle disponibilité
   * @returns Le produit mis à jour
   */
  async updateAvailability(id: string | number, isAvailable: boolean): Promise<Product> {
    try {
      const response = await http.patch<FoodDTO>(
        `${API_ENDPOINTS.FOOD.UPDATE_AVAILABILITY(id)}?isAvailable=${isAvailable}`
      );
      const food = response.data;
      return mapFoodToProduct(food);
    } catch (error) {
      console.error('Update product availability error:', error);
      throw error;
    }
  },

  /**
   * Recherche des produits
   * @param query La requête de recherche
   * @returns Liste des produits correspondants
   */
  async search(query: string): Promise<Product[]> {
    try {
      const response = await http.get<FoodDTO[]>(`${API_ENDPOINTS.FOOD.SEARCH}?query=${encodeURIComponent(query)}`);
      const foods = response.data;
      return mapFoodsToProducts(foods);
    } catch (error) {
      console.error('Search products error:', error);
      throw error;
    }
  },
};

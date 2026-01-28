/**
 * Service de gestion des catégories
 * Gère le CRUD des catégories via l'API backend
 */

import http from '@/lib/api/http';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import { CategoryDTO, CreateCategoryDTO, UpdateCategoryDTO } from '@/lib/types/backend';
import { Category } from '@/lib/types/frontend';
import {
  mapCategoryToFrontend,
  mapCategoriesToFrontend,
  mapCategoryToCreateDTO,
} from '@/lib/mappers/categoryMapper';

/**
 * Service des catégories
 */
export const categoryService = {
  /**
   * Liste toutes les catégories
   * @returns Liste des catégories
   */
  async list(): Promise<Category[]> {
    try {
      const response = await http.get<CategoryDTO[]>(API_ENDPOINTS.CATEGORY.LIST);
      const categories = response.data;
      // ⚠️ productCount doit être calculé séparément
      // Pour l'instant, on utilise 0 (sera mis à jour si on a accès aux produits)
      return mapCategoriesToFrontend(categories);
    } catch (error) {
      console.error('List categories error:', error);
      throw error;
    }
  },

  /**
   * Liste les catégories avec le nombre de produits
   * @param productCounts Map des counts par catégorie (optionnel)
   * @returns Liste des catégories avec productCount
   */
  async listWithCounts(productCounts?: Map<number, number>): Promise<Category[]> {
    try {
      const response = await http.get<CategoryDTO[]>(API_ENDPOINTS.CATEGORY.LIST);
      const categories = response.data;
      return mapCategoriesToFrontend(categories, productCounts);
    } catch (error) {
      console.error('List categories with counts error:', error);
      throw error;
    }
  },

  /**
   * Récupère une catégorie par son ID
   * @param id L'ID de la catégorie
   * @param productCount Le nombre de produits (optionnel)
   * @returns La catégorie
   */
  async getById(id: string | number, productCount: number = 0): Promise<Category> {
    try {
      const response = await http.get<CategoryDTO>(API_ENDPOINTS.CATEGORY.GET_BY_ID(id));
      const category = response.data;
      return mapCategoryToFrontend(category, productCount);
    } catch (error) {
      console.error('Get category by id error:', error);
      throw error;
    }
  },

  /**
   * Crée une nouvelle catégorie
   * @param category La catégorie à créer (sans id, productCount)
   * @returns La catégorie créée
   */
  async create(category: Omit<Category, 'id' | 'productCount'>): Promise<Category> {
    try {
      const createDTO = mapCategoryToCreateDTO(category);
      const response = await http.post<CategoryDTO>(API_ENDPOINTS.CATEGORY.CREATE, createDTO);
      const categoryDTO = response.data;
      return mapCategoryToFrontend(categoryDTO, 0);
    } catch (error) {
      console.error('Create category error:', error);
      throw error;
    }
  },

  /**
   * Met à jour une catégorie
   * @param id L'ID de la catégorie
   * @param category Les données à mettre à jour (partielles)
   * @returns La catégorie mise à jour
   */
  async update(id: string | number, category: Partial<Category>): Promise<Category> {
    try {
      // Mapper les champs frontend vers backend
      const updateDTO: UpdateCategoryDTO = {};
      if (category.name !== undefined) {
        updateDTO.title = category.name;
      }
      if (category.icon !== undefined) {
        updateDTO.imageUrl = category.icon;
      }
      // slug sera généré côté backend ou doit être fourni

      const response = await http.put<CategoryDTO>(API_ENDPOINTS.CATEGORY.UPDATE(id), updateDTO);
      const categoryDTO = response.data;
      // ⚠️ productCount doit être récupéré séparément
      return mapCategoryToFrontend(categoryDTO, 0);
    } catch (error) {
      console.error('Update category error:', error);
      throw error;
    }
  },

  /**
   * Supprime une catégorie
   * @param id L'ID de la catégorie
   */
  async delete(id: string | number): Promise<void> {
    try {
      await http.delete(API_ENDPOINTS.CATEGORY.DELETE(id));
    } catch (error) {
      console.error('Delete category error:', error);
      throw error;
    }
  },
};

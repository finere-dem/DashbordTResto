'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Product, Category } from '@/types';
import { productService } from '@/lib/services/productService';
import { categoryService } from '@/lib/services/categoryService';
import { useAuth } from './AuthContext';

interface ProductContextType {
  products: Product[];
  categories: Category[];
  isLoading: boolean;
  error: string | null;
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateProduct: (id: string, product: Partial<Product>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  addCategory: (category: Omit<Category, 'id' | 'productCount'>) => Promise<void>;
  updateCategory: (id: string, category: Partial<Category>) => Promise<void>;
  deleteCategory: (id: string) => Promise<void>;
  refreshProducts: () => Promise<void>;
  refreshCategories: () => Promise<void>;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export function ProductProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { restaurantId } = useAuth();

  const loadProducts = useCallback(async () => {
    if (!restaurantId) {
      setIsLoading(false);
      return;
    }

    try {
      setError(null);
      const fetchedProducts = await productService.listByRestaurant(restaurantId);
      setProducts(fetchedProducts);
    } catch (err) {
      console.error('Error loading products:', err);
      setError('Failed to load products');
      setProducts([]);
    } finally {
      setIsLoading(false);
    }
  }, [restaurantId]);

  const loadCategories = useCallback(async () => {
    try {
      setError(null);
      const fetchedCategories = await categoryService.list();
      
      // Calculer productCount pour chaque catégorie
      const categoriesWithCounts = fetchedCategories.map((cat) => {
        const count = products.filter((p) => p.categoryId === cat.id).length;
        return { ...cat, productCount: count };
      });
      
      setCategories(categoriesWithCounts);
    } catch (err) {
      console.error('Error loading categories:', err);
      setError('Failed to load categories');
      setCategories([]);
    }
  }, [products]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  const addProduct = async (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (!restaurantId) {
      throw new Error('Restaurant ID is required');
    }

    try {
      setError(null);
      const newProduct = await productService.create(product, restaurantId);
      setProducts((prev) => [newProduct, ...prev]);
      await loadCategories(); // Recharger pour mettre à jour les counts
    } catch (err) {
      console.error('Error adding product:', err);
      setError('Failed to add product');
      throw err;
    }
  };

  const updateProduct = async (id: string, productUpdate: Partial<Product>) => {
    if (!restaurantId) {
      throw new Error('Restaurant ID is required');
    }

    try {
      setError(null);
      const updatedProduct = await productService.update(id, productUpdate, restaurantId);
      setProducts((prev) => prev.map((p) => (p.id === id ? updatedProduct : p)));
      await loadCategories(); // Recharger pour mettre à jour les counts
    } catch (err) {
      console.error('Error updating product:', err);
      setError('Failed to update product');
      throw err;
    }
  };

  const deleteProduct = async (id: string) => {
    try {
      setError(null);
      await productService.delete(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
      await loadCategories(); // Recharger pour mettre à jour les counts
    } catch (err) {
      console.error('Error deleting product:', err);
      setError('Failed to delete product');
      throw err;
    }
  };

  const addCategory = async (category: Omit<Category, 'id' | 'productCount'>) => {
    try {
      setError(null);
      const newCategory = await categoryService.create(category);
      setCategories((prev) => [newCategory, ...prev]);
    } catch (err) {
      console.error('Error adding category:', err);
      setError('Failed to add category');
      throw err;
    }
  };

  const updateCategory = async (id: string, categoryUpdate: Partial<Category>) => {
    try {
      setError(null);
      const updatedCategory = await categoryService.update(id, categoryUpdate);
      setCategories((prev) => prev.map((c) => (c.id === id ? updatedCategory : c)));
    } catch (err) {
      console.error('Error updating category:', err);
      setError('Failed to update category');
      throw err;
    }
  };

  const deleteCategory = async (id: string) => {
    try {
      setError(null);
      await categoryService.delete(id);
      setCategories((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      console.error('Error deleting category:', err);
      setError('Failed to delete category');
      throw err;
    }
  };

  const refreshProducts = async () => {
    await loadProducts();
  };

  const refreshCategories = async () => {
    await loadCategories();
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        categories,
        isLoading,
        error,
        addProduct,
        updateProduct,
        deleteProduct,
        addCategory,
        updateCategory,
        deleteCategory,
        refreshProducts,
        refreshCategories,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
}

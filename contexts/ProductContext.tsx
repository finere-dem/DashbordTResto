'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, Category } from '@/types';
import { storage } from '@/lib/localStorage';
import { initialProducts, initialCategories } from '@/lib/mockData';

interface ProductContextType {
  products: Product[];
  categories: Category[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  addCategory: (category: Omit<Category, 'id'>) => void;
  updateCategory: (id: string, category: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export function ProductProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    const savedProducts = storage.getProducts();
    const savedCategories = storage.getCategories();

    if (savedProducts.length === 0) {
      setProducts(initialProducts);
      storage.setProducts(initialProducts);
    } else {
      setProducts(savedProducts);
    }

    if (savedCategories.length === 0) {
      setCategories(initialCategories);
      storage.setCategories(initialCategories);
    } else {
      setCategories(savedCategories);
    }
  }, []);

  const addProduct = (product: Omit<Product, 'id'>) => {
    const newProduct = {
      ...product,
      id: Date.now().toString(),
    };
    const updated = [...products, newProduct];
    setProducts(updated);
    storage.setProducts(updated);
  };

  const updateProduct = (id: string, productUpdate: Partial<Product>) => {
    const updated = products.map((p) =>
      p.id === id ? { ...p, ...productUpdate } : p
    );
    setProducts(updated);
    storage.setProducts(updated);
  };

  const deleteProduct = (id: string) => {
    const updated = products.filter((p) => p.id !== id);
    setProducts(updated);
    storage.setProducts(updated);
  };

  const addCategory = (category: Omit<Category, 'id'>) => {
    const newCategory = {
      ...category,
      id: Date.now().toString(),
    };
    const updated = [...categories, newCategory];
    setCategories(updated);
    storage.setCategories(updated);
  };

  const updateCategory = (id: string, categoryUpdate: Partial<Category>) => {
    const updated = categories.map((c) =>
      c.id === id ? { ...c, ...categoryUpdate } : c
    );
    setCategories(updated);
    storage.setCategories(updated);
  };

  const deleteCategory = (id: string) => {
    const updated = categories.filter((c) => c.id !== id);
    setCategories(updated);
    storage.setCategories(updated);
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        categories,
        addProduct,
        updateProduct,
        deleteProduct,
        addCategory,
        updateCategory,
        deleteCategory,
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

'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { CategoryForm } from '@/components/CategoryForm';
import { useProducts } from '@/contexts/ProductContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Plus, Pencil, Trash2, FolderOpen } from 'lucide-react';
import { toast } from 'sonner';
import { Toaster } from '@/components/ui/sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Category } from '@/types';

export default function CategoriesPage() {
  const { categories, products, addCategory, updateCategory, deleteCategory } =
    useProducts();
  const [showForm, setShowForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | undefined>();
  const [deletingCategory, setDeletingCategory] = useState<Category | null>(null);

  const handleEdit = (category: Category) => {
    setEditingCategory(category);
    setShowForm(true);
  };

  const handleAdd = () => {
    setEditingCategory(undefined);
    setShowForm(true);
  };

  const handleSave = (categoryData: Omit<Category, 'id'>) => {
    if (editingCategory) {
      updateCategory(editingCategory.id, categoryData);
      toast.success('Category updated successfully');
    } else {
      addCategory(categoryData);
      toast.success('Category created successfully');
    }
  };

  const handleDelete = () => {
    if (deletingCategory) {
      const categoryProducts = products.filter(
        (p) => p.categoryId === deletingCategory.id
      );

      if (categoryProducts.length > 0) {
        toast.error(
          `Cannot delete category with ${categoryProducts.length} products`
        );
        setDeletingCategory(null);
        return;
      }

      deleteCategory(deletingCategory.id);
      toast.success('Category deleted successfully');
      setDeletingCategory(null);
    }
  };

  const getProductCount = (categoryId: string) => {
    return products.filter((p) => p.categoryId === categoryId).length;
  };

  return (
    <DashboardLayout>
      <Toaster />
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Categories</h1>
            <p className="text-muted-foreground mt-1">
              Organize your products by category
            </p>
          </div>
          <Button onClick={handleAdd} className="gap-2">
            <Plus className="h-5 w-5" />
            Add Category
          </Button>
        </div>

        {categories.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <FolderOpen className="h-16 w-16 text-muted-foreground/50 mb-4" />
            <h3 className="text-xl font-semibold mb-2">No categories yet</h3>
            <p className="text-muted-foreground mb-4">
              Create your first category to organize products
            </p>
            <Button onClick={handleAdd} className="gap-2">
              <Plus className="h-5 w-5" />
              Add Category
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {categories.map((category) => (
              <Card key={category.id} className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div
                    className={`w-16 h-16 rounded-2xl ${category.color} flex items-center justify-center text-3xl`}
                  >
                    {category.icon}
                  </div>
                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleEdit(category)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-destructive hover:text-destructive"
                      onClick={() => setDeletingCategory(category)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-xl">{category.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {getProductCount(category.id)} products
                  </p>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      <CategoryForm
        open={showForm}
        onClose={() => {
          setShowForm(false);
          setEditingCategory(undefined);
        }}
        category={editingCategory}
        onSave={handleSave}
      />

      <AlertDialog
        open={!!deletingCategory}
        onOpenChange={() => setDeletingCategory(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Category</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{deletingCategory?.name}"?
              {deletingCategory &&
                getProductCount(deletingCategory.id) > 0 && (
                  <span className="block mt-2 text-destructive font-semibold">
                    Warning: This category has{' '}
                    {getProductCount(deletingCategory.id)} products. Please
                    reassign or delete them first.
                  </span>
                )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </DashboardLayout>
  );
}

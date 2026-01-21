'use client';

import { useState, useEffect } from 'react';
import { Category } from '@/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';

interface CategoryFormProps {
  open: boolean;
  onClose: () => void;
  category?: Category;
  onSave: (category: Omit<Category, 'id'>) => void;
}

const emojiOptions = ['🍔', '🍕', '🍟', '🥤', '🍰', '🌮', '🍣', '🍜', '🥗', '🍗'];
const colorOptions = [
  'bg-red-500',
  'bg-orange-500',
  'bg-yellow-500',
  'bg-green-500',
  'bg-blue-500',
  'bg-purple-500',
  'bg-pink-500',
  'bg-indigo-500',
];

export function CategoryForm({ open, onClose, category, onSave }: CategoryFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    icon: '🍔',
    color: 'bg-blue-500',
  });

  useEffect(() => {
    if (category) {
      setFormData({
        name: category.name,
        icon: category.icon,
        color: category.color,
      });
    } else {
      setFormData({
        name: '',
        icon: '🍔',
        color: 'bg-blue-500',
      });
    }
  }, [category, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {category ? 'Edit Category' : 'Add New Category'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Category Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Burgers"
              required
            />
          </div>

          <div className="space-y-2">
            <Label>Icon</Label>
            <div className="grid grid-cols-5 gap-2">
              {emojiOptions.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => setFormData({ ...formData, icon: emoji })}
                  className={`p-3 text-2xl rounded-lg border-2 transition-all hover:scale-110 ${
                    formData.icon === emoji
                      ? 'border-primary bg-primary/10'
                      : 'border-border'
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Color</Label>
            <div className="grid grid-cols-4 gap-2">
              {colorOptions.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setFormData({ ...formData, color })}
                  className={`h-12 rounded-lg border-2 transition-all hover:scale-105 ${color} ${
                    formData.color === color
                      ? 'border-foreground ring-2 ring-foreground ring-offset-2'
                      : 'border-border'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              {category ? 'Update' : 'Create'} Category
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

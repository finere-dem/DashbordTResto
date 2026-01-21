'use client';

import { useEffect, useState } from 'react';
import { useSettings } from '@/contexts/SettingsContext';
import { useProducts } from '@/contexts/ProductContext';
import { useOrders } from '@/contexts/OrderContext';
import { toast } from 'sonner';
import { Smartphone } from 'lucide-react';

export function ExternalOrderSimulator() {
  const { settings } = useSettings();
  const { products } = useProducts();
  const { addOrder } = useOrders();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setEnabled(settings.enableExternalOrders);
  }, [settings.enableExternalOrders]);

  useEffect(() => {
    if (!enabled || products.length === 0) return;

    const generateRandomOrder = () => {
      const numItems = Math.floor(Math.random() * 3) + 1;
      const selectedProducts = [];

      for (let i = 0; i < numItems; i++) {
        const randomProduct = products[Math.floor(Math.random() * products.length)];
        const quantity = Math.floor(Math.random() * 2) + 1;
        selectedProducts.push({ product: randomProduct, quantity });
      }

      const subtotal = selectedProducts.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      );
      const tax = subtotal * settings.taxRate;
      const total = subtotal + tax;

      addOrder(selectedProducts, subtotal, tax, total, 'card');

      if (settings.soundEnabled) {
        const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBjCM0vPTgjMGH2+96+KdTBALUKXh8LllHQU0jdXxxn0pBSh+zO/glUQKElyw6OyrWBUIQ5zd8L90IQYujdDz0H8qBSF1xe7inE0QCU6j3+y6aB4EL4nQ88mALAUme8ns4JhHCxFYrOflr1oVB0GZ3PG/dyMGKojN8tGDLwUfdcXu45lPDwlNod/tunAhBSuGzvTBdi0FI3fH7OOeUBEJTKHf7bVsIAUrhM/zzn0wBRttuOvhoFUVB0GY3PK8fCUGJYXL89OKOQgZaLvs3aVTEglNot/vvnEjBSuDzvTCezAFI3bG7eSdURAJTKHe7rdwIQUrgc/00H4yBRpsturhpFMVB0CY3PG7gCgGJITL89OLOwgYZbrr3apXEQlMouDwvnQiBCuCzvTDfTIFInXF7eWfUxIJTKLg77FuIQUqgM7z0oA1BRhqturhqFYVBz+X2/G8hSoGI4PL89WMPQgWY7vs3qxaEglLouDvwXgkBCmBzvPEgDQFH3LD7eaiVRMKS6Lg77VyIwUqf83y1IQ4BRdnturhs1sXBj+V2vC9iS0GIYHLdAAAZGF0YQIAAAABAAAAAwAAAAQAAAAHAAAACQAAAAwAAAAOAAAAEgAAABUAAAAYAAAAHAAAACAAAAAlAAAAKQAAAC0AAAAyAAAANwAAAD0AAABDAAAASgAAAFIAAABZAAAAYAAAAGgAAABxAAAAegAAAIMAAACNAAAAlwAAAKEAAACtAAAAuAAAAMQAAADQAAAA3QAAAOsAAAD5AAAA');
        audio.play().catch(() => {});
      }

      toast.success('New external order received!', {
        icon: <Smartphone className="h-5 w-5" />,
        description: 'Order added to pending orders',
      });
    };

    const interval = setInterval(() => {
      const shouldGenerate = Math.random() < 0.3;
      if (shouldGenerate) {
        generateRandomOrder();
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [enabled, products, addOrder, settings]);

  return null;
}

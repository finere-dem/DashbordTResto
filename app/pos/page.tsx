'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { ProductCard } from '@/components/ProductCard';
import { CategoryTabs } from '@/components/CategoryTabs';
import { CartPanel } from '@/components/CartPanel';
import { PaymentModal } from '@/components/PaymentModal';
import { useProducts } from '@/contexts/ProductContext';
import { useCart } from '@/contexts/CartContext';
import { useOrders } from '@/contexts/OrderContext';
import { useSettings } from '@/contexts/SettingsContext';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { toast } from 'sonner';
import { Toaster } from '@/components/ui/sonner';

export default function POSPage() {
  const { products, categories } = useProducts();
  const { items, addItem, clearCart, getSubtotal, getTax, getTotal } = useCart();
  const { addOrder } = useOrders();
  const { settings } = useSettings();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const filteredProducts = products.filter((product) => {
    const matchesCategory = !selectedCategory || product.categoryId === selectedCategory;
    const matchesSearch =
      !searchQuery ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCheckout = () => {
    if (items.length === 0) {
      toast.error('Cart is empty');
      return;
    }
    setShowPaymentModal(true);
  };

  const handlePayment = async (method: 'cash' | 'card') => {
    try {
      const subtotal = getSubtotal();
      const tax = getTax(settings.taxRate);
      const total = getTotal(settings.taxRate);

      await addOrder(items, subtotal, tax, total, method);
      clearCart();
      toast.success('Payment completed successfully!');
    } catch (error) {
      console.error('Payment error:', error);
      toast.error('Failed to process payment. Please try again.');
    }
  };

  return (
    <DashboardLayout>
      <Toaster />
      <div className="h-[calc(100vh-6rem)] flex gap-6">
        <div className="flex-1 flex flex-col gap-4 min-w-0">
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 rounded-xl"
              />
            </div>
          </div>

          <CategoryTabs
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />

          <div className="flex-1 overflow-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-4">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={addItem}
                />
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="flex items-center justify-center h-64">
                <p className="text-muted-foreground">No products found</p>
              </div>
            )}
          </div>
        </div>

        <div className="w-[400px] flex-shrink-0">
          <CartPanel onCheckout={handleCheckout} />
        </div>
      </div>

      <PaymentModal
        open={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        total={getTotal(settings.taxRate)}
        onPayment={handlePayment}
      />
    </DashboardLayout>
  );
}

'use client';

import { AuthProvider } from '@/contexts/AuthContext';
import { ProductProvider } from '@/contexts/ProductContext';
import { CartProvider } from '@/contexts/CartContext';
import { OrderProvider } from '@/contexts/OrderContext';
import { SettingsProvider } from '@/contexts/SettingsContext';
import { ThemeProvider } from 'next-themes';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light">
      <AuthProvider>
        <SettingsProvider>
          <ProductProvider>
            <OrderProvider>
              <CartProvider>{children}</CartProvider>
            </OrderProvider>
          </ProductProvider>
        </SettingsProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Order, CartItem, PaymentMethod } from '@/types';
import { orderService } from '@/lib/services/orderService';
import { useAuth } from './AuthContext';
import { useSettings } from './SettingsContext';

interface OrderContextType {
  orders: Order[];
  isLoading: boolean;
  error: string | null;
  addOrder: (
    items: CartItem[],
    subtotal: number,
    tax: number,
    total: number,
    paymentMethod?: PaymentMethod
  ) => Promise<void>;
  updateOrderStatus: (
    orderId: string,
    status: 'pending' | 'paid' | 'cancelled'
  ) => Promise<void>;
  getOrdersByStatus: (status: 'pending' | 'paid' | 'cancelled') => Order[];
  getTodayOrders: () => Order[];
  getTodayRevenue: () => number;
  refreshOrders: () => Promise<void>;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { restaurantId } = useAuth();
  const { settings } = useSettings();

  const loadOrders = useCallback(async () => {
    if (!restaurantId) {
      setIsLoading(false);
      return;
    }

    try {
      setError(null);
      const taxRate = settings.taxRate || 0.08;
      const fetchedOrders = await orderService.listByRestaurant(restaurantId, taxRate);
      setOrders(fetchedOrders);
    } catch (err) {
      console.error('Error loading orders:', err);
      setError('Failed to load orders');
      setOrders([]);
    } finally {
      setIsLoading(false);
    }
  }, [restaurantId, settings.taxRate]);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  const addOrder = async (
    items: CartItem[],
    subtotal: number,
    tax: number,
    total: number,
    paymentMethod?: PaymentMethod
  ) => {
    if (!restaurantId) {
      throw new Error('Restaurant ID is required');
    }

    try {
      setError(null);
      const newOrder = await orderService.create(
        items,
        paymentMethod || 'cash',
        restaurantId,
        false // isExternal
      );
      setOrders((prev) => [newOrder, ...prev]);
    } catch (err) {
      console.error('Error adding order:', err);
      setError('Failed to add order');
      throw err;
    }
  };

  const updateOrderStatus = async (
    orderId: string,
    status: 'pending' | 'paid' | 'cancelled'
  ) => {
    try {
      setError(null);
      const taxRate = settings.taxRate || 0.08;
      const updatedOrder = await orderService.updateStatus(orderId, status, taxRate);
      setOrders((prev) => prev.map((o) => (o.id === orderId ? updatedOrder : o)));
    } catch (err) {
      console.error('Error updating order status:', err);
      setError('Failed to update order status');
      throw err;
    }
  };

  const refreshOrders = async () => {
    await loadOrders();
  };

  const getOrdersByStatus = (status: 'pending' | 'paid' | 'cancelled') => {
    return orders.filter((order) => order.status === status);
  };

  const getTodayOrders = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return orders.filter((order) => {
      const orderDate = new Date(order.createdAt);
      orderDate.setHours(0, 0, 0, 0);
      return orderDate.getTime() === today.getTime();
    });
  };

  const getTodayRevenue = () => {
    const todayOrders = getTodayOrders();
    return todayOrders
      .filter((order) => order.status === 'paid')
      .reduce((sum, order) => sum + order.total, 0);
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        isLoading,
        error,
        addOrder,
        updateOrderStatus,
        getOrdersByStatus,
        getTodayOrders,
        getTodayRevenue,
        refreshOrders,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrderContext);
  if (context === undefined) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
}

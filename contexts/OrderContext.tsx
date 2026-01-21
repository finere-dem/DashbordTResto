'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Order, CartItem, PaymentMethod } from '@/types';
import { storage } from '@/lib/localStorage';
import { initialOrders } from '@/lib/mockData';

interface OrderContextType {
  orders: Order[];
  addOrder: (
    items: CartItem[],
    subtotal: number,
    tax: number,
    total: number,
    paymentMethod?: PaymentMethod
  ) => void;
  updateOrderStatus: (
    orderId: string,
    status: 'pending' | 'paid' | 'cancelled'
  ) => void;
  getOrdersByStatus: (status: 'pending' | 'paid' | 'cancelled') => Order[];
  getTodayOrders: () => Order[];
  getTodayRevenue: () => number;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const savedOrders = storage.getOrders();

    if (savedOrders.length === 0) {
      setOrders(initialOrders);
      storage.setOrders(initialOrders);
    } else {
      setOrders(savedOrders);
    }
  }, []);

  const addOrder = (
    items: CartItem[],
    subtotal: number,
    tax: number,
    total: number,
    paymentMethod?: PaymentMethod
  ) => {
    const orderNumber = `ORD-${String(orders.length + 1).padStart(3, '0')}`;

    const newOrder: Order = {
      id: Date.now().toString(),
      orderNumber,
      items,
      subtotal,
      tax,
      total,
      status: paymentMethod ? 'paid' : 'pending',
      paymentMethod,
      createdAt: new Date().toISOString(),
      paidAt: paymentMethod ? new Date().toISOString() : undefined,
    };

    const updated = [newOrder, ...orders];
    setOrders(updated);
    storage.setOrders(updated);
  };

  const updateOrderStatus = (
    orderId: string,
    status: 'pending' | 'paid' | 'cancelled'
  ) => {
    const updated = orders.map((order) => {
      if (order.id === orderId) {
        return {
          ...order,
          status,
          paidAt: status === 'paid' ? new Date().toISOString() : order.paidAt,
        };
      }
      return order;
    });
    setOrders(updated);
    storage.setOrders(updated);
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
        addOrder,
        updateOrderStatus,
        getOrdersByStatus,
        getTodayOrders,
        getTodayRevenue,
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

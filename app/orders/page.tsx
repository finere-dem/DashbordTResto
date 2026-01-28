'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { OrderCard } from '@/components/OrderCard';
import { useOrders } from '@/contexts/OrderContext';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { Toaster } from '@/components/ui/sonner';
import { Package } from 'lucide-react';

export default function OrdersPage() {
  const { orders, updateOrderStatus, getOrdersByStatus } = useOrders();
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'paid' | 'cancelled'>('all');

  const handleUpdateStatus = async (orderId: string, status: 'pending' | 'paid' | 'cancelled') => {
    try {
      await updateOrderStatus(orderId, status);
      toast.success(`Order ${status === 'paid' ? 'marked as paid' : 'cancelled'}`);
    } catch (error) {
      console.error('Update status error:', error);
      toast.error('Failed to update order status');
    }
  };

  const displayOrders = activeTab === 'all' ? orders : getOrdersByStatus(activeTab);

  return (
    <DashboardLayout>
      <Toaster />
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Orders</h1>
            <p className="text-muted-foreground mt-1">
              Manage and track all orders
            </p>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)} className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-4">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="pending">
              Pending
              {getOrdersByStatus('pending').length > 0 && (
                <span className="ml-2 rounded-full bg-yellow-500 px-2 py-0.5 text-xs text-white">
                  {getOrdersByStatus('pending').length}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger value="paid">Paid</TabsTrigger>
            <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-6">
            {displayOrders.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <Package className="h-16 w-16 text-muted-foreground/50 mb-4" />
                <h3 className="text-xl font-semibold mb-2">No orders found</h3>
                <p className="text-muted-foreground">
                  {activeTab === 'all'
                    ? 'Start taking orders to see them here'
                    : `No ${activeTab} orders`}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {displayOrders.map((order) => (
                  <OrderCard
                    key={order.id}
                    order={order}
                    onUpdateStatus={handleUpdateStatus}
                  />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}

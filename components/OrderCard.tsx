'use client';

import { Order } from '@/types';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { format } from 'date-fns';
import { Clock, DollarSign, CreditCard, Banknote, X, Check } from 'lucide-react';

interface OrderCardProps {
  order: Order;
  onUpdateStatus?: (orderId: string, status: 'pending' | 'paid' | 'cancelled') => void;
}

export function OrderCard({ order, onUpdateStatus }: OrderCardProps) {
  const statusColors = {
    pending: 'bg-yellow-500/10 text-yellow-600 border-yellow-200',
    paid: 'bg-green-500/10 text-green-600 border-green-200',
    cancelled: 'bg-red-500/10 text-red-600 border-red-200',
  };

  return (
    <Card className="p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-bold text-lg">{order.orderNumber}</h3>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
            <Clock className="h-4 w-4" />
            {format(new Date(order.createdAt), 'MMM dd, yyyy HH:mm')}
          </div>
        </div>
        <Badge className={statusColors[order.status]}>
          {order.status.toUpperCase()}
        </Badge>
      </div>

      <div className="space-y-2 mb-4">
        {order.items.map((item) => (
          <div key={item.product.id} className="flex justify-between text-sm">
            <span className="text-muted-foreground">
              {item.quantity}x {item.product.name}
            </span>
            <span className="font-medium">
              ${(item.product.price * item.quantity).toFixed(2)}
            </span>
          </div>
        ))}
      </div>

      <div className="border-t pt-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Subtotal</span>
          <span>${order.subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Tax</span>
          <span>${order.tax.toFixed(2)}</span>
        </div>
        <div className="flex justify-between font-bold text-lg pt-2 border-t">
          <span>Total</span>
          <span className="text-primary">${order.total.toFixed(2)}</span>
        </div>
      </div>

      {order.paymentMethod && (
        <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
          {order.paymentMethod === 'cash' ? (
            <Banknote className="h-4 w-4" />
          ) : (
            <CreditCard className="h-4 w-4" />
          )}
          Paid with {order.paymentMethod}
        </div>
      )}

      {order.status === 'pending' && onUpdateStatus && (
        <div className="mt-4 flex gap-2">
          <Button
            size="sm"
            variant="outline"
            className="flex-1"
            onClick={() => onUpdateStatus(order.id, 'paid')}
          >
            <Check className="h-4 w-4 mr-2" />
            Mark Paid
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="flex-1 text-destructive hover:text-destructive"
            onClick={() => onUpdateStatus(order.id, 'cancelled')}
          >
            <X className="h-4 w-4 mr-2" />
            Cancel
          </Button>
        </div>
      )}
    </Card>
  );
}

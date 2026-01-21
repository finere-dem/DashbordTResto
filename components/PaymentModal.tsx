'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { CreditCard, Banknote } from 'lucide-react';
import { PaymentMethod } from '@/types';

interface PaymentModalProps {
  open: boolean;
  onClose: () => void;
  total: number;
  onPayment: (method: PaymentMethod) => void;
}

export function PaymentModal({
  open,
  onClose,
  total,
  onPayment,
}: PaymentModalProps) {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(
    null
  );

  const handlePayment = () => {
    if (selectedMethod) {
      onPayment(selectedMethod);
      onClose();
      setSelectedMethod(null);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl">Payment Method</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="text-center py-4">
            <p className="text-sm text-muted-foreground mb-2">Total Amount</p>
            <p className="text-4xl font-bold text-primary">
              ${total.toFixed(2)}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button
              variant={selectedMethod === 'cash' ? 'default' : 'outline'}
              className="h-32 flex-col gap-3 text-lg"
              onClick={() => setSelectedMethod('cash')}
            >
              <Banknote className="h-12 w-12" />
              Cash
            </Button>
            <Button
              variant={selectedMethod === 'card' ? 'default' : 'outline'}
              className="h-32 flex-col gap-3 text-lg"
              onClick={() => setSelectedMethod('card')}
            >
              <CreditCard className="h-12 w-12" />
              Card
            </Button>
          </div>

          <Button
            onClick={handlePayment}
            disabled={!selectedMethod}
            className="w-full h-12 text-lg font-semibold"
          >
            Complete Payment
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

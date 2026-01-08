import type { PaymentMethod } from '@/types';

export const PAYMENT_METHODS: PaymentMethod[] = [
  { id: 'cash', name: 'Cash', type: 'cash', icon: '💵' },
  { id: 'card', name: 'Card', type: 'card', icon: '💳' },
  { id: 'upi', name: 'UPI', type: 'upi', icon: '📱' },
  { id: 'bank', name: 'Bank Transfer', type: 'bank', icon: '🏦' },
];

export const getPaymentMethodById = (id: string): PaymentMethod | undefined => {
  return PAYMENT_METHODS.find(pm => pm.id === id);
};

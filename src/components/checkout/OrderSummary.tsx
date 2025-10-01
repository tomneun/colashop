
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CreditCard } from 'lucide-react';
import { CartItem } from '../../context/CartContext';

interface OrderSummaryProps {
  cart: CartItem[];
  currentCrypto: {
    code: string;
    name: string;
    multiplier: number;
    address: string;
  };
  totalAmount: number;
}

const OrderSummary = ({ cart, currentCrypto, totalAmount }: OrderSummaryProps) => {
  return (
    <div className="vintage-card p-6 rounded-lg cigar-border leather-texture">
      <h2 className="text-xl font-bold text-white mb-4 flex items-center">
        <CreditCard className="h-5 w-5 mr-2 text-gold-accent" />
        Order Summary
      </h2>
      
      <div className="space-y-4 mb-6">
        {cart.map((item) => (
          <div key={item.id} className="flex justify-between items-center border-b border-gray-700 pb-3">
            <div className="flex items-center space-x-3">
              <img
                src={item.image}
                alt={item.name}
                className="w-12 h-12 object-cover rounded"
              />
              <div>
                <p className="text-white font-medium">{item.name}</p>
                <p className="text-gray-400 text-sm">Qty: {item.quantity}</p>
              </div>
            </div>
            <p className="text-primary font-bold">
              {(item.price * item.quantity * currentCrypto.multiplier).toFixed(8)} {currentCrypto.code}
            </p>
          </div>
        ))}
      </div>

      <div className="border-t border-gray-700 pt-4">
        <div className="flex justify-between items-center">
          <span className="text-lg font-bold text-white">Total:</span>
          <div className="text-right">
            <div className="text-xl font-bold text-primary">
              {totalAmount.toFixed(8)} {currentCrypto.code}
            </div>
            <div className="text-sm text-gray-400">
              ≈ ${(totalAmount * (currentCrypto.code === 'BTC' ? 45000 : currentCrypto.code === 'ETH' ? 2500 : 100)).toLocaleString()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;


import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CheckoutHeader = () => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center mb-8">
      <Button
        variant="ghost"
        onClick={() => navigate('/')}
        className="mr-4 text-gray-300 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Family Business
      </Button>
      <div className="flex items-center">
        <Shield className="h-8 w-8 text-gold-accent mr-3" />
        <h1 className="text-3xl font-bold text-white">SECURE CHECKOUT</h1>
      </div>
    </div>
  );
};

export default CheckoutHeader;

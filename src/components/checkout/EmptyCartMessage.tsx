
import React from 'react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const EmptyCartMessage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-orange-900/20 flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-white mb-4">Your cart is empty</h2>
        <Button onClick={() => navigate('/')} className="mafia-glow">
          Return to Catalog
        </Button>
      </div>
    </div>
  );
};

export default EmptyCartMessage;

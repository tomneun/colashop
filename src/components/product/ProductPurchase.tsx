
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShoppingCart, Plus, Minus } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useLanguage } from '../../context/LanguageContext';
import { Product } from '../../types/Product';

interface ProductPurchaseProps {
  product: Product;
}

const ProductPurchase = ({ product }: ProductPurchaseProps) => {
  const { addToCart } = useCart();
  const { t } = useLanguage();
  const [quantity, setQuantity] = useState(1);

  const getCurrentPrice = (quantity: number) => {
    if (!product?.quantityPrices) return product?.price || 0;
    
    const applicablePrice = product.quantityPrices.find(qp => 
      quantity >= qp.minQuantity && (qp.maxQuantity ? quantity <= qp.maxQuantity : true)
    );
    
    return applicablePrice?.price || product.price;
  };

  const currentPrice = getCurrentPrice(quantity);

  return (
    <Card className="candy-card">
      <CardHeader>
        <CardTitle className="text-white text-2xl candy-price">
          {currentPrice} BTC
        </CardTitle>
        <p className="text-gray-400">≈ ${(currentPrice * 45000).toLocaleString()}</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4">
          <span className="text-white font-medium">{t('product.quantity')}:</span>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="h-8 w-8 p-0"
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-12 text-center text-white">{quantity}</span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setQuantity(quantity + 1)}
              className="h-8 w-8 p-0"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {product.quantityPrices && (
          <div className="text-sm text-gray-400">
            <p>Quantity pricing:</p>
            {product.quantityPrices.map((qp, index) => (
              <p key={index}>
                {qp.minQuantity}-{qp.maxQuantity || '∞'}: {qp.price} BTC each
              </p>
            ))}
          </div>
        )}

        <Button 
          className="w-full candy-button candy-button-glow text-lg py-6"
          onClick={() => {
            for (let i = 0; i < quantity; i++) {
              addToCart(product);
            }
          }}
        >
          <ShoppingCart className="h-5 w-5 mr-2" />
          {t('product.addToCart')}
        </Button>
      </CardContent>
    </Card>
  );
};

export default ProductPurchase;

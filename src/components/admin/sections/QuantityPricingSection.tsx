
import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, X } from 'lucide-react';
import { Product } from '../../../types/Product';

interface QuantityPricingSectionProps {
  product: Product;
  onUpdateField: (field: keyof Product, value: any) => void;
}

const QuantityPricingSection = ({ product, onUpdateField }: QuantityPricingSectionProps) => {
  const handleAddQuantityPrice = () => {
    const currentPrices = product?.quantityPrices || [];
    onUpdateField('quantityPrices', [...currentPrices, { minQuantity: 1, price: 0 }]);
  };

  const handleUpdateQuantityPrice = (index: number, field: 'minQuantity' | 'maxQuantity' | 'price', value: number | undefined) => {
    const currentPrices = product?.quantityPrices || [];
    const updatedPrices = [...currentPrices];
    if (field === 'maxQuantity' && value === undefined) {
      delete updatedPrices[index].maxQuantity;
    } else {
      updatedPrices[index] = { ...updatedPrices[index], [field]: value };
    }
    onUpdateField('quantityPrices', updatedPrices);
  };

  const handleRemoveQuantityPrice = (index: number) => {
    const currentPrices = product?.quantityPrices || [];
    const updatedPrices = currentPrices.filter((_, i) => i !== index);
    onUpdateField('quantityPrices', updatedPrices);
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-2">
        Quantity Pricing
      </label>
      <div className="space-y-2">
        {product.quantityPrices?.map((qp, index) => (
          <div key={index} className="flex gap-2 items-center p-3 bg-gray-800 rounded">
            <Input
              type="number"
              placeholder="Min Qty"
              value={qp.minQuantity}
              onChange={(e) => handleUpdateQuantityPrice(index, 'minQuantity', parseInt(e.target.value) || 1)}
              className="bg-gray-700 border-gray-600 text-white w-20"
            />
            <span className="text-gray-400">-</span>
            <Input
              type="number"
              placeholder="Max (optional)"
              value={qp.maxQuantity || ''}
              onChange={(e) => handleUpdateQuantityPrice(index, 'maxQuantity', e.target.value ? parseInt(e.target.value) : undefined)}
              className="bg-gray-700 border-gray-600 text-white w-20"
            />
            <Input
              type="number"
              step="0.001"
              placeholder="Price"
              value={qp.price}
              onChange={(e) => handleUpdateQuantityPrice(index, 'price', parseFloat(e.target.value) || 0)}
              className="bg-gray-700 border-gray-600 text-white w-24"
            />
            <span className="text-gray-400 text-sm">BTC</span>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => handleRemoveQuantityPrice(index)}
              className="border-red-500 text-red-400"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        ))}
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={handleAddQuantityPrice}
          className="border-green-500 text-green-400"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Quantity Price
        </Button>
      </div>
    </div>
  );
};

export default QuantityPricingSection;

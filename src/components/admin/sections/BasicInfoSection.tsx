
import React from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Product } from '../../../types/Product';

interface BasicInfoSectionProps {
  product: Product;
  onUpdateField: (field: keyof Product, value: any) => void;
}

const BasicInfoSection = ({ product, onUpdateField }: BasicInfoSectionProps) => {
  return (
    <>
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Name
        </label>
        <Input
          value={product.name}
          onChange={(e) => onUpdateField('name', e.target.value)}
          className="bg-gray-800 border-gray-600 text-white"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Base Price (BTC)
        </label>
        <Input
          type="number"
          step="0.001"
          value={product.price}
          onChange={(e) => onUpdateField('price', parseFloat(e.target.value) || 0)}
          className="bg-gray-800 border-gray-600 text-white"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Category
        </label>
        <select
          value={product.category}
          onChange={(e) => onUpdateField('category', e.target.value)}
          className="w-full bg-gray-800 border border-gray-600 text-white rounded-md px-3 py-2"
        >
          <option value="Premium">Premium</option>
          <option value="Standard">Standard</option>
          <option value="Pills">Pills</option>
          <option value="Bulk">Bulk</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Description
        </label>
        <Textarea
          value={product.description}
          onChange={(e) => onUpdateField('description', e.target.value)}
          className="bg-gray-800 border-gray-600 text-white"
          rows={3}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Detailed Description
        </label>
        <Textarea
          value={product.detailedDescription || ''}
          onChange={(e) => onUpdateField('detailedDescription', e.target.value)}
          className="bg-gray-800 border-gray-600 text-white"
          rows={4}
        />
      </div>
    </>
  );
};

export default BasicInfoSection;

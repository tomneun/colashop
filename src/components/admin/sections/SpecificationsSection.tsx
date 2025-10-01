
import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, X } from 'lucide-react';
import { Product } from '../../../types/Product';

interface SpecificationsSectionProps {
  product: Product;
  onUpdateField: (field: keyof Product, value: any) => void;
}

const SpecificationsSection = ({ product, onUpdateField }: SpecificationsSectionProps) => {
  const handleAddSpecification = () => {
    const currentSpecs = product?.specifications || [];
    onUpdateField('specifications', [...currentSpecs, '']);
  };

  const handleUpdateSpecification = (index: number, value: string) => {
    const currentSpecs = product?.specifications || [];
    const updatedSpecs = [...currentSpecs];
    updatedSpecs[index] = value;
    onUpdateField('specifications', updatedSpecs);
  };

  const handleRemoveSpecification = (index: number) => {
    const currentSpecs = product?.specifications || [];
    const updatedSpecs = currentSpecs.filter((_, i) => i !== index);
    onUpdateField('specifications', updatedSpecs);
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-2">
        Specifications
      </label>
      <div className="space-y-2">
        {product.specifications?.map((spec, index) => (
          <div key={index} className="flex gap-2">
            <Input
              value={spec}
              onChange={(e) => handleUpdateSpecification(index, e.target.value)}
              className="bg-gray-800 border-gray-600 text-white"
              placeholder="Specification"
            />
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => handleRemoveSpecification(index)}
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
          onClick={handleAddSpecification}
          className="border-green-500 text-green-400"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Specification
        </Button>
      </div>
    </div>
  );
};

export default SpecificationsSection;

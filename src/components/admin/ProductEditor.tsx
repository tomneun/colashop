
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Save } from 'lucide-react';
import { Product } from '../../types/Product';
import ImageUploadSection from './sections/ImageUploadSection';
import VideoUploadSection from './sections/VideoUploadSection';
import BasicInfoSection from './sections/BasicInfoSection';
import QuantityPricingSection from './sections/QuantityPricingSection';
import SpecificationsSection from './sections/SpecificationsSection';

interface ProductEditorProps {
  product: Product | null;
  isAddingNew: boolean;
  onSave: (product: Omit<Product, 'id'>) => void;
  onCancel: () => void;
  onUpdateField: (field: keyof Product, value: any) => void;
}

const ProductEditor = ({ product, isAddingNew, onSave, onCancel, onUpdateField }: ProductEditorProps) => {
  const handleSave = () => {
    if (product) {
      const { id, ...productWithoutId } = product;
      onSave(productWithoutId);
    }
  };

  if (!product) {
    return (
      <div className="w-1/2 p-6 overflow-y-auto">
        <div className="flex items-center justify-center h-full text-gray-500">
          Select a product to edit or add a new one
        </div>
      </div>
    );
  }

  return (
    <div className="w-1/2 p-6 overflow-y-auto">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white">
          {isAddingNew ? 'New Product' : 'Edit Product'}
        </h3>

        <div className="space-y-4">
          <ImageUploadSection product={product} onUpdateField={onUpdateField} />
          <VideoUploadSection product={product} onUpdateField={onUpdateField} />
          <BasicInfoSection product={product} onUpdateField={onUpdateField} />
          <QuantityPricingSection product={product} onUpdateField={onUpdateField} />
          <SpecificationsSection product={product} onUpdateField={onUpdateField} />

          <div className="flex gap-3 pt-4">
            <Button
              onClick={handleSave}
              className="bg-green-600 hover:bg-green-700"
            >
              <Save className="h-4 w-4 mr-2" />
              Save
            </Button>
            <Button
              onClick={onCancel}
              variant="outline"
              className="border-gray-600 text-gray-300"
            >
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductEditor;

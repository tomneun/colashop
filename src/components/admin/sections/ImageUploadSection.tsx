
import React from 'react';
import { Input } from '@/components/ui/input';
import { Upload } from 'lucide-react';
import { Product } from '../../../types/Product';

interface ImageUploadSectionProps {
  product: Product;
  onUpdateField: (field: keyof Product, value: any) => void;
}

const ImageUploadSection = ({ product, onUpdateField }: ImageUploadSectionProps) => {
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const imageUrl = event.target?.result as string;
        onUpdateField('image', imageUrl);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-2">
        Image
      </label>
      <div className="flex flex-col gap-3">
        <img
          src={product.image}
          alt="Preview"
          className="w-32 h-32 object-cover rounded border border-gray-600"
        />
        <div className="flex items-center gap-2">
          <Input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="bg-gray-800 border-gray-600 text-white"
          />
          <Upload className="h-4 w-4 text-gray-400" />
        </div>
      </div>
    </div>
  );
};

export default ImageUploadSection;

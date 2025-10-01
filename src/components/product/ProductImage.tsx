
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

interface ProductImageProps {
  image: string;
  name: string;
}

const ProductImage = ({ image, name }: ProductImageProps) => {
  return (
    <Card className="candy-card">
      <CardContent className="p-0">
        <img
          src={image}
          alt={name}
          className="w-full h-96 object-cover rounded-t-lg"
        />
      </CardContent>
    </Card>
  );
};

export default ProductImage;

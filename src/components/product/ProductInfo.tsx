
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Check } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { Product } from '../../types/Product';

interface ProductInfoProps {
  product: Product;
}

const ProductInfo = ({ product }: ProductInfoProps) => {
  const { t } = useLanguage();

  return (
    <div className="space-y-6">
      <div>
        <Badge className="mb-4 candy-badge">{product.category}</Badge>
        <h1 className="text-4xl font-bold text-white mb-4 candy-title">
          {product.name}
        </h1>
        <div className="flex items-center mb-4">
          <div className="flex items-center mr-4">
            <Star className="h-5 w-5 fill-yellow-400 text-yellow-400 mr-1" />
            <span className="text-yellow-400 font-semibold">{product.rating}</span>
            <span className="text-gray-300 ml-1">({product.reviews} {t('product.rating')})</span>
          </div>
        </div>
        <p className="text-gray-300 text-lg mb-6">{product.description}</p>
      </div>

      {product.detailedDescription && (
        <Card className="candy-card">
          <CardHeader>
            <CardTitle className="text-white">{t('product.detailedDescription')}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-300">{product.detailedDescription}</p>
          </CardContent>
        </Card>
      )}

      {product.specifications && product.specifications.length > 0 && (
        <Card className="candy-card">
          <CardHeader>
            <CardTitle className="text-white">{t('product.specifications')}</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {product.specifications.map((spec, index) => (
                <li key={index} className="flex items-center text-gray-300">
                  <Check className="h-4 w-4 text-green-400 mr-2" />
                  {spec}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ProductInfo;

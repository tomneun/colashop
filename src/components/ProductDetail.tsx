
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Product } from '../types/Product';
import ProductImage from './product/ProductImage';
import ProductVideo from './product/ProductVideo';
import ProductInfo from './product/ProductInfo';
import ProductPurchase from './product/ProductPurchase';

interface ProductDetailProps {
  products: Product[];
}

const ProductDetail = ({ products }: ProductDetailProps) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useLanguage();
  
  const product = products.find(p => p.id === id);

  console.log('ProductDetail render - product ID:', id);
  console.log('ProductDetail render - found product:', product?.name);
  console.log('ProductDetail render - product has videoUrl:', !!product?.videoUrl);
  if (product?.videoUrl) {
    console.log('ProductDetail render - videoUrl preview:', product.videoUrl.substring(0, 100) + '...');
  }

  const handleBackToShop = () => {
    navigate('/?skipCaptcha=true');
  };

  if (!product) {
    return (
      <div className="min-h-screen candy-shop-bg flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Product not found</h2>
          <Button onClick={handleBackToShop} className="candy-button">
            {t('product.backToShop')}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen candy-shop-bg">
      <div className="container mx-auto px-4 py-8">
        <Button 
          onClick={handleBackToShop} 
          variant="ghost" 
          className="mb-6 text-white hover:text-pink-300"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          {t('product.backToShop')}
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Product Image and Video */}
          <div className="space-y-6">
            <ProductImage image={product.image} name={product.name} />
            <ProductVideo videoUrl={product.videoUrl} productName={product.name} />
          </div>

          {/* Product Info and Purchase */}
          <div className="space-y-6">
            <ProductInfo product={product} />
            <ProductPurchase product={product} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;


import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '../../context/LanguageContext';

interface ProductVideoProps {
  videoUrl: string;
  productName: string;
}

const ProductVideo = ({ videoUrl, productName }: ProductVideoProps) => {
  const { t } = useLanguage();

  console.log('ProductVideo render - productName:', productName, 'has videoUrl:', !!videoUrl);

  if (!videoUrl) return null;

  return (
    <Card className="candy-card">
      <CardHeader>
        <CardTitle className="text-white text-xl">{t('product.video')}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="aspect-video">
          <video
            src={videoUrl}
            controls
            className="w-full h-full rounded-lg object-cover"
            preload="metadata"
            onError={(e) => {
              console.error('Video failed to load:', e);
              console.error('Video src:', videoUrl?.substring(0, 100) + '...');
            }}
            onLoadStart={() => {
              console.log('Video started loading');
            }}
            onCanPlay={() => {
              console.log('Video can play');
            }}
          >
            Your browser does not support video playback.
          </video>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductVideo;

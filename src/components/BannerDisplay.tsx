
import React from 'react';
import { useBanners } from '../context/BannerContext';

interface BannerDisplayProps {
  position: 'header' | 'footer';
}

const BannerDisplay = ({ position }: BannerDisplayProps) => {
  const { getActiveBanners } = useBanners();
  const activeBanners = getActiveBanners(position);

  if (activeBanners.length === 0) {
    return null;
  }

  return (
    <div className={`w-full ${position === 'header' ? 'border-b border-cyan-400/30' : 'border-t border-cyan-400/30'}`}>
      <div className="container mx-auto px-4 py-2">
        <div className="flex flex-wrap gap-4 justify-center">
          {activeBanners.map(banner => (
            <div key={banner.id} className="relative">
              {banner.link ? (
                <a href={banner.link} target="_blank" rel="noopener noreferrer">
                  <img
                    src={banner.image}
                    alt="Banner"
                    className="max-h-20 object-contain rounded border border-cyan-400/30 hover:border-cyan-400/60 transition-colors"
                  />
                </a>
              ) : (
                <img
                  src={banner.image}
                  alt="Banner"
                  className="max-h-20 object-contain rounded border border-cyan-400/30"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BannerDisplay;

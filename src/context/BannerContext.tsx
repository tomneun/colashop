
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Banner {
  id: string;
  image: string;
  link?: string;
  position: 'header' | 'footer';
  isActive: boolean;
  uploadDate: string;
}

interface BannerContextType {
  banners: Banner[];
  addBanner: (banner: Omit<Banner, 'id' | 'uploadDate'>) => void;
  updateBanner: (id: string, updates: Partial<Banner>) => void;
  deleteBanner: (id: string) => void;
  getActiveBanners: (position: 'header' | 'footer') => Banner[];
}

const BannerContext = createContext<BannerContextType | undefined>(undefined);

export const BannerProvider = ({ children }: { children: ReactNode }) => {
  const [banners, setBanners] = useState<Banner[]>([]);

  // Load banners from localStorage on mount
  useEffect(() => {
    const storedBanners = localStorage.getItem('botland_banners');
    if (storedBanners) {
      setBanners(JSON.parse(storedBanners));
    }
  }, []);

  // Save banners to localStorage whenever banners change
  useEffect(() => {
    localStorage.setItem('botland_banners', JSON.stringify(banners));
  }, [banners]);

  const addBanner = (banner: Omit<Banner, 'id' | 'uploadDate'>) => {
    const newBanner: Banner = {
      ...banner,
      id: Date.now().toString(),
      uploadDate: new Date().toISOString()
    };
    setBanners(prev => [...prev, newBanner]);
  };

  const updateBanner = (id: string, updates: Partial<Banner>) => {
    setBanners(prev => prev.map(banner => 
      banner.id === id ? { ...banner, ...updates } : banner
    ));
  };

  const deleteBanner = (id: string) => {
    setBanners(prev => prev.filter(banner => banner.id !== id));
  };

  const getActiveBanners = (position: 'header' | 'footer') => {
    return banners.filter(banner => banner.position === position && banner.isActive);
  };

  return (
    <BannerContext.Provider value={{
      banners,
      addBanner,
      updateBanner,
      deleteBanner,
      getActiveBanners
    }}>
      {children}
    </BannerContext.Provider>
  );
};

export const useBanners = () => {
  const context = useContext(BannerContext);
  if (context === undefined) {
    throw new Error('useBanners must be used within a BannerProvider');
  }
  return context;
};

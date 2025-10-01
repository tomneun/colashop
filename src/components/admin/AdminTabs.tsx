
import React from 'react';
import { Button } from '@/components/ui/button';
import { Package, ShoppingCart, Video, Image } from 'lucide-react';

interface AdminTabsProps {
  activeTab: 'products' | 'orders' | 'videos' | 'banners';
  onTabChange: (tab: 'products' | 'orders' | 'videos' | 'banners') => void;
}

const AdminTabs = ({ activeTab, onTabChange }: AdminTabsProps) => {
  return (
    <div className="flex border-b border-orange-500/30">
      <Button
        variant={activeTab === 'products' ? 'default' : 'ghost'}
        onClick={() => onTabChange('products')}
        className={`rounded-none px-6 py-3 ${
          activeTab === 'products' 
            ? 'bg-orange-500 text-white border-b-2 border-orange-400' 
            : 'text-gray-300 hover:text-white'
        }`}
      >
        <Package className="h-4 w-4 mr-2" />
        Products
      </Button>
      <Button
        variant={activeTab === 'orders' ? 'default' : 'ghost'}
        onClick={() => onTabChange('orders')}
        className={`rounded-none px-6 py-3 ${
          activeTab === 'orders' 
            ? 'bg-orange-500 text-white border-b-2 border-orange-400' 
            : 'text-gray-300 hover:text-white'
        }`}
      >
        <ShoppingCart className="h-4 w-4 mr-2" />
        Orders
      </Button>
      <Button
        variant={activeTab === 'videos' ? 'default' : 'ghost'}
        onClick={() => onTabChange('videos')}
        className={`rounded-none px-6 py-3 ${
          activeTab === 'videos' 
            ? 'bg-orange-500 text-white border-b-2 border-orange-400' 
            : 'text-gray-300 hover:text-white'
        }`}
      >
        <Video className="h-4 w-4 mr-2" />
        Videos
      </Button>
      <Button
        variant={activeTab === 'banners' ? 'default' : 'ghost'}
        onClick={() => onTabChange('banners')}
        className={`rounded-none px-6 py-3 ${
          activeTab === 'banners' 
            ? 'bg-orange-500 text-white border-b-2 border-orange-400' 
            : 'text-gray-300 hover:text-white'
        }`}
      >
        <Image className="h-4 w-4 mr-2" />
        Banners
      </Button>
    </div>
  );
};

export default AdminTabs;

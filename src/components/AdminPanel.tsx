
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Settings, X } from 'lucide-react';
import OrderManagement from './OrderManagement';
import ProductList from './admin/ProductList';
import ProductEditor from './admin/ProductEditor';
import VideoManager from './admin/VideoManager';
import BannerManager from './admin/BannerManager';
import AdminTabs from './admin/AdminTabs';
import { useProducts } from '../context/ProductContext';
import { Product } from '../types/Product';

interface AdminPanelProps {
  onClose: () => void;
}

const AdminPanel = ({ onClose }: AdminPanelProps) => {
  const { products, updateProducts } = useProducts();
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'videos' | 'banners'>('products');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [newProduct, setNewProduct] = useState<Omit<Product, 'id'>>({
    name: '',
    price: 0,
    image: '/placeholder.svg',
    description: '',
    category: 'Premium',
    rating: 4.5,
    reviews: 0,
    videoUrl: '',
    detailedDescription: '',
    specifications: []
  });

  const handleSaveProduct = (productData: Omit<Product, 'id'>) => {
    if (isAddingNew) {
      const product: Product = {
        ...productData,
        id: Date.now().toString()
      };
      updateProducts([...products, product]);
      setIsAddingNew(false);
      setNewProduct({
        name: '',
        price: 0,
        image: '/placeholder.svg',
        description: '',
        category: 'Premium',
        rating: 4.5,
        reviews: 0,
        videoUrl: '',
        detailedDescription: '',
        specifications: []
      });
    } else if (editingProduct) {
      const updatedProduct: Product = {
        ...editingProduct,
        ...productData
      };
      updateProducts(products.map(p => p.id === editingProduct.id ? updatedProduct : p));
      setEditingProduct(null);
    }
  };

  const handleDeleteProduct = (id: string) => {
    updateProducts(products.filter(p => p.id !== id));
  };

  const handleUpdateField = (field: keyof Product, value: any) => {
    if (isAddingNew) {
      setNewProduct({
        ...newProduct,
        [field]: value
      });
    } else if (editingProduct) {
      setEditingProduct({
        ...editingProduct,
        [field]: value
      });
    }
  };

  const handleCancel = () => {
    setEditingProduct(null);
    setIsAddingNew(false);
  };

  const currentProduct = editingProduct || (isAddingNew ? {
    ...newProduct,
    id: ''
  } : null);

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-lg w-full max-w-6xl max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-orange-500/30">
          <div className="flex items-center gap-3">
            <Settings className="h-6 w-6 text-orange-400" />
            <h2 className="text-2xl font-bold text-green-400 font-['Orbitron']">Botland Admin Panel</h2>
          </div>
          <Button onClick={onClose} variant="ghost" size="sm">
            <X className="h-5 w-5 text-gray-400" />
          </Button>
        </div>

        <AdminTabs activeTab={activeTab} onTabChange={setActiveTab} />

        <div className="h-[calc(90vh-140px)] overflow-hidden">
          {activeTab === 'orders' ? (
            <div className="p-6">
              <OrderManagement onClose={() => setActiveTab('products')} />
            </div>
          ) : activeTab === 'videos' ? (
            <VideoManager />
          ) : activeTab === 'banners' ? (
            <BannerManager />
          ) : (
            <div className="flex h-full">
              <ProductList 
                products={products} 
                onEditProduct={setEditingProduct} 
                onDeleteProduct={handleDeleteProduct} 
                onAddNew={() => setIsAddingNew(true)} 
              />
              <ProductEditor 
                product={currentProduct} 
                isAddingNew={isAddingNew} 
                onSave={handleSaveProduct} 
                onCancel={handleCancel} 
                onUpdateField={handleUpdateField} 
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;

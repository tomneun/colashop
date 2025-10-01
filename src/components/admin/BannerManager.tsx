
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Upload, Trash2, Link, Image } from 'lucide-react';
import { useBanners } from '../../context/BannerContext';

const BannerManager = () => {
  const { banners, addBanner, updateBanner, deleteBanner } = useBanners();
  const [isUploading, setIsUploading] = useState(false);
  const [newBannerData, setNewBannerData] = useState({
    position: 'header' as 'header' | 'footer',
    link: '',
    isActive: true
  });

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      setIsUploading(true);
      try {
        const reader = new FileReader();
        reader.onload = (event) => {
          const imageDataUrl = event.target?.result as string;
          addBanner({
            image: imageDataUrl,
            position: newBannerData.position,
            link: newBannerData.link || undefined,
            isActive: newBannerData.isActive
          });
          // Reset form
          setNewBannerData({
            position: 'header',
            link: '',
            isActive: true
          });
          e.target.value = '';
        };
        reader.readAsDataURL(file);
      } catch (error) {
        console.error('Error uploading banner:', error);
      } finally {
        setIsUploading(false);
      }
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Banner Management</h2>
      </div>

      {/* Upload New Banner */}
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-white">Upload New Banner</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Select
              value={newBannerData.position}
              onValueChange={(value: 'header' | 'footer') => 
                setNewBannerData(prev => ({ ...prev, position: value }))
              }
            >
              <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="header">Header</SelectItem>
                <SelectItem value="footer">Footer</SelectItem>
              </SelectContent>
            </Select>

            <Input
              placeholder="Link URL (optional)"
              value={newBannerData.link}
              onChange={(e) => setNewBannerData(prev => ({ ...prev, link: e.target.value }))}
              className="bg-gray-800 border-gray-600 text-white"
            />

            <div className="flex items-center space-x-2">
              <Switch
                checked={newBannerData.isActive}
                onCheckedChange={(checked) => setNewBannerData(prev => ({ ...prev, isActive: checked }))}
              />
              <label className="text-sm text-gray-300">Active</label>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="bg-gray-800 border-gray-600 text-white"
              disabled={isUploading}
            />
            <Button disabled={isUploading} className="bg-green-600 hover:bg-green-700">
              <Upload className="h-4 w-4 mr-2" />
              {isUploading ? 'Uploading...' : 'Upload'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Existing Banners */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {banners.map((banner) => (
          <Card key={banner.id} className="bg-gray-800 border-gray-700">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center">
                <CardTitle className="text-white text-sm">
                  {banner.position} Banner
                </CardTitle>
                <div className="flex gap-2">
                  <Switch
                    checked={banner.isActive}
                    onCheckedChange={(checked) => updateBanner(banner.id, { isActive: checked })}
                  />
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => deleteBanner(banner.id)}
                    className="border-red-500 text-red-400 h-6 w-6 p-0"
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="aspect-video">
                <img
                  src={banner.image}
                  alt="Banner"
                  className="w-full h-full object-contain rounded border border-gray-600"
                />
              </div>
              <div className="text-xs text-gray-400">
                <p>Position: {banner.position}</p>
                <p>Status: {banner.isActive ? 'Active' : 'Inactive'}</p>
                {banner.link && (
                  <p className="flex items-center">
                    <Link className="h-3 w-3 mr-1" />
                    Link: {banner.link.substring(0, 30)}...
                  </p>
                )}
                <p>Uploaded: {new Date(banner.uploadDate).toLocaleDateString()}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {banners.length === 0 && (
        <div className="text-center py-12">
          <Image className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-400 text-lg">No banners uploaded yet</p>
          <p className="text-gray-500">Upload your first banner to get started</p>
        </div>
      )}
    </div>
  );
};

export default BannerManager;

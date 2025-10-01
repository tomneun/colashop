
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Video, FolderOpen } from 'lucide-react';
import { Product } from '../../../types/Product';
import VideoSelector from '../VideoSelector';
import { useVideoLibrary } from '../../../context/VideoLibraryContext';

interface VideoUploadSectionProps {
  product: Product;
  onUpdateField: (field: keyof Product, value: any) => void;
}

const VideoUploadSection = ({ product, onUpdateField }: VideoUploadSectionProps) => {
  const [showVideoSelector, setShowVideoSelector] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const { addVideo } = useVideoLibrary();

  const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('video/')) {
      setIsUploading(true);
      try {
        const storedVideo = await addVideo(file);
        console.log('Video uploaded and stored persistently, setting videoUrl:', storedVideo.url.substring(0, 50) + '...');
        onUpdateField('videoUrl', storedVideo.url);
        // Reset the input
        e.target.value = '';
      } catch (error) {
        console.error('Error uploading video:', error);
      } finally {
        setIsUploading(false);
      }
    }
  };

  const handleVideoSelect = (videoUrl: string, videoId: string) => {
    console.log('Video selected from library, setting videoUrl:', videoUrl.substring(0, 50) + '...');
    console.log('Product before update:', product.name, 'current videoUrl:', product.videoUrl ? 'has video' : 'no video');
    onUpdateField('videoUrl', videoUrl);
  };

  console.log('VideoUploadSection render - product:', product.name, 'has videoUrl:', !!product.videoUrl);

  return (
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-2">
        Video (MP4) - Stored Persistently
      </label>
      <div className="flex flex-col gap-3">
        {product.videoUrl && (
          <video
            src={product.videoUrl}
            controls
            className="w-full max-w-xs h-48 object-cover rounded border border-gray-600"
            preload="metadata"
          >
            Your browser does not support video playback.
          </video>
        )}
        <div className="flex gap-2">
          <div className="flex items-center gap-2 flex-1">
            <Input
              type="file"
              accept="video/mp4,video/webm,video/ogg"
              onChange={handleVideoUpload}
              className="bg-gray-800 border-gray-600 text-white"
              disabled={isUploading}
            />
            <Video className="h-4 w-4 text-gray-400" />
          </div>
          <Button
            type="button"
            onClick={() => setShowVideoSelector(true)}
            variant="outline"
            className="border-orange-500 text-orange-400"
            disabled={isUploading}
          >
            <FolderOpen className="h-4 w-4 mr-2" />
            {isUploading ? 'Uploading...' : 'Library'}
          </Button>
        </div>
      </div>

      {showVideoSelector && (
        <VideoSelector
          selectedVideoId=""
          onVideoSelect={handleVideoSelect}
          onClose={() => setShowVideoSelector(false)}
        />
      )}
    </div>
  );
};

export default VideoUploadSection;


import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Upload, Video, Trash2, Eye } from 'lucide-react';
import { useVideoLibrary } from '../../context/VideoLibraryContext';

const VideoManager = () => {
  const { videos, addVideo, deleteVideo, isLoading } = useVideoLibrary();
  const [isUploading, setIsUploading] = useState(false);

  const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('video/')) {
      setIsUploading(true);
      try {
        await addVideo(file);
        console.log('Video uploaded successfully and stored persistently');
        // Reset the input
        e.target.value = '';
      } catch (error) {
        console.error('Error uploading video:', error);
      } finally {
        setIsUploading(false);
      }
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Video Library</h2>
        <div className="flex items-center gap-2">
          <Input
            type="file"
            accept="video/mp4,video/webm,video/ogg"
            onChange={handleVideoUpload}
            className="bg-gray-800 border-gray-600 text-white hidden"
            id="video-upload"
            disabled={isUploading || isLoading}
          />
          <label htmlFor="video-upload">
            <Button 
              className="bg-green-600 hover:bg-green-700 cursor-pointer"
              disabled={isUploading || isLoading}
              asChild
            >
              <span>
                <Upload className="h-4 w-4 mr-2" />
                {isUploading ? 'Uploading...' : 'Upload Video'}
              </span>
            </Button>
          </label>
        </div>
      </div>

      {isLoading && (
        <div className="text-center py-4">
          <p className="text-gray-400">Loading videos...</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {videos.map((video) => (
          <Card key={video.id} className="bg-gray-800 border-gray-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-white text-sm truncate">{video.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="aspect-video">
                <video
                  src={video.url}
                  className="w-full h-full rounded object-cover"
                  preload="metadata"
                >
                  Your browser does not support video playback.
                </video>
              </div>
              <div className="text-xs text-gray-400">
                <p>File: {video.fileName}</p>
                <p>Uploaded: {new Date(video.uploadDate).toLocaleDateString()}</p>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1 border-blue-500 text-blue-400"
                  onClick={() => {
                    const videoElement = document.createElement('video');
                    videoElement.src = video.url;
                    videoElement.controls = true;
                    videoElement.style.width = '100%';
                    videoElement.style.height = '100%';
                    const modal = window.open('', '_blank', 'width=800,height=600');
                    modal?.document.body.appendChild(videoElement);
                  }}
                >
                  <Eye className="h-3 w-3 mr-1" />
                  Preview
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => deleteVideo(video.id)}
                  className="border-red-500 text-red-400"
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {videos.length === 0 && !isLoading && (
        <div className="text-center py-12">
          <Video className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-400 text-lg">No videos uploaded yet</p>
          <p className="text-gray-500">Upload your first video to get started</p>
        </div>
      )}
    </div>
  );
};

export default VideoManager;

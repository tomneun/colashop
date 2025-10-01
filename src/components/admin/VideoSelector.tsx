
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Video, Check } from 'lucide-react';
import { useVideoLibrary } from '../../context/VideoLibraryContext';

interface VideoSelectorProps {
  selectedVideoId?: string;
  onVideoSelect: (videoUrl: string, videoId: string) => void;
  onClose: () => void;
}

const VideoSelector = ({ selectedVideoId, onVideoSelect, onClose }: VideoSelectorProps) => {
  const { videos } = useVideoLibrary();
  const [tempSelected, setTempSelected] = useState(selectedVideoId);

  const handleSelect = () => {
    if (tempSelected) {
      const video = videos.find(v => v.id === tempSelected);
      if (video) {
        onVideoSelect(video.url, video.id);
      }
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-lg w-full max-w-4xl max-h-[80vh] overflow-hidden">
        <div className="p-6 border-b border-gray-700">
          <h3 className="text-xl font-bold text-white">Select Video from Library</h3>
        </div>
        
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {videos.length === 0 ? (
            <div className="text-center py-12">
              <Video className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-400">No videos available</p>
              <p className="text-gray-500">Upload videos in the Video Library first</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {videos.map((video) => (
                <Card 
                  key={video.id} 
                  className={`bg-gray-800 border-gray-700 cursor-pointer transition-all ${
                    tempSelected === video.id ? 'ring-2 ring-green-400' : ''
                  }`}
                  onClick={() => setTempSelected(video.id)}
                >
                  <CardContent className="p-3 space-y-2">
                    <div className="aspect-video relative">
                      <video
                        src={video.url}
                        className="w-full h-full rounded object-cover"
                        preload="metadata"
                      >
                        Your browser does not support video playback.
                      </video>
                      {tempSelected === video.id && (
                        <div className="absolute top-2 right-2 bg-green-600 rounded-full p-1">
                          <Check className="h-3 w-3 text-white" />
                        </div>
                      )}
                    </div>
                    <p className="text-white text-sm truncate">{video.name}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        <div className="p-6 border-t border-gray-700 flex justify-end gap-3">
          <Button onClick={onClose} variant="outline" className="border-gray-600 text-gray-300">
            Cancel
          </Button>
          <Button 
            onClick={handleSelect} 
            className="bg-green-600 hover:bg-green-700"
            disabled={!tempSelected}
          >
            Select Video
          </Button>
        </div>
      </div>
    </div>
  );
};

export default VideoSelector;

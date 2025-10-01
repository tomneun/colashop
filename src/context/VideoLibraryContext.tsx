
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { fileStorage, StoredFile } from '../utils/fileStorage';

export interface VideoFile extends StoredFile {
  // Inherits all properties from StoredFile
}

interface VideoLibraryContextType {
  videos: VideoFile[];
  addVideo: (file: File) => Promise<VideoFile>;
  deleteVideo: (id: string) => void;
  getVideoById: (id: string) => VideoFile | undefined;
  isLoading: boolean;
}

const VideoLibraryContext = createContext<VideoLibraryContextType | undefined>(undefined);

export const VideoLibraryProvider = ({ children }: { children: ReactNode }) => {
  const [videos, setVideos] = useState<VideoFile[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Load videos from persistent storage on mount
  useEffect(() => {
    const storedVideos = fileStorage.getStoredFiles();
    setVideos(storedVideos);
  }, []);

  const addVideo = async (file: File): Promise<VideoFile> => {
    setIsLoading(true);
    try {
      const storedFile = await fileStorage.saveFile(file);
      const videoFile: VideoFile = storedFile;
      
      setVideos(prev => [...prev, videoFile]);
      return videoFile;
    } finally {
      setIsLoading(false);
    }
  };

  const deleteVideo = (id: string) => {
    const success = fileStorage.deleteFile(id);
    if (success) {
      setVideos(prev => prev.filter(video => video.id !== id));
    }
  };

  const getVideoById = (id: string) => {
    return videos.find(video => video.id === id);
  };

  return (
    <VideoLibraryContext.Provider value={{ videos, addVideo, deleteVideo, getVideoById, isLoading }}>
      {children}
    </VideoLibraryContext.Provider>
  );
};

export const useVideoLibrary = () => {
  const context = useContext(VideoLibraryContext);
  if (context === undefined) {
    throw new Error('useVideoLibrary must be used within a VideoLibraryProvider');
  }
  return context;
};


export interface StoredFile {
  id: string;
  name: string;
  fileName: string;
  url: string;
  type: string;
  uploadDate: string;
}

class FileStorageManager {
  private storageKey = 'lovable_video_files';
  private baseDir = '/uploaded-videos/';

  // Save file to browser's file system API (or fallback to localStorage)
  async saveFile(file: File): Promise<StoredFile> {
    const fileId = Date.now().toString();
    const fileName = `${fileId}_${file.name}`;
    
    try {
      // Try to use File System Access API if available
      if ('showDirectoryPicker' in window) {
        return await this.saveWithFileSystemAPI(file, fileId, fileName);
      }
    } catch (error) {
      console.log('File System API not available, using localStorage fallback');
    }
    
    // Fallback to localStorage with base64
    return await this.saveWithLocalStorage(file, fileId, fileName);
  }

  private async saveWithFileSystemAPI(file: File, fileId: string, fileName: string): Promise<StoredFile> {
    // This would require user permission and is more complex
    // For now, we'll use the localStorage approach
    return this.saveWithLocalStorage(file, fileId, fileName);
  }

  private async saveWithLocalStorage(file: File, fileId: string, fileName: string): Promise<StoredFile> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target?.result as string;
        
        const storedFile: StoredFile = {
          id: fileId,
          name: file.name.replace(/\.[^/.]+$/, ''),
          fileName: fileName,
          url: dataUrl,
          type: file.type,
          uploadDate: new Date().toISOString()
        };

        // Save to localStorage
        const existingFiles = this.getStoredFiles();
        const updatedFiles = [...existingFiles, storedFile];
        localStorage.setItem(this.storageKey, JSON.stringify(updatedFiles));
        
        resolve(storedFile);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  getStoredFiles(): StoredFile[] {
    try {
      const stored = localStorage.getItem(this.storageKey);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error reading stored files:', error);
      return [];
    }
  }

  deleteFile(fileId: string): boolean {
    try {
      const existingFiles = this.getStoredFiles();
      const updatedFiles = existingFiles.filter(file => file.id !== fileId);
      localStorage.setItem(this.storageKey, JSON.stringify(updatedFiles));
      return true;
    } catch (error) {
      console.error('Error deleting file:', error);
      return false;
    }
  }

  getFileById(fileId: string): StoredFile | undefined {
    const files = this.getStoredFiles();
    return files.find(file => file.id === fileId);
  }
}

export const fileStorage = new FileStorageManager();

import axiosInstance from '@/utils/axios';
import { Folder, FolderListResponse, MessageResponse } from '@/types';

export const foldersApi = {
  // Create folder
  createFolder: async (name: string, parentId?: string): Promise<Folder> => {
    const response = await axiosInstance.post<Folder>('/folders', {
      name,
      parentId: parentId || null,
    });
    return response.data;
  },

  // Get folders
  getFolders: async (parentId?: string): Promise<FolderListResponse> => {
    const response = await axiosInstance.get<FolderListResponse>('/folders', {
      params: { parentId },
    });
    return response.data;
  },

  // Delete folder
  deleteFolder: async (folderId: string): Promise<MessageResponse> => {
    const response = await axiosInstance.delete<MessageResponse>(`/folders/${folderId}`);
    return response.data;
  },
};

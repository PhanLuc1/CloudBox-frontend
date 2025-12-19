import axiosInstance from '@/utils/axios';
import {
  FileItem,
  FileDetail,
  FileListResponse,
  FileUploadParams,
  FileUpdateParams,
  FileFilters,
  MessageResponse,
} from '@/types';

export const filesApi = {
  // Upload file
  uploadFile: async ({ file, folderId }: FileUploadParams): Promise<FileItem> => {
    const formData = new FormData();
    formData.append('file', file);
    if (folderId) {
      formData.append('folderId', folderId);
    }

    const response = await axiosInstance.post<FileItem>('/files/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Get user files with filters
  getFiles: async (filters?: FileFilters): Promise<FileListResponse> => {
    const response = await axiosInstance.get<FileListResponse>('/files', {
      params: filters,
    });
    return response.data;
  },

  // Get file by ID
  getFileById: async (fileId: string): Promise<FileDetail> => {
    const response = await axiosInstance.get<FileDetail>(`/files/${fileId}`);
    return response.data;
  },

  // Update file
  updateFile: async (fileId: string, data: FileUpdateParams): Promise<FileItem> => {
    const response = await axiosInstance.patch<FileItem>(`/files/${fileId}`, data);
    return response.data;
  },

  // Delete file
  deleteFile: async (fileId: string): Promise<MessageResponse> => {
    const response = await axiosInstance.delete<MessageResponse>(`/files/${fileId}`);
    return response.data;
  },

  // Download file
  downloadFile: async (fileId: string): Promise<Blob> => {
    const response = await axiosInstance.get(`/files/${fileId}/download`, {
      responseType: 'blob',
    });
    return response.data;
  },

  // Get shared files (files shared with me)
  getSharedFiles: async (page = 1, limit = 50): Promise<FileListResponse> => {
    const response = await axiosInstance.get<FileListResponse>('/files/shared', {
      params: { page, limit },
    });
    return response.data;
  },

  // Get favorite files
  getFavoriteFiles: async (page = 1, limit = 50): Promise<FileListResponse> => {
    const response = await axiosInstance.get<FileListResponse>('/files/favorites', {
      params: { page, limit },
    });
    return response.data;
  },

  // Share file with users
  shareFile: async (fileId: string, userIds: string[]): Promise<MessageResponse> => {
    const response = await axiosInstance.post<MessageResponse>(
      `/files/${fileId}/share`,
      { userIds }
    );
    return response.data;
  },

  // Revoke file share
  revokeFileShare: async (fileId: string, userId: string): Promise<MessageResponse> => {
    const response = await axiosInstance.delete<MessageResponse>(
      `/files/${fileId}/share/${userId}`
    );
    return response.data;
  },

  // Like file
  likeFile: async (fileId: string): Promise<{ fileId: string; likes: number; isLiked: boolean }> => {
    const response = await axiosInstance.post(`/files/${fileId}/like`);
    return response.data;
  },

  // Unlike file
  unlikeFile: async (fileId: string): Promise<{ fileId: string; likes: number; isLiked: boolean }> => {
    const response = await axiosInstance.delete(`/files/${fileId}/like`);
    return response.data;
  },

  // Add to favorites
  addToFavorites: async (fileId: string): Promise<{ fileId: string; isFavorite: boolean }> => {
    const response = await axiosInstance.post(`/files/${fileId}/favorite`);
    return response.data;
  },

  // Remove from favorites
  removeFromFavorites: async (fileId: string): Promise<{ fileId: string; isFavorite: boolean }> => {
    const response = await axiosInstance.delete(`/files/${fileId}/favorite`);
    return response.data;
  },
};

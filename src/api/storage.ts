import axiosInstance from '@/utils/axios';
import { StorageStats } from '@/types';

export const storageApi = {
  // Get storage statistics
  getStorageStats: async (): Promise<StorageStats> => {
    const response = await axiosInstance.get<StorageStats>('/storage/stats');
    return response.data;
  },
};

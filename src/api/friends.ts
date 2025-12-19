import axiosInstance from '@/utils/axios';
import {
  Friend,
  FriendListResponse,
  FriendFilters,
  UserSearchResult,
  MessageResponse,
} from '@/types';

export const friendsApi = {
  // Search users
  searchUsers: async (query: string): Promise<UserSearchResult[]> => {
    const response = await axiosInstance.get<UserSearchResult[]>(
      '/users/friends/search',
      { params: { q: query } }
    );
    return response.data;
  },

  // Send friend request
  sendFriendRequest: async (friendId: string): Promise<Friend> => {
    const response = await axiosInstance.post<Friend>(
      '/users/friends/request',
      { friend_id: friendId }
    );
    return response.data;
  },

  // Get friends list
  getFriends: async (filters?: FriendFilters): Promise<FriendListResponse> => {
    const response = await axiosInstance.get<FriendListResponse>(
      '/users/friends',
      { params: filters }
    );
    return response.data;
  },

  // Accept friend request
  acceptFriendRequest: async (requestId: string): Promise<Friend> => {
    const response = await axiosInstance.post<Friend>(
      `/users/friends/${requestId}/accept`
    );
    return response.data;
  },

  // Reject friend request
  rejectFriendRequest: async (requestId: string): Promise<Friend> => {
    const response = await axiosInstance.post<Friend>(
      `/users/friends/${requestId}/reject`
    );
    return response.data;
  },

  // Remove friend
  removeFriend: async (friendId: string): Promise<MessageResponse> => {
    const response = await axiosInstance.delete<MessageResponse>(
      `/users/friends/${friendId}`
    );
    return response.data;
  },
};

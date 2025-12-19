// User types
export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  storageUsed: number;
  storageLimit: number;
  createdAt: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
}

// File types
export interface FileItem {
  id: string;
  name: string;
  type: 'image' | 'video' | 'document' | 'audio' | 'other';
  mimeType: string;
  size: number;
  url: string;
  thumbnailUrl?: string;
  ownerId: string;
  folderId?: string;
  isPublic: boolean;
  likes: number;
  isLiked: boolean;
  isFavorite: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface FileDetail extends FileItem {
  owner: {
    id: string;
    name: string;
    email: string;
    avatar: string;
  };
  sharedWith: Array<{
    userId: string;
    userName: string;
    userAvatar: string;
    sharedAt: string;
  }>;
}

export interface FileListResponse {
  files: FileItem[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface FileUploadParams {
  file: File;
  folderId?: string;
}

export interface FileUpdateParams {
  name?: string;
  isPublic?: boolean;
  folderId?: string;
}

// Folder types
export interface Folder {
  id: string;
  name: string;
  parentId?: string;
  ownerId: string;
  fileCount: number;
  createdAt: string;
}

export interface FolderListResponse {
  folders: Folder[];
}

// Friend types
export interface Friend {
  id: string;
  userId: string;
  friendId: string;
  status: 'pending' | 'accepted' | 'rejected';
  friend: {
    id: string;
    name: string;
    email: string;
    avatar: string;
  };
  createdAt: string;
}

export interface FriendListResponse {
  friends: Friend[];
}

export interface UserSearchResult {
  id: string;
  name: string;
  email: string;
  avatar: string;
  isFriend: boolean;
  friendRequestStatus: 'none' | 'pending' | 'accepted';
}

// Storage types
export interface StorageStats {
  storageUsed: number;
  storageLimit: number;
  storagePercent: number;
  fileCount: number;
  filesByType: {
    image: number;
    video: number;
    document: number;
    audio: number;
    other: number;
  };
}

// API Response types
export interface ApiError {
  error: string;
  message: string;
  details?: Record<string, string>;
}

export interface MessageResponse {
  message: string;
}

// Filter types
export interface FileFilters {
  folderId?: string;
  type?: string;
  search?: string;
  page?: number;
  limit?: number;
}

export interface FriendFilters {
  status?: 'pending' | 'accepted';
}

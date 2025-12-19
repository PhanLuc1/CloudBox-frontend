import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import {
  HardDrive,
  File as FileIcon,
  Image,
  Video,
  FileText,
  Music,
} from 'lucide-react';

import { storageApi } from '@/api/storage';
import { filesApi } from '@/api/files';
import { formatFileSize } from '@/utils/helpers';

// ✅ import type từ file types của bạn
import type {
  StorageStats,
  FileListResponse,
  FileItem,
} from '@/types';

/* =======================
   Icons map
======================= */

const typeIcons = {
  image: Image,
  video: Video,
  document: FileText,
  audio: Music,
  other: FileIcon,
} as const;

/* =======================
   Component
======================= */

export default function HomePage() {
  /* ---------- Storage stats ---------- */
  const { data: storageStats } = useQuery<StorageStats>({
    queryKey: ['storageStats'],
    queryFn: storageApi.getStorageStats,
    initialData: {
      storageUsed: 0,
      storageLimit: 0,
      storagePercent: 0,
      fileCount: 0,
      filesByType: {
        image: 0,
        video: 0,
        document: 0,
        audio: 0,
        other: 0,
      },
    },
  });

  /* ---------- Recent files ---------- */
  const { data: recentFiles } = useQuery<FileListResponse>({
    queryKey: ['files', { page: 1, limit: 6 }],
    queryFn: () => filesApi.getFiles({ page: 1, limit: 6 }),
    initialData: {
      files: [],
      pagination: {
        page: 1,
        limit: 6,
        total: 0,
        totalPages: 0,
      },
    },
  });

  return (
    <div className="space-y-8">
      {/* ================= Header ================= */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">
          Overview of your storage and files
        </p>
      </div>

      {/* ================= Storage Stats ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
              <HardDrive className="w-6 h-6 text-primary-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Storage Used</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatFileSize(storageStats.storageUsed)}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <FileIcon className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Files</p>
              <p className="text-2xl font-bold text-gray-900">
                {storageStats.fileCount}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Image className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Images</p>
              <p className="text-2xl font-bold text-gray-900">
                {storageStats.filesByType.image}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Documents</p>
              <p className="text-2xl font-bold text-gray-900">
                {storageStats.filesByType.document}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ================= Recent Files ================= */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Recent Files</h2>
          <Link
            to="/files"
            className="text-primary-600 hover:text-primary-700 text-sm font-medium"
          >
            View all →
          </Link>
        </div>

        {recentFiles.files.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentFiles.files.map((file: FileItem) => {
              const Icon =
                typeIcons[file.type] ?? FileIcon;

              return (
                <div
                  key={file.id}
                  className="card hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-4">
                    {file.thumbnailUrl ? (
                      <img
                        src={file.thumbnailUrl}
                        alt={file.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                    ) : (
                      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                        <Icon className="w-6 h-6 text-gray-600" />
                      </div>
                    )}

                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {file.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {formatFileSize(file.size)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="card text-center py-12">
            <FileIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No files yet</p>
            <Link
              to="/files"
              className="text-primary-600 hover:text-primary-700 text-sm font-medium mt-2 inline-block"
            >
              Upload your first file →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

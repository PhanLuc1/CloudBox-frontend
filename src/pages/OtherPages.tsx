// SharedPage.tsx
import { useQuery } from '@tanstack/react-query';
import { filesApi } from '@/api/files';
import { formatFileSize, formatRelativeTime } from '@/utils/helpers';
import { Share2, File as FileIcon, Image, Video, FileText, Music } from 'lucide-react';

export function SharedPage() {
  const { data: filesData, isLoading } = useQuery({
    queryKey: ['sharedFiles'],
    queryFn: () => filesApi.getSharedFiles(),
  });

  const typeIcons = { image: Image, video: Video, document: FileText, audio: Music, other: FileIcon };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Shared with Me</h1>
        <p className="text-gray-600 mt-1">Files shared by your friends</p>
      </div>

      {isLoading ? (
        <div className="text-center py-12">
          <div className="w-8 h-8 border-2 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto" />
        </div>
      ) : filesData && filesData.files.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filesData.files.map((file) => {
            const Icon = typeIcons[file.type as keyof typeof typeIcons];
            return (
              <div key={file.id} className="card hover:shadow-lg transition-shadow">
                {file.thumbnailUrl ? (
                  <img src={file.thumbnailUrl} alt={file.name} className="w-full h-32 object-cover rounded-lg mb-3" />
                ) : (
                  <div className="w-full h-32 bg-gray-100 rounded-lg flex items-center justify-center mb-3">
                    <Icon className="w-12 h-12 text-gray-400" />
                  </div>
                )}
                <p className="text-sm font-medium text-gray-900 truncate">{file.name}</p>
                <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
                <p className="text-xs text-gray-400">{formatRelativeTime(file.createdAt)}</p>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="card text-center py-12">
          <Share2 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">No shared files</p>
        </div>
      )}
    </div>
  );
}

// FavoritesPage.tsx
export function FavoritesPage() {
  const { data: filesData, isLoading } = useQuery({
    queryKey: ['favoriteFiles'],
    queryFn: () => filesApi.getFavoriteFiles(),
  });

  const typeIcons = { image: Image, video: Video, document: FileText, audio: Music, other: FileIcon };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Favorites</h1>
        <p className="text-gray-600 mt-1">Your favorite files</p>
      </div>

      {isLoading ? (
        <div className="text-center py-12">
          <div className="w-8 h-8 border-2 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto" />
        </div>
      ) : filesData && filesData.files.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filesData.files.map((file) => {
            const Icon = typeIcons[file.type as keyof typeof typeIcons];
            return (
              <div key={file.id} className="card hover:shadow-lg transition-shadow">
                {file.thumbnailUrl ? (
                  <img src={file.thumbnailUrl} alt={file.name} className="w-full h-32 object-cover rounded-lg mb-3" />
                ) : (
                  <div className="w-full h-32 bg-gray-100 rounded-lg flex items-center justify-center mb-3">
                    <Icon className="w-12 h-12 text-gray-400" />
                  </div>
                )}
                <p className="text-sm font-medium text-gray-900 truncate">{file.name}</p>
                <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="card text-center py-12">
          <FileIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">No favorite files</p>
        </div>
      )}
    </div>
  );
}

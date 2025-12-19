import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useDropzone } from 'react-dropzone';
import { toast } from 'react-hot-toast';
import { filesApi } from '@/api/files';
import { formatFileSize, formatRelativeTime } from '@/utils/helpers';
import {
  Upload,
  File as FileIcon,
  Image,
  Video,
  FileText,
  Music,
  Download,
  Heart,
  MoreVertical,
  X,
} from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export default function FilesPage() {
  const queryClient = useQueryClient();
  const [uploadingFiles, setUploadingFiles] = useState<File[]>([]);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);

  const { data: filesData, isLoading } = useQuery({
    queryKey: ['files'],
    queryFn: () => filesApi.getFiles(),
  });

  const uploadMutation = useMutation({
    mutationFn: filesApi.uploadFile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['files'] });
      queryClient.invalidateQueries({ queryKey: ['storageStats'] });
      toast.success('File uploaded successfully');
    },
    onError: (error: any) => {
      toast.error(error?.message || 'Upload failed');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: filesApi.deleteFile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['files'] });
      queryClient.invalidateQueries({ queryKey: ['storageStats'] });
      toast.success('File deleted successfully');
      setSelectedFile(null);
    },
    onError: (error: any) => {
      toast.error(error?.message || 'Delete failed');
    },
  });

  const toggleLikeMutation = useMutation({
    mutationFn: ({ fileId, isLiked }: { fileId: string; isLiked: boolean }) =>
      isLiked ? filesApi.unlikeFile(fileId) : filesApi.likeFile(fileId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['files'] });
    },
  });

  const toggleFavoriteMutation = useMutation({
    mutationFn: ({ fileId, isFavorite }: { fileId: string; isFavorite: boolean }) =>
      isFavorite
        ? filesApi.removeFromFavorites(fileId)
        : filesApi.addToFavorites(fileId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['files'] });
    },
  });

  const onDrop = async (acceptedFiles: File[]) => {
    setUploadingFiles(acceptedFiles);

    for (const file of acceptedFiles) {
      try {
        await uploadMutation.mutateAsync({ file });
      } catch {
        // handled by mutation
      }
    }

    setUploadingFiles([]);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: true,
  });

  const handleDownload = (file: any) => {
    const link = document.createElement('a');
    link.href = `${API_URL}${file.url}`;
    link.download = file.name;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Download started');
  };

  const typeIcons = {
    image: Image,
    video: Video,
    document: FileText,
    audio: Music,
    other: FileIcon,
  };

  const files = filesData?.files ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">My Files</h1>
        <p className="text-gray-600 mt-1">Upload and manage your files</p>
      </div>

      <div
        {...getRootProps()}
        className={`card cursor-pointer transition-colors ${
          isDragActive
            ? 'border-primary-500 bg-primary-50'
            : 'border-gray-200 hover:border-gray-300'
        }`}
      >
        <input {...getInputProps()} />
        <div className="text-center py-8">
          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          {isDragActive ? (
            <p className="text-primary-600 font-medium">Drop files here...</p>
          ) : (
            <>
              <p className="text-gray-700 font-medium mb-1">
                Click to upload or drag and drop
              </p>
              <p className="text-sm text-gray-500">
                Support for images, videos, documents and more
              </p>
            </>
          )}
        </div>
      </div>

      {uploadingFiles.length > 0 && (
        <div className="card">
          <h3 className="font-medium text-gray-900 mb-3">Uploading...</h3>
          {uploadingFiles.map((file, index) => (
            <div key={index} className="flex items-center gap-3 py-2">
              <div className="w-8 h-8 border-2 border-primary-600 border-t-transparent rounded-full animate-spin" />
              <span className="text-sm text-gray-600">{file.name}</span>
            </div>
          ))}
        </div>
      )}

      {isLoading ? (
        <div className="text-center py-12">
          <div className="w-8 h-8 border-2 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto" />
        </div>
      ) : files.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {files.map((file: any) => {
            const Icon = typeIcons[file.type as keyof typeof typeIcons] || FileIcon;
            const imageSrc = `${API_URL}${file.thumbnail_url || file.url}`;

            return (
              <div key={file.id} className="card group hover:shadow-lg transition-shadow">
                {file.type === 'image' ? (
                  <img
                    src={imageSrc}
                    alt={file.name}
                    className="w-full h-32 object-cover rounded-lg mb-3"
                  />
                ) : (
                  <div className="w-full h-32 bg-gray-100 rounded-lg flex items-center justify-center mb-3">
                    <Icon className="w-12 h-12 text-gray-400" />
                  </div>
                )}

                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {file.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {formatFileSize(file.size)}
                  </p>
                  <p className="text-xs text-gray-400">
                    {formatRelativeTime(file.created_at)}
                  </p>

                  <div className="flex items-center gap-2 pt-2">
                    <button
                      onClick={() =>
                        toggleLikeMutation.mutate({
                          fileId: file.id,
                          isLiked: file.is_liked,
                        })
                      }
                      className={`p-1.5 rounded hover:bg-gray-100 ${
                        file.is_liked ? 'text-red-500' : 'text-gray-400'
                      }`}
                    >
                      <Heart
                        className="w-4 h-4"
                        fill={file.is_liked ? 'currentColor' : 'none'}
                      />
                    </button>

                    <button
                      onClick={() =>
                        toggleFavoriteMutation.mutate({
                          fileId: file.id,
                          isFavorite: file.is_favorite,
                        })
                      }
                      className={`p-1.5 rounded hover:bg-gray-100 ${
                        file.is_favorite ? 'text-yellow-500' : 'text-gray-400'
                      }`}
                    >
                      <Heart
                        className="w-4 h-4"
                        fill={file.is_favorite ? 'currentColor' : 'none'}
                      />
                    </button>

                    <button
                      onClick={() => handleDownload(file)}
                      className="p-1.5 rounded hover:bg-gray-100 text-gray-400 hover:text-gray-600 ml-auto"
                    >
                      <Download className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => setSelectedFile(file.id)}
                      className="p-1.5 rounded hover:bg-gray-100 text-gray-400 hover:text-gray-600"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {selectedFile === file.id && (
                  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg p-6 max-w-sm w-full">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold">Delete File</h3>
                        <button onClick={() => setSelectedFile(null)}>
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                      <p className="text-gray-600 mb-6">
                        Are you sure you want to delete "{file.name}"?
                      </p>
                      <div className="flex gap-3">
                        <button
                          onClick={() => setSelectedFile(null)}
                          className="flex-1 btn-secondary"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => deleteMutation.mutate(file.id)}
                          className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="card text-center py-12">
          <FileIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 mb-2">No files yet</p>
          <p className="text-sm text-gray-500">
            Upload your first file to get started
          </p>
        </div>
      )}
    </div>
  );
}

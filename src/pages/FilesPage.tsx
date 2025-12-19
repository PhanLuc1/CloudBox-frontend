import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useDropzone } from 'react-dropzone';
import { toast } from 'react-hot-toast';
import { filesApi } from '@/api/files';
import axiosInstance from '@/utils/axios';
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
  Share2,
} from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export default function FilesPage() {
  const queryClient = useQueryClient();

  const [uploadingFiles, setUploadingFiles] = useState<File[]>([]);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [shareFileId, setShareFileId] = useState<string | null>(null);
  const [selectedUserIds, setSelectedUserIds] = useState<string[]>([]);

  console.log(uploadingFiles) 
  
  const { data: filesData, isLoading } = useQuery({
    queryKey: ['files'],
    queryFn: () => filesApi.getFiles(),
  });

  const { data: friendsData } = useQuery({
    queryKey: ['friends', 'accepted'],
    queryFn: async () => {
      const res = await axiosInstance.get('/friends', {
        params: { status: 'accepted' },
      });
      return res.data.friends;
    },
    enabled: !!shareFileId,
  });

  const uploadMutation = useMutation({
    mutationFn: filesApi.uploadFile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['files'] });
      queryClient.invalidateQueries({ queryKey: ['storageStats'] });
      toast.success('File uploaded successfully');
    },
    onError: () => toast.error('Upload failed'),
  });

  const deleteMutation = useMutation({
    mutationFn: filesApi.deleteFile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['files'] });
      queryClient.invalidateQueries({ queryKey: ['storageStats'] });
      toast.success('File deleted successfully');
      setSelectedFile(null);
    },
  });

  const toggleLikeMutation = useMutation({
    mutationFn: ({ fileId, isLiked }: { fileId: string; isLiked: boolean }) =>
      isLiked ? filesApi.unlikeFile(fileId) : filesApi.likeFile(fileId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['files'] }),
  });

  const toggleFavoriteMutation = useMutation({
    mutationFn: ({ fileId, isFavorite }: { fileId: string; isFavorite: boolean }) =>
      isFavorite
        ? filesApi.removeFromFavorites(fileId)
        : filesApi.addToFavorites(fileId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['files'] }),
  });

  const shareMutation = useMutation({
    mutationFn: (userIds: string[]) =>
      filesApi.shareFile(shareFileId as string, userIds),
    onSuccess: () => {
      toast.success('File shared successfully');
      setShareFileId(null);
      setSelectedUserIds([]);
    },
    onError: () => toast.error('Share failed'),
  });

  const onDrop = async (acceptedFiles: File[]) => {
    setUploadingFiles(acceptedFiles);
    for (const file of acceptedFiles) {
      await uploadMutation.mutateAsync({ file });
    }
    setUploadingFiles([]);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: true,
  });

  const handleOpen = (file: any) => {
    window.open(`${API_URL}${file.url}`, '_blank');
  };

  const handleDownload = async (file: any) => {
    try {
      const response = await fetch(`${API_URL}${file.url}`);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = file.name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download failed:', error);
      window.open(`${API_URL}${file.url}`, '_blank');
    }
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
      <h1 className="text-3xl font-bold">My Files</h1>

      <div
        {...getRootProps()}
        className={`card cursor-pointer ${
          isDragActive ? 'border-primary-500 bg-primary-50' : ''
        }`}
      >
        <input {...getInputProps()} />
        <div className="text-center py-8">
          <Upload className="w-10 h-10 mx-auto text-gray-400" />
          <p className="mt-2 text-gray-600">
            Click or drag files to upload
          </p>
        </div>
      </div>

      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {files.map((file: any) => {
            const Icon = typeIcons[file.type as keyof typeof typeIcons] || FileIcon;
            const imageSrc = `${API_URL}${file.thumbnail_url || file.url}`;

            return (
              <div key={file.id} className="card">
                <div onClick={() => handleOpen(file)} className="cursor-pointer">
                  {file.type === 'image' ? (
                    <img src={imageSrc} className="h-32 w-full object-cover rounded" />
                  ) : (
                    <div className="h-32 flex items-center justify-center bg-gray-100 rounded">
                      <Icon className="w-10 h-10 text-gray-400" />
                    </div>
                  )}
                </div>

                <p className="mt-2 text-sm font-medium truncate">{file.name}</p>
                <p className="text-xs text-gray-500">
                  {formatFileSize(file.size)} • {formatRelativeTime(file.created_at)}
                </p>

                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={() =>
                      toggleLikeMutation.mutate({
                        fileId: file.id,
                        isLiked: file.is_liked,
                      })
                    }
                    className={file.is_liked ? 'text-red-500' : 'text-gray-400'}
                  >
                    <Heart fill={file.is_liked ? 'currentColor' : 'none'} />
                  </button>

                  <button
                    onClick={() =>
                      toggleFavoriteMutation.mutate({
                        fileId: file.id,
                        isFavorite: file.is_favorite,
                      })
                    }
                    className={file.is_favorite ? 'text-yellow-500' : 'text-gray-400'}
                  >
                    ⭐
                  </button>

                  <button onClick={() => handleDownload(file)}>
                    <Download className="w-4 h-4" />
                  </button>

                  <button onClick={() => setSelectedFile(file.id)}>
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>

                {selectedFile === file.id && (
                  <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
                    <div className="bg-white p-4 rounded w-80 space-y-3">
                      <button
                        onClick={() => {
                          setShareFileId(file.id);
                          setSelectedFile(null);
                        }}
                        className="w-full flex items-center gap-2"
                      >
                        <Share2 className="w-4 h-4" /> Share
                      </button>
                      <button
                        onClick={() => deleteMutation.mutate(file.id)}
                        className="w-full text-red-600"
                      >
                        Delete
                      </button>
                      <button onClick={() => setSelectedFile(null)}>Cancel</button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {shareFileId && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-5 rounded w-96">
            <div className="flex justify-between mb-3">
              <h3 className="font-semibold">Share File</h3>
              <button onClick={() => setShareFileId(null)}>
                <X />
              </button>
            </div>

            <div className="max-h-60 overflow-y-auto space-y-2">
              {friendsData?.map((f: any) => (
                <label key={f.friend.id} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={selectedUserIds.includes(f.friend.id)}
                    onChange={() =>
                      setSelectedUserIds((prev) =>
                        prev.includes(f.friend.id)
                          ? prev.filter((id) => id !== f.friend.id)
                          : [...prev, f.friend.id]
                      )
                    }
                  />
                  <span>{f.friend.name}</span>
                </label>
              ))}
            </div>

            <div className="flex gap-2 mt-4">
              <button
                onClick={() => setShareFileId(null)}
                className="flex-1 btn-secondary"
              >
                Cancel
              </button>
              <button
                disabled={selectedUserIds.length === 0}
                onClick={() => shareMutation.mutate(selectedUserIds)}
                className="flex-1 bg-primary-600 text-white rounded"
              >
                Share
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
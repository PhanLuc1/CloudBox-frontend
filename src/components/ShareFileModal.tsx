import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-hot-toast';
import axiosInstance from '@/utils/axios';
import { filesApi } from '@/api/files';
import { X } from 'lucide-react';

interface ShareFileModalProps {
  fileId: string;
  onClose: () => void;
}

export default function ShareFileModal({ fileId, onClose }: ShareFileModalProps) {
  const queryClient = useQueryClient();
  const [selectedUserIds, setSelectedUserIds] = useState<string[]>([]);

  const { data, isLoading } = useQuery({
    queryKey: ['friends', 'accepted'],
    queryFn: async () => {
      const res = await axiosInstance.get('/friends', {
        params: { status: 'accepted' },
      });
      return res.data.friends;
    },
  });

  const shareMutation = useMutation({
    mutationFn: (userIds: string[]) =>
      filesApi.shareFile(fileId, userIds),
    onSuccess: () => {
      toast.success('File shared successfully');
      queryClient.invalidateQueries({ queryKey: ['files'] });
      onClose();
    },
    onError: () => {
      toast.error('Share failed');
    },
  });

  const toggleUser = (userId: string) => {
    setSelectedUserIds((prev) =>
      prev.includes(userId)
        ? prev.filter((id) => id !== userId)
        : [...prev, userId]
    );
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-md">
        <div className="flex items-center justify-between px-4 py-3 border-b">
          <h3 className="font-semibold">Share File</h3>
          <button onClick={onClose}>
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 max-h-80 overflow-y-auto">
          {isLoading ? (
            <p className="text-sm text-gray-500">Loading friends...</p>
          ) : data?.length > 0 ? (
            data.map((friend: any) => (
              <label
                key={friend.friend.id}
                className="flex items-center gap-3 py-2 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedUserIds.includes(friend.friend.id)}
                  onChange={() => toggleUser(friend.friend.id)}
                />
                <img
                  src={friend.friend.avatar}
                  alt=""
                  className="w-8 h-8 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-medium">
                    {friend.friend.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {friend.friend.email}
                  </p>
                </div>
              </label>
            ))
          ) : (
            <p className="text-sm text-gray-500">
              You have no friends to share with.
            </p>
          )}
        </div>

        <div className="px-4 py-3 border-t flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 btn-secondary"
          >
            Cancel
          </button>
          <button
            disabled={selectedUserIds.length === 0}
            onClick={() => shareMutation.mutate(selectedUserIds)}
            className="flex-1 bg-primary-600 text-white py-2 rounded-lg disabled:opacity-50"
          >
            Share
          </button>
        </div>
      </div>
    </div>
  );
}

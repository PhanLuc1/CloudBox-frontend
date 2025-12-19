import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { friendsApi } from '@/api/friends';
import { toast } from 'react-hot-toast';
import { Users, Search, UserPlus, Check, X, UserMinus } from 'lucide-react';

export default function FriendsPage() {
  const queryClient = useQueryClient();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);

  const { data: friendsData } = useQuery({
    queryKey: ['friends'],
    queryFn: () => friendsApi.getFriends(),
  });

  const sendRequestMutation = useMutation({
    mutationFn: friendsApi.sendFriendRequest,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['friends'] });
      toast.success('Friend request sent');
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to send request');
    },
  });

  const acceptRequestMutation = useMutation({
    mutationFn: friendsApi.acceptFriendRequest,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['friends'] });
      toast.success('Friend request accepted');
    },
  });

  const removeFriendMutation = useMutation({
    mutationFn: friendsApi.removeFriend,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['friends'] });
      toast.success('Friend removed');
    },
  });

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    
    try {
      const results = await friendsApi.searchUsers(searchQuery);
      setSearchResults(results);
    } catch (error: any) {
      toast.error(error.message || 'Search failed');
    }
  };

  const pendingRequests = friendsData?.friends.filter(f => f.status === 'pending') || [];
  const acceptedFriends = friendsData?.friends.filter(f => f.status === 'accepted') || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Friends</h1>
        <p className="text-gray-600 mt-1">Manage your friends and connections</p>
      </div>

      {/* Search */}
      <div className="card">
        <h3 className="font-semibold text-gray-900 mb-4">Find Friends</h3>
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Search by name or email..."
              className="input-field pl-10"
            />
          </div>
          <button onClick={handleSearch} className="btn-primary">
            Search
          </button>
        </div>

        {/* Search Results */}
        {searchResults.length > 0 && (
          <div className="mt-4 space-y-2">
            {searchResults.map((user) => (
              <div key={user.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center text-white font-semibold">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{user.name}</p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                  </div>
                </div>
                {user.isFriend ? (
                  <span className="text-sm text-green-600 font-medium">Friends</span>
                ) : user.friendRequestStatus === 'pending' ? (
                  <span className="text-sm text-yellow-600 font-medium">Pending</span>
                ) : (
                  <button
                    onClick={() => sendRequestMutation.mutate(user.id)}
                    disabled={sendRequestMutation.isPending}
                    className="btn-primary text-sm"
                  >
                    <UserPlus className="w-4 h-4 mr-1" />
                    Add Friend
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pending Requests */}
      {pendingRequests.length > 0 && (
        <div className="card">
          <h3 className="font-semibold text-gray-900 mb-4">Pending Requests</h3>
          <div className="space-y-2">
            {pendingRequests.map((request) => (
              <div key={request.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center text-white font-semibold">
                    {request.friend.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{request.friend.name}</p>
                    <p className="text-xs text-gray-500">{request.friend.email}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => acceptRequestMutation.mutate(request.id)}
                    className="p-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                    title="Accept"
                  >
                    <Check className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => removeFriendMutation.mutate(request.friendId)}
                    className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                    title="Reject"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Friends List */}
      <div className="card">
        <h3 className="font-semibold text-gray-900 mb-4">My Friends ({acceptedFriends.length})</h3>
        {acceptedFriends.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {acceptedFriends.map((friend) => (
              <div key={friend.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center text-white font-semibold">
                    {friend.friend.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{friend.friend.name}</p>
                    <p className="text-xs text-gray-500">{friend.friend.email}</p>
                  </div>
                </div>
                <button
                  onClick={() => removeFriendMutation.mutate(friend.friendId)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                  title="Remove friend"
                >
                  <UserMinus className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No friends yet</p>
            <p className="text-sm text-gray-500 mt-1">Search and add friends to get started</p>
          </div>
        )}
      </div>
    </div>
  );
}

import { format, formatDistanceToNow } from 'date-fns';

/**
 * Format bytes to human readable format
 */
export function formatFileSize(bytes: number): string {
  if (!bytes || bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}

/**
 * Format date to readable format
 */
export function formatDate(date?: string | Date | null): string {
  if (!date) return '-';

  const d = date instanceof Date ? date : new Date(date);
  if (isNaN(d.getTime())) return '-';

  try {
    return format(d, 'MMM d, yyyy');
  } catch {
    return '-';
  }
}

/**
 * Format date to relative time (e.g., "2 hours ago")
 */
export function formatRelativeTime(date?: string | Date | null): string {
  if (!date) return '-';

  const d = date instanceof Date ? date : new Date(date);
  if (isNaN(d.getTime())) return '-';

  try {
    return formatDistanceToNow(d, { addSuffix: true });
  } catch {
    return '-';
  }
}

/**
 * Get file icon based on file type
 */
export function getFileIcon(type: string): string {
  const icons: Record<string, string> = {
    image: '🖼️',
    video: '🎥',
    document: '📄',
    audio: '🎵',
    other: '📁',
  };
  return icons[type] || icons.other;
}

/**
 * Get file color based on file type
 */
export function getFileColor(type: string): string {
  const colors: Record<string, string> = {
    image: 'text-green-600',
    video: 'text-purple-600',
    document: 'text-blue-600',
    audio: 'text-pink-600',
    other: 'text-gray-600',
  };
  return colors[type] || colors.other;
}

/**
 * Truncate text to specified length
 */
export function truncateText(text: string, maxLength: number): string {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}

/**
 * Download file from URL
 */
export async function downloadFile(url: string, filename: string): Promise<void> {
  const response = await fetch(url);
  const blob = await response.blob();
  const blobUrl = window.URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.URL.revokeObjectURL(blobUrl);
}

/**
 * Copy text to clipboard
 */
export async function copyToClipboard(text: string): Promise<void> {
  await navigator.clipboard.writeText(text);
}

/**
 * Calculate storage percentage
 */
export function calculateStoragePercentage(used: number, limit: number): number {
  if (!limit || limit === 0) return 0;
  return Math.round((used / limit) * 100);
}

/**
 * Get initials from name
 */
export function getInitials(name: string): string {
  if (!name) return '';
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Check if file is an image
 */
export function isImageFile(mimeType: string): boolean {
  return !!mimeType && mimeType.startsWith('image/');
}

/**
 * Check if file is a video
 */
export function isVideoFile(mimeType: string): boolean {
  return !!mimeType && mimeType.startsWith('video/');
}

/**
 * Generate random color for avatar
 */
export function generateAvatarColor(str: string): string {
  const colors = [
    'bg-red-500',
    'bg-yellow-500',
    'bg-green-500',
    'bg-blue-500',
    'bg-indigo-500',
    'bg-purple-500',
    'bg-pink-500',
  ];

  if (!str) return colors[0];

  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }

  return colors[Math.abs(hash) % colors.length];
}

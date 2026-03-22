// ─── Core Domain Types ─────────────────────────────────────────────────────

export interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  avatar: string;
  bio: string;
  location?: string;
  website?: string;
  followersCount: number;
  followingCount: number;
  postsCount: number;
  joinedAt: string;
}

export interface Post {
  id: string;
  author: User;
  content: string;
  image?: string;
  likesCount: number;
  commentsCount: number;
  sharesCount: number;
  isLiked: boolean;
  isBookmarked: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface Comment {
  id: string;
  postId: string;
  author: User;
  content: string;
  likesCount: number;
  isLiked: boolean;
  createdAt: string;
  updatedAt?: string;
}

// ─── API Response Types ─────────────────────────────────────────────────────

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

// ─── Form Types ─────────────────────────────────────────────────────────────

export interface CreatePostForm {
  content: string;
  image?: string;
}

export interface EditPostForm {
  content: string;
  image?: string;
}

export interface CreateCommentForm {
  content: string;
}

export interface EditProfileForm {
  name: string;
  bio: string;
  location: string;
  website: string;
  avatar?: string;
}

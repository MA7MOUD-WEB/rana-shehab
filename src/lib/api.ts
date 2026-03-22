/**
 * Mock API layer — simulates real network calls with artificial delay.
 * Replace these with real fetch() / axios calls to your backend.
 */

import { Post, Comment, User, CreatePostForm, EditPostForm, CreateCommentForm, EditProfileForm } from "@/types";
import { MOCK_POSTS, MOCK_COMMENTS, MOCK_USERS, CURRENT_USER_ID } from "./mockData";

// In-memory store (mimics server state for the session)
let posts: Post[] = [...MOCK_POSTS];
let comments: Comment[] = [...MOCK_COMMENTS];
let users: User[] = [...MOCK_USERS];

const delay = (ms = 600) => new Promise((res) => setTimeout(res, ms));

// Simulate a network error ~10% of the time when SIMULATE_ERRORS is true
const SIMULATE_ERRORS = false;
const maybeThrow = () => {
  if (SIMULATE_ERRORS && Math.random() < 0.1) throw new Error("Network error. Please try again.");
};

// ─── Post API ────────────────────────────────────────────────────────────────

export const postApi = {
  /** Fetch paginated posts feed */
  async getFeed(): Promise<Post[]> {
    await delay(800);
    maybeThrow();
    return [...posts].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  },

  /** Fetch posts by a specific user */
  async getByUser(userId: string): Promise<Post[]> {
    await delay(500);
    return posts.filter((p) => p.author.id === userId).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  },

  /** Create a new post */
  async create(form: CreatePostForm): Promise<Post> {
    await delay(700);
    maybeThrow();
    const currentUser = users.find((u) => u.id === CURRENT_USER_ID)!;
    const newPost: Post = {
      id: `post-${Date.now()}`,
      author: currentUser,
      content: form.content,
      image: form.image,
      likesCount: 0,
      commentsCount: 0,
      sharesCount: 0,
      isLiked: false,
      isBookmarked: false,
      createdAt: new Date().toISOString(),
    };
    posts = [newPost, ...posts];
    // Update user's post count
    users = users.map((u) =>
      u.id === CURRENT_USER_ID ? { ...u, postsCount: u.postsCount + 1 } : u
    );
    return newPost;
  },

  /** Update an existing post */
  async update(postId: string, form: EditPostForm): Promise<Post> {
    await delay(700);
    maybeThrow();
    const post = posts.find((p) => p.id === postId);
    if (!post) throw new Error("Post not found");
    if (post.author.id !== CURRENT_USER_ID) throw new Error("Unauthorized");

    const updated: Post = {
      ...post,
      content: form.content,
      image: form.image !== undefined ? form.image : post.image,
      updatedAt: new Date().toISOString(),
    };
    posts = posts.map((p) => (p.id === postId ? updated : p));
    return updated;
  },

  /** Delete a post */
  async delete(postId: string): Promise<void> {
    await delay(500);
    maybeThrow();
    const post = posts.find((p) => p.id === postId);
    if (!post) throw new Error("Post not found");
    if (post.author.id !== CURRENT_USER_ID) throw new Error("Unauthorized");
    posts = posts.filter((p) => p.id !== postId);
    comments = comments.filter((c) => c.postId !== postId);
  },

  /** Toggle like on a post */
  async toggleLike(postId: string): Promise<Post> {
    await delay(300);
    const post = posts.find((p) => p.id === postId);
    if (!post) throw new Error("Post not found");
    const updated: Post = {
      ...post,
      isLiked: !post.isLiked,
      likesCount: post.isLiked ? post.likesCount - 1 : post.likesCount + 1,
    };
    posts = posts.map((p) => (p.id === postId ? updated : p));
    return updated;
  },

  /** Toggle bookmark on a post */
  async toggleBookmark(postId: string): Promise<Post> {
    await delay(300);
    const post = posts.find((p) => p.id === postId);
    if (!post) throw new Error("Post not found");
    const updated: Post = { ...post, isBookmarked: !post.isBookmarked };
    posts = posts.map((p) => (p.id === postId ? updated : p));
    return updated;
  },
};

// ─── Comment API ─────────────────────────────────────────────────────────────

export const commentApi = {
  /** Fetch all comments for a post */
  async getByPost(postId: string): Promise<Comment[]> {
    await delay(400);
    return comments
      .filter((c) => c.postId === postId)
      .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
  },

  /** Add a comment to a post */
  async create(postId: string, form: CreateCommentForm): Promise<Comment> {
    await delay(600);
    maybeThrow();
    const currentUser = users.find((u) => u.id === CURRENT_USER_ID)!;
    const newComment: Comment = {
      id: `comment-${Date.now()}`,
      postId,
      author: currentUser,
      content: form.content,
      likesCount: 0,
      isLiked: false,
      createdAt: new Date().toISOString(),
    };
    comments = [...comments, newComment];
    posts = posts.map((p) =>
      p.id === postId ? { ...p, commentsCount: p.commentsCount + 1 } : p
    );
    return newComment;
  },

  /** Edit a comment */
  async update(commentId: string, content: string): Promise<Comment> {
    await delay(500);
    maybeThrow();
    const comment = comments.find((c) => c.id === commentId);
    if (!comment) throw new Error("Comment not found");
    if (comment.author.id !== CURRENT_USER_ID) throw new Error("Unauthorized");
    const updated: Comment = { ...comment, content, updatedAt: new Date().toISOString() };
    comments = comments.map((c) => (c.id === commentId ? updated : c));
    return updated;
  },

  /** Delete a comment */
  async delete(commentId: string): Promise<void> {
    await delay(400);
    maybeThrow();
    const comment = comments.find((c) => c.id === commentId);
    if (!comment) throw new Error("Comment not found");
    if (comment.author.id !== CURRENT_USER_ID) throw new Error("Unauthorized");
    comments = comments.filter((c) => c.id !== commentId);
    posts = posts.map((p) =>
      p.id === comment.postId ? { ...p, commentsCount: Math.max(0, p.commentsCount - 1) } : p
    );
  },

  /** Toggle like on a comment */
  async toggleLike(commentId: string): Promise<Comment> {
    await delay(200);
    const comment = comments.find((c) => c.id === commentId);
    if (!comment) throw new Error("Comment not found");
    const updated: Comment = {
      ...comment,
      isLiked: !comment.isLiked,
      likesCount: comment.isLiked ? comment.likesCount - 1 : comment.likesCount + 1,
    };
    comments = comments.map((c) => (c.id === commentId ? updated : c));
    return updated;
  },
};

// ─── User API ─────────────────────────────────────────────────────────────────

export const userApi = {
  /** Get current logged-in user */
  async getCurrentUser(): Promise<User> {
    await delay(300);
    const user = users.find((u) => u.id === CURRENT_USER_ID);
    if (!user) throw new Error("User not found");
    return user;
  },

  /** Get a user profile by ID */
  async getById(userId: string): Promise<User> {
    await delay(400);
    const user = users.find((u) => u.id === userId);
    if (!user) throw new Error("User not found");
    return user;
  },

  /** Update the current user's profile */
  async updateProfile(form: EditProfileForm): Promise<User> {
    await delay(800);
    maybeThrow();
    users = users.map((u) =>
      u.id === CURRENT_USER_ID ? { ...u, ...form } : u
    );
    return users.find((u) => u.id === CURRENT_USER_ID)!;
  },
};

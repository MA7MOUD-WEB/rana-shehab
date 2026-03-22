"use client";

/**
 * AppContext — global state for the social media app.
 * Manages: current user, posts feed, and loading/error states.
 * Uses Context API with useReducer for predictable state transitions.
 */

import React, { createContext, useContext, useReducer, useEffect, useCallback } from "react";
import { Post, User, Comment } from "@/types";
import { postApi, userApi } from "@/lib/api";
import { toast } from "sonner";

// ─── State Shape ─────────────────────────────────────────────────────────────

interface AppState {
  currentUser: User | null;
  posts: Post[];
  feedLoading: boolean;
  feedError: string | null;
  userLoading: boolean;
}

// ─── Actions ─────────────────────────────────────────────────────────────────

type Action =
  | { type: "SET_USER"; payload: User }
  | { type: "SET_USER_LOADING"; payload: boolean }
  | { type: "SET_FEED_LOADING"; payload: boolean }
  | { type: "SET_FEED_ERROR"; payload: string | null }
  | { type: "SET_POSTS"; payload: Post[] }
  | { type: "ADD_POST"; payload: Post }
  | { type: "UPDATE_POST"; payload: Post }
  | { type: "DELETE_POST"; payload: string }
  | { type: "UPDATE_COMMENT_COUNT"; payload: { postId: string; delta: number } };

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "SET_USER":
      return { ...state, currentUser: action.payload, userLoading: false };
    case "SET_USER_LOADING":
      return { ...state, userLoading: action.payload };
    case "SET_FEED_LOADING":
      return { ...state, feedLoading: action.payload };
    case "SET_FEED_ERROR":
      return { ...state, feedError: action.payload, feedLoading: false };
    case "SET_POSTS":
      return { ...state, posts: action.payload, feedLoading: false, feedError: null };
    case "ADD_POST":
      return { ...state, posts: [action.payload, ...state.posts] };
    case "UPDATE_POST":
      return {
        ...state,
        posts: state.posts.map((p) => (p.id === action.payload.id ? action.payload : p)),
      };
    case "DELETE_POST":
      return { ...state, posts: state.posts.filter((p) => p.id !== action.payload) };
    case "UPDATE_COMMENT_COUNT":
      return {
        ...state,
        posts: state.posts.map((p) =>
          p.id === action.payload.postId
            ? { ...p, commentsCount: Math.max(0, p.commentsCount + action.payload.delta) }
            : p
        ),
      };
    default:
      return state;
  }
}

// ─── Context Interface ────────────────────────────────────────────────────────

interface AppContextValue {
  state: AppState;
  dispatch: React.Dispatch<Action>;
  // Convenience actions
  refreshFeed: () => Promise<void>;
  likePost: (postId: string) => Promise<void>;
  bookmarkPost: (postId: string) => Promise<void>;
  deletePost: (postId: string) => Promise<void>;
  onCommentAdded: (postId: string) => void;
  onCommentDeleted: (postId: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

// ─── Provider ────────────────────────────────────────────────────────────────

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, {
    currentUser: null,
    posts: [],
    feedLoading: true,
    feedError: null,
    userLoading: true,
  });

  // Load current user on mount
  useEffect(() => {
    userApi.getCurrentUser().then((user) => {
      dispatch({ type: "SET_USER", payload: user });
    });
  }, []);

  // Load posts feed on mount
  const refreshFeed = useCallback(async () => {
    dispatch({ type: "SET_FEED_LOADING", payload: true });
    try {
      const posts = await postApi.getFeed();
      dispatch({ type: "SET_POSTS", payload: posts });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to load posts";
      dispatch({ type: "SET_FEED_ERROR", payload: msg });
    }
  }, []);

  useEffect(() => {
    refreshFeed();
  }, [refreshFeed]);

  // Optimistic like toggle
  const likePost = useCallback(async (postId: string) => {
    // Optimistic update
    const post = state.posts.find((p) => p.id === postId);
    if (!post) return;
    dispatch({
      type: "UPDATE_POST",
      payload: {
        ...post,
        isLiked: !post.isLiked,
        likesCount: post.isLiked ? post.likesCount - 1 : post.likesCount + 1,
      },
    });
    try {
      const updated = await postApi.toggleLike(postId);
      dispatch({ type: "UPDATE_POST", payload: updated });
    } catch {
      // Revert on failure
      dispatch({ type: "UPDATE_POST", payload: post });
      toast.error("Failed to update like");
    }
  }, [state.posts]);

  // Optimistic bookmark toggle
  const bookmarkPost = useCallback(async (postId: string) => {
    const post = state.posts.find((p) => p.id === postId);
    if (!post) return;
    dispatch({
      type: "UPDATE_POST",
      payload: { ...post, isBookmarked: !post.isBookmarked },
    });
    try {
      const updated = await postApi.toggleBookmark(postId);
      dispatch({ type: "UPDATE_POST", payload: updated });
    } catch {
      dispatch({ type: "UPDATE_POST", payload: post });
      toast.error("Failed to update bookmark");
    }
  }, [state.posts]);

  // Delete post with optimistic removal
  const deletePost = useCallback(async (postId: string) => {
    const post = state.posts.find((p) => p.id === postId);
    if (!post) return;
    // Optimistically remove
    dispatch({ type: "DELETE_POST", payload: postId });
    try {
      await postApi.delete(postId);
      toast.success("Post deleted");
    } catch (err) {
      // Revert on failure
      dispatch({ type: "ADD_POST", payload: post });
      toast.error(err instanceof Error ? err.message : "Failed to delete post");
    }
  }, [state.posts]);

  const onCommentAdded = useCallback((postId: string) => {
    dispatch({ type: "UPDATE_COMMENT_COUNT", payload: { postId, delta: 1 } });
  }, []);

  const onCommentDeleted = useCallback((postId: string) => {
    dispatch({ type: "UPDATE_COMMENT_COUNT", payload: { postId, delta: -1 } });
  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch, refreshFeed, likePost, bookmarkPost, deletePost, onCommentAdded, onCommentDeleted }}>
      {children}
    </AppContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}

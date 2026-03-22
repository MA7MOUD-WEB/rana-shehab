"use client";

/**
 * CommentsSection — shows existing comments and a compose box for a post.
 */

import { useState, useEffect, useCallback } from "react";
import { Heart, Trash2, Edit2, Check, X, Send } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn, formatRelativeTime, getInitials } from "@/lib/utils";
import { Comment } from "@/types";
import { commentApi } from "@/lib/api";
import { useApp } from "@/context/AppContext";
import { CURRENT_USER_ID } from "@/lib/mockData";
import { toast } from "sonner";

interface CommentsSectionProps {
  postId: string;
}

export default function CommentsSection({ postId }: CommentsSectionProps) {
  const { state, onCommentAdded, onCommentDeleted } = useApp();
  const user = state.currentUser;

  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [newComment, setNewComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState("");

  const fetchComments = useCallback(async () => {
    setLoading(true);
    try {
      const data = await commentApi.getByPost(postId);
      setComments(data);
    } catch {
      toast.error("Failed to load comments");
    } finally {
      setLoading(false);
    }
  }, [postId]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  const handleSubmit = async () => {
    if (!newComment.trim() || submitting) return;
    setSubmitting(true);
    try {
      const comment = await commentApi.create(postId, { content: newComment.trim() });
      setComments((prev) => [...prev, comment]);
      setNewComment("");
      onCommentAdded(postId);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to post comment");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (commentId: string) => {
    try {
      await commentApi.delete(commentId);
      setComments((prev) => prev.filter((c) => c.id !== commentId));
      onCommentDeleted(postId);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to delete comment");
    }
  };

  const handleEditSave = async (commentId: string) => {
    if (!editContent.trim()) return;
    try {
      const updated = await commentApi.update(commentId, editContent.trim());
      setComments((prev) => prev.map((c) => (c.id === commentId ? updated : c)));
      setEditingId(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to edit comment");
    }
  };

  const handleLike = async (commentId: string) => {
    try {
      const updated = await commentApi.toggleLike(commentId);
      setComments((prev) => prev.map((c) => (c.id === commentId ? updated : c)));
    } catch {
      toast.error("Failed to update like");
    }
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Existing comments */}
      {loading ? (
        <div className="flex flex-col gap-3">
          {[1, 2].map((i) => (
            <div key={i} className="flex gap-2 animate-pulse">
              <div className="w-7 h-7 rounded-full bg-muted flex-shrink-0 mt-0.5" />
              <div className="flex-1 flex flex-col gap-1.5">
                <div className="h-3 bg-muted rounded-full w-24" />
                <div className="h-3 bg-muted rounded-full w-full" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        comments.map((comment) => (
          <div key={comment.id} className="flex gap-2 group">
            <Avatar className="w-7 h-7 flex-shrink-0 mt-0.5">
              <AvatarImage src={comment.author.avatar} alt={comment.author.name} />
              <AvatarFallback className="bg-gradient-to-br from-violet-400 to-indigo-500 text-white text-[10px]">
                {getInitials(comment.author.name)}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 min-w-0">
              <div className="bg-muted/50 rounded-xl px-3 py-2 text-sm">
                <div className="flex items-center justify-between gap-2 mb-0.5">
                  <span className="font-semibold text-xs">{comment.author.name}</span>
                  <span className="text-[10px] text-muted-foreground flex-shrink-0">
                    {formatRelativeTime(comment.createdAt)}
                    {comment.updatedAt && <span className="italic ml-1">(edited)</span>}
                  </span>
                </div>

                {editingId === comment.id ? (
                  <div className="flex flex-col gap-2 mt-1">
                    <Textarea
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      className="text-xs resize-none min-h-[60px] py-1.5"
                      autoFocus
                    />
                    <div className="flex gap-1.5">
                      <Button
                        size="sm"
                        className="h-6 px-2 text-xs"
                        onClick={() => handleEditSave(comment.id)}
                      >
                        <Check className="w-3 h-3 mr-1" /> Save
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-6 px-2 text-xs"
                        onClick={() => setEditingId(null)}
                      >
                        <X className="w-3 h-3 mr-1" /> Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs leading-relaxed whitespace-pre-wrap">{comment.content}</p>
                )}
              </div>

              {/* Comment actions */}
              {editingId !== comment.id && (
                <div className="flex items-center gap-3 mt-1 px-1">
                  <button
                    onClick={() => handleLike(comment.id)}
                    className={cn(
                      "flex items-center gap-1 text-[11px] font-medium transition-colors",
                      comment.isLiked
                        ? "text-rose-500"
                        : "text-muted-foreground hover:text-rose-500"
                    )}
                  >
                    <Heart
                      className={cn("w-3 h-3", comment.isLiked && "fill-rose-500")}
                    />
                    {comment.likesCount > 0 && comment.likesCount}
                  </button>

                  {comment.author.id === CURRENT_USER_ID && (
                    <>
                      <button
                        onClick={() => {
                          setEditingId(comment.id);
                          setEditContent(comment.content);
                        }}
                        className="text-[11px] font-medium text-muted-foreground hover:text-foreground transition-colors opacity-0 group-hover:opacity-100"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(comment.id)}
                        className="text-[11px] font-medium text-muted-foreground hover:text-destructive transition-colors opacity-0 group-hover:opacity-100"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        ))
      )}

      {/* New comment input */}
      {user && (
        <div className="flex gap-2 mt-1">
          <Avatar className="w-7 h-7 flex-shrink-0 mt-1">
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback className="bg-gradient-to-br from-violet-400 to-indigo-500 text-white text-[10px]">
              {getInitials(user.name)}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1 flex items-end gap-2">
            <Textarea
              placeholder="Write a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) handleSubmit();
              }}
              className="resize-none text-xs min-h-[36px] py-2 flex-1"
              rows={1}
            />
            <Button
              size="icon"
              className="w-8 h-8 flex-shrink-0 bg-gradient-to-r from-violet-500 to-indigo-500 hover:from-violet-600 hover:to-indigo-600 border-0"
              onClick={handleSubmit}
              disabled={!newComment.trim() || submitting}
            >
              {submitting ? (
                <span className="w-3 h-3 rounded-full border-2 border-white/30 border-t-white animate-spin" />
              ) : (
                <Send className="w-3.5 h-3.5" />
              )}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

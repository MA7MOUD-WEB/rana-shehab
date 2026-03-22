"use client";

/**
 * PostCard — displays a single post with:
 * - Author info with avatar
 * - Post content (text + optional image)
 * - Action bar: like, comment, share, bookmark
 * - Edit/Delete options for post owner
 * - Inline comments section (toggle)
 */

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  MoreHorizontal,
  Edit2,
  Trash2,
  BadgeCheck,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { cn, formatRelativeTime, formatCount, getInitials } from "@/lib/utils";
import { Post } from "@/types";
import { useApp } from "@/context/AppContext";
import { CURRENT_USER_ID } from "@/lib/mockData";
import CommentsSection from "@/components/comments/CommentsSection";
import DeletePostModal from "@/components/posts/DeletePostModal";
import EditPostModal from "@/components/posts/EditPostModal";

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const { likePost, bookmarkPost } = useApp();
  const [showComments, setShowComments] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [likeAnimating, setLikeAnimating] = useState(false);

  const isOwner = post.author.id === CURRENT_USER_ID;

  const handleLike = async () => {
    setLikeAnimating(true);
    setTimeout(() => setLikeAnimating(false), 300);
    await likePost(post.id);
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(`${window.location.origin}/posts/${post.id}`);
  };

  return (
    <>
      <article className="bg-card border border-border/60 rounded-2xl overflow-hidden hover:border-border transition-colors duration-200 shadow-sm hover:shadow-md">
        {/* ── Header ─────────────────────────────────────────────── */}
        <div className="flex items-start justify-between px-4 pt-4 pb-2">
          <div className="flex items-center gap-3 min-w-0">
            <Link href="/profile">
              <Avatar className="w-10 h-10 ring-2 ring-border hover:ring-violet-500/40 transition-all cursor-pointer">
                <AvatarImage src={post.author.avatar} alt={post.author.name} />
                <AvatarFallback className="bg-gradient-to-br from-violet-400 to-indigo-500 text-white text-sm">
                  {getInitials(post.author.name)}
                </AvatarFallback>
              </Avatar>
            </Link>
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-1">
                <span className="text-sm font-semibold truncate">{post.author.name}</span>
                {/* Verified badge for popular users */}
                {post.author.followersCount > 1000 && (
                  <BadgeCheck className="w-4 h-4 text-violet-500 flex-shrink-0" />
                )}
              </div>
              <span className="text-xs text-muted-foreground">
                @{post.author.username} · {formatRelativeTime(post.createdAt)}
                {post.updatedAt && <span className="ml-1 italic">(edited)</span>}
              </span>
            </div>
          </div>

          {/* Owner actions menu */}
          {isOwner && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-muted-foreground hover:text-foreground -mr-1 flex-shrink-0"
                >
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-40">
                <DropdownMenuItem
                  className="gap-2 cursor-pointer"
                  onClick={() => setShowEditModal(true)}
                >
                  <Edit2 className="w-4 h-4" />
                  Edit Post
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="gap-2 cursor-pointer text-destructive focus:text-destructive"
                  onClick={() => setShowDeleteModal(true)}
                >
                  <Trash2 className="w-4 h-4" />
                  Delete Post
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>

        {/* ── Content ─────────────────────────────────────────────── */}
        <div className="px-4 pb-3">
          <p className="text-sm leading-relaxed whitespace-pre-wrap text-foreground">
            {post.content}
          </p>
        </div>

        {/* ── Image (if exists) ────────────────────────────────────── */}
        {post.image && (
          <div className="relative mx-4 mb-3 rounded-xl overflow-hidden bg-muted aspect-video">
            <Image
              src={post.image}
              alt="Post image"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 600px"
            />
          </div>
        )}

        {/* ── Action bar ──────────────────────────────────────────── */}
        <div className="flex items-center justify-between px-4 py-2 border-t border-border/40">
          {/* Like */}
          <button
            onClick={handleLike}
            className={cn(
              "flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs font-medium transition-all",
              post.isLiked
                ? "text-rose-500 hover:text-rose-600 hover:bg-rose-500/10"
                : "text-muted-foreground hover:text-rose-500 hover:bg-rose-500/10"
            )}
          >
            <Heart
              className={cn(
                "w-4 h-4 transition-transform",
                post.isLiked && "fill-rose-500",
                likeAnimating && "scale-125"
              )}
            />
            {formatCount(post.likesCount)}
          </button>

          {/* Comment */}
          <button
            onClick={() => setShowComments((v) => !v)}
            className={cn(
              "flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs font-medium transition-all",
              showComments
                ? "text-violet-500 hover:bg-violet-500/10"
                : "text-muted-foreground hover:text-violet-500 hover:bg-violet-500/10"
            )}
          >
            <MessageCircle className={cn("w-4 h-4", showComments && "fill-violet-500/20")} />
            {formatCount(post.commentsCount)}
          </button>

          {/* Share */}
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-emerald-500 hover:bg-emerald-500/10 transition-all"
          >
            <Share2 className="w-4 h-4" />
            {formatCount(post.sharesCount)}
          </button>

          {/* Bookmark */}
          <button
            onClick={() => bookmarkPost(post.id)}
            className={cn(
              "flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs font-medium transition-all",
              post.isBookmarked
                ? "text-amber-500 hover:bg-amber-500/10"
                : "text-muted-foreground hover:text-amber-500 hover:bg-amber-500/10"
            )}
          >
            <Bookmark
              className={cn("w-4 h-4", post.isBookmarked && "fill-amber-500")}
            />
          </button>
        </div>

        {/* ── Comments section (toggled) ─────────────────────────── */}
        {showComments && (
          <div className="border-t border-border/40 px-4 pt-3 pb-4">
            <CommentsSection postId={post.id} />
          </div>
        )}
      </article>

      {/* ── Modals ──────────────────────────────────────────────────── */}
      <DeletePostModal
        postId={post.id}
        open={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
      />
      <EditPostModal
        post={post}
        open={showEditModal}
        onClose={() => setShowEditModal(false)}
      />
    </>
  );
}

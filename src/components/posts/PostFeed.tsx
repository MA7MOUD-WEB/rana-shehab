"use client";

import { useApp } from "@/context/AppContext";
import PostCard from "./PostCard";
import PostSkeleton from "./PostSkeleton";
import CreatePostBox from "./CreatePostBox";
import { RefreshCw, AlertCircle, Inbox } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PostFeed() {
  const { state, refreshFeed } = useApp();
  const { posts, feedLoading, feedError } = state;

  return (
    <div className="flex flex-col gap-4">
      {/* Create post area */}
      <CreatePostBox />

      {/* Loading skeletons */}
      {feedLoading && (
        <>
          <PostSkeleton />
          <PostSkeleton />
          <PostSkeleton />
        </>
      )}

      {/* Error state */}
      {feedError && !feedLoading && (
        <div className="flex flex-col items-center gap-4 py-12 text-center">
          <div className="w-14 h-14 rounded-2xl bg-destructive/10 flex items-center justify-center">
            <AlertCircle className="w-7 h-7 text-destructive" />
          </div>
          <div>
            <p className="font-semibold text-foreground">Failed to load posts</p>
            <p className="text-sm text-muted-foreground mt-1">{feedError}</p>
          </div>
          <Button onClick={refreshFeed} variant="outline" className="gap-2">
            <RefreshCw className="w-4 h-4" />
            Try again
          </Button>
        </div>
      )}

      {/* Empty state */}
      {!feedLoading && !feedError && posts.length === 0 && (
        <div className="flex flex-col items-center gap-4 py-12 text-center">
          <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center">
            <Inbox className="w-7 h-7 text-muted-foreground" />
          </div>
          <div>
            <p className="font-semibold">No posts yet</p>
            <p className="text-sm text-muted-foreground mt-1">Be the first to share something!</p>
          </div>
        </div>
      )}

      {/* Posts */}
      {!feedLoading && posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}

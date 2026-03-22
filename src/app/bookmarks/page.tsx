"use client";

import MainLayout from "@/components/layout/MainLayout";
import { Bookmark, Inbox } from "lucide-react";
import PostCard from "@/components/posts/PostCard";
import { useApp } from "@/context/AppContext";

export default function BookmarksPage() {
  const { state } = useApp();
  const bookmarked = state.posts.filter((p) => p.isBookmarked);

  return (
    <MainLayout>
      <div className="flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-amber-500/10 flex items-center justify-center">
            <Bookmark className="w-5 h-5 text-amber-500" />
          </div>
          <div>
            <h1 className="text-xl font-bold">Bookmarks</h1>
            <p className="text-sm text-muted-foreground">
              {bookmarked.length} saved {bookmarked.length === 1 ? "post" : "posts"}
            </p>
          </div>
        </div>

        {/* Empty state */}
        {bookmarked.length === 0 ? (
          <div className="flex flex-col items-center gap-4 py-16 text-center">
            <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center">
              <Inbox className="w-7 h-7 text-muted-foreground" />
            </div>
            <div>
              <p className="font-semibold">No bookmarks yet</p>
              <p className="text-sm text-muted-foreground mt-1">
                Save posts to read them later. They'll appear here.
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {bookmarked.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
}

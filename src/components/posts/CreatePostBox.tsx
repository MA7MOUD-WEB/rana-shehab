"use client";

/**
 * CreatePostBox — compose and submit new posts.
 * Sits at the top of the feed.
 */

import { useState, useRef } from "react";
import { ImagePlus, Send, X } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn, getInitials } from "@/lib/utils";
import { useApp } from "@/context/AppContext";
import { postApi } from "@/lib/api";
import { toast } from "sonner";

const MAX_CHARS = 280;

export default function CreatePostBox() {
  const { state, dispatch } = useApp();
  const user = state.currentUser;
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [showImageInput, setShowImageInput] = useState(false);
  const [loading, setLoading] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const remaining = MAX_CHARS - content.length;
  const canPost = content.trim().length > 0 && remaining >= 0 && !loading;

  const handleSubmit = async () => {
    if (!canPost) return;
    setLoading(true);
    try {
      const newPost = await postApi.create({
        content: content.trim(),
        image: imageUrl.trim() || undefined,
      });
      dispatch({ type: "ADD_POST", payload: newPost });
      setContent("");
      setImageUrl("");
      setShowImageInput(false);
      toast.success("Post published!");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to post");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      handleSubmit();
    }
  };

  if (!user) return null;

  return (
    <div className="bg-card border border-border/60 rounded-2xl p-4 shadow-sm">
      <div className="flex gap-3">
        <Avatar className="w-10 h-10 ring-2 ring-border flex-shrink-0">
          <AvatarImage src={user.avatar} alt={user.name} />
          <AvatarFallback className="bg-gradient-to-br from-violet-400 to-indigo-500 text-white text-sm">
            {getInitials(user.name)}
          </AvatarFallback>
        </Avatar>

        <div className="flex-1 flex flex-col gap-3">
          <Textarea
            ref={textareaRef}
            placeholder="What's on your mind?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onKeyDown={handleKeyDown}
            className="resize-none border-0 bg-transparent p-0 text-sm leading-relaxed placeholder:text-muted-foreground focus-visible:ring-0 min-h-[60px]"
            maxLength={MAX_CHARS + 10}
          />

          {/* Image URL input */}
          {showImageInput && (
            <div className="flex items-center gap-2">
              <input
                type="url"
                placeholder="Paste image URL..."
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="flex-1 text-xs px-3 py-2 rounded-lg border border-border bg-muted/50 focus:outline-none focus:ring-2 focus:ring-violet-500/30 transition-all"
              />
              <button
                onClick={() => { setShowImageInput(false); setImageUrl(""); }}
                className="p-1.5 rounded-lg hover:bg-accent transition-colors text-muted-foreground hover:text-foreground"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between pt-2 border-t border-border/40">
            <div className="flex items-center gap-1">
              <button
                onClick={() => setShowImageInput((v) => !v)}
                className={cn(
                  "p-2 rounded-lg transition-colors text-muted-foreground hover:text-violet-500 hover:bg-violet-500/10",
                  showImageInput && "text-violet-500 bg-violet-500/10"
                )}
                title="Add image URL"
              >
                <ImagePlus className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-3">
              {/* Character counter */}
              {content.length > 0 && (
                <span
                  className={cn(
                    "text-xs tabular-nums",
                    remaining < 20
                      ? remaining < 0
                        ? "text-destructive font-semibold"
                        : "text-amber-500"
                      : "text-muted-foreground"
                  )}
                >
                  {remaining}
                </span>
              )}

              <Button
                size="sm"
                onClick={handleSubmit}
                disabled={!canPost}
                className="gap-2 bg-gradient-to-r from-violet-500 to-indigo-500 hover:from-violet-600 hover:to-indigo-600 text-white border-0 shadow-sm h-8 px-4"
              >
                {loading ? (
                  <span className="w-3.5 h-3.5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                ) : (
                  <Send className="w-3.5 h-3.5" />
                )}
                Post
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

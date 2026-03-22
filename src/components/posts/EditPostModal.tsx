"use client";

import { useState, useEffect } from "react";
import { ImagePlus, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { Post } from "@/types";
import { postApi } from "@/lib/api";
import { useApp } from "@/context/AppContext";
import { toast } from "sonner";

const MAX_CHARS = 280;

interface EditPostModalProps {
  post: Post;
  open: boolean;
  onClose: () => void;
}

export default function EditPostModal({ post, open, onClose }: EditPostModalProps) {
  const { dispatch } = useApp();
  const [content, setContent] = useState(post.content);
  const [imageUrl, setImageUrl] = useState(post.image ?? "");
  const [showImageInput, setShowImageInput] = useState(!!post.image);
  const [loading, setLoading] = useState(false);

  // Reset when modal opens
  useEffect(() => {
    if (open) {
      setContent(post.content);
      setImageUrl(post.image ?? "");
      setShowImageInput(!!post.image);
    }
  }, [open, post]);

  const remaining = MAX_CHARS - content.length;
  const canSave = content.trim().length > 0 && remaining >= 0 && !loading;

  const handleSave = async () => {
    if (!canSave) return;
    setLoading(true);
    try {
      const updated = await postApi.update(post.id, {
        content: content.trim(),
        image: imageUrl.trim() || undefined,
      });
      dispatch({ type: "UPDATE_POST", payload: updated });
      toast.success("Post updated");
      onClose();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to update post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit post</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-3 py-2">
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind?"
            className="resize-none min-h-[120px] text-sm leading-relaxed"
            maxLength={MAX_CHARS + 10}
          />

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

          <div className="flex items-center justify-between">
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
              {remaining} remaining
            </span>
          </div>
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={!canSave}
            className="bg-gradient-to-r from-violet-500 to-indigo-500 hover:from-violet-600 hover:to-indigo-600 text-white border-0"
          >
            {loading ? (
              <span className="w-3.5 h-3.5 rounded-full border-2 border-white/30 border-t-white animate-spin mr-2" />
            ) : null}
            Save changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

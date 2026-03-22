"use client";

import MainLayout from "@/components/layout/MainLayout";
import { useState, useEffect } from "react";
import {
  MapPin,
  Link as LinkIcon,
  Calendar,
  Edit2,
  BadgeCheck,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { formatCount, getInitials } from "@/lib/utils";
import { useApp } from "@/context/AppContext";
import { postApi, userApi } from "@/lib/api";
import { Post } from "@/types";
import PostCard from "@/components/posts/PostCard";
import PostSkeleton from "@/components/posts/PostSkeleton";
import { toast } from "sonner";

export default function ProfilePage() {
  const { state, dispatch } = useApp();
  const user = state.currentUser;

  const [userPosts, setUserPosts] = useState<Post[]>([]);
  const [postsLoading, setPostsLoading] = useState(true);
  const [editOpen, setEditOpen] = useState(false);

  // Edit form state
  const [editName, setEditName] = useState("");
  const [editBio, setEditBio] = useState("");
  const [editLocation, setEditLocation] = useState("");
  const [editWebsite, setEditWebsite] = useState("");
  const [editSaving, setEditSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    setPostsLoading(true);
    postApi.getByUser(user.id).then((posts) => {
      setUserPosts(posts);
      setPostsLoading(false);
    });
  }, [user]);

  const openEdit = () => {
    if (!user) return;
    setEditName(user.name);
    setEditBio(user.bio);
    setEditLocation(user.location ?? "");
    setEditWebsite(user.website ?? "");
    setEditOpen(true);
  };

  const handleSaveProfile = async () => {
    setEditSaving(true);
    try {
      const updated = await userApi.updateProfile({
        name: editName.trim(),
        bio: editBio.trim(),
        location: editLocation.trim(),
        website: editWebsite.trim(),
      });
      dispatch({ type: "SET_USER", payload: updated });
      setEditOpen(false);
      toast.success("Profile updated!");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to update profile");
    } finally {
      setEditSaving(false);
    }
  };

  if (!user) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center py-20">
          <span className="w-8 h-8 rounded-full border-2 border-violet-500/30 border-t-violet-500 animate-spin" />
        </div>
      </MainLayout>
    );
  }

  const joinedDate = new Date(user.joinedAt).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <MainLayout>
      <div className="flex flex-col gap-0">
        {/* Cover gradient */}
        <div className="h-32 rounded-2xl bg-gradient-to-br from-violet-500 via-indigo-500 to-purple-600 mb-0" />

        {/* Avatar row */}
        <div className="flex items-end justify-between px-1 -mt-12 mb-3">
          <Avatar className="w-24 h-24 ring-4 ring-background shadow-xl">
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback className="bg-gradient-to-br from-violet-400 to-indigo-500 text-white text-2xl">
              {getInitials(user.name)}
            </AvatarFallback>
          </Avatar>
          <Button
            variant="outline"
            size="sm"
            onClick={openEdit}
            className="gap-2 h-9 px-4 hover:border-violet-500/50 hover:text-violet-600 transition-colors"
          >
            <Edit2 className="w-3.5 h-3.5" />
            Edit profile
          </Button>
        </div>

        {/* Name + bio */}
        <div className="px-1 flex flex-col gap-2 mb-4">
          <div className="flex items-center gap-1.5">
            <h1 className="text-xl font-bold">{user.name}</h1>
            {user.followersCount > 1000 && (
              <BadgeCheck className="w-5 h-5 text-violet-500" />
            )}
          </div>
          <p className="text-sm text-muted-foreground">@{user.username}</p>
          {user.bio && <p className="text-sm leading-relaxed">{user.bio}</p>}

          {/* Meta */}
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
            {user.location && (
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" /> {user.location}
              </span>
            )}
            {user.website && (
              <a
                href={user.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-violet-600 hover:underline"
              >
                <LinkIcon className="w-3.5 h-3.5" /> {user.website.replace(/^https?:\/\//, "")}
              </a>
            )}
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" /> Joined {joinedDate}
            </span>
          </div>

          {/* Follower counts */}
          <div className="flex gap-4 text-sm">
            <span>
              <strong>{formatCount(user.followingCount)}</strong>{" "}
              <span className="text-muted-foreground">Following</span>
            </span>
            <span>
              <strong>{formatCount(user.followersCount)}</strong>{" "}
              <span className="text-muted-foreground">Followers</span>
            </span>
          </div>
        </div>

        {/* Posts tabs */}
        <Tabs defaultValue="posts">
          <TabsList className="w-full h-10 bg-muted/50">
            <TabsTrigger value="posts" className="flex-1 text-xs">
              Posts ({user.postsCount})
            </TabsTrigger>
            <TabsTrigger value="liked" className="flex-1 text-xs">
              Liked
            </TabsTrigger>
          </TabsList>

          <TabsContent value="posts" className="mt-4 flex flex-col gap-4">
            {postsLoading ? (
              <>
                <PostSkeleton />
                <PostSkeleton />
              </>
            ) : userPosts.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-12">No posts yet.</p>
            ) : (
              userPosts.map((post) => <PostCard key={post.id} post={post} />)
            )}
          </TabsContent>

          <TabsContent value="liked" className="mt-4 flex flex-col gap-4">
            {state.posts
              .filter((p) => p.isLiked)
              .map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            {state.posts.filter((p) => p.isLiked).length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-12">No liked posts yet.</p>
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* Edit Profile Modal */}
      <Dialog open={editOpen} onOpenChange={(v) => !v && setEditOpen(false)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Edit Profile</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4 py-2">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                placeholder="Your name"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="bio">Bio</Label>
              <Textarea
                id="bio"
                value={editBio}
                onChange={(e) => setEditBio(e.target.value)}
                placeholder="Tell the world about yourself"
                className="resize-none min-h-[80px] text-sm"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                value={editLocation}
                onChange={(e) => setEditLocation(e.target.value)}
                placeholder="City, Country"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="website">Website</Label>
              <Input
                id="website"
                value={editWebsite}
                onChange={(e) => setEditWebsite(e.target.value)}
                placeholder="https://yoursite.com"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setEditOpen(false)} disabled={editSaving}>
              Cancel
            </Button>
            <Button
              onClick={handleSaveProfile}
              disabled={!editName.trim() || editSaving}
              className="bg-gradient-to-r from-violet-500 to-indigo-500 hover:from-violet-600 hover:to-indigo-600 text-white border-0"
            >
              {editSaving && (
                <span className="w-3.5 h-3.5 rounded-full border-2 border-white/30 border-t-white animate-spin mr-2" />
              )}
              Save changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}

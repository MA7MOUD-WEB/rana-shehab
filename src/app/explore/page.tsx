"use client";

import MainLayout from "@/components/layout/MainLayout";
import { useState } from "react";
import { Search, TrendingUp, Hash, Users } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getInitials, formatCount } from "@/lib/utils";
import { MOCK_USERS, MOCK_POSTS } from "@/lib/mockData";
import PostCard from "@/components/posts/PostCard";
import { useApp } from "@/context/AppContext";

const TRENDING_TAGS = [
  { tag: "#TypeScript", posts: "12.4K", category: "Technology" },
  { tag: "#ReactJS", posts: "9.1K", category: "Technology" },
  { tag: "#OpenSource", posts: "7.8K", category: "Software" },
  { tag: "#WebDev", posts: "6.3K", category: "Technology" },
  { tag: "#Rust", posts: "4.2K", category: "Technology" },
  { tag: "#AITools", posts: "18.9K", category: "Artificial Intelligence" },
  { tag: "#NextJS", posts: "5.7K", category: "Technology" },
  { tag: "#UXDesign", posts: "3.4K", category: "Design" },
];

export default function ExplorePage() {
  const { state } = useApp();
  const [query, setQuery] = useState("");

  const filteredPosts = query.trim()
    ? state.posts.filter(
        (p) =>
          p.content.toLowerCase().includes(query.toLowerCase()) ||
          p.author.name.toLowerCase().includes(query.toLowerCase()) ||
          p.author.username.toLowerCase().includes(query.toLowerCase())
      )
    : state.posts;

  const filteredUsers = query.trim()
    ? MOCK_USERS.filter(
        (u) =>
          u.name.toLowerCase().includes(query.toLowerCase()) ||
          u.username.toLowerCase().includes(query.toLowerCase()) ||
          u.bio.toLowerCase().includes(query.toLowerCase())
      )
    : MOCK_USERS;

  return (
    <MainLayout>
      <div className="flex flex-col gap-5">
        {/* Search bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search posts, people, topics..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10 h-11 rounded-xl bg-muted/50 border-border/60 focus:bg-background"
          />
        </div>

        <Tabs defaultValue="trending">
          <TabsList className="w-full h-10 bg-muted/50">
            <TabsTrigger value="trending" className="flex-1 gap-1.5 text-xs">
              <TrendingUp className="w-3.5 h-3.5" /> Trending
            </TabsTrigger>
            <TabsTrigger value="people" className="flex-1 gap-1.5 text-xs">
              <Users className="w-3.5 h-3.5" /> People
            </TabsTrigger>
            <TabsTrigger value="posts" className="flex-1 gap-1.5 text-xs">
              <Hash className="w-3.5 h-3.5" /> Posts
            </TabsTrigger>
          </TabsList>

          {/* Trending */}
          <TabsContent value="trending" className="mt-4 flex flex-col gap-2">
            {TRENDING_TAGS.map(({ tag, posts, category }) => (
              <button
                key={tag}
                className="flex items-center justify-between px-4 py-3 rounded-xl border border-border/60 bg-card hover:border-violet-500/40 hover:bg-violet-500/5 transition-all text-left group"
              >
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs text-muted-foreground">{category}</span>
                  <span className="text-sm font-bold group-hover:text-violet-600 transition-colors">
                    {tag}
                  </span>
                  <span className="text-xs text-muted-foreground">{posts} posts</span>
                </div>
                <TrendingUp className="w-4 h-4 text-muted-foreground group-hover:text-violet-500 transition-colors" />
              </button>
            ))}
          </TabsContent>

          {/* People */}
          <TabsContent value="people" className="mt-4 flex flex-col gap-3">
            {filteredUsers.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">No users found.</p>
            ) : (
              filteredUsers.map((user) => (
                <div
                  key={user.id}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl border border-border/60 bg-card hover:border-violet-500/40 transition-all"
                >
                  <Avatar className="w-11 h-11 ring-2 ring-border">
                    <AvatarFallback className="bg-gradient-to-br from-violet-400 to-indigo-500 text-white text-sm">
                      {getInitials(user.name)}
                    </AvatarFallback>
                    <AvatarImage src={user.avatar} alt={user.name} />
                  </Avatar>
                  <div className="flex flex-col min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-semibold truncate">{user.name}</span>
                      {user.followersCount > 1000 && (
                        <Badge variant="secondary" className="text-[10px] h-4 px-1.5 bg-violet-500/10 text-violet-600 border-0">
                          Popular
                        </Badge>
                      )}
                    </div>
                    <span className="text-xs text-muted-foreground">@{user.username}</span>
                    <p className="text-xs text-muted-foreground truncate mt-0.5">{user.bio}</p>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-8 px-3 text-xs flex-shrink-0 hover:bg-violet-500/10 hover:border-violet-500/50 hover:text-violet-600"
                  >
                    Follow
                  </Button>
                </div>
              ))
            )}
          </TabsContent>

          {/* Posts */}
          <TabsContent value="posts" className="mt-4 flex flex-col gap-4">
            {filteredPosts.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">No posts found.</p>
            ) : (
              filteredPosts.map((post) => <PostCard key={post.id} post={post} />)
            )}
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
}

"use client";

import Link from "next/link";
import { TrendingUp, Users } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getInitials, formatCount } from "@/lib/utils";
import { MOCK_USERS } from "@/lib/mockData";

const TRENDING = [
  { tag: "#TypeScript", posts: "12.4K posts" },
  { tag: "#ReactJS", posts: "9.1K posts" },
  { tag: "#OpenSource", posts: "7.8K posts" },
  { tag: "#WebDev", posts: "6.3K posts" },
  { tag: "#Rust", posts: "4.2K posts" },
];

const SUGGESTIONS = MOCK_USERS.slice(1, 4);

export default function RightSidebar() {
  return (
    <aside className="hidden xl:flex flex-col fixed right-0 top-0 h-full w-80 border-l border-border bg-background/95 backdrop-blur px-4 py-6 gap-4 overflow-y-auto">
      {/* Trending topics */}
      <Card className="border-border/60">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-violet-500" />
            Trending Today
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0 flex flex-col gap-1">
          {TRENDING.map(({ tag, posts }) => (
            <button
              key={tag}
              className="flex flex-col items-start px-2 py-2 rounded-lg hover:bg-accent transition-colors text-left w-full group"
            >
              <span className="text-sm font-semibold group-hover:text-violet-600 transition-colors">
                {tag}
              </span>
              <span className="text-xs text-muted-foreground">{posts}</span>
            </button>
          ))}
        </CardContent>
      </Card>

      {/* Who to follow */}
      <Card className="border-border/60">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Users className="w-4 h-4 text-violet-500" />
            Who to Follow
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0 flex flex-col gap-3">
          {SUGGESTIONS.map((user) => (
            <div key={user.id} className="flex items-center gap-3">
              <Link href="/profile">
                <Avatar className="w-9 h-9 ring-2 ring-border hover:ring-violet-500/30 transition-all cursor-pointer">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback className="bg-gradient-to-br from-violet-400 to-indigo-500 text-white text-xs">
                    {getInitials(user.name)}
                  </AvatarFallback>
                </Avatar>
              </Link>
              <div className="flex flex-col min-w-0 flex-1">
                <span className="text-sm font-semibold truncate">{user.name}</span>
                <span className="text-xs text-muted-foreground">
                  {formatCount(user.followersCount)} followers
                </span>
              </div>
              <Button
                size="sm"
                variant="outline"
                className="h-7 px-3 text-xs hover:bg-violet-500/10 hover:border-violet-500/50 hover:text-violet-600 transition-colors"
              >
                Follow
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Footer links */}
      <div className="text-xs text-muted-foreground px-2 flex flex-wrap gap-x-3 gap-y-1">
        {["Terms", "Privacy", "Cookies", "Accessibility", "About"].map((item) => (
          <button key={item} className="hover:underline hover:text-foreground transition-colors">
            {item}
          </button>
        ))}
        <span>© 2026 Rana Shehab</span>
      </div>
    </aside>
  );
}

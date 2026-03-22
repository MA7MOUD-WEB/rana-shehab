"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Home, Search, User, Bookmark, Feather, Menu, X } from "lucide-react";
import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn, getInitials } from "@/lib/utils";
import { useApp } from "@/context/AppContext";

const NAV_ITEMS = [
  { href: "/", icon: Home, label: "Home" },
  { href: "/explore", icon: Search, label: "Explore" },
  { href: "/notifications", icon: Bell, label: "Notifications", badge: 3 },
  { href: "/bookmarks", icon: Bookmark, label: "Bookmarks" },
  { href: "/profile", icon: User, label: "Profile" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { state } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const user = state.currentUser;

  return (
    <>
      {/* ── Desktop left sidebar ─────────────────────────────────── */}
      <nav className="hidden lg:flex flex-col fixed left-0 top-0 h-full w-64 border-r border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-40 px-4 py-6 gap-2">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 px-3 mb-6 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg group-hover:shadow-violet-500/30 transition-shadow">
            <Feather className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
            Rana Shehab
          </span>
        </Link>

        {/* Nav links */}
        <div className="flex flex-col gap-1 flex-1">
          {NAV_ITEMS.map(({ href, icon: Icon, label, badge }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150",
                  active
                    ? "bg-gradient-to-r from-violet-500/10 to-indigo-500/10 text-violet-600 dark:text-violet-400"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                )}
              >
                <Icon className={cn("w-5 h-5", active && "text-violet-600 dark:text-violet-400")} />
                {label}
                {badge && (
                  <Badge variant="destructive" className="ml-auto h-5 text-xs px-1.5 min-w-5">
                    {badge}
                  </Badge>
                )}
              </Link>
            );
          })}
        </div>

        {/* User profile at bottom */}
        {user && (
          <Link
            href="/profile"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-accent transition-colors mt-2"
          >
            <Avatar className="w-9 h-9 ring-2 ring-violet-500/20">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback className="bg-gradient-to-br from-violet-500 to-indigo-500 text-white text-xs">
                {getInitials(user.name)}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-semibold truncate">{user.name}</span>
              <span className="text-xs text-muted-foreground truncate">@{user.username}</span>
            </div>
          </Link>
        )}
      </nav>

      {/* ── Mobile top bar ───────────────────────────────────────── */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 h-14 bg-background/95 backdrop-blur border-b border-border flex items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
            <Feather className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-lg bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
            Rana Shehab
          </span>
        </Link>

        <Button
          variant="ghost"
          size="icon"
          onClick={() => setMobileOpen((v) => !v)}
          className="h-9 w-9"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </Button>
      </header>

      {/* ── Mobile drawer ────────────────────────────────────────── */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 pt-14" onClick={() => setMobileOpen(false)}>
          <div
            className="absolute left-0 top-0 bottom-0 w-64 bg-background border-r border-border flex flex-col py-6 px-4 gap-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {NAV_ITEMS.map(({ href, icon: Icon, label, badge }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                    active
                      ? "bg-gradient-to-r from-violet-500/10 to-indigo-500/10 text-violet-600"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent"
                  )}
                >
                  <Icon className="w-5 h-5" />
                  {label}
                  {badge && (
                    <Badge variant="destructive" className="ml-auto h-5 text-xs px-1.5">
                      {badge}
                    </Badge>
                  )}
                </Link>
              );
            })}
          </div>
          <div className="absolute inset-0 -z-10 bg-black/20" />
        </div>
      )}

      {/* ── Mobile bottom tab bar ────────────────────────────────── */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-background/95 backdrop-blur border-t border-border flex items-center justify-around px-2">
        {NAV_ITEMS.map(({ href, icon: Icon, label, badge }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex flex-col items-center gap-1 px-3 py-1 rounded-lg transition-colors relative",
                active ? "text-violet-600" : "text-muted-foreground"
              )}
            >
              <div className="relative">
                <Icon className="w-5 h-5" />
                {badge && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[9px] flex items-center justify-center font-bold">
                    {badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-medium">{label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}

"use client";

import MainLayout from "@/components/layout/MainLayout";
import { useState } from "react";
import { Heart, MessageCircle, UserPlus, Repeat2, BadgeCheck } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn, formatRelativeTime, getInitials } from "@/lib/utils";
import { MOCK_USERS } from "@/lib/mockData";

type NotifType = "like" | "comment" | "follow" | "repost";

interface Notification {
  id: string;
  type: NotifType;
  user: (typeof MOCK_USERS)[number];
  text: string;
  postSnippet?: string;
  createdAt: string;
  read: boolean;
}

const NOTIFICATIONS: Notification[] = [
  {
    id: "n1",
    type: "like",
    user: MOCK_USERS[1],
    text: "liked your post",
    postSnippet: "Hot take: TypeScript strict mode is not optional...",
    createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    read: false,
  },
  {
    id: "n2",
    type: "comment",
    user: MOCK_USERS[2],
    text: "commented on your post",
    postSnippet: "Reminder that burnout is real...",
    createdAt: new Date(Date.now() - 1000 * 60 * 22).toISOString(),
    read: false,
  },
  {
    id: "n3",
    type: "follow",
    user: MOCK_USERS[3],
    text: "started following you",
    createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    read: false,
  },
  {
    id: "n4",
    type: "repost",
    user: MOCK_USERS[1],
    text: "reposted your post",
    postSnippet: "Hot take: TypeScript strict mode is not optional...",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
    read: true,
  },
  {
    id: "n5",
    type: "like",
    user: MOCK_USERS[2],
    text: "liked your post",
    postSnippet: "Reminder that burnout is real...",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
    read: true,
  },
  {
    id: "n6",
    type: "follow",
    user: MOCK_USERS[1],
    text: "started following you",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    read: true,
  },
];

const ICON_MAP: Record<NotifType, { icon: React.ElementType; color: string; bg: string }> = {
  like: { icon: Heart, color: "text-rose-500", bg: "bg-rose-500/10" },
  comment: { icon: MessageCircle, color: "text-violet-500", bg: "bg-violet-500/10" },
  follow: { icon: UserPlus, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  repost: { icon: Repeat2, color: "text-sky-500", bg: "bg-sky-500/10" },
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(NOTIFICATIONS);

  const markAllRead = () =>
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));

  const unreadCount = notifications.filter((n) => !n.read).length;

  const renderList = (list: Notification[]) =>
    list.length === 0 ? (
      <p className="text-sm text-muted-foreground text-center py-12">Nothing here yet.</p>
    ) : (
      list.map((notif) => {
        const { icon: Icon, color, bg } = ICON_MAP[notif.type];
        return (
          <div
            key={notif.id}
            className={cn(
              "flex items-start gap-3 px-4 py-3 rounded-xl border transition-all",
              notif.read
                ? "border-border/60 bg-card"
                : "border-violet-500/20 bg-violet-500/5"
            )}
          >
            {/* Type icon */}
            <div className={cn("w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5", bg)}>
              <Icon className={cn("w-4 h-4", color)} />
            </div>

            {/* Avatar + text */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <Avatar className="w-7 h-7">
                  <AvatarImage src={notif.user.avatar} alt={notif.user.name} />
                  <AvatarFallback className="bg-gradient-to-br from-violet-400 to-indigo-500 text-white text-[10px]">
                    {getInitials(notif.user.name)}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm font-semibold">{notif.user.name}</span>
                {notif.user.followersCount > 1000 && (
                  <BadgeCheck className="w-3.5 h-3.5 text-violet-500 flex-shrink-0" />
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                {notif.text}
              </p>
              {notif.postSnippet && (
                <p className="text-xs text-muted-foreground/70 mt-1 truncate italic">
                  "{notif.postSnippet}"
                </p>
              )}
            </div>

            {/* Time + unread dot */}
            <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
              <span className="text-[11px] text-muted-foreground">{formatRelativeTime(notif.createdAt)}</span>
              {!notif.read && (
                <span className="w-2 h-2 rounded-full bg-violet-500" />
              )}
            </div>
          </div>
        );
      })
    );

  return (
    <MainLayout>
      <div className="flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">Notifications</h1>
            {unreadCount > 0 && (
              <p className="text-sm text-muted-foreground">{unreadCount} unread</p>
            )}
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllRead}
              className="text-xs font-medium text-violet-600 hover:text-violet-700 transition-colors"
            >
              Mark all as read
            </button>
          )}
        </div>

        <Tabs defaultValue="all">
          <TabsList className="w-full h-10 bg-muted/50">
            <TabsTrigger value="all" className="flex-1 text-xs">All</TabsTrigger>
            <TabsTrigger value="mentions" className="flex-1 text-xs">Mentions</TabsTrigger>
            <TabsTrigger value="follows" className="flex-1 text-xs">Follows</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-4 flex flex-col gap-2">
            {renderList(notifications)}
          </TabsContent>
          <TabsContent value="mentions" className="mt-4 flex flex-col gap-2">
            {renderList(notifications.filter((n) => n.type === "comment"))}
          </TabsContent>
          <TabsContent value="follows" className="mt-4 flex flex-col gap-2">
            {renderList(notifications.filter((n) => n.type === "follow"))}
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
}

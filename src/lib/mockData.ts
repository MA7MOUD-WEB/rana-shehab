import { User, Post, Comment } from "@/types";

// ─── Seed Users ─────────────────────────────────────────────────────────────

export const CURRENT_USER_ID = "user-1";

export const MOCK_USERS: User[] = [
  {
    id: "user-1",
    name: "Alex Rivera",
    username: "alexrivera",
    email: "alex@socialapp.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=alex&backgroundColor=b6e3f4",
    bio: "Frontend engineer & coffee enthusiast ☕ | Building the future one component at a time",
    location: "San Francisco, CA",
    website: "https://alexrivera.dev",
    followersCount: 1247,
    followingCount: 384,
    postsCount: 48,
    joinedAt: "2023-01-15T00:00:00.000Z",
  },
  {
    id: "user-2",
    name: "Mia Chen",
    username: "miachen",
    email: "mia@socialapp.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=mia&backgroundColor=ffdfbf",
    bio: "Designer by day, dreamer by night 🎨 | UX/UI enthusiast",
    location: "New York, NY",
    website: "https://miachen.design",
    followersCount: 3891,
    followingCount: 211,
    postsCount: 127,
    joinedAt: "2022-08-20T00:00:00.000Z",
  },
  {
    id: "user-3",
    name: "Jordan Lee",
    username: "jordanlee",
    email: "jordan@socialapp.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=jordan&backgroundColor=c0aede",
    bio: "Full-stack dev 🚀 | Open source contributor | Rust & Go lover",
    location: "Austin, TX",
    website: "",
    followersCount: 892,
    followingCount: 456,
    postsCount: 63,
    joinedAt: "2023-03-10T00:00:00.000Z",
  },
  {
    id: "user-4",
    name: "Priya Sharma",
    username: "priyasharma",
    email: "priya@socialapp.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=priya&backgroundColor=d1f4d0",
    bio: "AI researcher & nature photographer 📸 | PhD candidate @ MIT",
    location: "Boston, MA",
    website: "",
    followersCount: 5620,
    followingCount: 178,
    postsCount: 89,
    joinedAt: "2022-11-05T00:00:00.000Z",
  },
];

// ─── Seed Posts ─────────────────────────────────────────────────────────────

export const MOCK_POSTS: Post[] = [
  {
    id: "post-1",
    author: MOCK_USERS[1], // Mia
    content:
      "Just wrapped up the new design system for our app! 🎨 Consistency is everything — every component now speaks the same visual language. DM me if you want a walkthrough!",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
    likesCount: 84,
    commentsCount: 12,
    sharesCount: 7,
    isLiked: true,
    isBookmarked: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 min ago
  },
  {
    id: "post-2",
    author: MOCK_USERS[0], // Alex (current user)
    content:
      "Hot take: TypeScript strict mode is not optional. It's the bare minimum. Fight me. 🔥\n\n`\"strict\": true` should be the first line you add to tsconfig.",
    likesCount: 213,
    commentsCount: 47,
    sharesCount: 31,
    isLiked: false,
    isBookmarked: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
  },
  {
    id: "post-3",
    author: MOCK_USERS[3], // Priya
    content:
      "Golden hour in the Rockies 🏔️ Sometimes you need to close the laptop and remember why we build things — for a world worth exploring.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    likesCount: 1102,
    commentsCount: 89,
    sharesCount: 145,
    isLiked: false,
    isBookmarked: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(), // 5 hours ago
  },
  {
    id: "post-4",
    author: MOCK_USERS[2], // Jordan
    content:
      "Just open-sourced my Rust-based HTTP client that's 3x faster than reqwest for my use case. Link in bio 🦀\n\nThe secret? Zero-copy deserialization + connection pooling done right.",
    likesCount: 347,
    commentsCount: 28,
    sharesCount: 56,
    isLiked: true,
    isBookmarked: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(), // 8 hours ago
  },
  {
    id: "post-5",
    author: MOCK_USERS[1], // Mia
    content: "The difference between a good UI and a great UI is in the micro-interactions. Here's a subtle hover animation I've been experimenting with ✨",
    image: "https://images.unsplash.com/photo-1545239351-ef35f43d514b?w=800&q=80",
    likesCount: 528,
    commentsCount: 34,
    sharesCount: 67,
    isLiked: false,
    isBookmarked: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
  },
  {
    id: "post-6",
    author: MOCK_USERS[0], // Alex (current user)
    content:
      "Reminder that burnout is real. Took the weekend fully offline — no code, no Slack, no Twitter. Came back Monday feeling like a different person.\n\nYour best work comes from a rested mind. 🧠",
    likesCount: 892,
    commentsCount: 61,
    sharesCount: 104,
    isLiked: true,
    isBookmarked: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), // 2 days ago
  },
];

// ─── Seed Comments ───────────────────────────────────────────────────────────

export const MOCK_COMMENTS: Comment[] = [
  // Comments for post-1
  {
    id: "comment-1",
    postId: "post-1",
    author: MOCK_USERS[0],
    content: "This looks incredible Mia! Love the color palette you went with 🔥",
    likesCount: 14,
    isLiked: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 20).toISOString(),
  },
  {
    id: "comment-2",
    postId: "post-1",
    author: MOCK_USERS[2],
    content: "Would love to see the component library structure. Did you use Storybook?",
    likesCount: 8,
    isLiked: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
  },
  // Comments for post-2
  {
    id: "comment-3",
    postId: "post-2",
    author: MOCK_USERS[1],
    content: "Hard agree! I've been preaching this for years. noUncheckedIndexedAccess too!",
    likesCount: 32,
    isLiked: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
  },
  {
    id: "comment-4",
    postId: "post-2",
    author: MOCK_USERS[3],
    content: "The number of bugs strict mode catches before runtime is insane. 100% agree.",
    likesCount: 21,
    isLiked: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 85).toISOString(),
  },
  // Comments for post-3
  {
    id: "comment-5",
    postId: "post-3",
    author: MOCK_USERS[0],
    content: "Absolutely stunning shot. What camera do you use?",
    likesCount: 45,
    isLiked: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
  },
  // Comments for post-4
  {
    id: "comment-6",
    postId: "post-4",
    author: MOCK_USERS[1],
    content: "Starred it! Have you benchmarked against ureq as well?",
    likesCount: 7,
    isLiked: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 7).toISOString(),
  },
];

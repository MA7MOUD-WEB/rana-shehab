import MainLayout from "@/components/layout/MainLayout";
import PostFeed from "@/components/posts/PostFeed";

export default function Home() {
  return (
    <MainLayout>
      <PostFeed />
    </MainLayout>
  );
}

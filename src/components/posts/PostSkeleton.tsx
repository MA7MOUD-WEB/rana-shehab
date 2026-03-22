/** Animated skeleton placeholder shown while posts are loading */
export default function PostSkeleton() {
  return (
    <div className="bg-card border border-border/60 rounded-2xl p-4 animate-pulse">
      {/* Header */}
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-full bg-muted" />
        <div className="flex flex-col gap-2 flex-1">
          <div className="h-3.5 bg-muted rounded-full w-32" />
          <div className="h-3 bg-muted rounded-full w-24" />
        </div>
      </div>
      {/* Content */}
      <div className="flex flex-col gap-2 mb-3">
        <div className="h-3 bg-muted rounded-full w-full" />
        <div className="h-3 bg-muted rounded-full w-5/6" />
        <div className="h-3 bg-muted rounded-full w-4/6" />
      </div>
      {/* Image placeholder (shown 50% of the time) */}
      {Math.random() > 0.5 && (
        <div className="h-48 bg-muted rounded-xl mb-3" />
      )}
      {/* Action bar */}
      <div className="flex gap-4 pt-2 border-t border-border/40">
        <div className="h-6 bg-muted rounded-lg w-14" />
        <div className="h-6 bg-muted rounded-lg w-14" />
        <div className="h-6 bg-muted rounded-lg w-14" />
        <div className="h-6 bg-muted rounded-lg w-8 ml-auto" />
      </div>
    </div>
  );
}

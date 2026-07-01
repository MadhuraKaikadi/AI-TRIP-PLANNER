export const CardSkeleton = () => (
  <div className="rounded-2xl border border-ink/10 dark:border-mist/10 p-5">
    <div className="skeleton h-5 w-2/3 mb-3" />
    <div className="skeleton h-3 w-full mb-2" />
    <div className="skeleton h-3 w-5/6" />
  </div>
);

export const ItinerarySkeleton = () => (
  <div className="space-y-6">
    {[1, 2, 3].map((i) => (
      <div key={i} className="rounded-2xl border border-ink/10 dark:border-mist/10 p-5 space-y-3">
        <div className="skeleton h-4 w-24" />
        <div className="skeleton h-3 w-full" />
        <div className="skeleton h-3 w-4/5" />
        <div className="skeleton h-3 w-3/5" />
      </div>
    ))}
  </div>
);

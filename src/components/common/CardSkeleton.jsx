const CardSkeleton = ({ count = 3, type = "department" }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/70 animate-pulse"
        >
          {type === "department" ? (
            <div className="flex flex-col h-full justify-between gap-4">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-slate-200 dark:bg-slate-800" />
                  <div className="h-6 w-24 rounded-full bg-slate-100 dark:bg-slate-800/60" />
                </div>
                <div className="h-6 w-3/4 rounded-lg bg-slate-200 dark:bg-slate-800 mb-2.5" />
                <div className="h-4 w-full rounded bg-slate-100 dark:bg-slate-800/60 mb-1.5" />
                <div className="h-4 w-2/3 rounded bg-slate-100 dark:bg-slate-800/60" />
              </div>
              <div className="h-4 w-28 rounded bg-slate-200 dark:bg-slate-800 pt-2" />
            </div>
          ) : (
            <div className="flex flex-col h-full justify-between gap-4">
              <div>
                {/* Portrait Skeleton */}
                <div className="h-40 w-full rounded-2xl bg-slate-200 dark:bg-slate-800 mb-4" />
                <div className="h-5 w-40 rounded-lg bg-slate-200 dark:bg-slate-800 mb-2" />
                <div className="h-4 w-28 rounded-full bg-slate-100 dark:bg-slate-800/60 mb-4" />
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-850 space-y-2">
                  <div className="h-3 w-full rounded bg-slate-200 dark:bg-slate-800" />
                  <div className="h-3 w-4/5 rounded bg-slate-200 dark:bg-slate-800" />
                </div>
              </div>
              <div className="h-10 w-full rounded-xl bg-slate-200 dark:bg-slate-800 mt-4" />
            </div>
          )}
        </div>
      ))}
    </>
  );
};

export default CardSkeleton;

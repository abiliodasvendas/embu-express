import { Skeleton } from "@/components/ui/skeleton";

export function ContasBancariasSkeleton() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2.5">
        <Skeleton className="h-10 w-64 rounded-[14px]" />
        <Skeleton className="h-10 w-32 rounded-[14px]" />
        <Skeleton className="h-10 w-24 rounded-[14px]" />
        <Skeleton className="h-10 w-44 rounded-[14px]" />
      </div>

      <div className="rounded-[24px] border border-border bg-card p-6 shadow-xs space-y-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex items-center justify-between py-3 border-b border-border/40">
            <div className="flex items-center gap-3">
              <Skeleton className="w-10 h-10 rounded-[14px]" />
              <div className="space-y-1.5">
                <Skeleton className="h-4 w-36" />
                <Skeleton className="h-3 w-28" />
              </div>
            </div>
            <div className="space-y-1.5 text-right">
              <Skeleton className="h-4 w-24 ml-auto" />
              <Skeleton className="h-3 w-16 ml-auto" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

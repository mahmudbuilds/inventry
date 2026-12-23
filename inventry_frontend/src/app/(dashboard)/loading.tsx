import { SiteHeader } from "@/components/site-header";
import { SidebarInset } from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <SidebarInset aria-busy="true" className="bg-background">
      <SiteHeader title="Dashboard" />
      <div className="flex flex-1 flex-col pb-12">
        <div className="@container/main mx-auto flex w-full max-w-[1600px] flex-1 flex-col gap-6 px-4 py-5 sm:px-6 lg:py-7">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2">
              <Skeleton className="h-8 w-52 rounded-lg" />
              <Skeleton className="h-4 w-72 rounded-md" />
            </div>
            <div className="flex gap-2">
              <Skeleton className="h-9 w-24 rounded-xl" />
              <Skeleton className="h-9 w-28 rounded-xl" />
              <Skeleton className="h-9 w-24 rounded-xl" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 @5xl/main:grid-cols-4">
            {["products", "units", "low-stock", "turnover"].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-border/90 bg-card p-5"
              >
                <div className="flex items-center justify-between">
                  <Skeleton className="h-9 w-9 rounded-xl" />
                  <Skeleton className="h-5 w-16 rounded-full" />
                </div>
                <Skeleton className="mt-5 h-9 w-24 rounded-lg" />
                <Skeleton className="mt-4 h-3.5 w-40 rounded-md" />
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-border/90 bg-card p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <Skeleton className="h-6 w-44 rounded-md" />
                <Skeleton className="h-4 w-64 rounded-md" />
              </div>
              <Skeleton className="h-8 w-36 rounded-lg" />
            </div>
            <Skeleton className="mt-6 h-[270px] w-full rounded-xl" />
          </div>

          <div className="rounded-2xl border border-border/90 bg-card p-6">
            <Skeleton className="h-6 w-48 rounded-md" />
            <Skeleton className="mt-4 h-52 w-full rounded-xl" />
          </div>
        </div>
      </div>
    </SidebarInset>
  );
}

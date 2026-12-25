"use client";

import { ArrowLeftRightIcon, PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useQuickCreate } from "@/context/quick-create-context";
import { useUserRole } from "@/context/user-role-context";

export function SiteHeader({ title }: { title: string }) {
  const { open } = useQuickCreate();
  const { canManageInventory } = useUserRole();

  return (
    <header className="sticky top-0 z-20 flex h-(--header-height) shrink-0 items-center border-b border-border/80 bg-background/92 backdrop-blur-sm transition-[width,height] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center justify-between gap-2 px-4 lg:px-6">
        <div className="flex items-center gap-1.5 min-w-0">
          <SidebarTrigger className="-ml-1 hidden md:inline-flex" />
          <Separator
            orientation="vertical"
            className="mx-1.5 hidden h-4 md:block data-vertical:self-auto"
          />
          <h1 className="font-heading text-base sm:text-lg font-semibold tracking-tight text-foreground truncate">
            {title}
          </h1>
        </div>

        {canManageInventory && (
          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={() => open("movement")}
              className="h-8 rounded-full border-border bg-card px-3.5 text-xs font-medium shadow-2xs transition hover:border-[#89023E]/40 hover:bg-[#FFF0F2]/50 hover:text-[#89023E]"
            >
              <ArrowLeftRightIcon className="size-3.5 text-[#0D9468]" />
              <span className="hidden sm:inline">Record Movement</span>
              <span className="sm:hidden">Move</span>
            </Button>
            <Button
              size="sm"
              onClick={() => open("product")}
              className="h-8 rounded-full bg-[#1B2021] px-3.5 text-white text-xs font-semibold shadow-xs transition hover:bg-[#89023E] active:scale-[0.98] dark:bg-primary dark:hover:bg-primary/90"
            >
              <PlusIcon className="size-3.5" />
              <span className="hidden sm:inline">Add Product</span>
              <span className="sm:hidden">Add</span>
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}

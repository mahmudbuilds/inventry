"use client";

import {
  ArrowLeftRightIcon,
  BoxesIcon,
  ChevronDownIcon,
  PlusIcon,
  TagsIcon,
  TruckIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { useQuickCreate } from "@/context/quick-create-context";
import { useUserRole } from "@/context/user-role-context";

export function NavMain({
  items,
}: {
  items: {
    title: string;
    url: string;
    icon?: React.ReactNode;
  }[];
}) {
  const pathname = usePathname();
  const { open } = useQuickCreate();
  const { canManageInventory } = useUserRole();
  const { isMobile, setOpenMobile } = useSidebar();

  const handleAction = (
    type: "product" | "movement" | "supplier" | "category",
  ) => {
    if (isMobile) setOpenMobile(false);
    open(type);
  };

  return (
    <SidebarGroup>
      <SidebarGroupContent className="flex flex-col gap-2.5">
        <SidebarMenu>
          {canManageInventory && (
            <SidebarMenuItem>
              <DropdownMenu>
                <DropdownMenuTrigger
                  className="w-full"
                  render={
                    <SidebarMenuButton
                      tooltip="Quick Create"
                      className="w-full h-10 justify-between rounded-xl bg-[#1B2021] font-semibold text-white shadow-xs transition duration-200 hover:bg-[#89023E] hover:text-white active:scale-[0.99] dark:bg-primary dark:hover:bg-primary/90"
                    />
                  }
                >
                  <div className="flex items-center gap-2">
                    <PlusIcon className="size-4" />
                    <span>Quick Create</span>
                  </div>
                  <ChevronDownIcon className="size-3.5 opacity-80" />
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="start"
                  side="bottom"
                  sideOffset={6}
                  className="w-56 rounded-xl"
                >
                  <DropdownMenuLabel className="text-xs text-muted-foreground">
                    Create New...
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => handleAction("movement")}
                    className="flex items-center gap-2.5 py-2 cursor-pointer"
                  >
                    <ArrowLeftRightIcon className="size-4 text-[#0D9468]" />
                    <span>Record Stock Movement</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => handleAction("product")}
                    className="flex items-center gap-2.5 py-2 cursor-pointer"
                  >
                    <BoxesIcon className="size-4 text-[#89023E]" />
                    <span>Add Product</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => handleAction("supplier")}
                    className="flex items-center gap-2.5 py-2 cursor-pointer"
                  >
                    <TruckIcon className="size-4 text-[#89023E]" />
                    <span>Add Supplier</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => handleAction("category")}
                    className="flex items-center gap-2.5 py-2 cursor-pointer"
                  >
                    <TagsIcon className="size-4 text-[#89023E]" />
                    <span>Add Category</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          )}
        </SidebarMenu>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                tooltip={item.title}
                isActive={pathname === item.url}
                className="rounded-lg transition-colors data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground data-[active=true]:font-semibold"
                render={
                  <Link
                    href={item.url}
                    onClick={() => {
                      if (isMobile) setOpenMobile(false);
                    }}
                  />
                }
              >
                {item.icon}
                <span>{item.title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

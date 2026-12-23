"use client";

import {
  ArrowLeftRightIcon,
  BoxesIcon,
  ChartNoAxesCombinedIcon,
  LayoutDashboardIcon,
  RefreshCwIcon,
  TagsIcon,
  TriangleAlertIcon,
  TruckIcon,
  UserCogIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type * as React from "react";
import logo from "@/assets/logo.png";
import { NavAnalytics } from "@/components/nav-analytics";
import { NavMain } from "@/components/nav-main";
import { NavManage } from "@/components/nav-manage";
import { NavUser, type UserType } from "@/components/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const data = {
  navMain: [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: <LayoutDashboardIcon />,
    },
  ],
  manage: [
    { name: "Products", url: "/products", icon: <BoxesIcon /> },
    { name: "Movements", url: "/movements", icon: <ArrowLeftRightIcon /> },
    { name: "Categories", url: "/categories", icon: <TagsIcon /> },
    { name: "Suppliers", url: "/suppliers", icon: <TruckIcon /> },
  ],
  analytics: [
    {
      name: "Low Stock Alerts",
      url: "/analytics/low-stock",
      icon: <TriangleAlertIcon />,
    },
    {
      name: "Stock Turnover",
      url: "/analytics/stock-turnover",
      icon: <RefreshCwIcon />,
    },
    {
      name: "Category Summary",
      url: "/analytics/category-summary",
      icon: <ChartNoAxesCombinedIcon />,
    },
    {
      name: "Movement Summary",
      url: "/analytics/movement-summary",
      icon: <ArrowLeftRightIcon />,
    },
  ],
};

interface AppSidebarProps extends React.ComponentProps<typeof Sidebar> {
  user: UserType | null;
}

export function AppSidebar({ user, ...props }: AppSidebarProps) {
  const pathname = usePathname();
  const { isMobile, setOpenMobile } = useSidebar();
  const isAdmin = user?.role === "Admin";

  const handleNavClick = () => {
    if (isMobile) {
      setOpenMobile(false);
    }
  };

  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader className="border-b border-sidebar-border/80 pb-3 pt-3">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              className="data-[slot=sidebar-menu-button]:p-1.5 h-auto py-2! rounded-xl hover:bg-sidebar-accent/70"
              render={<Link href="/dashboard" onClick={handleNavClick} />}
            >
              <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white border border-border shadow-2xs p-1.5">
                <Image
                  src={logo}
                  alt="Inventry Logo"
                  height={22}
                  width={22}
                  className="size-5 object-contain"
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-heading text-base font-bold tracking-tight text-sidebar-foreground leading-tight">
                  Inventry
                </span>
                {user?.company && (
                  <span className="text-[11px] font-medium text-muted-foreground truncate">
                    {user.company.name}
                  </span>
                )}
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="py-2">
        <NavMain items={data.navMain} />
        <NavManage items={data.manage} />
        <NavAnalytics items={data.analytics} />

        {isAdmin && (
          <SidebarGroup className="group-data-[collapsible=icon]:hidden">
            <SidebarGroupLabel className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/80">
              Administration
            </SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={pathname === "/users"}
                  className="rounded-lg transition-colors data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground data-[active=true]:font-semibold"
                  render={<Link href="/users" onClick={handleNavClick} />}
                >
                  <UserCogIcon />
                  <span>User Management</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        )}
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border/80 pt-3">
        <NavUser user={user} />
      </SidebarFooter>
    </Sidebar>
  );
}

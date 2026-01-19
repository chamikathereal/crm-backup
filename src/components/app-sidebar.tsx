"use client";

import * as React from "react";
import {
  LayoutDashboard,
  Users,
  Settings,
  HelpCircle,
  MessageSquare,
} from "lucide-react";
import Link from "next/link";

import { NavMain } from "@/components/nav-main";
import { NavSecondary } from "@/components/nav-secondary";
import { NavUser } from "@/components/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const crmNavigation = {
  user: {
    name: "CRM User",
    email: "user@mngroup.com",
    avatar: "",
  },
  navMain: [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: LayoutDashboard,
      isActive: true,
    },
    {
      title: "Contacts",
      url: "/dashboard/contacts",
      icon: Users,
      items: [
        {
          title: "All Contacts",
          url: "/dashboard/contacts",
        },
        {
          title: "New Contact",
          url: "/dashboard/contacts/new",
        },
      ],
    },
    {
      title: "Companies",
      url: "/dashboard/companies",
      icon: Building2, // You need to import Building2 first
    },
    {
      title: "Settings",
      url: "/dashboard/settings",
      icon: Settings,
    },
  ],
  navSecondary: [
    {
      title: "Support",
      url: "#",
      icon: HelpCircle,
    },
    {
      title: "Feedback",
      url: "#",
      icon: MessageSquare,
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar variant="inset" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/dashboard">
                <div className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex aspect-square size-8 items-center justify-center rounded-lg shadow-md">
                  <Users className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold">MN Group</span>
                  <span className="truncate text-xs text-muted-foreground">
                    CRM System
                  </span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={crmNavigation.navMain} />
        <NavSecondary items={crmNavigation.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={crmNavigation.user} />
      </SidebarFooter>
    </Sidebar>
  );
}

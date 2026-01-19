"use client";

import { AppSidebar } from "@/components/app-sidebar";
import { ProtectedRoute } from "@/components/protected-route";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { InfoIcon, UserPlus, Users, Settings } from "lucide-react";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import { DashboardStats } from "@/components/dashboard/dashboard-stats";
import { RecentCompanies } from "@/components/dashboard/recent-companies";
import { LeadsByStatusChart } from "@/components/dashboard/leads-by-status";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <header className="flex h-16 shrink-0 items-center gap-2 border-b">
            <div className="flex items-center gap-2 px-4">
              <SidebarTrigger className="-ml-1" />
              <Separator
                orientation="vertical"
                className="mr-2 data-[orientation=vertical]:h-4"
              />
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbPage>Dashboard</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </div>
          </header>

          <div className="flex flex-1 flex-col gap-6 p-6">
            {/* Info Banner */}
            <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 text-blue-900 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-200">
              <div className="flex items-center gap-3">
                <InfoIcon className="h-5 w-5" />
                <p className="text-sm font-medium">
                  Welcome to the MN Group CRM. This dashboard provides an
                  overview of your customer relationships and key metrics.
                </p>
              </div>
            </div>

            {/* KPI Stats */}
            <DashboardStats />

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
              {/* Leads Chart */}
              <LeadsByStatusChart />

              {/* Recent Companies */}
              <RecentCompanies />
            </div>

            {/* Quick Actions / Navigation Cards */}
            <div className="grid auto-rows-min gap-4 md:grid-cols-3">
              <Link href="/dashboard/contacts" className="block">
                <Card className="hover:bg-accent/50 transition-colors">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                      <Users className="h-5 w-5" />
                      View Contacts
                    </CardTitle>
                    <CardDescription>
                      Access your contact database
                    </CardDescription>
                  </CardHeader>
                </Card>
              </Link>

              <Link href="/dashboard/contacts/new" className="block">
                <Card className="hover:bg-accent/50 transition-colors">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                      <UserPlus className="h-5 w-5" />
                      Add Contact
                    </CardTitle>
                    <CardDescription>
                      Create a new contact entry
                    </CardDescription>
                  </CardHeader>
                </Card>
              </Link>

              <Link href="/dashboard/settings" className="block">
                <Card className="hover:bg-accent/50 transition-colors">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                      <Settings className="h-5 w-5" />
                      Settings
                    </CardTitle>
                    <CardDescription>Manage system lookups</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </ProtectedRoute>
  );
}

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
// Removed unused Button import
import { useAuth } from "@/components/providers/auth-provider";
import { Settings, Users, UserPlus, LayoutGrid, Building2 } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const { user } = useAuth();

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
            {/* Welcome Section */}
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                Welcome back{user?.displayName ? `, ${user.displayName}` : ""}!
              </h1>
              <p className="text-muted-foreground">
                Here&apos;s your CRM dashboard.
              </p>
            </div>

            {/* Quick Navigation Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <Link
                href="/dashboard/contacts"
                className="group rounded-xl border bg-card p-6 shadow-sm transition-all hover:shadow-md hover:border-primary/50"
              >
                <div className="flex items-start gap-4">
                  <div className="rounded-full bg-primary/10 p-3">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold group-hover:text-primary transition-colors">
                      Contacts
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Manage your contacts and customer database
                    </p>
                  </div>
                </div>
              </Link>

              <Link
                href="/dashboard/contacts/new"
                className="group rounded-xl border bg-card p-6 shadow-sm transition-all hover:shadow-md hover:border-primary/50"
              >
                <div className="flex items-start gap-4">
                  <div className="rounded-full bg-green-100 dark:bg-green-900/30 p-3">
                    <UserPlus className="h-6 w-6 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold group-hover:text-primary transition-colors">
                      Add Contact
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Create a new contact in your CRM
                    </p>
                  </div>
                </div>
              </Link>

              <Link
                href="/dashboard/companies"
                className="group rounded-xl border bg-card p-6 shadow-sm transition-all hover:shadow-md hover:border-primary/50"
              >
                <div className="flex items-start gap-4">
                  <div className="rounded-full bg-blue-100 dark:bg-blue-900/30 p-3">
                    <Building2 className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold group-hover:text-primary transition-colors">
                      Companies
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Manage client companies and partners
                    </p>
                  </div>
                </div>
              </Link>

              <Link
                href="/dashboard/settings"
                className="group rounded-xl border bg-card p-6 shadow-sm transition-all hover:shadow-md hover:border-primary/50"
              >
                <div className="flex items-start gap-4">
                  <div className="rounded-full bg-gray-100 dark:bg-gray-800 p-3">
                    <Settings className="h-6 w-6 text-gray-600 dark:text-gray-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold group-hover:text-primary transition-colors">
                      Settings
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      View CRM lookups and configuration
                    </p>
                  </div>
                </div>
              </Link>
            </div>

            {/* Info Banner */}
            <div className="rounded-xl border border-amber-200 bg-amber-50 dark:border-amber-900 dark:bg-amber-950/50 p-4">
              <div className="flex items-start gap-3">
                <LayoutGrid className="h-5 w-5 text-amber-600 dark:text-amber-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-amber-800 dark:text-amber-200">
                    CRM Dashboard Under Development
                  </p>
                  <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
                    available once the backend CRM APIs are fully implemented.
                    Currently, Contacts, Companies, and Settings are available.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </ProtectedRoute>
  );
}

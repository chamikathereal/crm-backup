"use client";

import { AppSidebar } from "@/components/app-sidebar";
import { ProtectedRoute } from "@/components/protected-route";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { PageHeader } from "@/components/ui/page-header";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useGetLeadStatuses,
  useGetLeadSources,
  useGetAllComments,
} from "@/lib/api/crm-lookup-controller/crm-lookup-controller";
import { AlertCircle } from "lucide-react";

export default function SettingsPage() {
  const {
    data: statuses,
    isLoading: loadingStatuses,
    error: statusError,
  } = useGetLeadStatuses();
  const {
    data: sources,
    isLoading: loadingSources,
    error: sourceError,
  } = useGetLeadSources();
  const {
    data: comments,
    isLoading: loadingComments,
    error: commentError,
  } = useGetAllComments();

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
                    <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>Settings</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </div>
          </header>

          <div className="flex flex-1 flex-col gap-6 p-6">
            <PageHeader
              title="CRM Settings"
              description="Manage your CRM lookup data"
            />

            <div className="grid gap-6 md:grid-cols-3">
              {/* Lead Statuses */}
              <div className="rounded-xl border bg-card p-6">
                <h3 className="text-lg font-semibold mb-4">Lead Statuses</h3>
                {loadingStatuses ? (
                  <div className="space-y-2">
                    {[1, 2, 3].map((i) => (
                      <Skeleton key={i} className="h-8 w-full" />
                    ))}
                  </div>
                ) : statusError ? (
                  <div className="flex items-center gap-2 text-sm text-red-500">
                    <AlertCircle className="h-4 w-4" />
                    <span>Failed to load statuses</span>
                  </div>
                ) : statuses && statuses.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {statuses.map((status) => (
                      <Badge key={status.id} variant="secondary">
                        {status.name}
                      </Badge>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No statuses configured
                  </p>
                )}
              </div>

              {/* Lead Sources */}
              <div className="rounded-xl border bg-card p-6">
                <h3 className="text-lg font-semibold mb-4">Lead Sources</h3>
                {loadingSources ? (
                  <div className="space-y-2">
                    {[1, 2, 3].map((i) => (
                      <Skeleton key={i} className="h-8 w-full" />
                    ))}
                  </div>
                ) : sourceError ? (
                  <div className="flex items-center gap-2 text-sm text-red-500">
                    <AlertCircle className="h-4 w-4" />
                    <span>Failed to load sources</span>
                  </div>
                ) : sources && sources.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {sources.map((source) => (
                      <Badge key={source.id} variant="outline">
                        {source.name}
                      </Badge>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No sources configured
                  </p>
                )}
              </div>

              {/* Comment Templates */}
              <div className="rounded-xl border bg-card p-6">
                <h3 className="text-lg font-semibold mb-4">
                  Comment Templates
                </h3>
                {loadingComments ? (
                  <div className="space-y-2">
                    {[1, 2, 3].map((i) => (
                      <Skeleton key={i} className="h-8 w-full" />
                    ))}
                  </div>
                ) : commentError ? (
                  <div className="flex items-center gap-2 text-sm text-red-500">
                    <AlertCircle className="h-4 w-4" />
                    <span>Failed to load comments</span>
                  </div>
                ) : comments && comments.length > 0 ? (
                  <div className="space-y-2">
                    {comments.map((comment) => (
                      <div
                        key={comment.id}
                        className="p-2 rounded bg-muted text-sm"
                      >
                        {comment.name}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No templates configured
                  </p>
                )}
              </div>
            </div>

            {/* Info Banner */}
            <div className="rounded-xl border border-blue-200 bg-blue-50 dark:border-blue-900 dark:bg-blue-950/50 p-4">
              <p className="text-sm text-blue-800 dark:text-blue-200">
                <strong>Note:</strong> CRM lookup data is fetched from the
                backend API. To add or modify statuses, sources, and comment
                templates, please use the backend admin interface.
              </p>
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </ProtectedRoute>
  );
}

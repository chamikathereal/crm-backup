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
import { StatsCard } from "@/components/ui/stats-card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  UserPlus,
  Users,
  Phone,
  TrendingUp,
  Calendar,
  Clock,
} from "lucide-react";
import { useAuth } from "@/components/providers/auth-provider";

// Mock data - will be replaced with API data
const recentLeads = [
  {
    id: 1,
    name: "John Smith",
    email: "john@example.com",
    source: "Website",
    status: "New",
    date: "2026-01-19",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarah@example.com",
    source: "Referral",
    status: "Contacted",
    date: "2026-01-18",
  },
  {
    id: 3,
    name: "Mike Wilson",
    email: "mike@example.com",
    source: "Social Media",
    status: "Qualified",
    date: "2026-01-18",
  },
  {
    id: 4,
    name: "Emily Brown",
    email: "emily@example.com",
    source: "Website",
    status: "New",
    date: "2026-01-17",
  },
  {
    id: 5,
    name: "David Lee",
    email: "david@example.com",
    source: "Cold Call",
    status: "Proposal",
    date: "2026-01-16",
  },
];

const upcomingActivities = [
  {
    id: 1,
    type: "Call",
    title: "Follow up with John",
    time: "10:00 AM",
    lead: "John Smith",
  },
  {
    id: 2,
    type: "Meeting",
    title: "Product Demo",
    time: "2:00 PM",
    lead: "Sarah Johnson",
  },
  {
    id: 3,
    type: "Task",
    title: "Send proposal",
    time: "4:00 PM",
    lead: "David Lee",
  },
];

const statusColors: Record<string, string> = {
  New: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  Contacted:
    "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
  Qualified:
    "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  Proposal:
    "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
  Won: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300",
  Lost: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
};

const activityTypeColors: Record<string, string> = {
  Call: "bg-blue-500",
  Meeting: "bg-purple-500",
  Task: "bg-orange-500",
};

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
                Here&apos;s an overview of your CRM activity.
              </p>
            </div>

            {/* Stats Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <StatsCard
                title="Total Leads"
                value="248"
                description="All time leads"
                icon={UserPlus}
                trend={{ value: 12, isPositive: true }}
              />
              <StatsCard
                title="Active Contacts"
                value="1,429"
                description="In your database"
                icon={Users}
                trend={{ value: 8, isPositive: true }}
              />
              <StatsCard
                title="Calls Today"
                value="24"
                description="12 completed"
                icon={Phone}
              />
              <StatsCard
                title="Conversion Rate"
                value="24.5%"
                description="This month"
                icon={TrendingUp}
                trend={{ value: 3.2, isPositive: true }}
              />
            </div>

            {/* Main Content Grid */}
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Recent Leads Table */}
              <div className="lg:col-span-2 rounded-xl border bg-card shadow-sm">
                <div className="flex items-center justify-between p-6 pb-4">
                  <div>
                    <h2 className="text-lg font-semibold">Recent Leads</h2>
                    <p className="text-sm text-muted-foreground">
                      Latest leads added to the system
                    </p>
                  </div>
                  <a
                    href="/dashboard/leads"
                    className="text-sm font-medium text-primary hover:underline"
                  >
                    View all →
                  </a>
                </div>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead className="hidden md:table-cell">
                        Source
                      </TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="hidden sm:table-cell">
                        Date
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentLeads.map((lead) => (
                      <TableRow
                        key={lead.id}
                        className="cursor-pointer hover:bg-muted/50"
                      >
                        <TableCell>
                          <div>
                            <p className="font-medium">{lead.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {lead.email}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                          {lead.source}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="secondary"
                            className={statusColors[lead.status]}
                          >
                            {lead.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="hidden sm:table-cell text-muted-foreground">
                          {lead.date}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Upcoming Activities */}
              <div className="rounded-xl border bg-card shadow-sm">
                <div className="p-6 pb-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    <h2 className="text-lg font-semibold">
                      Today&apos;s Activities
                    </h2>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Scheduled for today
                  </p>
                </div>
                <div className="px-6 pb-6 space-y-4">
                  {upcomingActivities.map((activity) => (
                    <div
                      key={activity.id}
                      className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
                    >
                      <div
                        className={`mt-1 h-2 w-2 rounded-full ${activityTypeColors[activity.type]}`}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm">{activity.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {activity.lead}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {activity.time}
                      </div>
                    </div>
                  ))}
                  <a
                    href="/dashboard/activities"
                    className="block text-center text-sm font-medium text-primary hover:underline pt-2"
                  >
                    View all activities →
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="rounded-xl border bg-gradient-to-r from-primary/10 via-primary/5 to-transparent p-6">
              <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
              <div className="flex flex-wrap gap-3">
                <a
                  href="/dashboard/leads/new"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium text-sm hover:bg-primary/90 transition-colors"
                >
                  <UserPlus className="h-4 w-4" />
                  Add New Lead
                </a>
                <a
                  href="/dashboard/activities/calls"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary text-secondary-foreground font-medium text-sm hover:bg-secondary/80 transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  Log a Call
                </a>
                <a
                  href="/dashboard/activities/meetings"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary text-secondary-foreground font-medium text-sm hover:bg-secondary/80 transition-colors"
                >
                  <Calendar className="h-4 w-4" />
                  Schedule Meeting
                </a>
              </div>
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </ProtectedRoute>
  );
}

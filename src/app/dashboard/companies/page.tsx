"use client";

import { ProtectedRoute } from "@/components/protected-route";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { Separator } from "@/components/ui/separator";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Plus, Search, Building2 } from "lucide-react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import {
  usePaginateCustomerCompanys,
  useDeleteCustomerCompany,
} from "@/lib/api/customer-company-resource/customer-company-resource";
import { CompanyCard } from "@/components/crm/company-card";
import { Skeleton } from "@/components/ui/skeleton";
import { useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "@/components/ui/empty-state";

export default function CompaniesPage() {
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");

  const {
    data: companiesData,
    isLoading,
    refetch,
  } = usePaginateCustomerCompanys({
    page,
    size: 10,
  });

  const { mutateAsync: deleteCompany } = useDeleteCustomerCompany();

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this company?")) {
      try {
        await deleteCompany({ companyId: id });
        toast.success("Company deleted successfully");
        refetch();
      } catch (error) {
        toast.error("Failed to delete company");
        console.error(error);
      }
    }
  };

  const companies = companiesData?.content || [];
  const totalPages = companiesData?.totalPages || 0;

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
                    <BreadcrumbPage>Companies</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </div>
          </header>

          <div className="flex flex-1 flex-col gap-6 p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <PageHeader
                title="Companies"
                description="Manage your client, partner, and prospect companies."
              />
              <Button asChild>
                <Link href="/dashboard/companies/new">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Company
                </Link>
              </Button>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative flex-1 md:max-w-sm">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search companies..."
                  className="pl-8"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            {isLoading ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <Skeleton key={i} className="h-[180px] w-full rounded-xl" />
                ))}
              </div>
            ) : companies.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {companies.map(
                  (company) =>
                    // company.companyId might be optional in type but real in data. Filtering if needed.
                    company.companyId && (
                      <CompanyCard
                        key={company.companyId}
                        company={company}
                        onDelete={handleDelete}
                      />
                    ),
                )}
              </div>
            ) : (
              <EmptyState
                icon={Building2}
                title="No companies found"
                description="Get started by adding your first company."
                action={
                  <Button
                    onClick={() =>
                      (window.location.href = "/dashboard/companies/new")
                    }
                  >
                    Add Company
                  </Button>
                }
              />
            )}

            {/* Simple Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-4">
                <Button
                  variant="outline"
                  disabled={page === 0}
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                >
                  Previous
                </Button>
                <Button
                  variant="outline"
                  disabled={page >= totalPages - 1}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Next
                </Button>
              </div>
            )}
          </div>
        </SidebarInset>
      </SidebarProvider>
    </ProtectedRoute>
  );
}

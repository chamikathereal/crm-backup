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
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { CompanyForm, CompanyFormValues } from "@/components/crm/company-form";
import {
  useGetCustomerCompany,
  useUpdateCustomerCompany,
} from "@/lib/api/customer-company-resource/customer-company-resource";
import { toast } from "sonner";
import { useParams, useSearchParams } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";

export default function ViewCompanyPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  // router removed as it was unused
  const id = Number(params.id);
  const isEditMode = searchParams.get("edit") === "true";

  const {
    data: company,
    isLoading,
    refetch,
  } = useGetCustomerCompany(id, {
    query: {
      enabled: !isNaN(id),
    },
  });

  const { mutateAsync: updateCompany, isPending: isUpdating } =
    useUpdateCustomerCompany();

  const handleSubmit = async (data: CompanyFormValues) => {
    try {
      // Transform form data to API payload matches
      const payload = {
        ...data,
        statusId: data.isActive ? "ACTIVE" : "HIDE",
        isActive: undefined,
        companyId: id, // Ensure ID is present if DTO requires it
      };

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await updateCompany({ companyId: id, data: payload as any });
      toast.success("Company updated successfully");
      refetch();
    } catch (error) {
      toast.error("Failed to update company");
      console.error(error);
    }
  };

  if (isNaN(id)) {
    return <div>Invalid Company ID</div>;
  }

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
                    <BreadcrumbLink href="/dashboard/companies">
                      Companies
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>
                      {company?.companyName || "Company Details"}
                    </BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </div>
          </header>

          <div className="flex flex-1 flex-col gap-6 p-6 max-w-3xl mx-auto w-full">
            <div className="flex items-center gap-4 justify-between">
              <div className="flex items-center gap-4">
                <Button variant="outline" size="icon" asChild>
                  <Link href="/dashboard/companies">
                    <ArrowLeft className="h-4 w-4" />
                  </Link>
                </Button>
                <h1 className="text-2xl font-bold tracking-tight">
                  {isEditMode ? "Edit Company" : "Company Details"}
                </h1>
              </div>

              {!isEditMode && (
                <Button asChild>
                  <Link href={`/dashboard/companies/${id}?edit=true`}>
                    Edit Company
                  </Link>
                </Button>
              )}
            </div>

            <div className="rounded-xl border bg-card text-card-foreground shadow p-6">
              {isLoading ? (
                <div className="space-y-6">
                  <Skeleton className="h-10 w-1/2" />
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-10 w-full" />
                </div>
              ) : company ? (
                <div
                  className={isEditMode ? "" : "pointer-events-none opacity-80"}
                >
                  <CompanyForm
                    initialData={company}
                    onSubmit={handleSubmit}
                    isLoading={isUpdating}
                  />
                </div>
              ) : (
                <div>Company not found</div>
              )}
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </ProtectedRoute>
  );
}

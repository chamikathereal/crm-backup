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
import { useCreateCustomerCompany } from "@/lib/api/customer-company-resource/customer-company-resource";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function NewCompanyPage() {
  const router = useRouter();
  const { mutateAsync: createCompany, isPending } = useCreateCustomerCompany();

  const handleSubmit = async (data: CompanyFormValues) => {
    try {
      // Transform form data to API payload matches
      // We map isActive boolean back to statusId enum string
      const payload = {
        ...data,
        statusId: data.isActive ? "ACTIVE" : "HIDE",
        // Remove helper field
        isActive: undefined,
      };

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await createCompany({ data: payload as any });
      toast.success("Company created successfully");
      router.push("/dashboard/companies");
    } catch (error) {
      toast.error("Failed to create company");
      console.error(error);
    }
  };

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
                    <BreadcrumbPage>New Company</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </div>
          </header>

          <div className="flex flex-1 flex-col gap-6 p-6 max-w-3xl mx-auto w-full">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="icon" asChild>
                <Link href="/dashboard/companies">
                  <ArrowLeft className="h-4 w-4" />
                </Link>
              </Button>
              <h1 className="text-2xl font-bold tracking-tight">New Company</h1>
            </div>

            <div className="rounded-xl border bg-card text-card-foreground shadow p-6">
              <CompanyForm onSubmit={handleSubmit} isLoading={isPending} />
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </ProtectedRoute>
  );
}

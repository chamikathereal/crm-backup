"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { usePaginateCustomerCompanys } from "@/lib/api/customer-company-resource/customer-company-resource";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function RecentCompanies() {
  // Fetch latest 5 companies
  const { data, isLoading } = usePaginateCustomerCompanys({
    page: 0,
    size: 5,
    sort: ["companyId,desc"], // Assuming ID increment corresponds to recency or there's a date field
  });

  const companies = data?.content || [];

  return (
    <Card className="col-span-3">
      <CardHeader className="flex flex-row items-center">
        <div className="grid gap-2">
          <CardTitle>Recent Companies</CardTitle>
          <CardDescription>Newest companies added to the CRM.</CardDescription>
        </div>
        <Button asChild size="sm" className="ml-auto gap-1">
          <Link href="/dashboard/companies">
            View All <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-8">
          {isLoading ? (
            <div className="text-sm text-muted-foreground">
              Loading companies...
            </div>
          ) : companies.length === 0 ? (
            <div className="text-sm text-muted-foreground">
              No companies found.
            </div>
          ) : (
            companies.map((company) => (
              <div key={company.companyId} className="flex items-center">
                <Avatar className="h-9 w-9">
                  <AvatarFallback>
                    {company.companyName?.substring(0, 2).toUpperCase() || "CO"}
                  </AvatarFallback>
                </Avatar>
                <div className="ml-4 space-y-1">
                  <p className="text-sm font-medium leading-none">
                    {company.companyName}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {company.email || "No email provided"}
                  </p>
                </div>
                <div className="ml-auto font-medium">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      company.statusId === "ACTIVE"
                        ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                        : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300"
                    }`}
                  >
                    {company.statusId || "UNKNOWN"}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}

"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, Users, UserPlus, TrendingUp } from "lucide-react";
import { usePaginateCustomerCompanys } from "@/lib/api/customer-company-resource/customer-company-resource";

export function DashboardStats() {
  // Fetch total companies count
  // We request size=1 just to get the totalElements count from metadata
  const { data: companiesData, isLoading: isLoadingCompanies } =
    usePaginateCustomerCompanys({
      page: 0,
      size: 1,
    });

  const totalCompanies = companiesData?.totalElements || 0;

  // Mock data for other stats until API endpoints are connected
  const activeLeads = 12;
  const totalContacts = 145;
  const growthRate = "+12.5%";

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Companies</CardTitle>
          <Building2 className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {isLoadingCompanies ? "..." : totalCompanies}
          </div>
          <p className="text-xs text-muted-foreground">
            Active customer accounts
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Active Leads</CardTitle>
          <UserPlus className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{activeLeads}</div>
          <p className="text-xs text-muted-foreground">
            Pipeline opportunities
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Contacts</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalContacts}</div>
          <p className="text-xs text-muted-foreground">Individual contacts</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Growth Rate</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{growthRate}</div>
          <p className="text-xs text-muted-foreground">Month over Month</p>
        </CardContent>
      </Card>
    </div>
  );
}

"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Mail,
  Phone,
  MoreVertical,
  Eye,
  Pencil,
  Trash2,
  Globe,
  MapPin,
} from "lucide-react";
import Link from "next/link";
import { CustomerCompanyResponse } from "@/lib/api/generated.schemas";

interface CompanyCardProps {
  company: CustomerCompanyResponse;
  onDelete?: (id: number) => void;
}

export function CompanyCard({ company, onDelete }: CompanyCardProps) {
  const name = company.companyName || "Unknown Company";
  const initials = name.substring(0, 2).toUpperCase();

  const email = company.email;
  const phone = company.telephone1;
  const website = company.web;

  // Construct address from available fields
  const addressParts = [company.city, company.country].filter(Boolean);
  const address =
    addressParts.length > 0 ? addressParts.join(", ") : company.addressLine1;

  const status = company.statusId === "ACTIVE" ? "Active" : "Inactive";
  const isActive = company.statusId === "ACTIVE";

  return (
    <div className="group relative rounded-xl border bg-card p-5 shadow-sm transition-all hover:shadow-md hover:border-primary/50">
      <div className="flex items-start gap-4">
        <Avatar className="h-12 w-12 rounded-lg">
          <AvatarFallback className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 font-medium rounded-lg">
            {initials}
          </AvatarFallback>
        </Avatar>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <Link
              href={`/dashboard/companies/${company.companyId}`}
              className="font-semibold text-foreground hover:text-primary transition-colors text-lg"
            >
              {name}
            </Link>
            <Badge
              variant={isActive ? "default" : "secondary"}
              className="ml-auto"
            >
              {status}
            </Badge>
          </div>

          <div className="flex flex-col gap-1.5 mt-3 text-sm text-muted-foreground">
            {email && (
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-2 hover:text-primary"
              >
                <Mail className="h-3.5 w-3.5" />
                <span className="truncate">{email}</span>
              </a>
            )}
            {phone && (
              <a
                href={`tel:${phone}`}
                className="flex items-center gap-2 hover:text-primary"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{phone}</span>
              </a>
            )}
            {website && (
              <a
                href={website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-primary"
              >
                <Globe className="h-3.5 w-3.5" />
                <span className="truncate">{website}</span>
              </a>
            )}
            {address && (
              <div className="flex items-center gap-2 text-muted-foreground/80">
                <MapPin className="h-3.5 w-3.5" />
                <span className="truncate">{address}</span>
              </div>
            )}
          </div>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem asChild>
              <Link href={`/dashboard/companies/${company.companyId}`}>
                <Eye className="mr-2 h-4 w-4" />
                View Details
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link
                href={`/dashboard/companies/${company.companyId}?edit=true`}
              >
                <Pencil className="mr-2 h-4 w-4" />
                Edit
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => company.companyId && onDelete?.(company.companyId)}
              className="text-red-600 focus:text-red-600"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}

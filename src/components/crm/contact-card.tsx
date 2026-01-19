"use client";

import { Contact, contactStatusColors } from "@/lib/contacts";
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
  Building2,
  MoreVertical,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";
import Link from "next/link";

interface ContactCardProps {
  contact: Contact;
  onDelete?: (id: number) => void;
}

export function ContactCard({ contact, onDelete }: ContactCardProps) {
  const initials =
    `${contact.firstName[0]}${contact.lastName[0]}`.toUpperCase();
  const fullName = `${contact.firstName} ${contact.lastName}`;

  return (
    <div className="group relative rounded-xl border bg-card p-5 shadow-sm transition-all hover:shadow-md">
      <div className="flex items-start gap-4">
        <Avatar className="h-12 w-12">
          <AvatarFallback className="bg-primary/10 text-primary font-medium">
            {initials}
          </AvatarFallback>
        </Avatar>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <Link
              href={`/dashboard/contacts/${contact.id}`}
              className="font-semibold text-foreground hover:text-primary transition-colors"
            >
              {fullName}
            </Link>
            <Badge
              variant="secondary"
              className={contactStatusColors[contact.status]}
            >
              {contact.status}
            </Badge>
          </div>

          {contact.jobTitle && contact.company && (
            <p className="text-sm text-muted-foreground mt-0.5">
              {contact.jobTitle} at {contact.company}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-muted-foreground">
            <a
              href={`mailto:${contact.email}`}
              className="flex items-center gap-1.5 hover:text-primary"
            >
              <Mail className="h-3.5 w-3.5" />
              <span className="truncate max-w-[180px]">{contact.email}</span>
            </a>
            <a
              href={`tel:${contact.phone}`}
              className="flex items-center gap-1.5 hover:text-primary"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{contact.phone}</span>
            </a>
            {contact.company && (
              <span className="flex items-center gap-1.5">
                <Building2 className="h-3.5 w-3.5" />
                <span className="truncate max-w-[120px]">
                  {contact.company}
                </span>
              </span>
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
              <Link href={`/dashboard/contacts/${contact.id}`}>
                <Eye className="mr-2 h-4 w-4" />
                View Details
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href={`/dashboard/contacts/${contact.id}?edit=true`}>
                <Pencil className="mr-2 h-4 w-4" />
                Edit
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onDelete?.(contact.id)}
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

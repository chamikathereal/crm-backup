"use client";

import { useState, useEffect } from "react";
import { useParams, useSearchParams } from "next/navigation";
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
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { PageHeader } from "@/components/ui/page-header";
import { ContactForm } from "@/components/crm/contact-form";
import { mockContacts, Contact, contactStatusColors } from "@/lib/contacts";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Mail,
  Phone,
  Building2,
  Calendar,
  Pencil,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";

export default function ContactDetailPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const isEditing = searchParams.get("edit") === "true";
  const contactId = Number(params.id);

  const [contact, setContact] = useState<Contact | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API fetch
    const fetchContact = async () => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      const found = mockContacts.find((c) => c.id === contactId);
      setContact(found || null);
      setIsLoading(false);
    };
    fetchContact();
  }, [contactId]);

  if (isLoading) {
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
                <Skeleton className="h-4 w-48" />
              </div>
            </header>
            <div className="p-6 space-y-6">
              <Skeleton className="h-8 w-64" />
              <Skeleton className="h-48 w-full max-w-2xl" />
            </div>
          </SidebarInset>
        </SidebarProvider>
      </ProtectedRoute>
    );
  }

  if (!contact) {
    return (
      <ProtectedRoute>
        <SidebarProvider>
          <AppSidebar />
          <SidebarInset>
            <div className="flex flex-1 flex-col items-center justify-center gap-4 p-6">
              <h2 className="text-xl font-semibold">Contact not found</h2>
              <p className="text-muted-foreground">
                The contact you&apos;re looking for doesn&apos;t exist.
              </p>
              <Button asChild>
                <Link href="/dashboard/contacts">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Contacts
                </Link>
              </Button>
            </div>
          </SidebarInset>
        </SidebarProvider>
      </ProtectedRoute>
    );
  }

  const fullName = `${contact.firstName} ${contact.lastName}`;
  const initials =
    `${contact.firstName[0]}${contact.lastName[0]}`.toUpperCase();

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
                    <BreadcrumbLink href="/dashboard/contacts">
                      Contacts
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>{fullName}</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </div>
          </header>

          <div className="flex flex-1 flex-col gap-6 p-6">
            {isEditing ? (
              <>
                <PageHeader
                  title={`Edit ${fullName}`}
                  description="Update contact information"
                />
                <div className="max-w-2xl">
                  <ContactForm
                    isEditing
                    contactId={contact.id}
                    initialData={{
                      firstName: contact.firstName,
                      lastName: contact.lastName,
                      email: contact.email,
                      phone: contact.phone,
                      company: contact.company,
                      jobTitle: contact.jobTitle,
                      source: contact.source,
                      notes: contact.notes,
                    }}
                  />
                </div>
              </>
            ) : (
              <>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <Avatar className="h-16 w-16">
                      <AvatarFallback className="bg-primary/10 text-primary text-xl font-medium">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-3">
                        <h1 className="text-2xl font-bold">{fullName}</h1>
                        <Badge
                          variant="secondary"
                          className={contactStatusColors[contact.status]}
                        >
                          {contact.status}
                        </Badge>
                      </div>
                      {contact.jobTitle && contact.company && (
                        <p className="text-muted-foreground">
                          {contact.jobTitle} at {contact.company}
                        </p>
                      )}
                    </div>
                  </div>
                  <Button variant="outline" asChild>
                    <Link href={`/dashboard/contacts/${contact.id}?edit=true`}>
                      <Pencil className="mr-2 h-4 w-4" />
                      Edit
                    </Link>
                  </Button>
                </div>

                <div className="grid gap-6 md:grid-cols-2 max-w-4xl">
                  <div className="rounded-xl border bg-card p-6">
                    <h3 className="text-lg font-semibold mb-4">
                      Contact Information
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                          <Mail className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Email</p>
                          <a
                            href={`mailto:${contact.email}`}
                            className="font-medium hover:text-primary"
                          >
                            {contact.email}
                          </a>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Phone</p>
                          <a
                            href={`tel:${contact.phone}`}
                            className="font-medium hover:text-primary"
                          >
                            {contact.phone}
                          </a>
                        </div>
                      </div>
                      {contact.company && (
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                            <Building2 className="h-4 w-4 text-muted-foreground" />
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">
                              Company
                            </p>
                            <p className="font-medium">{contact.company}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="rounded-xl border bg-card p-6">
                    <h3 className="text-lg font-semibold mb-4">
                      Additional Details
                    </h3>
                    <div className="space-y-4">
                      {contact.source && (
                        <div>
                          <p className="text-sm text-muted-foreground">
                            Lead Source
                          </p>
                          <p className="font-medium">{contact.source}</p>
                        </div>
                      )}
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">
                            Added On
                          </p>
                          <p className="font-medium">
                            {new Date(contact.createdAt).toLocaleDateString(
                              "en-US",
                              {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                              },
                            )}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {contact.notes && (
                  <div className="rounded-xl border bg-card p-6 max-w-4xl">
                    <h3 className="text-lg font-semibold mb-2">Notes</h3>
                    <p className="text-muted-foreground">{contact.notes}</p>
                  </div>
                )}
              </>
            )}
          </div>
        </SidebarInset>
      </SidebarProvider>
    </ProtectedRoute>
  );
}

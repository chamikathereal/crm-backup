"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ContactFormData } from "@/lib/contacts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useGetLeadSources } from "@/lib/api/crm-lookup-controller/crm-lookup-controller";

interface ContactFormProps {
  initialData?: ContactFormData;
  isEditing?: boolean;
  contactId?: number;
}

export function ContactForm({
  initialData,
  isEditing = false,
  contactId,
}: ContactFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch lead sources from backend API
  const { data: leadSources, isLoading: isLoadingSources } =
    useGetLeadSources();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const data: ContactFormData = {
      firstName: formData.get("firstName") as string,
      lastName: formData.get("lastName") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      company: (formData.get("company") as string) || undefined,
      jobTitle: (formData.get("jobTitle") as string) || undefined,
      source: (formData.get("source") as string) || undefined,
      notes: (formData.get("notes") as string) || undefined,
    };

    // TODO: Replace with actual API call when endpoint is available
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast.success(isEditing ? "Contact updated" : "Contact created", {
      description: `${data.firstName} ${data.lastName} has been ${isEditing ? "updated" : "added"}.`,
    });

    setIsSubmitting(false);
    router.push("/dashboard/contacts");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="rounded-xl border bg-card p-6">
        <h3 className="text-lg font-semibold mb-4">Personal Information</h3>
        <FieldGroup>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field>
              <FieldLabel htmlFor="firstName">First Name *</FieldLabel>
              <Input
                id="firstName"
                name="firstName"
                placeholder="John"
                defaultValue={initialData?.firstName}
                required
                disabled={isSubmitting}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="lastName">Last Name *</FieldLabel>
              <Input
                id="lastName"
                name="lastName"
                placeholder="Smith"
                defaultValue={initialData?.lastName}
                required
                disabled={isSubmitting}
              />
            </Field>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field>
              <FieldLabel htmlFor="email">Email *</FieldLabel>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="john.smith@example.com"
                defaultValue={initialData?.email}
                required
                disabled={isSubmitting}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="phone">Phone *</FieldLabel>
              <Input
                id="phone"
                name="phone"
                type="tel"
                placeholder="+94 77 123 4567"
                defaultValue={initialData?.phone}
                required
                disabled={isSubmitting}
              />
            </Field>
          </div>
        </FieldGroup>
      </div>

      <div className="rounded-xl border bg-card p-6">
        <h3 className="text-lg font-semibold mb-4">Company Information</h3>
        <FieldGroup>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field>
              <FieldLabel htmlFor="company">Company</FieldLabel>
              <Input
                id="company"
                name="company"
                placeholder="Acme Inc."
                defaultValue={initialData?.company}
                disabled={isSubmitting}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="jobTitle">Job Title</FieldLabel>
              <Input
                id="jobTitle"
                name="jobTitle"
                placeholder="CEO"
                defaultValue={initialData?.jobTitle}
                disabled={isSubmitting}
              />
            </Field>
          </div>
          <Field>
            <FieldLabel htmlFor="source">Lead Source</FieldLabel>
            {isLoadingSources ? (
              <Skeleton className="h-10 w-full" />
            ) : (
              <Select
                name="source"
                defaultValue={initialData?.source}
                disabled={isSubmitting}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select source" />
                </SelectTrigger>
                <SelectContent>
                  {leadSources && leadSources.length > 0 ? (
                    leadSources.map((source) => (
                      <SelectItem
                        key={source.id}
                        value={source.name || String(source.id)}
                      >
                        {source.name}
                      </SelectItem>
                    ))
                  ) : (
                    <SelectItem value="other">Other</SelectItem>
                  )}
                </SelectContent>
              </Select>
            )}
          </Field>
        </FieldGroup>
      </div>

      <div className="rounded-xl border bg-card p-6">
        <h3 className="text-lg font-semibold mb-4">Notes</h3>
        <Field>
          <textarea
            id="notes"
            name="notes"
            rows={4}
            placeholder="Additional notes about this contact..."
            defaultValue={initialData?.notes}
            disabled={isSubmitting}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          />
        </Field>
      </div>

      <div className="flex items-center justify-end gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {isEditing ? "Updating..." : "Creating..."}
            </>
          ) : isEditing ? (
            "Update Contact"
          ) : (
            "Create Contact"
          )}
        </Button>
      </div>
    </form>
  );
}

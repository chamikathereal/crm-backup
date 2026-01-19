// Contact type definitions for CRM
// Will be replaced with generated types when backend API is available

export interface Contact {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company?: string;
  jobTitle?: string;
  status: ContactStatus;
  source?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export type ContactStatus = "active" | "inactive" | "lead" | "customer";

export interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company?: string;
  jobTitle?: string;
  source?: string;
  notes?: string;
}

// Mock data for development
export const mockContacts: Contact[] = [
  {
    id: 1,
    firstName: "John",
    lastName: "Smith",
    email: "john.smith@example.com",
    phone: "+94 77 123 4567",
    company: "Tech Solutions Ltd",
    jobTitle: "CEO",
    status: "customer",
    source: "Website",
    createdAt: "2026-01-15T10:30:00Z",
    updatedAt: "2026-01-18T14:20:00Z",
  },
  {
    id: 2,
    firstName: "Sarah",
    lastName: "Johnson",
    email: "sarah.j@example.com",
    phone: "+94 76 987 6543",
    company: "Creative Agency",
    jobTitle: "Marketing Director",
    status: "active",
    source: "Referral",
    createdAt: "2026-01-16T09:15:00Z",
    updatedAt: "2026-01-17T11:45:00Z",
  },
  {
    id: 3,
    firstName: "Mike",
    lastName: "Wilson",
    email: "mike.wilson@example.com",
    phone: "+94 71 456 7890",
    company: "Wilson Enterprises",
    jobTitle: "Founder",
    status: "lead",
    source: "Social Media",
    createdAt: "2026-01-17T15:00:00Z",
    updatedAt: "2026-01-17T15:00:00Z",
  },
  {
    id: 4,
    firstName: "Emily",
    lastName: "Brown",
    email: "emily.brown@example.com",
    phone: "+94 72 321 0987",
    company: "Brown & Associates",
    jobTitle: "Partner",
    status: "customer",
    source: "Cold Call",
    createdAt: "2026-01-10T08:00:00Z",
    updatedAt: "2026-01-19T09:30:00Z",
  },
  {
    id: 5,
    firstName: "David",
    lastName: "Lee",
    email: "david.lee@example.com",
    phone: "+94 78 654 3210",
    company: "Lee Industries",
    jobTitle: "Operations Manager",
    status: "inactive",
    source: "Trade Show",
    createdAt: "2026-01-05T12:00:00Z",
    updatedAt: "2026-01-12T16:00:00Z",
  },
  {
    id: 6,
    firstName: "Lisa",
    lastName: "Chen",
    email: "lisa.chen@example.com",
    phone: "+94 75 111 2222",
    company: "Chen Consulting",
    jobTitle: "Consultant",
    status: "active",
    source: "LinkedIn",
    createdAt: "2026-01-18T11:00:00Z",
    updatedAt: "2026-01-18T11:00:00Z",
  },
];

export const contactStatusColors: Record<ContactStatus, string> = {
  active: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  inactive: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
  lead: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  customer:
    "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
};

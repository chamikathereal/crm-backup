# MN Group - CRM Dashboard TODO

> **Project:** Customer Relationship Management System  
> **Status:** In Development  
> **Last Updated:** 2026-01-19

---

## 📌 Important Notes for Backend Developer

> [!WARNING]
> The current backend API has **CRM Lookup endpoints only** (read-only data). The following **CRUD modules are MISSING** and need to be implemented:
>
> **Required Endpoints:**
> - **Leads** - Create, Read, Update, Delete, Search, Paginate leads
> - **Contacts** - CRUD for customer contacts
> - **Accounts/Companies** - CRM-specific company records
> - **Activities** - Calls, Meetings, Tasks, Notes
> - **Deals/Opportunities** - Sales pipeline management
> - **Lead Assignment** - Assign leads to users

> [!TIP]
> **Available CRM Endpoints (Read-only):**
> - `GET /api/crm/lookups` - All CRM lookups
> - `GET /api/crm/lookups/statuses` - Lead statuses
> - `GET /api/crm/lookups/sources` - Lead sources
> - `GET /api/crm/lookups/comments` - Comment templates

---

## Phase 1: Foundation & Authentication ✅

### Login & Session Management
- [x] Login page UI created (`src/app/page.tsx`)
- [x] Login form with company ID, username, password (`src/components/login-form.tsx`)
- [x] API integration using `useLogin` hook from orval
- [x] Store JWT tokens in secure storage (`src/lib/auth-storage.ts`)
- [x] Implement token refresh logic (`src/lib/axios.ts` interceptors)
- [x] Add logout functionality (`src/components/nav-user.tsx`)
- [x] Protect dashboard routes (`src/components/protected-route.tsx`)
- [x] Display logged-in user info in sidebar/header

### Dashboard Layout
- [x] Sidebar component created (`src/components/app-sidebar.tsx`)
- [x] Basic dashboard page with layout (`src/app/dashboard/page.tsx`)
- [x] Update sidebar navigation with CRM-specific menu items
- [x] Add breadcrumb navigation per page
- [ ] Implement mobile-responsive sidebar toggle

---

## Phase 2: Core UI Components

### Reusable Components to Create
- [x] **Data Table** - Added shadcn/ui table component
- [x] **Modal/Dialog** - Added shadcn/ui dialog component
- [x] **Form Components** - Added select component (DatePicker, Phone pending)
- [x] **Stats Card** - Created `stats-card.tsx` with trend indicators
- [x] **Status Badge** - Added shadcn/ui badge component
- [x] **Search Input** - Created `search-input.tsx` with debounce
- [x] **Loading States** - Created `loading-skeletons.tsx`
- [x] **Empty State** - Created `empty-state.tsx`
- [x] **Page Header** - Created `page-header.tsx`
- [ ] **Error Handling** - Toast notifications (sonner added)

---

## Phase 3: CRM Modules (Pending Backend APIs)

> [!IMPORTANT]
> The following modules require corresponding backend API endpoints before frontend implementation.

### 3.1 Lead Management
- [ ] List all leads with pagination
- [ ] Search/filter leads (by status, source, date, assigned user)
- [ ] Create new lead form
  - [ ] Contact info (name, email, phone)
  - [ ] Lead source (dropdown from `/api/crm/lookups/sources`)
  - [ ] Lead status (dropdown from `/api/crm/lookups/statuses`)
  - [ ] Notes
- [ ] View lead details
- [ ] Edit lead information
- [ ] Change lead status (quick action)
- [ ] Assign lead to user
- [ ] Convert lead to customer/deal

### 3.2 Contact Management
- [ ] List all contacts with pagination
- [ ] Search/filter contacts
- [ ] Create new contact
- [ ] View contact details with activity history
- [ ] Edit contact information
- [ ] Link contact to company/account

### 3.3 Activities
- [ ] List activities (calls, meetings, tasks, notes)
- [ ] Create new activity
- [ ] Activity timeline view per lead/contact
- [ ] Mark activity as complete
- [ ] Activity reminders/notifications

### 3.4 Deals/Opportunities
- [ ] Kanban board for deal pipeline
- [ ] List deals with filters
- [ ] Create new deal linked to contact/lead
- [ ] Update deal stage
- [ ] Deal value and probability
- [ ] Close deal (won/lost)

### 3.5 Comments (using existing lookup)
- [ ] Use `/api/crm/lookups/comments` for predefined comments
- [ ] Quick comment templates
- [ ] Custom comment input

---

## Phase 4: Dashboard & Reports

### Main Dashboard
- [ ] CRM overview stats
  - [ ] Total leads this month
  - [ ] Leads by status (pie chart)
  - [ ] Leads by source
  - [ ] Conversion rate
- [ ] Recent leads table
- [ ] Upcoming activities
- [ ] Pipeline overview

### Reports (Pending Backend)
- [ ] Lead conversion report
- [ ] Activity report by user
- [ ] Lead source performance
- [ ] Sales pipeline report
- [ ] Export reports as PDF/Excel

---

## Phase 5: Settings & Configuration

### CRM Settings
- [ ] Manage lead statuses
- [ ] Manage lead sources
- [ ] Manage comment templates
- [ ] Pipeline stages configuration

> **Note:** User and Employee management is handled by a separate module.

---

## Available Backend APIs (Already Implemented)

| Module          | Endpoints Available                          |
| --------------- | -------------------------------------------- |
| **Auth**        | Login, Token Refresh, Forgot Password        |
| **CRM Lookups** | Get all lookups, statuses, sources, comments |
| **Companies**   | CRUD, Search                                 |
| **Settings**    | Get/Update settings                          |

---

## Technical Stack

- **Framework:** Next.js (App Router)
- **UI Components:** shadcn/ui
- **API Client:** Orval (auto-generated from OpenAPI)
- **State Management:** React Query (via orval hooks)
- **Styling:** Tailwind CSS
- **Forms:** React Hook Form (to be added)
- **Validation:** Zod (to be added)

---

## Next Steps

1. **Immediate:** Complete Phase 1 (auth flow, route protection)
2. **Use Lookups:** Fetch and display CRM lookups in forms (statuses, sources)
3. **Request Backend:** Share required Lead/Contact/Activity API specifications with backend team
4. **Build Components:** Start Phase 2 reusable components
5. **Integrate:** As backend APIs become available, implement CRM modules

---

## File Structure Suggestion

```
src/
├── app/
│   ├── page.tsx                    # Login page
│   ├── dashboard/
│   │   ├── page.tsx                # Dashboard home
│   │   ├── layout.tsx              # Dashboard layout with sidebar
│   │   ├── leads/
│   │   │   ├── page.tsx            # Lead list
│   │   │   ├── new/page.tsx        # Create lead
│   │   │   └── [id]/page.tsx       # View/edit lead
│   │   ├── contacts/
│   │   ├── activities/
│   │   ├── deals/
│   │   ├── reports/
│   │   └── settings/
├── components/
│   ├── ui/                         # shadcn/ui components
│   ├── data-table/                 # Reusable data table
│   ├── forms/                      # Form components
│   └── crm/                        # CRM-specific components
│       ├── lead-form.tsx
│       ├── lead-card.tsx
│       ├── activity-timeline.tsx
│       └── pipeline-board.tsx
├── lib/
│   ├── api/                        # Orval generated API
│   ├── hooks/                      # Custom hooks
│   ├── stores/                     # State management
│   └── utils/                      # Utility functions
└── types/                          # TypeScript types
```

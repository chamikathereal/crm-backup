# Missing Backend API Endpoints

> This document tracks the required backend endpoints that are not yet implemented.

## CRM Module

### Currently Available ✅
- `GET /api/crm/lookups` - All CRM lookups
- `GET /api/crm/lookups/statuses` - Lead statuses
- `GET /api/crm/lookups/sources` - Lead sources
- `GET /api/crm/lookups/comments` - Comment templates

### Required for Full CRM Functionality ❌

#### Leads
- `GET /api/crm/leads` - List all leads (with pagination, search, filters)
- `GET /api/crm/leads/{id}` - Get lead by ID
- `POST /api/crm/leads` - Create new lead
- `PUT /api/crm/leads/{id}` - Update lead
- `DELETE /api/crm/leads/{id}` - Delete lead
- `PUT /api/crm/leads/{id}/status` - Update lead status
- `PUT /api/crm/leads/{id}/assign` - Assign lead to user

#### Contacts
- `GET /api/crm/contacts` - List all contacts
- `GET /api/crm/contacts/{id}` - Get contact by ID
- `POST /api/crm/contacts` - Create new contact
- `PUT /api/crm/contacts/{id}` - Update contact
- `DELETE /api/crm/contacts/{id}` - Delete contact

#### Activities
- `GET /api/crm/activities` - List all activities
- `POST /api/crm/activities` - Log activity (call, meeting, task)
- `PUT /api/crm/activities/{id}` - Update activity
- `DELETE /api/crm/activities/{id}` - Delete activity

#### Dashboard Stats
- `GET /api/crm/stats/overview` - Dashboard KPIs (lead count, conversion rate, etc.)

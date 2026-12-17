
# Nexora Technologies
## Technical Architecture & Development Plan

**Project Status:** Planning  
**Business Name:** Nexora Technologies (Provisional)  
**Architecture Approach:** Modular Monolith with Independently Deployable Client Websites  
**Implementation Status:** Not Started  
**Document Status:** Revised Architecture Baseline

---

# 1. Architecture Objectives

The Nexora platform must support the company's operations and provide reusable digital solutions to businesses across multiple industries.

The architecture must prioritize:

- Security
- Maintainability
- Scalability
- Data isolation
- Reusability
- Independent client website deployment
- Reliable financial records
- Controlled integrations
- Testing and recovery
- Reasonable operating costs

The initial architecture should avoid unnecessary complexity while providing a foundation that can expand as the business grows.

## 1.1 Primary System Components

The overall solution will consist of:

1. Nexora public website.
2. Nexora central management platform.
3. Nexora owner dashboard.
4. Client portal.
5. Client website and business management portal.
6. Reusable business services.
7. Independently deployable client websites.
8. External service integrations.

These components must have clearly defined responsibilities.

---

# 2. Proposed Technology Stack

The following stack is the current recommended starting point. Individual selections remain subject to validation.

| Area | Proposed Technology | Purpose |
|---|---|---|
| Frontend | Next.js | Web application and website framework |
| Programming Language | TypeScript | Application development |
| Styling | CSS / Tailwind CSS | Interface styling |
| Backend | Next.js server-side functionality | Server operations and business logic |
| Database | PostgreSQL through Supabase | Persistent application data |
| Authentication | Supabase Auth | User authentication |
| Authorization | Server-side permission checks and Supabase RLS | Access control |
| Database Access | Supabase client and approved server-side access | Database operations |
| ORM | Not initially selected | Evaluate only if justified |
| Version Control | Git | Source control |
| Repository | GitHub | Remote source code management |
| Hosting | Vercel or another suitable provider | Application deployment |
| Payments | Stripe / Square evaluation | Payment processing |
| Email | Provider to be evaluated | Transactional email |
| Monitoring | Provider to be evaluated | Application health and errors |

## 2.1 Technology Selection Principles

- Prefer technologies with reliable documentation and active maintenance.
- Avoid adding dependencies without a clear purpose.
- Avoid maintaining multiple tools that perform the same function.
- Keep provider-specific functionality isolated where practical.
- Evaluate commercial pricing before production deployment.
- Do not store secrets in source code.
- Do not commit environment files containing credentials.

## 2.2 Supabase and Database Strategy

Supabase is the proposed starting platform because it provides PostgreSQL, authentication, and row-level security capabilities within one integrated service.

PostgreSQL will be the primary relational database.

Database access must follow approved security boundaries.

Prisma or another ORM will not be installed automatically. It may be evaluated later if it solves a demonstrated development or maintenance problem.

Database migrations must be tracked and version-controlled.

---

# 3. Overall Application Architecture

Use a modular monolith for the initial central Nexora application.

This means related platform functionality is developed within one organized application, but separated into modules with defined responsibilities.

Do not begin with microservices.

The central platform should contain modules such as:

- Authentication
- Authorization
- Business management
- Client management
- Project management
- Invoicing
- Payments
- Financial management
- Booking
- E-commerce
- Notifications
- Integrations
- Audit logging
- Reporting

Modules should communicate through documented interfaces and shared business rules rather than duplicating functionality.

## 3.1 Separation of Client Websites

Individual client websites should not automatically become inseparable parts of the central Nexora application.

Depending on project requirements, a client website may be:

- Independently deployed.
- Connected to approved shared services.
- Connected to its own database or approved isolated data structure.
- Managed through the Nexora client management portal.

The central platform must not create unnecessary dependencies that prevent a client website from operating independently.

## 3.2 Shared Services

Reusable services may include:

- Appointment booking
- Payment and checkout
- Customer management
- Notifications
- Product and inventory management
- Reporting
- Business automation

Shared services must enforce business-specific authorization and data isolation.

---

# 4. High-Level System Structure

The architecture will separate presentation, application logic, security, data access, and integrations.

## 4.1 Presentation Layer

Responsible for:

- Public website pages
- Owner dashboard interface
- Client portal interface
- Client management interface
- Forms and data-entry screens
- Responsive layouts
- Accessibility

## 4.2 Application Layer

Responsible for:

- Business rules
- Client workflows
- Project workflows
- Booking logic
- Payment workflows
- Invoice processing
- Reporting logic
- Notifications
- Application-level validation

## 4.3 Security Layer

Responsible for:

- Authentication
- Authorization
- Role and permission verification
- Business ownership checks
- Tenant isolation
- Administrative access restrictions
- Security logging

## 4.4 Data Layer

Responsible for:

- Database access
- Data validation
- Database migrations
- Transaction management
- Data integrity
- Backup and recovery procedures

## 4.5 Integration Layer

Responsible for:

- Payment providers
- Email services
- Calendar services
- Third-party APIs
- Webhooks
- External business tools

External integrations must not bypass authorization or business ownership checks.

---

# 5. Multi-Business and Tenant Architecture

The platform must support multiple independent client businesses.

Each client business must have a unique internal identifier.

Business-owned records must be associated with the correct business.

Examples include:

- Business settings
- Users and permissions
- Customers
- Services
- Products
- Inventory
- Appointments
- Orders
- Payments
- Reports
- Integrations

## 5.1 Tenant Isolation

Every operation involving client business data must verify the user's authorized business context.

Required safeguards:

- Server-side authorization.
- Database-level row security where appropriate.
- Business ownership verification.
- Restricted administrative access.
- Isolation testing.
- No reliance on frontend visibility controls alone.

A client must never be able to access another client's records by modifying a URL, identifier, request, or form value.

## 5.2 Nexora as a Separate Business

Nexora's internal business records must be separate from client business records.

Nexora's records include:

- Its own income
- Its own expenses
- Its own taxes and tax categories
- Contractor and vendor costs
- Nexora invoices and payments
- Nexora business reports

Client business records include:

- Their own customers
- Their own sales
- Their own products
- Their own appointments
- Their own orders
- Their own payment transactions

These two financial environments must never be combined.


# 6. Authentication and Authorization Architecture

Authentication and authorization are separate responsibilities.

Authentication verifies who the user is.

Authorization determines what the user is permitted to access and perform.

Supabase Auth is the proposed authentication provider.

Use established authentication libraries and provider-supported security practices rather than building a custom authentication system from scratch.

## 6.1 Separate Permission Domains

The platform must maintain two separate authorization domains:

1. Nexora platform administration.
2. Individual client-business operations.

A permission in one domain must not automatically grant access in the other.

## 6.2 Nexora Platform Roles

| Role | Responsibility |
|---|---|
| Platform Owner | Authorized Nexora platform control |
| Platform Administrator | Approved platform administration |
| Nexora Accountant | Restricted access to Nexora financial records |
| Authorized Support | Specifically approved support operations |

Platform permissions must not automatically grant access to client business financial records.

## 6.3 Client Business Roles

| Role | Responsibility |
|---|---|
| Business Owner | Authorized control of their own business |
| Business Manager | Assigned business management permissions |
| Business Employee | Limited permissions assigned by the business |
| Limited Business User | Access to specifically approved functionality |

A client must only access the business accounts and records to which they have been authorized.

## 6.4 Centralized Authorization

Authorization rules must be consistently enforced.

Create a centralized authorization approach that evaluates:

- Authenticated user identity.
- Platform role, where applicable.
- Business membership.
- Business ownership.
- Resource ownership.
- Requested action.
- Assigned permissions.

Sensitive operations require server-side verification.

Frontend visibility controls are not security controls.

## 6.5 Database-Level Security

Supabase Row Level Security (RLS) must be used to enforce appropriate database access boundaries.

Requirements:

- Enable RLS on tables containing protected business or user data.
- Create and test policies for each applicable data domain.
- Verify business membership before granting access.
- Prevent cross-business data access.
- Protect Nexora's private financial records.
- Restrict privileged operations.
- Test unauthorized access attempts.

## 6.6 Server-Side Credential Protection

Privileged database credentials and service-role keys must never be exposed to browser code.

Requirements:

- Keep privileged secrets on the server.
- Use protected environment variables.
- Verify authenticated users server-side.
- Verify authorization before sensitive database operations.
- Use appropriate server-side Supabase clients.
- Never rely on client-provided business identifiers without authorization checks.
- Never commit credentials to Git or GitHub.

Public application keys may only be used in configurations intended for public exposure and protected by appropriate security policies.

## 6.7 User Membership and Multiple Roles

A user may be associated with more than one business or have multiple authorized responsibilities.

The system must verify the active business context and permissions for every protected operation.

Changing a business identifier or account context must never grant unauthorized access.

## 6.8 Authorization Testing

Test:

- Unauthorized users.
- Unauthorized business access.
- Cross-client data access.
- Platform and client permission separation.
- Role escalation.
- Direct URL access.
- API authorization.
- Database RLS policies.
- Privileged credential exposure.

Authorization must be tested before client-facing functionality is released.


# 7. Client Portal Architecture

The Client Portal is for the client's relationship with Nexora.

It is distinct from the Client Website & Business Management Portal.

## 7.1 Client Portal Responsibilities

- Client account access
- Project status
- Proposals and project documents
- Nexora invoices
- Payments made to Nexora
- Outstanding balances
- Receipts
- Relevant project communication

## 7.2 Financial Permissions

Clients may only view their own authorized Nexora billing records.

They must not access:

- Nexora's internal expenses
- Nexora's tax records
- Nexora's private financial reports
- Other clients' invoices
- Other clients' project information

---

# 8. Client Website & Business Management Architecture

This module allows clients to manage supported features of websites and business services provided by Nexora.

It must be developed after the authentication, authorization, tenant-isolation, and core client portal foundations are implemented and tested.

## 8.1 Website Content Management

- Edit authorized text and images.
- Manage supported pages.
- Preview changes.
- Publish approved changes.
- Maintain content history where practical.

## 8.2 Business Management

Depending on purchased services:

- Manage products.
- Manage inventory.
- Manage orders.
- Manage appointments.
- Manage staff availability.
- Manage services and pricing.
- Respond to customer inquiries.
- Access permitted reports.

## 8.3 Protected Platform Configuration

Clients must not be able to change privileged platform infrastructure or security settings.

Examples include:

- Database administration
- Platform secrets
- Authentication configuration
- Other clients' information
- Nexora internal billing
- Nexora owner settings
- Restricted hosting and infrastructure controls

## 8.4 Change History

Record important client actions, including:

- Content edits
- Publishing
- Product changes
- Inventory updates
- Booking changes
- User permission changes

Each record should identify the authorized user, business, action, and relevant timestamp.

---

# 9. Financial and Payment Architecture

The architecture must separate two different financial environments.

## 9.1 Nexora Billing

This handles money clients owe Nexora for:

- Website development
- Hosting
- Maintenance
- Technology services
- Subscriptions
- Other contracted services

These transactions belong to Nexora's business.

## 9.2 Client Business Payments

This handles money the client's customers pay to the client for:

- Products
- Services
- Appointments
- Deposits
- Packages
- Other client business transactions

These transactions belong to the client business.

## 9.3 Payment Processor Architecture

Stripe and Square will be evaluated before choosing a provider.

Each client business should connect and control its own processor account where the service model requires direct client payments.

Nexora must not pool client funds in its own processor account.

Requirements:

- Hosted or tokenized payment components.
- No raw card storage.
- Server-side payment verification.
- Webhook signature verification.
- Duplicate event prevention.
- Accurate transaction records.
- Refund tracking.
- Clear platform fees.
- Proper processor account ownership.

Payment processing must be designed around the selected provider's supported account and marketplace model.

## 9.4 Payment Data

Payment records must include the relevant business identifier and transaction ownership.

Do not mix Nexora invoices with client customer orders.

Do not trust frontend payment success messages without server-side verification.

---

# 10. Reusable Booking and Business Services

Develop reusable modules instead of creating duplicate booking or checkout systems for each industry.

## 10.1 Booking Engine

Potential capabilities:

- Service catalog
- Service durations
- Pricing
- Provider calendars
- Business hours
- Availability
- Time slots
- Customer details
- Booking confirmations
- Notifications
- Cancellations
- Rescheduling
- Deposits

The booking engine must support business-specific configuration.

## 10.2 Checkout and Payment Module

Potential capabilities:

- Payment initiation
- Secure checkout
- Transaction verification
- Payment confirmation
- Refund processing
- Payment history

## 10.3 E-commerce Module

Potential capabilities:

- Product catalog
- Product variants
- Inventory
- Shopping cart
- Checkout
- Orders
- Order status

## 10.4 Additional Revenue Features

Optional features may include:

- Gift cards
- Multi-visit packages
- Loyalty rewards
- Premium services
- Promotions
- Discounts

These should reuse existing booking, customer, checkout, and payment functionality where appropriate.

---

# 11. Hosting and Website Suspension Architecture

For websites hosted or managed by Nexora:

- Track invoices and due dates.
- Send payment reminders.
- Record notices.
- Track grace periods.
- Track authorized suspension status.
- Preserve backups.
- Support restoration after payment resolution.

Suspension must only occur when contractually authorized and after required notice and procedures.

The system must not permanently delete website content solely because an invoice is overdue.

Hosting, maintenance, ownership, payment, suspension, and restoration rules must be documented in appropriate agreements and reviewed before launch.

---

# 12. Database Architecture

PostgreSQL is the proposed primary database.

Database design must support:

- Data integrity
- Relational consistency
- Business ownership
- User permissions
- Transaction safety
- Auditing
- Reporting
- Future migrations

## 12.1 Planned Data Domains

Potential domains include:

- Users
- Businesses
- Business memberships
- Roles and permissions
- Clients
- Projects
- Project documents
- Invoices
- Payments
- Expenses
- Customers
- Services
- Products
- Inventory
- Appointments
- Orders
- Notifications
- Integrations
- Audit logs

These are planning categories, not finalized database tables.

The exact schema must be designed and reviewed before implementation.

## 12.2 Database Migrations

All database structure changes must be tracked.

Requirements:

- Version-controlled migrations.
- Repeatable development setup.
- Safe schema updates.
- Migration testing.
- Documented rollback or recovery procedures where feasible.

Avoid undocumented manual production database changes.

---

# 13. Backup, Recovery, and Data Ownership

The platform must have a documented backup and recovery strategy.

Requirements:

- Automated database backups.
- Website and file backups where applicable.
- Defined backup retention.
- Access restrictions.
- Recovery procedures.
- Restoration testing.
- Documented recovery responsibilities.

A backup is not considered reliable until restoration has been tested.

## 13.1 Client Data Ownership and Export

Client agreements must define data ownership and responsibilities.

The system should support appropriate client data exports.

Export procedures must respect permissions and protect other clients' information.

Client data should not be held hostage through unnecessary platform dependencies.

---

# 14. Application Security

Security must be considered throughout development.

## 14.1 Core Controls

- Secure authentication.
- Authorization on the server.
- Row Level Security.
- Tenant isolation.
- Input validation.
- Output encoding.
- Secure session handling.
- Rate limiting where appropriate.
- Secret management.
- Dependency monitoring.
- Secure API design.
- Webhook verification.
- Audit logging.
- Backup protection.

## 14.2 Secrets and Configuration

Sensitive values must be stored in appropriate environment variables or secret-management services.

Never commit:

- Database passwords
- API keys
- Authentication secrets
- Payment credentials
- Private access tokens

Use separate development and production configurations.

## 14.3 Security Testing

Before exposing client functionality, test:

- Unauthorized access
- Cross-client access attempts
- Role escalation
- Direct URL access
- API authorization
- Payment verification
- Webhook handling
- Sensitive data exposure

Security testing must be repeated when permissions or data structures change.

---

# 15. Testing and Quality Assurance

Every module must be tested before moving forward.

## 15.1 Testing Categories

- Unit tests
- Integration tests
- Application workflow tests
- Database tests
- Authorization tests
- Tenant-isolation tests
- Payment workflow tests
- Responsive interface tests
- Recovery tests

## 15.2 Development Rules

1. Review existing code before modifying it.
2. Identify related issues before fixing them.
3. Make coordinated changes where practical.
4. Avoid unnecessary rewrites.
5. Preserve existing working functionality.
6. Test changes.
7. Record results.
8. Document unresolved issues.
9. Maintain a clear resume point.

Do not add features simply to increase the platform's size.

---

# 16. Deployment and Infrastructure

Vercel is a proposed hosting option for Next.js applications.

Before commercial launch, verify:

- Commercial plan eligibility.
- Hosting costs.
- Database costs.
- Bandwidth and storage.
- Domain configuration.
- SSL and HTTPS.
- Environment variables.
- Deployment security.
- Backup arrangements.
- Monitoring.
- Recovery procedures.

Client websites may use separate deployments or hosting arrangements when appropriate.

The hosting architecture should avoid making all client websites dependent on a single central deployment.

---

# 17. Development Environment and Version Control

Development will initially take place locally using Visual Studio Code.

Git will be used for version control.

GitHub will be used as the remote repository.

Requirements:

- Private repository during development.
- Meaningful commits.
- Clear project documentation.
- Environment variable protection.
- No secrets in Git.
- Documented installation steps.
- Reproducible local setup.

Do not begin production deployment before the application has passed required testing.

---

# 18. Implementation Sequence

The proposed implementation sequence is:

1. Finalize requirements.
2. Approve technical architecture.
3. Create project folder structure.
4. Establish Git and GitHub.
5. Configure the local development environment.
6. Design database structure.
7. Establish authentication.
8. Establish centralized authorization.
9. Implement business and tenant isolation.
10. Test security boundaries.
11. Build the public Nexora website.
12. Build the owner dashboard foundation.
13. Implement Nexora financial management.
14. Implement client intake and project management.
15. Implement the Client Portal.
16. Implement the Client Website & Business Management Portal.
17. Develop reusable business services.
18. Integrate payments and notifications.
19. Test complete workflows.
20. Test backup and restoration.
21. Prepare production deployment.

Dependencies and test results may justify adjustments to this order.

---

# 19. Open Technical Decisions

The following remain subject to review:

- Final business name.
- Final hosting provider.
- Payment provider.
- Email provider.
- Monitoring provider.
- Backup and disaster recovery provider.
- Exact database schema.
- Final authentication configuration.
- ORM decision.
- Integration strategy.
- Commercial hosting budget.
- Production security requirements.

No open decision should be treated as finalized without documentation.

---

# 20. Architecture Approval and Change Control

Before implementing a major feature:

1. Review the applicable requirements.
2. Confirm the feature's purpose.
3. Identify its dependencies.
4. Determine which existing modules it affects.
5. Check for duplicated functionality.
6. Review security implications.
7. Document the proposed design.
8. Approve the implementation approach.

Architecture changes must be documented.

Existing functionality must not be rewritten or replaced without reviewing its impact.

---

# 21. Project Status

**Architecture:** Proposed baseline  
**Requirements:** Revised baseline  
**Technology Stack:** Proposed, pending validation  
**Application Code:** Not Started  
**Database:** Not Created  
**Authentication:** Not Implemented  
**Deployment:** Not Configured

The project is currently in the planning and architecture phase.

Implementation may begin only after the requirements and architecture have been reviewed for consistency and the next development steps have been approved.

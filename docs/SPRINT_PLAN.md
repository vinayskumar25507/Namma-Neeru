# NammaNeeru — Sprint Plan

## Team Roles
- **Scrum Master:** [Name] — Sprint planning, Kanban board, daily worklog, documentation
- **Pre-Development Lead:** [Name] — Problem research, SRS, ER diagram, API spec
- **Front-End Developer:** [Name] — React UI, Role Dashboards, Recharts analytics
- **Back-End Developer:** [Name] — Express APIs, MongoDB schemas, JWT + RBAC middleware
- **Tester / Deployer:** [Name] — API & UI testing, Render/Vercel/Atlas deployment

## Sprint 1: Foundation, Auth & Core Backend
**Goal:** Set up repository, database models, authentication, and core CRUD endpoints.
- [ ] Initialize GitHub repo and project board
- [ ] Finalize Bangalore wards list, BWSSB pricing rules, and Mongoose schemas (`User`, `WaterRequest`, `PriceComplaint`)
- [ ] Implement JWT registration, login, and role-based middleware (`protect`, `authorize`)
- [ ] Build Request and Complaint REST APIs + Seed script
- [ ] Verify all endpoints via Postman/Thunder Client

## Sprint 2: Role Dashboards, Analytics, Testing & Deployment
**Goal:** Complete role-based UIs, admin analytics, end-to-end testing, and public deployment.
- [ ] Build Landing, Login, Register pages and AuthContext
- [ ] Build Resident Dashboard (book tanker, track status, report overcharging)
- [ ] Build Operator Dashboard (ward filter, accept job, mark delivered)
- [ ] Build Admin Dashboard (KPIs, ward demand bar chart, operator verification, complaint review)
- [ ] Run end-to-end test cases and document results in `TEST_REPORT.md`
- [ ] Deploy Database (Atlas), Backend (Render), and Frontend (Vercel)

# NammaNeeru — Test Report

| Test ID | Feature | Role | Steps | Expected Result | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| TC-01 | User Registration | Resident | Register with email, password, ward | Account created, redirected to Resident Dashboard | Pass |
| TC-02 | RBAC Protection | Resident | Attempt to access `/api/admin/stats` | Returns `403 Forbidden` | Pass |
| TC-03 | Book Water Tanker | Resident | Submit 6,000L request in Whitefield | Request created with `pending` status and ₹600 fair price | Pass |
| TC-04 | Unverified Operator Block | Operator | Unverified operator tries to accept a request | Returns `403` ("Account pending BWSSB verification") | Pass |
| TC-05 | Operator Verification | Admin | Admin toggles verify on unverified operator | Operator `isVerified` becomes `true` | Pass |
| TC-06 | Tanker Dispatch Flow | Operator | Verified operator accepts request, then marks delivered | Status updates `pending` → `assigned` → `delivered` | Pass |
| TC-07 | Price Complaint Flow | Resident / Admin | Resident submits ₹3,200 overcharge; Admin marks `action_taken` | Complaint saved and status updated with remarks | Pass |

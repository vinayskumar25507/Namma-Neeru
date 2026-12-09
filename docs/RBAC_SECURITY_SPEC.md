# NammaNeeru — Authentication & RBAC Security Specification

## 1. Password & Token Strategy
- **Password Hashing:** `bcryptjs` with `10` salt rounds via Mongoose `pre('save')` hook (`backend/models/User.js`). Password hashes are excluded from queries by default (`select: false`).
- **JWT Issuance:** Signed with `JWT_SECRET` using a `7d` expiry (`backend/controllers/authController.js`).
- **Client Storage:** Stored in `localStorage` under `nn_token` and verified on session load via `GET /api/auth/me`.

## 2. Middleware Pipeline (`backend/middleware/authMiddleware.js`)
1. `protect`: Extracts `Bearer <token>` from the `Authorization` header, verifies the signature, and attaches `req.user` (without password). Returns `401` if missing or invalid.
2. `authorize(...roles)`: Checks whether `req.user.role` matches the allowed route roles (`resident`, `operator`, `admin`). Returns `403 Forbidden` on mismatch.

## 3. Role-Based Permissions Matrix

| Resource / Action | Resident | Operator (Unverified) | Operator (Verified) | BWSSB Admin |
| :--- | :---: | :---: | :---: | :---: |
| Create / Cancel Own Water Request | Allowed | Denied | Denied | Denied |
| View Ward Dispatch Queue | Denied | Read-Only | Allowed | Denied |
| Accept & Mark Request Delivered | Denied | Denied (`403`) | Allowed | Denied |
| Submit / View Own Price Complaints | Allowed | Denied | Denied | Denied |
| Verify / Revoke Tanker Operators | Denied | Denied | Denied | Allowed |
| View City Analytics & Resolve Complaints | Denied | Denied | Denied | Allowed |

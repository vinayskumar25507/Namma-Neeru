/**
 * Automated Smoke & RBAC Verification Script for NammaNeeru API
 * Usage: node verify-api.js
 */
const API_BASE = process.env.API_URL || 'http://localhost:5000/api';

async function runVerification() {
  console.log(`Running NammaNeeru API checks against: ${API_BASE}\n`);

  // 1. Health Endpoint Check
  const healthRes = await fetch(`${API_BASE}/health`);
  const healthData = await healthRes.json();
  console.log(`[PASS] GET /health -> status: ${healthData.status}`);

  // 2. Seeded Resident Login Check
  const loginRes = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: 'ananya@example.com',
      password: 'password123',
    }),
  });
  const loginData = await loginRes.json();
  if (!loginData.token) {
    throw new Error('Resident login failed to return JWT');
  }
  console.log(`[PASS] POST /auth/login -> role: ${loginData.user.role}`);

  // 3. RBAC Enforcement Check (Resident blocked from Admin stats)
  const rbacRes = await fetch(`${API_BASE}/admin/stats`, {
    headers: { Authorization: `Bearer ${loginData.token}` },
  });
  if (rbacRes.status === 403) {
    console.log('[PASS] GET /admin/stats as Resident -> blocked with 403 Forbidden');
  } else {
    throw new Error(`Expected 403 Forbidden, got ${rbacRes.status}`);
  }

  console.log('\nAll API and RBAC verification checks passed!');
}

runVerification().catch((err) => {
  console.error('[FAIL]', err.message);
  process.exit(1);
});

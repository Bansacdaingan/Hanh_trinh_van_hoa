# Security Specification: Sắc Màu Đại Ngàn Analytics & Admin Portal

## 1. Data Invariants
1. **Zero Public Read Exposure**: Public website visitors (`request.auth == null`) and non-admin signed-in users can NEVER `get` or `list` any document in `analytics_daily`, `analytics_weekly`, `analytics_monthly`, or `analytics_totals`.
2. **Strict Incremental Counter Bounds**: Public visitors can only initialize a period bucket (`pageViews == 1`, `estimatedUsers in [0, 1]`) or increment an existing counter by at most `+1` (`incoming.pageViews == existing.pageViews + 1` and `0 <= incoming.estimatedUsers - existing.estimatedUsers <= 1`). Arbitrary overwrites, decrements, or resets by non-admins are rejected.
3. **Immutable Partition Keys**: `dateKey`, `weekKey`, `monthKey`, and `scope` must match the document ID pattern and cannot be altered after creation.
4. **Temporal Integrity**: Every write must set `updatedAt == request.time`.
5. **Admin RBAC Without Client Secrets**: Admin reads and settings mutations require `request.auth != null`, `request.auth.token.email_verified == true`, and either verified bootstrapped admin email or presence in `/admins/{uid}`. No admin passwords or secrets exist in client JS/TS code.

## 2. Adversarial Payloads ("Dirty Dozen") Expected to Return PERMISSION_DENIED
1. **Unauthenticated Read of Totals**: `get(/analytics_totals/global)` with `auth = null` -> DENIED.
2. **Unauthenticated List of Daily Buckets**: `list(/analytics_daily)` with `auth = null` -> DENIED.
3. **Unverified Email Admin Spoof**: `get(/analytics_totals/global)` with `email = adminEmail, email_verified = false` -> DENIED.
4. **Non-Admin Signed-In User Read**: `get(/analytics_monthly/2026-12)` with random verified Gmail -> DENIED.
5. **Shadow Field Injection**: `create(/analytics_daily/2026-12-18)` with extra `{ isAdmin: true }` -> DENIED.
6. **Counter Inflation Attack**: `create(/analytics_daily/2026-12-18)` with `{ pageViews: 99999 }` -> DENIED.
7. **Counter Reset / Decrement Attack**: `update(/analytics_totals/global)` setting `pageViews: 0` -> DENIED.
8. **Path ID Poisoning**: `create(/analytics_daily/not-a-valid-date-id-12345)` -> DENIED.
9. **Client Timestamp Forgery**: `create(/analytics_daily/2026-12-18)` with `updatedAt: new Date(0)` instead of `serverTimestamp()` -> DENIED.
10. **Immutable Key Tampering**: `update(/analytics_daily/2026-12-18)` changing `weekKey` -> DENIED.
11. **Non-Admin GA4 Settings Tampering**: `create(/analytics_settings/ga4)` with `ga4MeasurementId: "G-FAKE1234"` by non-admin -> DENIED.
12. **Self-Assigned Admin Escalation**: `create(/admins/{uid})` with `{ role: "admin" }` by any user -> DENIED.

# Security Specification & Red-Team Audit Plan

## 1. Data Invariants
1. Every document under `/users/{userId}/private/{docId}` (`docId == 'profile'`) belongs strictly to the verified Firebase Auth user whose `request.auth.uid == userId`.
2. Every document under `/users/{userId}/preferences/{prefId}` (`prefId == 'display'`) belongs strictly to the verified Firebase Auth user whose `request.auth.uid == userId`.
3. `uid` and `createdAt` are immutable after document creation.
4. `createdAt` on create and `updatedAt` on create/update must equal `request.time`.
5. No unverified accounts (`email_verified != true`), no cross-user reads/writes, no shadow fields (`hasOnly`), and no blanket collection `list` access.

## 2. Adversarial "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. Unauthenticated read/write to `/users/u1/private/profile`.
2. Unverified email user (`email_verified: false`) attempting create/update on `/users/u1/preferences/display`.
3. Cross-user read (`u2` reading `/users/u1/private/profile`).
4. Cross-user write (`u2` updating `/users/u1/preferences/display` with `uid: "u2"`).
5. Identity spoofing (`u1` creating `/users/u1/preferences/display` with `uid: "u2"`).
6. Shadow field injection on create (`{ ..., "isAdmin": true }`).
7. Shadow field injection on update (`affectedKeys` includes `"role"`).
8. Immutable `uid` or `createdAt` tampering during update.
9. Client-forged timestamp (`updatedAt` != `request.time`).
10. Invalid enum value (`themeMode: "rainbow"` or `fontSize: "huge"`).
11. Oversized string / resource poisoning (`displayName` > 120 chars, or `docId` > 128 chars or invalid chars).
12. Collection `list` query scraping on `/users/{userId}/private` or `/users/{userId}/preferences`.

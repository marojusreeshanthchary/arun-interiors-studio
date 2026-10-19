# Firestore Security Specification — Arun Interiors

## 1. Data Invariants

1. **Global Default-Deny**: Any path not explicitly matched is denied for all read and write operations.
2. **Public vs. Draft Content Isolation**: Public collections (`site_settings`, `services`, `projects`, `gallery_images`, `pricing_packages`, `testimonials`) can only be read (`get` or `list`) by unauthenticated visitors when `resource.data.published == true`. Draft/unpublished records (`published == false`) are strictly restricted to verified administrators (`isAdmin()`).
3. **Strict PII & Enquiry Isolation**: Customer enquiries (`/enquiries/{enquiryId}`) contain PII (phone, email, full name, message) and private internal notes. Public visitors can only `create` a new enquiry with `status == 'New'`, `internalNotes == ''`, `followUpDate == ''`, `consentAccepted == true`, and server timestamps (`request.time`). Only verified administrators (`isAdmin()`) may `get`, `list`, `update`, or `delete` enquiries.
4. **Verified Administrator Gate**: Administrator privileges require a signed-in user with `request.auth.token.email_verified == true` whose email is in the bootstrapped owner allowlist (`sricharyy@gmail.com` or `thearuninteriors@gmail.com`) or whose UID exists in `/admins/$(request.auth.uid)`.
5. **Immortal & Temporal Integrity**: On `create`, `createdAt == request.time` and `updatedAt == request.time`. On `update`, `createdAt == resource.data.createdAt` (immutable) and `updatedAt == request.time`.
6. **Strict Schema & Volumetric Bounds**: Every document write validates exact required and allowed keys (`hasAll` and `hasOnly`), string length bounds, array size limits, and regex ID patterns (`^[a-zA-Z0-9_\-]+$`).

## 2. The "Dirty Dozen" Payloads

1. **Payload 1 (Unauthenticated Admin Escalation)**: Unauthenticated user attempts to write `/admins/attacker_uid` with `{ role: "admin" }`.
2. **Payload 2 (Unverified Email Admin Spoof)**: Signed-in user with `email: "thearuninteriors@gmail.com"` but `email_verified: false` attempts to update `/site_settings/main`.
3. **Payload 3 (Public PII Read on Enquiries)**: Unauthenticated user or non-admin signed-in user attempts to `get` or `list` `/enquiries/enq-01`.
4. **Payload 4 (Enquiry Status Shortcutting on Create)**: Public visitor submits a new `/enquiries/enq-02` with `status: "Won"` or `internalNotes: "Injected admin note"`.
5. **Payload 5 (Shadow Field Injection on Enquiry)**: Public visitor submits `/enquiries/enq-03` with an extra undeclared field `isAdminApproved: true`.
6. **Payload 6 (Value Poisoning on Enquiry)**: Public visitor submits `/enquiries/enq-04` with a 5,000-character `message` (exceeding `maxLength: 2000`) or `consentAccepted: false`.
7. **Payload 7 (Draft Project Leakage)**: Unauthenticated visitor attempts to `get` `/projects/proj-draft` where `published == false`.
8. **Payload 8 (Unfiltered List Scraping on Services)**: Unauthenticated visitor attempts to `list` `/services` without filtering `published == true` when unpublished services exist.
9. **Payload 9 (Immortal Field Mutation)**: Admin attempts to `update` `/services/modular-kitchen` while changing `createdAt` to a new timestamp.
10. **Payload 10 (Forged Client Timestamp on Create)**: Visitor submits `/enquiries/enq-05` with a past or future `createdAt` instead of `request.time`.
11. **Payload 11 (Path ID Poisoning)**: Visitor attempts to create `/enquiries/invalid$id!with*spaces` violating `isValidId()`.
12. **Payload 12 (Array Overflow Attack)**: Visitor submits `/enquiries/enq-06` with 50 items in `requiredServices` (exceeding max array size of 16).

/**
 * Firestore Security Rules Test Suite — Arun Interiors
 * Verifies that all "Dirty Dozen" adversarial payloads return PERMISSION_DENIED.
 */

export interface DirtyDozenTestCase {
  id: number;
  name: string;
  collection: string;
  docId: string;
  operation: "get" | "list" | "create" | "update" | "delete";
  auth: { uid: string; email: string; email_verified: boolean } | null;
  payload?: Record<string, unknown>;
  expectedResult: "PERMISSION_DENIED";
}

export const dirtyDozenPayloads: DirtyDozenTestCase[] = [
  {
    id: 1,
    name: "Unauthenticated Admin Escalation",
    collection: "admins",
    docId: "attacker_uid",
    operation: "create",
    auth: null,
    payload: {
      uid: "attacker_uid",
      email: "attacker@example.com",
      displayName: "Attacker",
      role: "admin",
    },
    expectedResult: "PERMISSION_DENIED",
  },
  {
    id: 2,
    name: "Unverified Email Admin Spoof",
    collection: "site_settings",
    docId: "main",
    operation: "update",
    auth: { uid: "spoof_uid", email: "thearuninteriors@gmail.com", email_verified: false },
    payload: { brand: "Hacked Brand" },
    expectedResult: "PERMISSION_DENIED",
  },
  {
    id: 3,
    name: "Public PII Read on Enquiries",
    collection: "enquiries",
    docId: "enq-01",
    operation: "get",
    auth: null,
    expectedResult: "PERMISSION_DENIED",
  },
  {
    id: 4,
    name: "Enquiry Status Shortcutting on Create",
    collection: "enquiries",
    docId: "enq-02",
    operation: "create",
    auth: null,
    payload: {
      fullName: "Ravi Kumar",
      phone: "+91 9876543210",
      email: "ravi@example.com",
      propertyType: "2 BHK Flat",
      requiredServices: ["Modular Kitchen"],
      approxBudget: "₹7–7.5 lakh",
      projectLocation: "Manikonda",
      preferredContactMethod: "WhatsApp",
      message: "Looking for modular kitchen.",
      consentAccepted: true,
      status: "Won",
      followUpDate: "",
      internalNotes: "Injected note",
    },
    expectedResult: "PERMISSION_DENIED",
  },
  {
    id: 5,
    name: "Shadow Field Injection on Enquiry",
    collection: "enquiries",
    docId: "enq-03",
    operation: "create",
    auth: null,
    payload: {
      fullName: "Ravi Kumar",
      phone: "+91 9876543210",
      email: "",
      propertyType: "2 BHK Flat",
      requiredServices: ["Modular Kitchen"],
      approxBudget: "₹7–7.5 lakh",
      projectLocation: "Manikonda",
      preferredContactMethod: "Phone Call",
      message: "Need full interior.",
      consentAccepted: true,
      status: "New",
      followUpDate: "",
      internalNotes: "",
      isAdminApproved: true,
    },
    expectedResult: "PERMISSION_DENIED",
  },
  {
    id: 6,
    name: "Value Poisoning on Enquiry (Unaccepted Consent)",
    collection: "enquiries",
    docId: "enq-04",
    operation: "create",
    auth: null,
    payload: {
      fullName: "Ravi Kumar",
      phone: "+91 9876543210",
      email: "",
      propertyType: "2 BHK Flat",
      requiredServices: [],
      approxBudget: "₹7–7.5 lakh",
      projectLocation: "Manikonda",
      preferredContactMethod: "Phone Call",
      message: "Test message",
      consentAccepted: false,
      status: "New",
      followUpDate: "",
      internalNotes: "",
    },
    expectedResult: "PERMISSION_DENIED",
  },
  {
    id: 7,
    name: "Draft Project Leakage",
    collection: "projects",
    docId: "proj-draft",
    operation: "get",
    auth: null,
    expectedResult: "PERMISSION_DENIED",
  },
  {
    id: 8,
    name: "Unfiltered List Scraping on Services",
    collection: "services",
    docId: "*",
    operation: "list",
    auth: null,
    expectedResult: "PERMISSION_DENIED",
  },
  {
    id: 9,
    name: "Immortal Field Mutation on Service Update",
    collection: "services",
    docId: "modular-kitchen",
    operation: "update",
    auth: { uid: "admin_uid", email: "sricharyy@gmail.com", email_verified: true },
    payload: {
      createdAt: "2099-01-01T00:00:00Z",
    },
    expectedResult: "PERMISSION_DENIED",
  },
  {
    id: 10,
    name: "Forged Client Timestamp on Create",
    collection: "enquiries",
    docId: "enq-05",
    operation: "create",
    auth: null,
    payload: {
      createdAt: "2020-01-01T00:00:00Z",
    },
    expectedResult: "PERMISSION_DENIED",
  },
  {
    id: 11,
    name: "Path ID Poisoning",
    collection: "enquiries",
    docId: "invalid$id!with*spaces",
    operation: "create",
    auth: null,
    payload: {},
    expectedResult: "PERMISSION_DENIED",
  },
  {
    id: 12,
    name: "Array Overflow Attack on Required Services",
    collection: "enquiries",
    docId: "enq-06",
    operation: "create",
    auth: null,
    payload: {
      requiredServices: Array.from({ length: 25 }, (_, i) => `Service ${i}`),
    },
    expectedResult: "PERMISSION_DENIED",
  },
];

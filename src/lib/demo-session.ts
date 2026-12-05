import type { Tenant, TenantKind, UserRole } from "@/lib/types";

export const DEMO_WORKSPACE_COOKIE = "medilink_demo_workspace";
export const DEMO_ACCOUNT_COOKIE = "medilink_demo_account";
export const DEMO_SESSION_COOKIE = "medilink_demo_session";

export type DemoWorkspaceId =
  | "kampala-hospital"
  | "mengo-clinic"
  | "mukono-medical-centre"
  | "pearl-dental"
  | "vine-pharmacy"
  | "goodlife-pharmacy";

export type PricingDemoKey =
  | "starter-clinic"
  | "pharmacy-plan"
  | "dentistry-plan"
  | "growing-clinic"
  | "hospital-plan";

export const defaultDemoWorkspaceId: DemoWorkspaceId = "kampala-hospital";

export const demoWorkspaceOptions: {
  id: DemoWorkspaceId;
  name: string;
  kind: TenantKind;
  email: string;
  description: string;
}[] = [
  {
    id: "kampala-hospital",
    name: "Kampala Hospital",
    kind: "hospital",
    email: "admin@kampalahospital.ug",
    description: "Hospital Administrator - Operations & Staff Control",
  },
  {
    id: "mengo-clinic",
    name: "Mengo Clinic",
    kind: "clinic",
    email: "manager@mengoclinic.ug",
    description: "Clinic Manager - Branch & Patient Flow",
  },
  {
    id: "mukono-medical-centre",
    name: "Mukono Medical Centre",
    kind: "clinic",
    email: "admin@mukonomedical.ug",
    description: "Medical Center Admin - Departments & Billing",
  },
  {
    id: "pearl-dental",
    name: "Pearl Dental Care",
    kind: "dentistry",
    email: "admin@pearldental.ug",
    description: "Dental Practice Owner - Chairs, Treatments & Billing",
  },
  {
    id: "vine-pharmacy",
    name: "Vine Pharmacy",
    kind: "pharmacy",
    email: "pharmacy@vinepharmacy.ug",
    description: "Pharmacy Manager - Stock & Dispensing Control",
  },
  {
    id: "goodlife-pharmacy",
    name: "GoodLife Pharmacy",
    kind: "pharmacy",
    email: "manager@goodlifepharmacy.ug",
    description: "Branch Pharmacist - Inventory & Refills",
  },
];

export const demoWorkspaceBranding: Record<
  DemoWorkspaceId,
  {
    name: string;
    initials: string;
    primaryColor: string;
    accentColor: string;
    tagline: string;
  }
> = {
  "kampala-hospital": {
    name: "Kampala Hospital",
    initials: "KH",
    primaryColor: "#6d28d9",
    accentColor: "#0ea5e9",
    tagline: "Daily hospital operations",
  },
  "mengo-clinic": {
    name: "Mengo Clinic",
    initials: "MC",
    primaryColor: "#0f6fdc",
    accentColor: "#14b8a6",
    tagline: "Outpatient clinic operations",
  },
  "mukono-medical-centre": {
    name: "Mukono Medical Centre",
    initials: "MM",
    primaryColor: "#047857",
    accentColor: "#0ea5e9",
    tagline: "Medical centre management",
  },
  "pearl-dental": {
    name: "Pearl Dental Care",
    initials: "PD",
    primaryColor: "#0891b2",
    accentColor: "#14b8a6",
    tagline: "Dental appointments and treatment planning",
  },
  "vine-pharmacy": {
    name: "Vine Pharmacy",
    initials: "VP",
    primaryColor: "#047857",
    accentColor: "#f59e0b",
    tagline: "Pharmacy POS and stock control",
  },
  "goodlife-pharmacy": {
    name: "GoodLife Pharmacy",
    initials: "GP",
    primaryColor: "#0f766e",
    accentColor: "#7c3aed",
    tagline: "Branch pharmacy operations",
  },
};

export const demoWorkspaceAliases: Record<string, DemoWorkspaceId> = {
  "kampala-hospital": "kampala-hospital",
  kampalahospital: "kampala-hospital",
  "kampala-family-clinic": "kampala-hospital",
  "kampala-care-hospital": "kampala-hospital",
  "kampala-care": "kampala-hospital",
  kampalacare: "kampala-hospital",
  kampalaclinic: "kampala-hospital",
  kampala: "kampala-hospital",
  "mengo-clinic": "mengo-clinic",
  mengoclinic: "mengo-clinic",
  mengo: "mengo-clinic",
  "jinja-children-hospital": "mengo-clinic",
  "jinja-children": "mengo-clinic",
  citycare: "mengo-clinic",
  "mukono-medical-centre": "mukono-medical-centre",
  "mukono-medical-center": "mukono-medical-centre",
  mukonomedical: "mukono-medical-centre",
  mukono: "mukono-medical-centre",
  "pearl-dental": "pearl-dental",
  pearldental: "pearl-dental",
  "pearl-dental-care": "pearl-dental",
  "dental-clinic": "pearl-dental",
  dental: "pearl-dental",
  dentistry: "pearl-dental",
  "vine-pharmacy": "vine-pharmacy",
  vinepharmacy: "vine-pharmacy",
  "acacia-care-pharmacy": "vine-pharmacy",
  acaciacare: "vine-pharmacy",
  "goodlife-pharmacy": "goodlife-pharmacy",
  goodlifepharmacy: "goodlife-pharmacy",
  mediplus: "goodlife-pharmacy",
};

export const demoTenantProfiles: Record<
  string,
  {
    workspaceId: DemoWorkspaceId;
    tenant: Partial<
      Pick<Tenant, "name" | "slug" | "legal_name" | "email" | "subdomain" | "tenant_kind">
    >;
  }
> = {
  "kampala-hospital": {
    workspaceId: "kampala-hospital",
    tenant: {
      name: "Kampala Hospital",
      slug: "kampala-hospital",
      legal_name: "Kampala Hospital Ltd",
      email: "admin@kampalahospital.ug",
      subdomain: "kampala-hospital",
      tenant_kind: "hospital",
    },
  },
  kampalahospital: {
    workspaceId: "kampala-hospital",
    tenant: {
      name: "Kampala Hospital",
      slug: "kampala-hospital",
      legal_name: "Kampala Hospital Ltd",
      email: "admin@kampalahospital.ug",
      subdomain: "kampala-hospital",
      tenant_kind: "hospital",
    },
  },
  "kampala-care-hospital": {
    workspaceId: "kampala-hospital",
    tenant: {
      name: "Kampala Hospital",
      slug: "kampala-hospital",
      legal_name: "Kampala Hospital Ltd",
      email: "admin@kampalahospital.ug",
      subdomain: "kampala-hospital",
      tenant_kind: "hospital",
    },
  },
  kampalaclinic: {
    workspaceId: "kampala-hospital",
    tenant: {
      name: "Kampala Hospital",
      slug: "kampala-hospital",
      legal_name: "Kampala Hospital Ltd",
      email: "admin@kampalahospital.ug",
      subdomain: "kampala-hospital",
      tenant_kind: "hospital",
    },
  },
  "mengo-clinic": {
    workspaceId: "mengo-clinic",
    tenant: {
      name: "Mengo Clinic",
      slug: "mengo-clinic",
      legal_name: "Mengo Clinic Ltd",
      email: "manager@mengoclinic.ug",
      subdomain: "mengo-clinic",
      tenant_kind: "clinic",
    },
  },
  mengoclinic: {
    workspaceId: "mengo-clinic",
    tenant: {
      name: "Mengo Clinic",
      slug: "mengo-clinic",
      legal_name: "Mengo Clinic Ltd",
      email: "manager@mengoclinic.ug",
      subdomain: "mengo-clinic",
      tenant_kind: "clinic",
    },
  },
  citycare: {
    workspaceId: "mengo-clinic",
    tenant: {
      name: "Mengo Clinic",
      slug: "mengo-clinic",
      legal_name: "Mengo Clinic Ltd",
      email: "manager@mengoclinic.ug",
      subdomain: "mengo-clinic",
      tenant_kind: "clinic",
    },
  },
  "mukono-medical-centre": {
    workspaceId: "mukono-medical-centre",
    tenant: {
      name: "Mukono Medical Centre",
      slug: "mukono-medical-centre",
      legal_name: "Mukono Medical Centre Ltd",
      email: "admin@mukonomedical.ug",
      subdomain: "mukono-medical-centre",
      tenant_kind: "clinic",
    },
  },
  "pearl-dental": {
    workspaceId: "pearl-dental",
    tenant: {
      name: "Pearl Dental Care",
      slug: "pearl-dental",
      legal_name: "Pearl Dental Care Ltd",
      email: "admin@pearldental.ug",
      subdomain: "pearl-dental",
      tenant_kind: "dentistry",
    },
  },
  pearldental: {
    workspaceId: "pearl-dental",
    tenant: {
      name: "Pearl Dental Care",
      slug: "pearl-dental",
      legal_name: "Pearl Dental Care Ltd",
      email: "admin@pearldental.ug",
      subdomain: "pearl-dental",
      tenant_kind: "dentistry",
    },
  },
  "vine-pharmacy": {
    workspaceId: "vine-pharmacy",
    tenant: {
      name: "Vine Pharmacy",
      slug: "vine-pharmacy",
      legal_name: "Vine Pharmacy Ltd",
      email: "pharmacy@vinepharmacy.ug",
      subdomain: "vine-pharmacy",
      tenant_kind: "pharmacy",
    },
  },
  "goodlife-pharmacy": {
    workspaceId: "goodlife-pharmacy",
    tenant: {
      name: "GoodLife Pharmacy",
      slug: "goodlife-pharmacy",
      legal_name: "GoodLife Pharmacy Ltd",
      email: "manager@goodlifepharmacy.ug",
      subdomain: "goodlife-pharmacy",
      tenant_kind: "pharmacy",
    },
  },
  mediplus: {
    workspaceId: "goodlife-pharmacy",
    tenant: {
      name: "GoodLife Pharmacy",
      slug: "goodlife-pharmacy",
      legal_name: "GoodLife Pharmacy Ltd",
      email: "manager@goodlifepharmacy.ug",
      subdomain: "goodlife-pharmacy",
      tenant_kind: "pharmacy",
    },
  },
};

export const demoAccountOptions: {
  email: string;
  phone: string;
  password: string;
  fullName: string;
  role: UserRole;
  workspaceId: DemoWorkspaceId;
  description: string;
  isPlatformAdmin?: boolean;
  pricingDemoKey?: PricingDemoKey;
}[] = [
  {
    email: "owner@medilink.africa",
    phone: "+256700000001",
    password: "demo12345",
    fullName: "MediLink Platform Owner",
    role: "owner",
    workspaceId: "kampala-hospital",
    description: "MediLink Platform Owner",
    isPlatformAdmin: true,
  },
  {
    email: "admin@kampalahospital.ug",
    phone: "+256700000101",
    password: "demo12345",
    fullName: "Kato Byaruhanga",
    role: "owner",
    workspaceId: "kampala-hospital",
    description: "Hospital Administrator - Operations & Staff Control",
  },
  {
    email: "manager@mengoclinic.ug",
    phone: "+256700000102",
    password: "demo12345",
    fullName: "Nakato Ssempijja",
    role: "owner",
    workspaceId: "mengo-clinic",
    description: "Clinic Manager - Front Desk & Branch Operations",
  },
  {
    email: "admin@mukonomedical.ug",
    phone: "+256700000103",
    password: "demo12345",
    fullName: "Achan Byaruhanga",
    role: "owner",
    workspaceId: "mukono-medical-centre",
    description: "Medical Center Admin - Departments & Billing",
  },
  {
    email: "admin@pearldental.ug",
    phone: "+256700000104",
    password: "demo12345",
    fullName: "Dr. Miriam Kato",
    role: "owner",
    workspaceId: "pearl-dental",
    description: "Dental Practice Owner - Chairs, Treatments & Billing",
  },
  {
    email: "dentist@pearldental.ug",
    phone: "+256700000105",
    password: "demo12345",
    fullName: "Dr. Isaac Nsubuga",
    role: "pharmacist",
    workspaceId: "pearl-dental",
    description: "Dental Surgeon - Treatment Notes & Appointments",
  },
  {
    email: "reception@pearldental.ug",
    phone: "+256700000106",
    password: "demo12345",
    fullName: "Nadia Namusoke",
    role: "seller",
    workspaceId: "pearl-dental",
    description: "Dental Reception - Bookings & Patient Intake",
  },
  {
    email: "pharmacy@vinepharmacy.ug",
    phone: "+256700000201",
    password: "demo12345",
    fullName: "Turyasingura Nankya",
    role: "owner",
    workspaceId: "vine-pharmacy",
    description: "Pharmacy Manager - Stock & Dispensing Control",
  },
  {
    email: "manager@goodlifepharmacy.ug",
    phone: "+256700000202",
    password: "demo12345",
    fullName: "Okello Mwangi",
    role: "pharmacist",
    workspaceId: "goodlife-pharmacy",
    description: "Branch Pharmacist - Inventory & Refills",
  },
  {
    email: "dr.namusoke@kampalahospital.ug",
    phone: "+256700000107",
    password: "demo12345",
    fullName: "Dr. Sarah Namusoke",
    role: "pharmacist",
    workspaceId: "kampala-hospital",
    description: "Senior Medical Officer - Patient Records",
  },
  {
    email: "reception@mengoclinic.ug",
    phone: "+256700000108",
    password: "demo12345",
    fullName: "Nankya Ssempijja",
    role: "seller",
    workspaceId: "mengo-clinic",
    description: "Front Desk Reception - Appointments & Patient Intake",
  },
  {
    email: "patient@medilinkdemo.ug",
    phone: "+256700000109",
    password: "demo12345",
    fullName: "Brian Kato",
    role: "seller",
    workspaceId: "kampala-hospital",
    description: "Patient Account - Book Appointments",
  },
  {
    email: "starter-demo@medilink.ug",
    phone: "+256700000301",
    password: "demo12345",
    fullName: "Starter Clinic Demo",
    role: "owner",
    workspaceId: "mengo-clinic",
    description: "Starter Clinic plan demo",
    pricingDemoKey: "starter-clinic",
  },
  {
    email: "pharmacy-demo@medilink.ug",
    phone: "+256700000302",
    password: "demo12345",
    fullName: "Pharmacy Plan Demo",
    role: "owner",
    workspaceId: "vine-pharmacy",
    description: "Pharmacy plan demo",
    pricingDemoKey: "pharmacy-plan",
  },
  {
    email: "dentistry-demo@medilink.ug",
    phone: "+256700000303",
    password: "demo12345",
    fullName: "Dentistry Plan Demo",
    role: "owner",
    workspaceId: "pearl-dental",
    description: "Dentistry plan demo",
    pricingDemoKey: "dentistry-plan",
  },
  {
    email: "clinic-demo@medilink.ug",
    phone: "+256700000304",
    password: "demo12345",
    fullName: "Growing Clinic Demo",
    role: "owner",
    workspaceId: "mukono-medical-centre",
    description: "Growing Clinic plan demo",
    pricingDemoKey: "growing-clinic",
  },
  {
    email: "hospital-demo@medilink.ug",
    phone: "+256700000305",
    password: "demo12345",
    fullName: "Hospital Plan Demo",
    role: "owner",
    workspaceId: "kampala-hospital",
    description: "Hospital plan demo",
    pricingDemoKey: "hospital-plan",
  },
];

export function isDemoWorkspaceId(value: string | null | undefined): value is DemoWorkspaceId {
  return demoWorkspaceOptions.some((workspace) => workspace.id === value);
}

export function normalizeDemoWorkspaceId(value: string | null | undefined): DemoWorkspaceId {
  return isDemoWorkspaceId(value) ? value : defaultDemoWorkspaceId;
}

export function normalizeDemoSlug(value: string | null | undefined) {
  return value?.toLowerCase().trim().replace(/_/g, "-") ?? "";
}

export function demoWorkspaceIdForSlug(value: string | null | undefined): DemoWorkspaceId | null {
  return demoWorkspaceAliases[normalizeDemoSlug(value)] ?? null;
}

export function demoTenantProfileForSlug(value: string | null | undefined) {
  return demoTenantProfiles[normalizeDemoSlug(value)] ?? null;
}

export function demoAccountForEmail(value: string | null | undefined) {
  const normalized = safeDecode(value)?.toLowerCase().trim();
  return demoAccountOptions.find((account) => account.email === normalized) ?? null;
}

export function demoAccountForPhone(value: string | null | undefined) {
  const normalized = value?.replace(/\s/g, "");
  return demoAccountOptions.find((account) => account.phone.replace(/\s/g, "") === normalized) ?? null;
}

function safeDecode(value: string | null | undefined) {
  if (!value) return value;

  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

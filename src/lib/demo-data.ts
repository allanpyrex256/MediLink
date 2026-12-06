import type {
  AppUser,
  Appointment,
  Branch,
  ClinicalPrescription,
  DailySale,
  DashboardData,
  Diagnosis,
  Doctor,
  InventoryItem,
  Invoice,
  LabResult,
  Notification,
  Patient,
  Payment,
  PrescriptionOrder,
  RevenuePoint,
  SalesShift,
  ShiftExpense,
  Subscription,
  Tenant,
  VisitRecord,
} from "@/lib/types";
import type { DemoWorkspaceId } from "@/lib/demo-session";
import { defaultDemoWorkspaceId } from "@/lib/demo-session";
import { formatUgandanCurrency } from "@/lib/utils";

export const demoTenant: Tenant = {
  id: "11111111-1111-4111-8111-111111111111",
  tenant_kind: "hospital",
  name: "Kampala Hospital",
  slug: "kampala-hospital",
  legal_name: "Kampala Hospital Ltd",
  region: "Kampala, Uganda",
  address: "Plot 14A, Kololo Hill Drive, Kampala",
  phone: "+256 414 256 800",
  email: "admin@kampalahospital.ug",
  status: "trialing",
  subdomain: "kampala-hospital",
  primary_color: "#6d28d9",
  accent_color: "#0ea5e9",
  theme: "purple",
  brand_tagline: "Daily hospital operations",
  logo_url: null,
  cover_image_url: null,
  profile_image_url: null,
  logo_approved_at: new Date("2026-05-01T08:00:00.000Z").toISOString(),
  storage_usage_mb: 418,
  created_at: new Date("2026-01-12T08:00:00.000Z").toISOString(),
};

export const demoMengoTenant: Tenant = {
  id: "33333333-3333-4333-8333-333333333333",
  tenant_kind: "clinic",
  name: "Mengo Clinic",
  slug: "mengo-clinic",
  legal_name: "Mengo Clinic Ltd",
  region: "Kampala, Uganda",
  address: "Plot 10, Sir Albert Cook Road, Mengo",
  phone: "+256 414 271 902",
  email: "manager@mengoclinic.ug",
  status: "active",
  subdomain: "mengo-clinic",
  primary_color: "#0f6fdc",
  accent_color: "#14b8a6",
  theme: "blue",
  brand_tagline: "Outpatient clinic operations",
  logo_url: null,
  cover_image_url: null,
  profile_image_url: null,
  logo_approved_at: new Date("2026-05-03T08:00:00.000Z").toISOString(),
  storage_usage_mb: 186,
  created_at: new Date("2025-11-10T08:00:00.000Z").toISOString(),
};

export const demoMukonoTenant: Tenant = {
  id: "44444444-4444-4444-8444-444444444444",
  tenant_kind: "clinic",
  name: "Mukono Medical Centre",
  slug: "mukono-medical-centre",
  legal_name: "Mukono Medical Centre Ltd",
  region: "Mukono, Uganda",
  address: "Plot 8, Kayunga Road, Mukono",
  phone: "+256 758 640 220",
  email: "admin@mukonomedical.ug",
  status: "active",
  subdomain: "mukono-medical-centre",
  primary_color: "#047857",
  accent_color: "#0ea5e9",
  theme: "green",
  brand_tagline: "Medical centre management",
  logo_url: null,
  cover_image_url: null,
  profile_image_url: null,
  logo_approved_at: new Date("2026-05-05T08:00:00.000Z").toISOString(),
  storage_usage_mb: 241,
  created_at: new Date("2025-12-04T08:00:00.000Z").toISOString(),
};

export const demoDentalTenant: Tenant = {
  id: "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb",
  tenant_kind: "dentistry",
  name: "Pearl Dental Care",
  slug: "pearl-dental",
  legal_name: "Pearl Dental Care Ltd",
  region: "Kampala, Uganda",
  address: "Plot 18, Acacia Avenue, Kololo",
  phone: "+256 701 445 880",
  email: "admin@pearldental.ug",
  status: "active",
  subdomain: "pearl-dental",
  primary_color: "#0891b2",
  accent_color: "#14b8a6",
  theme: "blue",
  brand_tagline: "Dental appointments and treatment planning",
  logo_url: null,
  cover_image_url: null,
  profile_image_url: null,
  logo_approved_at: new Date("2026-05-10T08:00:00.000Z").toISOString(),
  storage_usage_mb: 164,
  created_at: new Date("2026-02-18T08:00:00.000Z").toISOString(),
};

export const demoPharmacyTenant: Tenant = {
  id: "55555555-5555-4555-8555-555555555555",
  tenant_kind: "pharmacy",
  name: "Vine Pharmacy",
  slug: "vine-pharmacy",
  legal_name: "Vine Pharmacy Ltd",
  region: "Kampala, Uganda",
  address: "Plot 6, Parliamentary Avenue, Kampala",
  phone: "+256 760 112 233",
  email: "pharmacy@vinepharmacy.ug",
  status: "active",
  subdomain: "vine-pharmacy",
  primary_color: "#047857",
  accent_color: "#f59e0b",
  theme: "green",
  brand_tagline: "Pharmacy POS and stock control",
  logo_url: null,
  cover_image_url: null,
  profile_image_url: null,
  logo_approved_at: new Date("2026-05-08T08:00:00.000Z").toISOString(),
  storage_usage_mb: 129,
  created_at: new Date("2026-02-03T08:00:00.000Z").toISOString(),
};

export const demoGoodLifeTenant: Tenant = {
  id: "88888888-8888-4888-8888-888888888888",
  tenant_kind: "pharmacy",
  name: "GoodLife Pharmacy",
  slug: "goodlife-pharmacy",
  legal_name: "GoodLife Pharmacy Ltd",
  region: "Kampala, Uganda",
  address: "Garden City Mall, Yusuf Lule Road, Kampala",
  phone: "+256 752 404 900",
  email: "manager@goodlifepharmacy.ug",
  status: "active",
  subdomain: "goodlife-pharmacy",
  primary_color: "#0f766e",
  accent_color: "#7c3aed",
  theme: "green",
  brand_tagline: "Branch pharmacy operations",
  logo_url: null,
  cover_image_url: null,
  profile_image_url: null,
  logo_approved_at: new Date("2026-05-09T08:00:00.000Z").toISOString(),
  storage_usage_mb: 203,
  created_at: new Date("2026-01-26T08:00:00.000Z").toISOString(),
};

export const demoUser: AppUser = {
  id: "22222222-2222-4222-8222-222222222222",
  tenant_id: demoTenant.id,
  email: "owner@medilink.africa",
  full_name: "MediLink Platform Owner",
  role: "owner",
  phone: "+256 772 256 100",
  avatar_url: null,
  is_platform_admin: true,
  last_seen_at: new Date().toISOString(),
};

export const demoMengoUser: AppUser = {
  id: "66666666-6666-4666-8666-666666666666",
  tenant_id: demoMengoTenant.id,
  email: "manager@mengoclinic.ug",
  full_name: "Nakato Ssempijja",
  role: "owner",
  phone: "+256 701 900 884",
  avatar_url: null,
  is_platform_admin: false,
  last_seen_at: new Date().toISOString(),
};

export const demoMukonoUser: AppUser = {
  id: "99999999-9999-4999-8999-999999999999",
  tenant_id: demoMukonoTenant.id,
  email: "admin@mukonomedical.ug",
  full_name: "Achan Byaruhanga",
  role: "owner",
  phone: "+256 758 640 220",
  avatar_url: null,
  is_platform_admin: false,
  last_seen_at: new Date().toISOString(),
};

export const demoDentalUser: AppUser = {
  id: "cccccccc-cccc-4ccc-8ccc-cccccccccccc",
  tenant_id: demoDentalTenant.id,
  email: "admin@pearldental.ug",
  full_name: "Dr. Miriam Kato",
  role: "owner",
  phone: "+256 701 445 880",
  avatar_url: null,
  is_platform_admin: false,
  last_seen_at: new Date().toISOString(),
};

export const demoPharmacyUser: AppUser = {
  id: "77777777-7777-4777-8777-777777777777",
  tenant_id: demoPharmacyTenant.id,
  email: "pharmacy@vinepharmacy.ug",
  full_name: "Turyasingura Nankya",
  role: "owner",
  phone: "+256 760 112 233",
  avatar_url: null,
  is_platform_admin: false,
  last_seen_at: new Date().toISOString(),
};

export const demoGoodLifeUser: AppUser = {
  id: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
  tenant_id: demoGoodLifeTenant.id,
  email: "manager@goodlifepharmacy.ug",
  full_name: "Okello Mwangi",
  role: "pharmacist",
  phone: "+256 752 404 900",
  avatar_url: null,
  is_platform_admin: false,
  last_seen_at: new Date().toISOString(),
};

export const demoDoctors: Doctor[] = [
  {
    id: "doc-1",
    tenant_id: demoTenant.id,
    user_id: null,
    full_name: "Dr. Sarah Namusoke",
    specialization: "General Medicine",
    license_number: "UMD-10492",
    phone: "+256 701 654 810",
    email: "dr.namusoke@kampalahospital.ug",
    consultation_fee: 65000,
    status: "available",
    room: "Room 3",
  },
  {
    id: "doc-2",
    tenant_id: demoTenant.id,
    user_id: null,
    full_name: "Dr. Mary Nakato",
    specialization: "Pediatrics",
    license_number: "UMD-11984",
    phone: "+256 752 889 401",
    email: "mary.nakato@kampalahospital.ug",
    consultation_fee: 80000,
    status: "busy",
    room: "Room 6",
  },
  {
    id: "doc-3",
    tenant_id: demoTenant.id,
    user_id: null,
    full_name: "Dr. Peter Mwangi",
    specialization: "Cardiology",
    license_number: "KMP-22109",
    phone: "+256 782 550 140",
    email: "peter.mwangi@kampalahospital.ug",
    consultation_fee: 120000,
    status: "available",
    room: "Room 8",
  },
  {
    id: "doc-4",
    tenant_id: demoTenant.id,
    user_id: null,
    full_name: "Dr. Grace Achan",
    specialization: "Obstetrics",
    license_number: "UMD-99304",
    phone: "+256 775 238 444",
    email: "grace.achan@kampalahospital.ug",
    consultation_fee: 95000,
    status: "offline",
    room: "Room 11",
  },
];

export const demoPatients: Patient[] = [
  {
    id: "pat-1",
    tenant_id: demoTenant.id,
    user_id: null,
    full_name: "Brian Kato",
    date_of_birth: "1987-05-11",
    sex: "male",
    phone: "+256 703 222 118",
    email: "brian.kato@medilinkdemo.ug",
    national_id: "CM87000123Q",
    medical_history: ["Hypertension monitoring", "Annual wellness review"],
    allergies: ["Penicillin"],
    emergency_contact: { name: "Nakato Kato", phone: "+256 772 000 120" },
    created_at: new Date("2026-03-01T09:00:00.000Z").toISOString(),
  },
  {
    id: "pat-2",
    tenant_id: demoTenant.id,
    user_id: null,
    full_name: "Mary Nakato",
    date_of_birth: "1994-10-21",
    sex: "female",
    phone: "+256 786 450 441",
    email: "mary.nakato@medilinkdemo.ug",
    national_id: "CM94000391P",
    medical_history: ["Recent malaria treatment", "Follow-up lab review"],
    allergies: [],
    emergency_contact: { name: "Ssempijja Nakato", phone: "+256 700 761 109" },
    created_at: new Date("2026-02-18T09:00:00.000Z").toISOString(),
  },
  {
    id: "pat-3",
    tenant_id: demoTenant.id,
    user_id: null,
    full_name: "Okello Nankya",
    date_of_birth: "2018-07-02",
    sex: "male",
    phone: "+256 755 912 676",
    email: null,
    national_id: null,
    medical_history: ["Pediatric immunization"],
    allergies: ["Peanuts"],
    emergency_contact: { name: "Achan Okello", phone: "+256 759 100 221" },
    created_at: new Date("2026-04-04T09:00:00.000Z").toISOString(),
  },
];

const now = new Date();
const today = now.toISOString().slice(0, 10);

export const demoAppointments: Appointment[] = [
  {
    id: "apt-1",
    tenant_id: demoTenant.id,
    doctor_id: "doc-1",
    patient_id: "pat-1",
    scheduled_at: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 10, 30).toISOString(),
    duration_minutes: 30,
    status: "confirmed",
    reason: "Blood pressure review",
    notes: "Review recent readings and medication adherence.",
    fee: 65000,
    payment_status: "paid",
    created_at: new Date("2026-05-10T08:00:00.000Z").toISOString(),
  },
  {
    id: "apt-2",
    tenant_id: demoTenant.id,
    doctor_id: "doc-2",
    patient_id: "pat-3",
    scheduled_at: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0).toISOString(),
    duration_minutes: 30,
    status: "pending",
    reason: "Malaria follow-up",
    notes: "Review fever history and rapid test result.",
    fee: 80000,
    payment_status: "pending",
    created_at: new Date("2026-05-11T08:00:00.000Z").toISOString(),
  },
  {
    id: "apt-3",
    tenant_id: demoTenant.id,
    doctor_id: "doc-3",
    patient_id: "pat-2",
    scheduled_at: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 9, 0).toISOString(),
    duration_minutes: 45,
    status: "confirmed",
    reason: "Pediatric checkup",
    notes: "Growth review and immunization schedule.",
    fee: 120000,
    payment_status: "processing",
    created_at: new Date("2026-05-12T08:00:00.000Z").toISOString(),
  },
];

export const demoPayments: Payment[] = [
  {
    id: "pay-1",
    tenant_id: demoTenant.id,
    appointment_id: "apt-1",
    patient_id: "pat-1",
    provider: "mtn_momo",
    provider_reference: "MLK-MTN-104883",
    amount: 65000,
    currency: "UGX",
    status: "paid",
    phone: "+256703222118",
    metadata: { channel: "collections" },
    created_at: new Date("2026-05-10T08:04:00.000Z").toISOString(),
  },
  {
    id: "pay-2",
    tenant_id: demoTenant.id,
    appointment_id: "apt-3",
    patient_id: "pat-2",
    provider: "airtel_money",
    provider_reference: "MLK-AIR-552110",
    amount: 120000,
    currency: "UGX",
    status: "processing",
    phone: "+256786450441",
    metadata: { network: "airtel", charge_id: "chg_demo" },
    created_at: new Date("2026-05-12T08:20:00.000Z").toISOString(),
  },
];

export const demoDailySales: DailySale[] = [
  {
    id: "sale-1",
    tenant_id: demoTenant.id,
    shift_id: "shift-1",
    inventory_item_id: null,
    sale_date: new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString().slice(0, 10),
    item_name: "Consultation fee",
    category: "consultation",
    quantity: 1,
    unit_price: 65000,
    unit_cost: 0,
    total_amount: 65000,
    profit_amount: 65000,
    payment_method: "mtn_momo",
    customer_name: "Brian Kato",
    stock_remaining_after: null,
    status: "sold",
    sold_by: demoUser.id,
    notes: "General medicine review",
    created_at: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 9, 35).toISOString(),
  },
  {
    id: "sale-2",
    tenant_id: demoTenant.id,
    shift_id: "shift-1",
    inventory_item_id: null,
    sale_date: new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString().slice(0, 10),
    item_name: "Malaria rapid test",
    category: "lab_test",
    quantity: 2,
    unit_price: 15000,
    unit_cost: 5000,
    total_amount: 30000,
    profit_amount: 20000,
    payment_method: "cash",
    customer_name: "Walk-in customer",
    stock_remaining_after: null,
    status: "sold",
    sold_by: demoUser.id,
    notes: "Walk-in lab desk",
    created_at: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 11, 10).toISOString(),
  },
  {
    id: "sale-3",
    tenant_id: demoTenant.id,
    shift_id: "shift-closed-1",
    inventory_item_id: "kampala-inv-2",
    sale_date: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1).toISOString().slice(0, 10),
    item_name: "Paracetamol 500mg tablets",
    category: "tablet",
    quantity: 12,
    unit_price: 500,
    unit_cost: 240,
    total_amount: 6000,
    profit_amount: 3120,
    payment_method: "cash",
    customer_name: null,
    stock_remaining_after: 338,
    status: "sold",
    sold_by: demoUser.id,
    notes: "Previous day outpatient sale",
    created_at: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1, 15, 30).toISOString(),
  },
];

export const demoSalesShifts: SalesShift[] = [
  {
    id: "shift-1",
    tenant_id: demoTenant.id,
    shift_code: `SHIFT-${new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString().slice(0, 10).replaceAll("-", "")}-001`,
    shift_date: today,
    shift_type: "day",
    seller_id: demoUser.id,
    seller_name: demoUser.full_name,
    branch_name: "Main branch",
    opening_cash_balance: 150000,
    closing_cash_balance: null,
    expenses_total: 0,
    expected_cash: null,
    cash_difference: null,
    device_name: "Front desk laptop",
    notes: "Morning shift",
    closing_notes: null,
    status: "open",
    opened_at: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 8, 0).toISOString(),
    closed_at: null,
    created_at: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 8, 0).toISOString(),
  },
];

export const demoShiftExpenses: ShiftExpense[] = [];

export const demoNotifications: Notification[] = [
  {
    id: "not-1",
    tenant_id: demoTenant.id,
    user_id: null,
    patient_id: "pat-1",
    appointment_id: "apt-1",
    channel: "whatsapp",
    destination: "+256703222118",
    subject: "Appointment confirmed",
    body: "Your appointment with Dr. Sarah Namusoke is confirmed for today at 10:30.",
    status: "sent",
    created_at: new Date("2026-05-10T08:05:00.000Z").toISOString(),
  },
  {
    id: "not-2",
    tenant_id: demoTenant.id,
    user_id: null,
    patient_id: "pat-3",
    appointment_id: "apt-2",
    channel: "email",
    destination: "reception@kampalahospital.ug",
    subject: "Pending payment reminder",
    body: "Okello Nankya has a pending MTN MoMo appointment payment.",
    status: "queued",
    created_at: new Date("2026-05-12T11:30:00.000Z").toISOString(),
  },
  {
    id: "not-3",
    tenant_id: demoTenant.id,
    user_id: null,
    patient_id: "pat-2",
    appointment_id: "apt-3",
    channel: "sms",
    destination: "+256786450441",
    subject: "Visit reminder",
    body: "Mary Nakato has an appointment reminder queued by SMS.",
    status: "queued",
    created_at: new Date("2026-05-14T16:30:00.000Z").toISOString(),
  },
];

export const demoSubscriptions: Subscription[] = [
  {
    id: "sub-1",
    tenant_id: demoTenant.id,
    plan: "growth",
    status: "trialing",
    amount: 290000,
    currency: "UGX",
    current_period_end: new Date("2026-06-14T00:00:00.000Z").toISOString(),
  },
];

export const demoRevenue: RevenuePoint[] = [
  { month: "Jan", revenue: 3200000, appointments: 64 },
  { month: "Feb", revenue: 4100000, appointments: 79 },
  { month: "Mar", revenue: 4700000, appointments: 86 },
  { month: "Apr", revenue: 5250000, appointments: 93 },
  { month: "May", revenue: 6120000, appointments: 108 },
  { month: "Jun", revenue: 7040000, appointments: 124 },
];

export const demoDiagnoses: Diagnosis[] = [
  {
    id: "dx-1",
    tenant_id: demoTenant.id,
    patient_id: "pat-1",
    label: "Essential hypertension",
    status: "active",
    diagnosed_at: new Date("2026-02-02T09:20:00.000Z").toISOString(),
    notes: "Stable on medication, monitor monthly readings.",
  },
  {
    id: "dx-2",
    tenant_id: demoTenant.id,
    patient_id: "pat-2",
    label: "Intermittent asthma",
    status: "active",
    diagnosed_at: new Date("2026-03-15T10:00:00.000Z").toISOString(),
    notes: "Carry reliever inhaler and review triggers.",
  },
  {
    id: "dx-3",
    tenant_id: demoTenant.id,
    patient_id: "pat-3",
    label: "Routine pediatric immunization",
    status: "resolved",
    diagnosed_at: new Date("2026-04-08T12:30:00.000Z").toISOString(),
    notes: "Next review due in six months.",
  },
];

export const demoClinicalPrescriptions: ClinicalPrescription[] = [
  {
    id: "clin-rx-1",
    tenant_id: demoTenant.id,
    patient_id: "pat-1",
    medication: "Amlodipine 5mg",
    dosage: "One tablet daily for 30 days",
    status: "active",
    prescribed_by: "Dr. Sarah Namusoke",
    prescribed_at: new Date("2026-05-10T10:45:00.000Z").toISOString(),
  },
  {
    id: "clin-rx-2",
    tenant_id: demoTenant.id,
    patient_id: "pat-2",
    medication: "Artemether/Lumefantrine 20/120mg",
    dosage: "Four tablets twice daily for 3 days",
    status: "active",
    prescribed_by: "Dr. Peter Mwangi",
    prescribed_at: new Date("2026-05-12T09:40:00.000Z").toISOString(),
  },
  {
    id: "clin-rx-3",
    tenant_id: demoTenant.id,
    patient_id: "pat-3",
    medication: "Paracetamol suspension",
    dosage: "5ml every 8 hours for fever",
    status: "completed",
    prescribed_by: "Dr. Mary Nakato",
    prescribed_at: new Date("2026-05-11T12:10:00.000Z").toISOString(),
  },
];

export const demoLabResults: LabResult[] = [
  {
    id: "lab-1",
    tenant_id: demoTenant.id,
    patient_id: "pat-1",
    test_name: "Full blood count",
    requested_by: "Dr. Sarah Namusoke",
    status: "completed",
    result_summary: "Normal white cell count, mild anemia noted.",
    report_url: null,
    requested_at: new Date("2026-05-10T11:00:00.000Z").toISOString(),
    completed_at: new Date("2026-05-10T14:10:00.000Z").toISOString(),
  },
  {
    id: "lab-2",
    tenant_id: demoTenant.id,
    patient_id: "pat-2",
    test_name: "Malaria rapid test",
    requested_by: "Dr. Peter Mwangi",
    status: "processing",
    result_summary: null,
    report_url: null,
    requested_at: new Date("2026-05-12T09:55:00.000Z").toISOString(),
    completed_at: null,
  },
  {
    id: "lab-3",
    tenant_id: demoTenant.id,
    patient_id: "pat-3",
    test_name: "Pediatric growth panel",
    requested_by: "Dr. Mary Nakato",
    status: "requested",
    result_summary: null,
    report_url: null,
    requested_at: new Date("2026-05-15T08:30:00.000Z").toISOString(),
    completed_at: null,
  },
];

export const demoVisitRecords: VisitRecord[] = [
  {
    id: "visit-1",
    tenant_id: demoTenant.id,
    patient_id: "pat-1",
    doctor_name: "Dr. Sarah Namusoke",
    visit_type: "Follow-up",
    notes: "Blood pressure improving. Continue medicine and reduce salt intake.",
    visited_at: new Date("2026-05-10T10:30:00.000Z").toISOString(),
  },
  {
    id: "visit-2",
    tenant_id: demoTenant.id,
    patient_id: "pat-2",
    doctor_name: "Dr. Peter Mwangi",
    visit_type: "Malaria follow-up",
    notes: "Reviewed fever pattern and requested malaria rapid test.",
    visited_at: new Date("2026-05-12T09:00:00.000Z").toISOString(),
  },
  {
    id: "visit-3",
    tenant_id: demoTenant.id,
    patient_id: "pat-3",
    doctor_name: "Dr. Mary Nakato",
    visit_type: "Pediatric review",
    notes: "Immunization review completed, caregiver counselled.",
    visited_at: new Date("2026-05-11T12:00:00.000Z").toISOString(),
  },
];

export const demoInvoices: Invoice[] = [
  {
    id: "inv-clinic-1",
    tenant_id: demoTenant.id,
    patient_id: "pat-1",
    invoice_number: "MLK-INV-1001",
    customer_name: "Brian Kato",
    amount: 65000,
    paid_amount: 65000,
    status: "paid",
    payer_type: "mobile_money",
    due_at: new Date("2026-05-10T18:00:00.000Z").toISOString(),
    created_at: new Date("2026-05-10T10:30:00.000Z").toISOString(),
  },
  {
    id: "inv-clinic-2",
    tenant_id: demoTenant.id,
    patient_id: "pat-2",
    invoice_number: "MLK-INV-1002",
    customer_name: "Mary Nakato",
    amount: 120000,
    paid_amount: 40000,
    status: "issued",
    payer_type: "insurance",
    due_at: new Date("2026-05-20T18:00:00.000Z").toISOString(),
    created_at: new Date("2026-05-12T09:00:00.000Z").toISOString(),
  },
  {
    id: "inv-clinic-3",
    tenant_id: demoTenant.id,
    patient_id: "pat-3",
    invoice_number: "MLK-INV-1003",
    customer_name: "Okello Nankya",
    amount: 80000,
    paid_amount: 0,
    status: "overdue",
    payer_type: "cash",
    due_at: new Date("2026-05-12T18:00:00.000Z").toISOString(),
    created_at: new Date("2026-05-11T12:00:00.000Z").toISOString(),
  },
];

export const demoBranches: Branch[] = [
  {
    id: "branch-1",
    tenant_id: demoTenant.id,
    name: "Kampala Hospital Main Wing",
    region: "Kampala",
    manager: "Dr. Sarah Namusoke",
    patients_today: 38,
    revenue_month: 6120000,
    staff_online: 14,
    status: "active",
  },
  {
    id: "branch-2",
    tenant_id: demoTenant.id,
    name: "Outpatient Department",
    region: "Kampala",
    manager: "Dr. Grace Achan",
    patients_today: 19,
    revenue_month: 2840000,
    staff_online: 7,
    status: "active",
  },
  {
    id: "branch-3",
    tenant_id: demoTenant.id,
    name: "Pediatric Ward",
    region: "Central Uganda",
    manager: "Dr. Peter Mwangi",
    patients_today: 11,
    revenue_month: 1290000,
    staff_online: 3,
    status: "attention",
  },
];

export const demoPharmacyInventory: InventoryItem[] = [
  {
    id: "inv-1",
    tenant_id: demoPharmacyTenant.id,
    name: "Amoxicillin 500mg capsules",
    sku: "VNP-AMOX-500",
    category: "Antibiotics",
    stock_on_hand: 42,
    reorder_level: 60,
    unit_price: 12000,
    unit_cost: 7600,
    expiry_date: "2026-09-30",
    status: "low_stock",
  },
  {
    id: "inv-2",
    tenant_id: demoPharmacyTenant.id,
    name: "Paracetamol 500mg tablets",
    sku: "VNP-PARA-500",
    category: "Pain relief",
    stock_on_hand: 360,
    reorder_level: 120,
    unit_price: 4500,
    unit_cost: 2200,
    expiry_date: "2027-01-12",
    status: "in_stock",
  },
  {
    id: "inv-3",
    tenant_id: demoPharmacyTenant.id,
    name: "ORS sachets",
    sku: "VNP-ORS-20",
    category: "Hydration",
    stock_on_hand: 18,
    reorder_level: 50,
    unit_price: 2500,
    unit_cost: 1300,
    expiry_date: "2026-06-18",
    status: "expiring",
  },
  {
    id: "inv-4",
    tenant_id: demoPharmacyTenant.id,
    name: "Salbutamol inhaler",
    sku: "VNP-SALB-INH",
    category: "Respiratory",
    stock_on_hand: 0,
    reorder_level: 20,
    unit_price: 32000,
    unit_cost: 21000,
    expiry_date: "2027-03-01",
    status: "out_of_stock",
  },
];

export const demoPharmacyPatients: Patient[] = [
  {
    id: "rx-pat-1",
    tenant_id: demoPharmacyTenant.id,
    user_id: null,
    full_name: "Turyasingura Byaruhanga",
    date_of_birth: "1988-08-18",
    sex: "female",
    phone: "+256 706 432 190",
    email: "turyasingura.byaruhanga@medilinkdemo.ug",
    national_id: null,
    medical_history: ["Repeat hypertension refill"],
    allergies: ["Sulfa"],
    emergency_contact: null,
    created_at: new Date("2026-05-12T08:00:00.000Z").toISOString(),
  },
  {
    id: "rx-pat-2",
    tenant_id: demoPharmacyTenant.id,
    user_id: null,
    full_name: "Ssempijja Okello",
    date_of_birth: "1977-12-04",
    sex: "male",
    phone: "+256 778 201 044",
    email: "ssempijja.okello@medilinkdemo.ug",
    national_id: null,
    medical_history: ["Asthma medicine pickup"],
    allergies: [],
    emergency_contact: null,
    created_at: new Date("2026-05-13T08:00:00.000Z").toISOString(),
  },
];

export const demoPharmacyPrescriptions: PrescriptionOrder[] = [
  {
    id: "rx-1",
    tenant_id: demoPharmacyTenant.id,
    patient_name: "Turyasingura Byaruhanga",
    customer_phone: "+256 706 432 190",
    prescriber: "Dr. Sarah Namusoke",
    medicine: "Amlodipine 5mg tablets",
    quantity: 30,
    status: "ready",
    total_amount: 42000,
    fulfillment_due: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 15, 30).toISOString(),
    fulfillment_method: "pickup",
    delivery_address: null,
    payment_method: "mtn_momo",
    customer_notes: "Monthly refill. Customer asked for blister pack if available.",
    ready_notification_sent_at: new Date("2026-05-14T09:00:00.000Z").toISOString(),
    created_at: new Date("2026-05-14T08:15:00.000Z").toISOString(),
  },
  {
    id: "rx-2",
    tenant_id: demoPharmacyTenant.id,
    patient_name: "Ssempijja Okello",
    customer_phone: "+256 778 201 044",
    prescriber: "Mengo Clinic",
    medicine: "Salbutamol inhaler",
    quantity: 1,
    status: "dispensing",
    total_amount: 32000,
    fulfillment_due: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 17, 0).toISOString(),
    fulfillment_method: "delivery",
    delivery_address: "Plot 12 Luwum Street, near the blue gate, Kampala",
    payment_method: "airtel_money",
    customer_notes: "Call before dispatch. Patient prefers evening delivery.",
    ready_notification_sent_at: null,
    created_at: new Date("2026-05-14T09:20:00.000Z").toISOString(),
  },
  {
    id: "rx-3",
    tenant_id: demoPharmacyTenant.id,
    patient_name: "Namusoke Achan",
    customer_phone: "+256 701 552 901",
    prescriber: "Walk-in OTC",
    medicine: "Paracetamol 500mg tablets",
    quantity: 20,
    status: "collected",
    total_amount: 9000,
    fulfillment_due: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1, 13, 45).toISOString(),
    fulfillment_method: "pickup",
    delivery_address: null,
    payment_method: "cash",
    customer_notes: null,
    ready_notification_sent_at: new Date("2026-05-13T12:30:00.000Z").toISOString(),
    created_at: new Date("2026-05-13T11:20:00.000Z").toISOString(),
  },
];

export const demoPharmacyPayments: Payment[] = [
  {
    id: "rx-pay-1",
    tenant_id: demoPharmacyTenant.id,
    appointment_id: "rx-order-1",
    patient_id: "rx-pat-1",
    provider: "mtn_momo",
    provider_reference: "MLK-RX-MTN-220418",
    amount: 42000,
    currency: "UGX",
    status: "paid",
    phone: "+256706432190",
    metadata: { channel: "dispensary" },
    created_at: new Date("2026-05-14T08:22:00.000Z").toISOString(),
  },
  {
    id: "rx-pay-2",
    tenant_id: demoPharmacyTenant.id,
    appointment_id: "rx-order-2",
    patient_id: "rx-pat-2",
    provider: "airtel_money",
    provider_reference: "MLK-RX-AIR-442011",
    amount: 32000,
    currency: "UGX",
    status: "processing",
    phone: "+256778201044",
    metadata: { channel: "dispensary" },
    created_at: new Date("2026-05-14T09:28:00.000Z").toISOString(),
  },
];

export const demoPharmacyDailySales: DailySale[] = [
  {
    id: "rx-sale-1",
    tenant_id: demoPharmacyTenant.id,
    shift_id: "rx-shift-1",
    inventory_item_id: "inv-1",
    sale_date: new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString().slice(0, 10),
    item_name: "Amlodipine 5mg tablets",
    category: "tablet",
    quantity: 30,
    unit_price: 1400,
    unit_cost: 850,
    total_amount: 42000,
    profit_amount: 16500,
    payment_method: "mtn_momo",
    customer_name: "Turyasingura Byaruhanga",
    stock_remaining_after: 12,
    status: "sold",
    sold_by: demoPharmacyUser.id,
    notes: "Prescription refill",
    created_at: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 8, 24).toISOString(),
  },
  {
    id: "rx-sale-2",
    tenant_id: demoPharmacyTenant.id,
    shift_id: "rx-shift-1",
    inventory_item_id: "inv-3",
    sale_date: new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString().slice(0, 10),
    item_name: "ORS sachets",
    category: "medicine",
    quantity: 6,
    unit_price: 2500,
    unit_cost: 1300,
    total_amount: 15000,
    profit_amount: 7200,
    payment_method: "cash",
    customer_name: null,
    stock_remaining_after: 12,
    status: "sold",
    sold_by: demoPharmacyUser.id,
    notes: "Counter sale",
    created_at: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 10, 18).toISOString(),
  },
  {
    id: "rx-sale-3",
    tenant_id: demoPharmacyTenant.id,
    shift_id: "rx-shift-closed-1",
    inventory_item_id: "inv-2",
    sale_date: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1).toISOString().slice(0, 10),
    item_name: "Paracetamol 500mg tablets",
    category: "tablet",
    quantity: 20,
    unit_price: 450,
    unit_cost: 220,
    total_amount: 9000,
    profit_amount: 4600,
    payment_method: "cash",
    customer_name: "Namusoke Achan",
    stock_remaining_after: 340,
    status: "sold",
    sold_by: demoPharmacyUser.id,
    notes: "Previous day pickup",
    created_at: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1, 12, 45).toISOString(),
  },
];

export const demoPharmacySalesShifts: SalesShift[] = [
  {
    id: "rx-shift-1",
    tenant_id: demoPharmacyTenant.id,
    shift_code: `SHIFT-${new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString().slice(0, 10).replaceAll("-", "")}-RX1`,
    shift_date: today,
    shift_type: "day",
    seller_id: demoPharmacyUser.id,
    seller_name: demoPharmacyUser.full_name,
    branch_name: "Main counter",
    opening_cash_balance: 80000,
    closing_cash_balance: null,
    expenses_total: 0,
    expected_cash: null,
    cash_difference: null,
    device_name: "Counter tablet",
    notes: "Pharmacy morning shift",
    closing_notes: null,
    status: "open",
    opened_at: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 8, 10).toISOString(),
    closed_at: null,
    created_at: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 8, 10).toISOString(),
  },
];

export const demoPharmacyShiftExpenses: ShiftExpense[] = [];

export const demoPharmacyRevenue: RevenuePoint[] = [
  { month: "Jan", revenue: 2100000, appointments: 190 },
  { month: "Feb", revenue: 2650000, appointments: 224 },
  { month: "Mar", revenue: 2840000, appointments: 241 },
  { month: "Apr", revenue: 3320000, appointments: 278 },
  { month: "May", revenue: 3810000, appointments: 316 },
  { month: "Jun", revenue: 4260000, appointments: 352 },
];

export const demoPharmacyInvoices: Invoice[] = [
  {
    id: "rx-invoice-1",
    tenant_id: demoPharmacyTenant.id,
    patient_id: "rx-pat-1",
    invoice_number: "VNP-RX-2001",
    customer_name: "Turyasingura Byaruhanga",
    amount: 42000,
    paid_amount: 42000,
    status: "paid",
    payer_type: "mobile_money",
    due_at: new Date("2026-05-14T18:00:00.000Z").toISOString(),
    created_at: new Date("2026-05-14T08:22:00.000Z").toISOString(),
  },
  {
    id: "rx-invoice-2",
    tenant_id: demoPharmacyTenant.id,
    patient_id: "rx-pat-2",
    invoice_number: "VNP-RX-2002",
    customer_name: "Ssempijja Okello",
    amount: 32000,
    paid_amount: 0,
    status: "issued",
    payer_type: "mobile_money",
    due_at: new Date("2026-05-15T18:00:00.000Z").toISOString(),
    created_at: new Date("2026-05-14T09:28:00.000Z").toISOString(),
  },
];

export const demoPharmacyBranches: Branch[] = [
  {
    id: "rx-branch-1",
    tenant_id: demoPharmacyTenant.id,
    name: "Vine Pharmacy Kampala Branch",
    region: "Kampala",
    manager: "Turyasingura Nankya",
    patients_today: 84,
    revenue_month: 4260000,
    staff_online: 6,
    status: "active",
  },
  {
    id: "rx-branch-2",
    tenant_id: demoPharmacyTenant.id,
    name: "Wandegeya Pickup Point",
    region: "Kampala",
    manager: "Achan Byaruhanga",
    patients_today: 41,
    revenue_month: 1780000,
    staff_online: 3,
    status: "attention",
  },
];

export const demoPlatformTenants: Tenant[] = [
  demoTenant,
  demoMengoTenant,
  demoMukonoTenant,
  demoDentalTenant,
  demoPharmacyTenant,
  demoGoodLifeTenant,
];

function attachAppointmentRelations(
  appointments: Appointment[],
  doctors: Doctor[],
  patients: Patient[],
) {
  return appointments.map((appointment) => ({
    ...appointment,
    doctor: doctors.find((doctor) => doctor.id === appointment.doctor_id),
    patient: patients.find((patient) => patient.id === appointment.patient_id),
  }));
}

function subscriptionStatusForTenant(status: Tenant["status"]): Subscription["status"] {
  return status === "disabled" ? "cancelled" : status;
}

type ClinicWorkspace = "kampala" | "mengo" | "mukono" | "dental";
type PharmacyWorkspace = "vine" | "goodlife";

const clinicVariants = {
  mengo: {
    doctorNames: ["Dr. Achan Okello", "Dr. Nakato Ssempijja", "Dr. Linda Nankya", "Dr. Isaac Byaruhanga"],
    specializations: ["Family Medicine", "Antenatal Care", "Nutrition", "Emergency Care"],
    rooms: ["Consultation 1", "Consultation 2", "Treatment Room", "Observation Bay"],
    patientNames: ["Ssempijja Kato", "Esther Nakato", "Achan Nankya"],
    histories: [["Blood pressure review"], ["Malaria review"], ["Nutrition follow-up"]],
    appointmentReasons: ["Blood pressure review", "Malaria follow-up", "Nutrition consultation"],
    labTests: ["Malaria microscopy", "Full blood count", "Blood sugar test"],
    branchNames: ["Mengo Clinic Main Desk", "Rubaga Outreach Desk", "Mengo Maternity Desk"],
    branchRegions: ["Kampala", "Rubaga", "Mengo"],
    branchManagers: ["Nakato Ssempijja", "Dr. Achan Okello", "Nankya Ssempijja"],
    metricPatients: "1,816",
    prefix: "MENGO-",
  },
  mukono: {
    doctorNames: ["Dr. Byaruhanga Achan", "Dr. Kato Namusoke", "Dr. Mwangi Okello", "Dr. Turyasingura Nakato"],
    specializations: ["Outpatient Care", "Pediatrics", "Internal Medicine", "Maternal Health"],
    rooms: ["Room 1", "Room 2", "Room 3", "Room 4"],
    patientNames: ["Byaruhanga Kato", "Nakato Achan", "Okello Turyasingura"],
    histories: [["Diabetes review"], ["Child wellness visit"], ["Antenatal follow-up"]],
    appointmentReasons: ["Diabetes review", "Child wellness visit", "Antenatal follow-up"],
    labTests: ["Blood sugar test", "Malaria rapid test", "Urinalysis"],
    branchNames: ["Mukono Medical Centre OPD", "Seeta Outreach Desk", "Mukono Maternity Unit"],
    branchRegions: ["Mukono", "Seeta", "Mukono"],
    branchManagers: ["Achan Byaruhanga", "Dr. Kato Namusoke", "Nakato Achan"],
    metricPatients: "2,104",
    prefix: "MUK-",
  },
  dental: {
    doctorNames: ["Dr. Miriam Kato", "Dr. Isaac Nsubuga", "Dr. Lydia Achan", "Dr. Peter Okello"],
    specializations: ["Dental Checkup", "Tooth Extraction", "Teeth Cleaning", "Orthodontic Review"],
    rooms: ["Chair 1", "Chair 2", "Hygiene Room", "Ortho Suite"],
    patientNames: ["Sarah Nansubuga", "Brian Kato", "Nadia Namusoke"],
    histories: [["Tooth sensitivity"], ["Wisdom tooth pain"], ["Routine scaling follow-up"]],
    appointmentReasons: ["Dental checkup", "Tooth extraction review", "Teeth cleaning"],
    visitTypes: ["Dental examination", "Extraction follow-up", "Hygiene review"],
    visitNotes: [
      "Tooth sensitivity noted during examination; discuss fluoride care and monitor at follow-up.",
      "Extraction site healing well; review pain and swelling at the next visit.",
      "Scaling completed; reinforce brushing technique and schedule a routine recall.",
    ],
    labTests: ["Dental X-ray", "Bitewing radiograph", "Oral screening"],
    branchNames: ["Pearl Dental Reception", "Treatment Chairs", "Sterilization Desk"],
    branchRegions: ["Kololo", "Kololo", "Kampala"],
    branchManagers: ["Nadia Namusoke", "Dr. Miriam Kato", "Dr. Isaac Nsubuga"],
    metricPatients: "912",
    prefix: "DENT-",
  },
} as const;

function buildClinicDashboardData(
  tenant: Tenant,
  user: AppUser,
  workspace: ClinicWorkspace,
): DashboardData {
  const variant = workspace === "kampala" ? clinicVariants.mengo : clinicVariants[workspace];
  const doctors =
    workspace === "kampala"
      ? demoDoctors
      : demoDoctors.map((doctor, index) => ({
          ...doctor,
          id: `${workspace}-${doctor.id}`,
          tenant_id: tenant.id,
          full_name: variant.doctorNames[index],
          specialization: variant.specializations[index],
          room: variant.rooms[index],
        }));
  const patients =
    workspace === "kampala"
      ? demoPatients
      : demoPatients.map((patient, index) => ({
          ...patient,
          id: `${workspace}-${patient.id}`,
          tenant_id: tenant.id,
          full_name: variant.patientNames[index],
          medical_history: [...variant.histories[index]],
        }));
  const appointments =
    workspace === "kampala"
      ? demoAppointments
      : demoAppointments.map((appointment, index) => ({
          ...appointment,
          id: `${workspace}-${appointment.id}`,
          tenant_id: tenant.id,
          doctor_id: doctors[index % doctors.length].id,
          patient_id: patients[index % patients.length].id,
          reason: variant.appointmentReasons[index],
        }));
  const payments =
    workspace === "kampala"
      ? demoPayments
      : demoPayments.map((payment, index) => ({
          ...payment,
          id: `${workspace}-${payment.id}`,
          tenant_id: tenant.id,
          appointment_id: appointments[index % appointments.length].id,
          patient_id: patients[index % patients.length].id,
          provider_reference: payment.provider_reference.replace("MLK-", variant.prefix),
        }));
  const dailySales =
    workspace === "kampala"
      ? demoDailySales
      : demoDailySales.map((sale) => ({
          ...sale,
          id: `${workspace}-${sale.id}`,
          tenant_id: tenant.id,
          shift_id: sale.shift_id ? `${workspace}-${sale.shift_id}` : null,
          sold_by: user.id,
        }));
  const salesShifts =
    workspace === "kampala"
      ? demoSalesShifts
      : demoSalesShifts.map((shift) => ({
          ...shift,
          id: `${workspace}-${shift.id}`,
          tenant_id: tenant.id,
          seller_id: user.id,
          seller_name: user.full_name,
          branch_name: `${tenant.name} Main Desk`,
        }));
  const shiftExpenses =
    workspace === "kampala"
      ? demoShiftExpenses
      : demoShiftExpenses.map((expense) => ({
          ...expense,
          id: `${workspace}-${expense.id}`,
          tenant_id: tenant.id,
          shift_id: `${workspace}-${expense.shift_id}`,
        }));
  const diagnoses =
    workspace === "kampala"
      ? demoDiagnoses
      : demoDiagnoses.map((diagnosis, index) => ({
          ...diagnosis,
          id: `${workspace}-${diagnosis.id}`,
          tenant_id: tenant.id,
          patient_id: patients[index % patients.length].id,
        }));
  const clinicalPrescriptions =
    workspace === "kampala"
      ? demoClinicalPrescriptions
      : demoClinicalPrescriptions.map((prescription, index) => ({
          ...prescription,
          id: `${workspace}-${prescription.id}`,
          tenant_id: tenant.id,
          patient_id: patients[index % patients.length].id,
          prescribed_by: doctors[index % doctors.length].full_name,
        }));
  const labResults =
    workspace === "kampala"
      ? demoLabResults
      : demoLabResults.map((result, index) => ({
          ...result,
          id: `${workspace}-${result.id}`,
          tenant_id: tenant.id,
          patient_id: patients[index % patients.length].id,
          requested_by: doctors[index % doctors.length].full_name,
          test_name: variant.labTests[index],
        }));
  const visitRecords =
    workspace === "kampala"
      ? demoVisitRecords
      : demoVisitRecords.map((visit, index) => ({
          ...visit,
          id: `${workspace}-${visit.id}`,
          tenant_id: tenant.id,
          patient_id: patients[index % patients.length].id,
          doctor_name: doctors[index % doctors.length].full_name,
          ...(workspace === "dental"
            ? {
                visit_type: clinicVariants.dental.visitTypes[index],
                notes: clinicVariants.dental.visitNotes[index],
              }
            : {}),
        }));
  const invoices =
    workspace === "kampala"
      ? demoInvoices
      : demoInvoices.map((invoice, index) => ({
          ...invoice,
          id: `${workspace}-${invoice.id}`,
          tenant_id: tenant.id,
          patient_id: patients[index % patients.length].id,
          invoice_number: invoice.invoice_number.replace("MLK-", variant.prefix),
          customer_name: patients[index % patients.length].full_name,
        }));
  const branches =
    workspace === "kampala"
      ? demoBranches
      : demoBranches.map((branch, index) => ({
          ...branch,
          id: `${workspace}-${branch.id}`,
          tenant_id: tenant.id,
          name: variant.branchNames[index],
          region: variant.branchRegions[index],
          manager: variant.branchManagers[index],
        }));
  const notifications =
    workspace === "kampala"
      ? demoNotifications
      : demoNotifications.map((notification) => ({
          ...notification,
          id: `${workspace}-${notification.id}`,
          tenant_id: tenant.id,
          destination: notification.channel === "email" ? user.email : notification.destination,
          body: notification.body.replace("Kampala Hospital", tenant.name),
        }));
  const subscriptions =
    workspace === "kampala"
      ? demoSubscriptions
      : demoSubscriptions.map((subscription) => ({
          ...subscription,
          id: `${workspace}-${subscription.id}`,
          tenant_id: tenant.id,
          status: subscriptionStatusForTenant(tenant.status),
        }));
  const paidRevenue = payments
    .filter((payment) => payment.status === "paid")
    .reduce((sum, payment) => sum + payment.amount, 0);
  const availableDoctors = doctors.filter((doctor) => doctor.status === "available").length;

  return {
    tenant,
    user,
    metrics: [
      {
        label: "Total patients",
        value: workspace === "kampala" ? "3,284" : variant.metricPatients,
        change: "+18% this quarter",
        tone: "blue",
      },
      {
        label: "Appointments today",
        value: String(appointments.length),
        change: "2 confirmed, 1 pending",
        tone: "green",
      },
      {
        label: "Collected revenue",
        value: formatUgandanCurrency(paidRevenue),
        change: "+24% vs last month",
        tone: "amber",
      },
      {
        label: "Doctor availability",
        value: `${availableDoctors}/${doctors.length}`,
        change: `${availableDoctors} doctors ready now`,
        tone: "rose",
      },
    ],
    doctors,
    patients,
    appointments: attachAppointmentRelations(appointments, doctors, patients),
    payments,
    dailySales,
    salesShifts,
    shiftExpenses,
    notifications,
    subscriptions,
    revenue: demoRevenue,
    diagnoses,
    clinicalPrescriptions,
    labResults,
    visitRecords,
    invoices,
    branches,
    inventory: demoPharmacyInventory.map((item) => ({
      ...item,
      id: `${workspace}-${item.id}`,
      tenant_id: tenant.id,
    })),
    prescriptions: demoPharmacyPrescriptions.map((prescription) => ({
      ...prescription,
      id: `${workspace}-${prescription.id}`,
      tenant_id: tenant.id,
    })),
  };
}

function buildPharmacyDashboardData(
  tenant: Tenant,
  user: AppUser,
  workspace: PharmacyWorkspace,
): DashboardData {
  const prefix = workspace === "goodlife" ? "GLP" : "VNP";
  const patients =
    workspace === "vine"
      ? demoPharmacyPatients
      : demoPharmacyPatients.map((patient, index) => ({
          ...patient,
          id: `goodlife-${patient.id}`,
          tenant_id: tenant.id,
          full_name: ["Namusoke Kato", "Achan Mwangi"][index],
          email: ["namusoke.kato@medilinkdemo.ug", "achan.mwangi@medilinkdemo.ug"][index],
        }));
  const prescriptions =
    workspace === "vine"
      ? demoPharmacyPrescriptions
      : demoPharmacyPrescriptions.map((prescription, index) => ({
          ...prescription,
          id: `goodlife-${prescription.id}`,
          tenant_id: tenant.id,
          patient_name: ["Namusoke Kato", "Achan Mwangi", "Nakato Nankya"][index],
          prescriber: index === 1 ? "Mukono Medical Centre" : prescription.prescriber,
        }));
  const payments =
    workspace === "vine"
      ? demoPharmacyPayments
      : demoPharmacyPayments.map((payment, index) => ({
          ...payment,
          id: `goodlife-${payment.id}`,
          tenant_id: tenant.id,
          patient_id: patients[index % patients.length].id,
          provider_reference: payment.provider_reference.replace("MLK-RX-", `${prefix}-RX-`),
        }));
  const dailySales =
    workspace === "vine"
      ? demoPharmacyDailySales
      : demoPharmacyDailySales.map((sale) => ({
          ...sale,
          id: `goodlife-${sale.id}`,
          tenant_id: tenant.id,
          shift_id: sale.shift_id ? `goodlife-${sale.shift_id}` : null,
          inventory_item_id: sale.inventory_item_id ? `goodlife-${sale.inventory_item_id}` : null,
          sold_by: user.id,
          item_name: sale.item_name.replace("Amlodipine", "Losartan"),
        }));
  const salesShifts =
    workspace === "vine"
      ? demoPharmacySalesShifts
      : demoPharmacySalesShifts.map((shift) => ({
          ...shift,
          id: `goodlife-${shift.id}`,
          tenant_id: tenant.id,
          seller_id: user.id,
          seller_name: user.full_name,
          branch_name: "Garden City counter",
        }));
  const shiftExpenses =
    workspace === "vine"
      ? demoPharmacyShiftExpenses
      : demoPharmacyShiftExpenses.map((expense) => ({
          ...expense,
          id: `goodlife-${expense.id}`,
          tenant_id: tenant.id,
          shift_id: `goodlife-${expense.shift_id}`,
        }));
  const inventory =
    workspace === "vine"
      ? demoPharmacyInventory
      : demoPharmacyInventory.map((item) => ({
          ...item,
          id: `goodlife-${item.id}`,
          tenant_id: tenant.id,
          sku: item.sku.replace("VNP-", `${prefix}-`),
        }));
  const invoices =
    workspace === "vine"
      ? demoPharmacyInvoices
      : demoPharmacyInvoices.map((invoice, index) => ({
          ...invoice,
          id: `goodlife-${invoice.id}`,
          tenant_id: tenant.id,
          patient_id: patients[index % patients.length].id,
          invoice_number: invoice.invoice_number.replace("VNP-", `${prefix}-`),
          customer_name: patients[index % patients.length].full_name,
        }));
  const branches =
    workspace === "vine"
      ? demoPharmacyBranches
      : demoPharmacyBranches.map((branch, index) => ({
          ...branch,
          id: `goodlife-${branch.id}`,
          tenant_id: tenant.id,
          name: ["GoodLife Pharmacy Garden City", "GoodLife Ntinda Counter"][index],
          manager: ["Okello Mwangi", "Namusoke Kato"][index],
        }));
  const paidRevenue = payments
    .filter((payment) => payment.status === "paid")
    .reduce((sum, payment) => sum + payment.amount, 0);
  const lowStock = inventory.filter(
    (item) => item.status === "low_stock" || item.status === "out_of_stock",
  ).length;
  const payableAppointments: Appointment[] = prescriptions.map((prescription, index) => ({
    id: `rx-order-${index + 1}`,
    tenant_id: tenant.id,
    doctor_id: demoDoctors[index % demoDoctors.length].id,
    patient_id: patients[index % patients.length].id,
    scheduled_at: prescription.fulfillment_due,
    duration_minutes: 15,
    status: prescription.status === "collected" ? "completed" : "pending",
    reason: `Medicine order: ${prescription.medicine}`,
    notes: prescription.prescriber,
    fee: prescription.total_amount,
    payment_status: prescription.status === "collected" ? "paid" : "pending",
    created_at: prescription.created_at,
  }));

  return {
    tenant,
    user,
    metrics: [
      {
        label: "Open medicine orders",
        value: String(prescriptions.filter((item) => item.status !== "collected").length),
        change: "Dispensing queue",
        tone: "blue",
      },
      {
        label: "Low stock items",
        value: String(lowStock),
        change: "Needs reorder",
        tone: "amber",
      },
      {
        label: "Collected sales",
        value: formatUgandanCurrency(paidRevenue),
        change: "Paid pharmacy orders",
        tone: "green",
      },
      {
        label: "Ready pickups",
        value: String(prescriptions.filter((item) => item.status === "ready").length),
        change: "Customer notification ready",
        tone: "rose",
      },
    ],
    doctors: [],
    patients,
    appointments: attachAppointmentRelations(payableAppointments, demoDoctors, patients),
    payments,
    dailySales,
    salesShifts,
    shiftExpenses,
    notifications: demoNotifications.map((notification) => ({
      ...notification,
      tenant_id: tenant.id,
      subject: notification.subject.replace("Appointment", "Prescription"),
      body: notification.body.replace("appointment", "prescription order"),
    })),
    subscriptions: demoSubscriptions.map((subscription) => ({
      ...subscription,
      tenant_id: tenant.id,
      status: subscriptionStatusForTenant(tenant.status),
    })),
    revenue: demoPharmacyRevenue,
    diagnoses: [],
    clinicalPrescriptions: [],
    labResults: [],
    visitRecords: [],
    invoices,
    branches,
    inventory,
    prescriptions,
  };
}

export function buildDemoDashboardData(
  workspaceId: DemoWorkspaceId = defaultDemoWorkspaceId,
): DashboardData {
  if (workspaceId === "vine-pharmacy") {
    return buildPharmacyDashboardData(demoPharmacyTenant, demoPharmacyUser, "vine");
  }

  if (workspaceId === "goodlife-pharmacy") {
    return buildPharmacyDashboardData(demoGoodLifeTenant, demoGoodLifeUser, "goodlife");
  }

  if (workspaceId === "mengo-clinic") {
    return buildClinicDashboardData(demoMengoTenant, demoMengoUser, "mengo");
  }

  if (workspaceId === "mukono-medical-centre") {
    return buildClinicDashboardData(demoMukonoTenant, demoMukonoUser, "mukono");
  }

  if (workspaceId === "pearl-dental") {
    return buildClinicDashboardData(demoDentalTenant, demoDentalUser, "dental");
  }

  return buildClinicDashboardData(demoTenant, demoUser, "kampala");
}

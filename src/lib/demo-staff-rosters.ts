import type { PricingDemoKey } from "@/lib/demo-session";
import type { UserRole } from "@/lib/types";

export interface DemoStaffRosterMember {
  name: string;
  position: string;
  role: Exclude<UserRole, "patient">;
  reportsTo: string | null;
}

export const planDemoStaffRosters: Record<PricingDemoKey, DemoStaffRosterMember[]> = {
  "starter-clinic": [
    { name: "Starter Clinic Demo", position: "Clinic Owner", role: "owner", reportsTo: null },
    { name: "Nakato Ssempijja", position: "Clinic Manager", role: "admin", reportsTo: "Starter Clinic Demo" },
    { name: "Dr. Achan Okello", position: "Family Physician", role: "doctor", reportsTo: "Nakato Ssempijja" },
    { name: "Nankya Ssempijja", position: "Front Desk Receptionist", role: "receptionist", reportsTo: "Nakato Ssempijja" },
  ],
  "pharmacy-plan": [
    { name: "Pharmacy Plan Demo", position: "Pharmacy Owner", role: "owner", reportsTo: null },
    { name: "Turyasingura Nankya", position: "Pharmacy Manager", role: "admin", reportsTo: "Pharmacy Plan Demo" },
    { name: "Achan Namusoke", position: "Lead Pharmacist", role: "pharmacist", reportsTo: "Turyasingura Nankya" },
    { name: "Peter Byaruhanga", position: "Counter Sales Assistant", role: "seller", reportsTo: "Turyasingura Nankya" },
  ],
  "dentistry-plan": [
    { name: "Dentistry Plan Demo", position: "Practice Owner", role: "owner", reportsTo: null },
    { name: "Dr. Miriam Kato", position: "Practice Manager", role: "admin", reportsTo: "Dentistry Plan Demo" },
    { name: "Dr. Isaac Nsubuga", position: "Dental Surgeon", role: "dentist", reportsTo: "Dr. Miriam Kato" },
    { name: "Dr. Lydia Achan", position: "Preventive Care Dentist", role: "dentist", reportsTo: "Dr. Miriam Kato" },
    { name: "Nadia Namusoke", position: "Dental Receptionist", role: "receptionist", reportsTo: "Dr. Miriam Kato" },
  ],
  "growing-clinic": [
    { name: "Growing Clinic Demo", position: "Clinic Owner", role: "owner", reportsTo: null },
    { name: "Achan Byaruhanga", position: "Operations Manager", role: "admin", reportsTo: "Growing Clinic Demo" },
    { name: "Dr. Kato Namusoke", position: "Pediatrician", role: "doctor", reportsTo: "Achan Byaruhanga" },
    { name: "Dr. Mwangi Okello", position: "Internal Medicine", role: "doctor", reportsTo: "Achan Byaruhanga" },
    { name: "Okello Turyasingura", position: "Pharmacy Lead", role: "pharmacist", reportsTo: "Achan Byaruhanga" },
    { name: "Sarah Nankya", position: "Receptionist", role: "receptionist", reportsTo: "Achan Byaruhanga" },
  ],
  "hospital-plan": [
    { name: "Hospital Plan Demo", position: "Hospital Owner", role: "owner", reportsTo: null },
    { name: "Kato Byaruhanga", position: "Hospital Administrator", role: "admin", reportsTo: "Hospital Plan Demo" },
    { name: "Dr. Sarah Namusoke", position: "Senior Medical Officer", role: "doctor", reportsTo: "Kato Byaruhanga" },
    { name: "Dr. Peter Mwangi", position: "Consultant Physician", role: "doctor", reportsTo: "Kato Byaruhanga" },
    { name: "Grace Achan", position: "Hospital Pharmacist", role: "pharmacist", reportsTo: "Kato Byaruhanga" },
    { name: "Mary Nakato", position: "Admissions Receptionist", role: "receptionist", reportsTo: "Kato Byaruhanga" },
  ],
};

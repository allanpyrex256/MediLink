import { requireDashboardPath } from "@/lib/dashboard-access";

export default async function ConsultationsLayout({ children }: { children: React.ReactNode }) {
  await requireDashboardPath("/dashboard/consultations");

  return children;
}

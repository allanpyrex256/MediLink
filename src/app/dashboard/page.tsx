import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  CalendarCheck,
  ClipboardCheck,
  ClipboardList,
  FileText,
  FlaskConical,
  type LucideIcon,
  Package,
  Pill,
  ReceiptText,
  ShieldCheck,
  ShoppingCart,
  Siren,
  Stethoscope,
  UserPlus,
  Users,
  WalletCards,
  LogIn,
  LogOut,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PlanDemoDashboard } from "@/components/dashboard/plan-demo-dashboard";
import { getDashboardData } from "@/lib/data/repositories";
import { demoAccountForEmail } from "@/lib/demo-session";
import { getRequestDemoSession } from "@/lib/demo-session-store";
import { dashboardRoleForUser } from "@/lib/rbac";
import type { DashboardData } from "@/lib/types";
import { formatUgandanCurrency } from "@/lib/utils";

export default async function DashboardPage() {
  const data = await getDashboardData();
  const demoSession = await getRequestDemoSession();
  const demoPlan = demoAccountForEmail(demoSession?.account_email)?.pricingDemoKey;
  const role = dashboardRoleForUser(data.user);

  if (demoPlan) return <PlanDemoDashboard data={data} plan={demoPlan} />;
  if (role === "seller") return <SellerDashboard data={data} />;
  if (role === "pharmacist") return <PharmacistDashboard data={data} />;

  return <OwnerDashboard data={data} />;
}

function OwnerDashboard({ data }: { data: DashboardData }) {
  const clinic = buildClinicOperations(data);

  return (
    <DashboardShell
      eyebrow="Clinic operations"
      title={data.tenant.name}
      description="A full operations view for reception, doctors, lab, pharmacy, billing, staff, and reporting."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Patients today"
          value={String(clinic.patientsToday)}
          detail={`${clinic.waitingPatients} waiting now`}
          icon={Users}
        />
        <MetricCard
          label="Active consultations"
          value={String(clinic.activeConsultations)}
          detail={`${clinic.completedConsultations} completed`}
          icon={Stethoscope}
          tone="green"
        />
        <MetricCard
          label="Pending lab tests"
          value={String(clinic.pendingLabTests)}
          detail={`${clinic.completedLabTests} completed`}
          icon={FlaskConical}
          tone="amber"
        />
        <MetricCard
          label="Overdue payments"
          value={String(clinic.overduePayments)}
          detail={formatUgandanCurrency(clinic.outstandingBilling)}
          icon={WalletCards}
          tone={clinic.overduePayments ? "rose" : "green"}
        />
      </div>

      <div className="mt-6 grid items-start gap-5 xl:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.65fr)]">
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div>
                <CardTitle>Patient queue</CardTitle>
                <CardDescription>Reception queue feeding consultation rooms.</CardDescription>
              </div>
              <Badge tone={clinic.waitingPatients ? "amber" : "green"}>
                {clinic.waitingPatients} waiting
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="grid gap-3">
            {clinic.queue.length ? (
              clinic.queue.map((appointment, index) => (
                <div
                  key={appointment.id}
                  className="grid gap-3 rounded-lg border border-slate-200 p-4 md:grid-cols-[72px_minmax(0,1fr)_160px]"
                >
                  <div>
                    <p className="text-xs font-bold uppercase tracking-normal text-slate-400">
                      Queue
                    </p>
                    <p className="mt-1 text-xl font-black text-slate-950">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                  </div>
                  <div>
                    <p className="font-bold text-slate-950">{patientName(data, appointment)}</p>
                    <p className="mt-1 text-sm leading-6 text-slate-600">{appointment.reason}</p>
                    <p className="mt-1 text-xs font-semibold text-slate-500">
                      {doctorName(data, appointment)} - {appointmentTime(appointment)}
                    </p>
                  </div>
                  <div className="flex items-start justify-start md:justify-end">
                    <Badge tone={appointment.status === "confirmed" ? "blue" : "amber"} className="capitalize">
                      {appointment.status}
                    </Badge>
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-lg border border-dashed border-slate-300 p-5 text-sm font-semibold text-slate-500">
                No waiting patients in the current queue.
              </div>
            )}
          </CardContent>
        </Card>

        <div className="grid gap-5">
          <CriticalAlerts clinic={clinic} />
          <ClinicWorkflow />
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <OperationCard
          href="/dashboard/patients"
          title="Patient management"
          icon={Users}
          stats={[
            { label: "Total today", value: String(clinic.patientsToday) },
            { label: "Waiting", value: String(clinic.waitingPatients), tone: "amber" },
            { label: "New registrations", value: String(clinic.newRegistrations), tone: "green" },
            { label: "Returning", value: String(clinic.returningPatients) },
          ]}
        />
        <OperationCard
          href="/dashboard/consultations"
          title="Consultations"
          icon={Stethoscope}
          stats={[
            { label: "Today", value: String(clinic.consultationsToday) },
            { label: "Completed", value: String(clinic.completedConsultations), tone: "green" },
            { label: "In consultation", value: String(clinic.patientsInConsultation), tone: "amber" },
            { label: "Doctor schedules", value: String(data.doctors.length) },
          ]}
        />
        <OperationCard
          href="/dashboard/appointments"
          title="Appointments"
          icon={CalendarCheck}
          stats={[
            { label: "Today", value: String(clinic.todaysAppointments) },
            { label: "Upcoming", value: String(clinic.upcomingAppointments), tone: "green" },
            { label: "Missed", value: String(clinic.missedAppointments), tone: "rose" },
          ]}
        />
        <OperationCard
          href="/dashboard/labs"
          title="Laboratory"
          icon={FlaskConical}
          stats={[
            { label: "Pending tests", value: String(clinic.pendingLabTests), tone: "amber" },
            { label: "Completed", value: String(clinic.completedLabTests), tone: "green" },
            { label: "Lab revenue", value: formatUgandanCurrency(clinic.labRevenue) },
          ]}
        >
          <p className="text-xs font-bold uppercase tracking-normal text-slate-400">Common tests</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {clinic.labExamples.map((test) => (
              <Badge key={test} tone="slate">
                {test}
              </Badge>
            ))}
          </div>
        </OperationCard>
        <OperationCard
          href="/dashboard/prescriptions"
          title="Prescriptions"
          icon={Pill}
          stats={[
            { label: "Pending", value: String(clinic.pendingPrescriptions), tone: "amber" },
            { label: "Dispensed", value: String(clinic.dispensedPrescriptions), tone: "green" },
            { label: "History", value: String(clinic.prescriptionHistory) },
          ]}
        >
          <p className="text-sm font-semibold text-slate-600">
            Doctor - Prescription - Pharmacy - Dispensing
          </p>
        </OperationCard>
        <OperationCard
          href="/dashboard/billing"
          title="Billing and payments"
          icon={ReceiptText}
          stats={[
            { label: "Consultation", value: formatUgandanCurrency(clinic.consultationRevenue) },
            { label: "Pharmacy", value: formatUgandanCurrency(clinic.pharmacyRevenue), tone: "green" },
            { label: "Laboratory", value: formatUgandanCurrency(clinic.labRevenue), tone: "amber" },
            { label: "Procedures", value: formatUgandanCurrency(clinic.procedureRevenue) },
          ]}
        />
        <OperationCard
          href="/dashboard/staff"
          title="Doctor and staff activity"
          icon={ShieldCheck}
          stats={[
            { label: "Doctors on duty", value: String(clinic.doctorsOnDuty), tone: "green" },
            { label: "Nurses on shift", value: String(clinic.nursesOnShift) },
            { label: "Staff attendance", value: String(clinic.staffAttendance) },
            { label: "Best performer", value: clinic.bestStaff },
          ]}
        />
        <OperationCard
          href="/dashboard/emr"
          title="Electronic medical records"
          icon={FileText}
          stats={[
            { label: "Patient files", value: String(data.patients.length) },
            { label: "Diagnoses", value: String(data.diagnoses.length), tone: "amber" },
            { label: "Test results", value: String(data.labResults.length), tone: "green" },
          ]}
        />
        <OperationCard
          href="/dashboard/reports"
          title="Advanced operations"
          icon={Activity}
          stats={[
            { label: "SMS notifications", value: String(clinic.smsNotifications), tone: "green" },
            { label: "Branches", value: String(data.branches.length) },
            { label: "Queue entries", value: String(clinic.waitingPatients), tone: "amber" },
          ]}
        />
      </div>
    </DashboardShell>
  );
}

type DashboardAppointment = DashboardData["appointments"][number];
type Tone = "blue" | "green" | "amber" | "rose" | "violet" | "slate";

function buildClinicOperations(data: DashboardData) {
  const today = todayInEastAfrica();
  const appointmentsToday = data.appointments.filter(
    (appointment) => dateKeyInEastAfrica(appointment.scheduled_at) === today,
  );
  const waitingAppointments = appointmentsToday.filter((appointment) =>
    appointment.status === "pending" || appointment.status === "confirmed",
  );
  const patientIdsToday = new Set(appointmentsToday.map((appointment) => appointment.patient_id));
  const branchPatientsToday = data.branches.reduce(
    (sum, branch) => sum + Number(branch.patients_today || 0),
    0,
  );
  const patientsToday = Math.max(branchPatientsToday, patientIdsToday.size, waitingAppointments.length);
  const newRegistrations = data.patients.filter(
    (patient) => dateKeyInEastAfrica(patient.created_at) === today,
  ).length;
  const visitRecordsToday = data.visitRecords.filter(
    (visit) => dateKeyInEastAfrica(visit.visited_at) === today,
  );
  const completedAppointmentConsultations = appointmentsToday.filter(
    (appointment) => appointment.status === "completed",
  ).length;
  const completedConsultations = Math.max(completedAppointmentConsultations, visitRecordsToday.length);
  const patientsInConsultation = data.doctors.filter((doctor) => doctor.status === "busy").length;
  const consultationsToday = Math.max(appointmentsToday.length, visitRecordsToday.length);
  const upcomingAppointments = data.appointments.filter((appointment) => {
    const key = dateKeyInEastAfrica(appointment.scheduled_at);
    return key > today && (appointment.status === "pending" || appointment.status === "confirmed");
  }).length;
  const missedAppointments = data.appointments.filter((appointment) => {
    const key = dateKeyInEastAfrica(appointment.scheduled_at);
    return key < today && (appointment.status === "pending" || appointment.status === "confirmed");
  }).length;
  const pendingLabTests = data.labResults.filter((result) =>
    result.status === "requested" || result.status === "processing",
  ).length;
  const completedLabTests = data.labResults.filter((result) => result.status === "completed").length;
  const soldSales = data.dailySales.filter((sale) => sale.status === "sold");
  const consultationRevenue = revenueForCategories(soldSales, ["consultation"]);
  const labRevenue = revenueForCategories(soldSales, ["lab_test"]);
  const pharmacyRevenue = revenueForCategories(soldSales, ["medicine", "tablet", "medical_supply"]);
  const procedureRevenue = revenueForCategories(soldSales, ["clinic_service", "other"]);
  const pendingPrescriptionOrders = data.prescriptions.filter((prescription) =>
    ["received", "dispensing", "ready"].includes(prescription.status),
  ).length;
  const pendingClinicalPrescriptions = data.clinicalPrescriptions.filter(
    (prescription) => prescription.status === "active",
  ).length;
  const dispensedPrescriptions =
    data.prescriptions.filter((prescription) => prescription.status === "collected").length +
    data.clinicalPrescriptions.filter((prescription) => prescription.status === "completed").length;
  const outstandingBilling = data.invoices.reduce(
    (sum, invoice) => sum + Math.max(Number(invoice.amount) - Number(invoice.paid_amount), 0),
    0,
  );
  const overduePayments = data.invoices.filter((invoice) => {
    const balance = Number(invoice.amount) - Number(invoice.paid_amount);
    return invoice.status === "overdue" || (balance > 0 && new Date(invoice.due_at).getTime() < Date.now());
  }).length;
  const stockouts = data.inventory.filter(
    (item) => item.status === "out_of_stock" || Number(item.stock_on_hand) <= 0,
  ).length;
  const expiredMedicines = data.inventory.filter((item) =>
    item.expiry_date ? item.expiry_date < today : false,
  ).length;
  const expiringMedicines = data.inventory.filter((item) => item.status === "expiring").length;
  const doctorsOnDuty = data.doctors.filter((doctor) => doctor.status !== "offline").length;
  const staffAttendance = data.branches.reduce((sum, branch) => sum + Number(branch.staff_online || 0), 0);
  const criticalWaiting = waitingAppointments.filter((appointment) =>
    /critical|emergency|severe|urgent/i.test(`${appointment.reason} ${appointment.notes ?? ""}`),
  ).length;
  const smsNotifications = data.notifications.filter(
    (notification) => notification.channel === "sms" || notification.channel === "whatsapp",
  ).length;
  const labExamples = Array.from(
    new Set(data.labResults.map((result) => result.test_name).filter(Boolean)),
  ).slice(0, 4);

  return {
    activeConsultations: patientsInConsultation,
    bestStaff: bestPerformingStaff(data),
    completedConsultations,
    completedLabTests,
    consultationRevenue,
    consultationsToday,
    criticalWaiting,
    dispensedPrescriptions,
    doctorsOnDuty,
    expiredMedicines,
    expiringMedicines,
    labExamples: labExamples.length ? labExamples : ["Malaria test", "Blood test", "HIV test", "Pregnancy test"],
    labRevenue,
    missedAppointments,
    newRegistrations,
    nursesOnShift: Math.max(staffAttendance - doctorsOnDuty, 0),
    overduePayments,
    outstandingBilling,
    patientsInConsultation,
    patientsToday,
    pendingLabTests,
    pendingPrescriptions: pendingPrescriptionOrders + pendingClinicalPrescriptions,
    pharmacyRevenue,
    prescriptionHistory: data.prescriptions.length + data.clinicalPrescriptions.length,
    procedureRevenue,
    queue: waitingAppointments.slice(0, 5),
    returningPatients: Math.max(patientsToday - newRegistrations, 0),
    smsNotifications,
    staffAttendance: staffAttendance || doctorsOnDuty,
    stockouts,
    todaysAppointments: appointmentsToday.length,
    upcomingAppointments,
    waitingPatients: waitingAppointments.length,
  };
}

function OperationCard({
  children,
  href,
  icon: Icon,
  stats,
  title,
}: {
  children?: React.ReactNode;
  href: string;
  icon: LucideIcon;
  stats: { label: string; value: string; tone?: Tone }[];
  title: string;
}) {
  return (
    <Link
      href={href}
      className="block rounded-lg border border-slate-300 bg-white p-5 shadow-md shadow-slate-300/40 transition hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-50"
    >
      <div className="flex items-center gap-3">
        <div className="grid size-11 shrink-0 place-items-center rounded-lg bg-sky-100 text-sky-700">
          <Icon className="size-5" />
        </div>
        <h2 className="text-base font-black text-slate-950">{title}</h2>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {stats.map((stat) => (
          <MiniStat key={stat.label} {...stat} />
        ))}
      </div>
      {children ? <div className="mt-4 border-t border-slate-100 pt-4">{children}</div> : null}
    </Link>
  );
}

function MiniStat({
  label,
  tone = "blue",
  value,
}: {
  label: string;
  tone?: Tone;
  value: string;
}) {
  return (
    <div className={`rounded-lg border p-3 ${subtleToneClass(tone)}`}>
      <p className="text-lg font-black text-slate-950">{value}</p>
      <p className="mt-1 text-xs font-bold uppercase tracking-normal text-slate-500">{label}</p>
    </div>
  );
}

function CriticalAlerts({ clinic }: { clinic: ReturnType<typeof buildClinicOperations> }) {
  const alerts = [
    {
      detail: clinic.criticalWaiting ? "Move to triage" : `${clinic.waitingPatients} in regular queue`,
      icon: Siren,
      label: "Critical patient waiting",
      tone: clinic.criticalWaiting ? "rose" : "green",
      value: String(clinic.criticalWaiting),
    },
    {
      detail: "Medicine stockout",
      icon: Package,
      label: "Stockout",
      tone: clinic.stockouts ? "rose" : "green",
      value: String(clinic.stockouts),
    },
    {
      detail: "Invoices past due",
      icon: WalletCards,
      label: "Overdue payments",
      tone: clinic.overduePayments ? "amber" : "green",
      value: String(clinic.overduePayments),
    },
    {
      detail: "Expired or expiring medicines",
      icon: AlertTriangle,
      label: "Expiry alerts",
      tone: clinic.expiredMedicines || clinic.expiringMedicines ? "amber" : "green",
      value: String(clinic.expiredMedicines + clinic.expiringMedicines),
    },
  ] as const;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Critical alerts</CardTitle>
        <CardDescription>Patient, payment, and stock risks that need attention.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-3">
        {alerts.map((alert) => {
          const Icon = alert.icon;

          return (
            <div key={alert.label} className="flex items-center gap-3 rounded-lg border border-slate-100 p-3">
              <div className={`grid size-10 shrink-0 place-items-center rounded-lg ${solidToneClass(alert.tone)}`}>
                <Icon className="size-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-slate-950">{alert.label}</p>
                <p className="mt-1 text-xs font-semibold text-slate-500">{alert.detail}</p>
              </div>
              <p className="text-xl font-black text-slate-950">{alert.value}</p>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

function ClinicWorkflow() {
  const steps = [
    { href: "/dashboard/patients", icon: UserPlus, label: "Reception", value: "Registers patient" },
    { href: "/dashboard/consultations", icon: Stethoscope, label: "Doctor", value: "Consults patient" },
    { href: "/dashboard/labs", icon: FlaskConical, label: "Lab", value: "Runs tests" },
    { href: "/dashboard/pharmacy", icon: Pill, label: "Pharmacy", value: "Dispenses medicine" },
    { href: "/dashboard/billing", icon: ReceiptText, label: "Billing", value: "Collects payment" },
    { href: "/dashboard/reports", icon: ClipboardCheck, label: "Reports", value: "Tracks business" },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Clinic workflow</CardTitle>
        <CardDescription>Reception - Doctor - Lab - Pharmacy - Billing - Reports.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-2">
        {steps.map((step) => {
          const Icon = step.icon;

          return (
            <Link
              key={step.label}
              href={step.href}
              className="flex items-center gap-3 rounded-lg px-2 py-2 transition hover:bg-sky-50"
            >
              <div className="grid size-9 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-700">
                <Icon className="size-4" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-950">{step.label}</p>
                <p className="text-xs font-semibold text-slate-500">{step.value}</p>
              </div>
            </Link>
          );
        })}
      </CardContent>
    </Card>
  );
}

function revenueForCategories(
  sales: DashboardData["dailySales"],
  categories: DashboardData["dailySales"][number]["category"][],
) {
  return sales
    .filter((sale) => categories.includes(sale.category))
    .reduce((sum, sale) => sum + Number(sale.total_amount), 0);
}

function bestPerformingStaff(data: DashboardData) {
  const shiftSellerNames = new Map<string, string>();

  for (const shift of data.salesShifts) {
    if (shift.seller_id) shiftSellerNames.set(shift.seller_id, shift.seller_name);
  }

  const totals = new Map<string, { count: number; name: string; total: number }>();

  for (const sale of data.dailySales) {
    if (sale.status !== "sold") continue;

    const key = sale.sold_by ?? "front-desk";
    const current = totals.get(key) ?? {
      count: 0,
      name: shiftSellerNames.get(key) ?? "Front desk team",
      total: 0,
    };

    current.count += 1;
    current.total += Number(sale.total_amount);
    totals.set(key, current);
  }

  const best = Array.from(totals.values()).sort((a, b) => b.total - a.total)[0];

  if (!best) return "No sales";
  return `${best.name.split(" ")[0]} (${formatUgandanCurrency(best.total)})`;
}

function patientName(data: DashboardData, appointment: DashboardAppointment) {
  return (
    appointment.patient?.full_name ??
    data.patients.find((patient) => patient.id === appointment.patient_id)?.full_name ??
    "Walk-in patient"
  );
}

function doctorName(data: DashboardData, appointment: DashboardAppointment) {
  return (
    appointment.doctor?.full_name ??
    data.doctors.find((doctor) => doctor.id === appointment.doctor_id)?.full_name ??
    "Doctor pending"
  );
}

function appointmentTime(appointment: DashboardAppointment) {
  return new Intl.DateTimeFormat("en-UG", {
    timeZone: "Africa/Kampala",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(appointment.scheduled_at));
}

function dateKeyInEastAfrica(value: string) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Kampala",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date(value));
  const lookup = Object.fromEntries(parts.map((part) => [part.type, part.value]));

  return `${lookup.year}-${lookup.month}-${lookup.day}`;
}

function subtleToneClass(tone: Tone) {
  const tones: Record<Tone, string> = {
    amber: "border-amber-200 bg-amber-50",
    blue: "border-sky-200 bg-sky-50",
    green: "border-emerald-200 bg-emerald-50",
    rose: "border-rose-200 bg-rose-50",
    slate: "border-slate-200 bg-slate-50",
    violet: "border-violet-200 bg-violet-50",
  };

  return tones[tone];
}

function solidToneClass(tone: Tone) {
  const tones: Record<Tone, string> = {
    amber: "bg-amber-100 text-amber-700",
    blue: "bg-sky-100 text-sky-700",
    green: "bg-emerald-100 text-emerald-700",
    rose: "bg-rose-100 text-rose-700",
    slate: "bg-slate-100 text-slate-700",
    violet: "bg-violet-100 text-violet-700",
  };

  return tones[tone];
}

function SellerDashboard({ data }: { data: DashboardData }) {
  const today = todayInEastAfrica();
  const todaysSales = data.dailySales.filter((sale) => sale.sale_date === today && sale.status === "sold");
  const total = todaysSales.reduce((sum, sale) => sum + Number(sale.total_amount), 0);
  const openShift = data.salesShifts.find((shift) => shift.status === "open" && shift.seller_id === data.user.id);

  return (
    <DashboardShell
      eyebrow="Seller dashboard"
      title={`Welcome, ${data.user.full_name}`}
      description="Open a shift, record sales, see today's total, then close the shift."
    >
      <div className="mb-5 rounded-lg border border-slate-300 bg-white p-5 shadow-sm">
        <p className="text-sm font-bold uppercase tracking-normal text-slate-500">Today sales</p>
        <p className="mt-2 text-4xl font-black tracking-normal text-slate-950">{formatUgandanCurrency(total)}</p>
        <p className="mt-2 text-sm font-semibold text-slate-600">
          {openShift ? `Open shift: ${openShift.shift_code}` : "No open shift yet"}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <LargeSellerButton href="/dashboard/open-shift" title="Open Shift" icon={LogIn} />
        <LargeSellerButton href="/dashboard/sales" title="Record Sale" icon={ShoppingCart} />
        <LargeSellerButton href="/dashboard/close-shift" title="Close Shift" icon={LogOut} tone="rose" />
      </div>
    </DashboardShell>
  );
}

function PharmacistDashboard({ data }: { data: DashboardData }) {
  const lowStock = data.inventory.filter((item) => item.status === "low_stock" || item.status === "out_of_stock");
  const expiring = data.inventory.filter((item) => item.status === "expiring");
  const openPrescriptions = data.prescriptions.filter((item) => item.status !== "collected" && item.status !== "cancelled");

  return (
    <DashboardShell
      eyebrow="Pharmacist dashboard"
      title={`${data.tenant.name} dispensing`}
      description="Inventory, expiry alerts, prescriptions, and dispensing in one simple workspace."
    >
      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard label="Inventory items" value={String(data.inventory.length)} icon={Package} />
        <MetricCard label="Expiry alerts" value={String(expiring.length)} icon={AlertTriangle} tone="amber" />
        <MetricCard label="Prescriptions" value={String(openPrescriptions.length)} icon={ClipboardList} />
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <ActionCard href="/dashboard/inventory" title="Inventory" body="Check item name, quantity, expiry, and status." icon={Package} />
        <ActionCard href="/dashboard/expiry-alerts" title="Expiry" body="See what is low, expiring soon, or out of stock." icon={Pill} />
        <ActionCard href="/dashboard/prescriptions" title="Prescriptions" body="Track prescriptions and mark dispensing status." icon={ClipboardList} />
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Low stock now</CardTitle>
          <CardDescription>These items need attention before sellers run out.</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto p-0">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="border-y border-slate-200 bg-slate-50 text-xs uppercase tracking-normal text-slate-500">
              <tr>
                <th className="px-5 py-3">Item</th>
                <th className="px-5 py-3">Qty</th>
                <th className="px-5 py-3">Expiry</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {(lowStock.length ? lowStock : data.inventory.slice(0, 5)).map((item) => (
                <tr key={item.id}>
                  <td className="px-5 py-4 font-bold text-slate-950">{item.name}</td>
                  <td className="px-5 py-4">{item.stock_on_hand}</td>
                  <td className="px-5 py-4">{item.expiry_date ? new Date(item.expiry_date).getFullYear() : "Not set"}</td>
                  <td className="px-5 py-4 capitalize">{item.status.replace(/_/g, " ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </DashboardShell>
  );
}

function DashboardShell({
  children,
  description,
  eyebrow,
  title,
}: {
  children: React.ReactNode;
  description: string;
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="mx-auto max-w-[1400px]">
      <p className="text-sm font-bold uppercase tracking-[0.22em] text-sky-700">{eyebrow}</p>
      <h1 className="mt-3 text-3xl font-black tracking-normal text-slate-950 sm:text-4xl">{title}</h1>
      <p className="mt-2 max-w-3xl text-base font-medium leading-7 text-slate-600">{description}</p>
      <div className="mt-6">{children}</div>
    </div>
  );
}

function MetricCard({
  detail,
  icon: Icon,
  label,
  tone = "blue",
  value,
}: {
  detail?: string;
  icon: LucideIcon;
  label: string;
  tone?: Exclude<Tone, "slate">;
  value: string;
}) {
  const toneClass = solidToneClass(tone);

  return (
    <Card>
      <CardContent className="flex items-center gap-4">
        <div className={`grid size-12 place-items-center rounded-lg ${toneClass}`}>
          <Icon className="size-5" />
        </div>
        <div>
          <p className="text-2xl font-black text-slate-950">{value}</p>
          <p className="text-sm font-semibold text-slate-500">{label}</p>
          {detail ? <p className="mt-1 text-xs font-semibold text-slate-500">{detail}</p> : null}
        </div>
      </CardContent>
    </Card>
  );
}

function ActionCard({
  body,
  href,
  icon: Icon,
  title,
}: {
  body: string;
  href: string;
  icon: LucideIcon;
  title: string;
}) {
  return (
    <Link href={href} className="block rounded-lg border border-slate-300 bg-white p-5 shadow-sm transition hover:border-sky-300 hover:bg-sky-50">
      <div className="grid size-11 place-items-center rounded-lg bg-sky-100 text-sky-700">
        <Icon className="size-5" />
      </div>
      <h2 className="mt-4 text-lg font-black text-slate-950">{title}</h2>
      <p className="mt-2 text-sm font-medium leading-6 text-slate-600">{body}</p>
    </Link>
  );
}

function LargeSellerButton({
  href,
  icon: Icon,
  title,
  tone = "blue",
}: {
  href: string;
  icon: LucideIcon;
  title: string;
  tone?: "blue" | "rose";
}) {
  const toneClass = tone === "rose" ? "bg-rose-600 hover:bg-rose-700" : "bg-sky-600 hover:bg-sky-700";

  return (
    <Link
      href={href}
      className={`flex min-h-36 flex-col items-center justify-center gap-3 rounded-lg px-6 py-8 text-center text-xl font-black text-white shadow-lg transition ${toneClass}`}
    >
      <Icon className="size-8" />
      {title}
    </Link>
  );
}

function todayInEastAfrica() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Kampala",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const lookup = Object.fromEntries(parts.map((part) => [part.type, part.value]));

  return `${lookup.year}-${lookup.month}-${lookup.day}`;
}

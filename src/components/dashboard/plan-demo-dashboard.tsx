import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  CalendarCheck,
  ClipboardCheck,
  CreditCard,
  FileText,
  FlaskConical,
  LineChart,
  Package,
  Pill,
  ReceiptText,
  ShieldCheck,
  ShoppingCart,
  Users,
  WalletCards,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { PricingDemoKey } from "@/lib/demo-session";
import type { DashboardData } from "@/lib/types";
import { formatUgandanCurrency } from "@/lib/utils";

export function PlanDemoDashboard({
  data,
  plan,
}: {
  data: DashboardData;
  plan: PricingDemoKey;
}) {
  switch (plan) {
    case "starter-clinic":
      return <StarterClinicDashboard data={data} />;
    case "pharmacy-plan":
      return <PharmacyPlanDashboard data={data} />;
    case "dentistry-plan":
      return <DentistryPlanDashboard data={data} />;
    case "growing-clinic":
      return <GrowingClinicDashboard data={data} />;
    case "hospital-plan":
      return <HospitalPlanDashboard data={data} />;
  }
}

function StarterClinicDashboard({ data }: { data: DashboardData }) {
  const outstandingInvoices = data.invoices.filter((invoice) =>
    ["issued", "overdue"].includes(invoice.status),
  );
  const outstandingTotal = outstandingInvoices.reduce(
    (total, invoice) => total + Math.max(0, invoice.amount - invoice.paid_amount),
    0,
  );

  return (
    <DemoFrame
      eyebrow="Starter clinic"
      title={`${data.tenant.name} patient desk`}
      description="A focused home for patient records, appointments, basic billing, and monthly reports."
      accent="blue"
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatTile label="Patient records" value={data.patients.length} icon={Users} />
        <StatTile label="Appointments" value={data.appointments.length} icon={CalendarCheck} />
        <StatTile label="Open bills" value={outstandingInvoices.length} icon={ReceiptText} />
        <StatTile
          label="Outstanding"
          value={formatUgandanCurrency(outstandingTotal)}
          icon={WalletCards}
        />
      </div>

      <div className="mt-5 grid items-start gap-5 xl:grid-cols-[1.25fr_0.75fr]">
        <Panel title="Upcoming appointments" description="Keep the day's patient visits moving.">
          <div className="divide-y divide-slate-100">
            {data.appointments.slice(0, 5).map((appointment) => (
              <div key={appointment.id} className="flex items-center justify-between gap-4 py-3">
                <div className="min-w-0">
                  <p className="truncate font-bold text-slate-900">
                    {appointment.patient?.full_name ?? patientName(data, appointment.patient_id)}
                  </p>
                  <p className="truncate text-sm text-slate-500">{appointment.reason}</p>
                </div>
                <p className="shrink-0 text-sm font-semibold text-slate-600">
                  {formatDate(appointment.scheduled_at)}
                </p>
              </div>
            ))}
            {!data.appointments.length ? <EmptyState>No appointments are scheduled yet.</EmptyState> : null}
          </div>
          <DemoLink href="/dashboard/appointments" label="Open appointment calendar" />
        </Panel>

        <Panel title="Patient records" description="Recent patients registered in this clinic.">
          <div className="space-y-3">
            {data.patients.slice(0, 4).map((patient) => (
              <div key={patient.id} className="flex items-center gap-3">
                <div className="grid size-10 shrink-0 place-items-center rounded-full bg-sky-100 text-sm font-bold text-sky-800">
                  {patient.full_name.slice(0, 1)}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-bold text-slate-900">{patient.full_name}</p>
                  <p className="text-sm text-slate-500">{patient.phone}</p>
                </div>
              </div>
            ))}
            {!data.patients.length ? <EmptyState>No patient records yet.</EmptyState> : null}
          </div>
          <DemoLink href="/dashboard/patients" label="View patient records" />
        </Panel>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <FeatureLink
          href="/dashboard/billing"
          icon={CreditCard}
          title="Basic billing"
          description="Review patient invoices and follow up on unpaid balances."
        />
        <FeatureLink
          href="/dashboard/reports"
          icon={LineChart}
          title="Monthly reports"
          description="Open the clinic's monthly activity and revenue reports."
        />
      </div>
    </DemoFrame>
  );
}

function PharmacyPlanDashboard({ data }: { data: DashboardData }) {
  const stockAlerts = data.inventory.filter((item) =>
    ["low_stock", "out_of_stock"].includes(item.status),
  );
  const expiringItems = data.inventory.filter((item) => item.status === "expiring");
  const soldItems = data.dailySales.filter((sale) => sale.status === "sold");
  const salesTotal = soldItems.reduce((total, sale) => total + Number(sale.total_amount), 0);

  return (
    <DemoFrame
      eyebrow="Pharmacy plan"
      title={`${data.tenant.name} stock & sales`}
      description="A pharmacy-first workspace for inventory, expiry alerts, daily sales, and receipts."
      accent="green"
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatTile label="Stock items" value={data.inventory.length} icon={Package} accent="green" />
        <StatTile label="Expiry alerts" value={expiringItems.length} icon={AlertTriangle} accent="amber" />
        <StatTile label="Needs restocking" value={stockAlerts.length} icon={Pill} accent="rose" />
        <StatTile label="Sales recorded" value={formatUgandanCurrency(salesTotal)} icon={ShoppingCart} accent="violet" />
      </div>

      <div className="mt-5 grid items-start gap-5 xl:grid-cols-[1.4fr_0.6fr]">
        <Panel title="Stock watch" description="Track quantities, expiry, and items that need attention.">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="border-b border-slate-100 text-xs uppercase text-slate-500">
                <tr>
                  <th className="py-2 pr-3">Medicine</th>
                  <th className="py-2 pr-3">On hand</th>
                  <th className="py-2 pr-3">Expiry</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.inventory.slice(0, 6).map((item) => (
                  <tr key={item.id}>
                    <td className="py-3 pr-3 font-semibold text-slate-900">{item.name}</td>
                    <td className="py-3 pr-3">{item.stock_on_hand}</td>
                    <td className="py-3 pr-3">{item.expiry_date ? formatDate(item.expiry_date) : "Not set"}</td>
                    <td className="py-3 capitalize text-slate-600">{item.status.replace(/_/g, " ")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!data.inventory.length ? <EmptyState>No stock items are listed.</EmptyState> : null}
          </div>
          <DemoLink href="/dashboard/inventory" label="Manage pharmacy inventory" />
        </Panel>

        <div className="space-y-5">
          <Panel title="Expiry desk" description="Prioritize products nearing expiry.">
            <div className="flex items-center gap-3 rounded-lg bg-amber-50 p-4 text-amber-900">
              <AlertTriangle className="size-5 shrink-0" />
              <p className="text-sm font-semibold">
                {expiringItems.length
                  ? `${expiringItems.length} product${expiringItems.length === 1 ? "" : "s"} need an expiry review.`
                  : "No expiry alerts are currently flagged."}
              </p>
            </div>
            <DemoLink href="/dashboard/expiry-alerts" label="Review expiry alerts" />
          </Panel>
          <Panel title="Daily sales sheet" description="Recent completed sales with receipt access.">
            <div className="space-y-3">
              {soldItems.slice(0, 4).map((sale) => (
                <div key={sale.id} className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-slate-900">{sale.item_name}</p>
                    <p className="text-xs text-slate-500">{sale.customer_name ?? "Walk-in customer"}</p>
                  </div>
                  <p className="shrink-0 text-sm font-bold text-slate-800">
                    {formatUgandanCurrency(Number(sale.total_amount))}
                  </p>
                </div>
              ))}
              {!soldItems.length ? <EmptyState>No completed sales are listed.</EmptyState> : null}
            </div>
            <DemoLink href="/dashboard/sales" label="Open sales and receipts" />
          </Panel>
        </div>
      </div>
    </DemoFrame>
  );
}

function DentistryPlanDashboard({ data }: { data: DashboardData }) {
  const unpaidInvoices = data.invoices.filter((invoice) =>
    ["issued", "overdue"].includes(invoice.status),
  );

  return (
    <DemoFrame
      eyebrow="Dentistry plan"
      title={`${data.tenant.name} dental care`}
      description="A patient-focused view of dental appointments, treatment notes, records, and billing reminders."
      accent="violet"
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatTile label="Dental appointments" value={data.appointments.length} icon={CalendarCheck} accent="violet" />
        <StatTile label="Patient records" value={data.patients.length} icon={Users} accent="blue" />
        <StatTile label="Treatment notes" value={data.visitRecords.length} icon={FileText} accent="green" />
        <StatTile label="Billing reminders" value={unpaidInvoices.length} icon={ReceiptText} accent="amber" />
      </div>

      <div className="mt-5 grid items-start gap-5 xl:grid-cols-[0.85fr_1.15fr]">
        <Panel title="Dental appointment board" description="The next visits and the care planned for each patient.">
          <div className="space-y-3">
            {data.appointments.slice(0, 5).map((appointment) => (
              <div key={appointment.id} className="rounded-lg border border-violet-100 bg-violet-50/60 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-bold text-slate-900">
                      {appointment.patient?.full_name ?? patientName(data, appointment.patient_id)}
                    </p>
                    <p className="mt-1 text-sm font-medium text-violet-800">{appointment.reason}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-white px-2.5 py-1 text-xs font-bold text-slate-600">
                    {formatDate(appointment.scheduled_at)}
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  {appointment.doctor?.full_name ?? "Dental team"}
                </p>
              </div>
            ))}
            {!data.appointments.length ? <EmptyState>No dental appointments are scheduled.</EmptyState> : null}
          </div>
          <DemoLink href="/dashboard/appointments" label="View dental appointments" />
        </Panel>

        <div className="space-y-5">
          <Panel title="Recent treatment notes" description="Clinical notes from recent patient visits.">
            <div className="divide-y divide-slate-100">
              {data.visitRecords.slice(0, 4).map((visit) => (
                <div key={visit.id} className="py-3">
                  <p className="font-bold text-slate-900">{patientName(data, visit.patient_id)}</p>
                  <p className="text-sm font-semibold text-violet-800">{visit.visit_type}</p>
                  <p className="mt-1 line-clamp-2 text-sm text-slate-600">{visit.notes}</p>
                </div>
              ))}
              {!data.visitRecords.length ? <EmptyState>No treatment notes are recorded.</EmptyState> : null}
            </div>
            <DemoLink href="/dashboard/consultations" label="Open treatment notes" />
          </Panel>

          <Panel title="Billing reminders" description="Keep follow-up for outstanding treatment bills visible.">
            {unpaidInvoices.slice(0, 3).map((invoice) => (
              <div key={invoice.id} className="flex items-center justify-between gap-3 border-b border-slate-100 py-3 last:border-0">
                <div>
                  <p className="font-semibold text-slate-900">{invoice.customer_name}</p>
                  <p className="text-xs capitalize text-slate-500">{invoice.status}</p>
                </div>
                <p className="text-sm font-bold text-slate-800">
                  {formatUgandanCurrency(Math.max(0, invoice.amount - invoice.paid_amount))}
                </p>
              </div>
            ))}
            {!unpaidInvoices.length ? <EmptyState>No billing reminders are pending.</EmptyState> : null}
            <DemoLink href="/dashboard/billing" label="Review billing reminders" />
          </Panel>
        </div>
      </div>
    </DemoFrame>
  );
}

function GrowingClinicDashboard({ data }: { data: DashboardData }) {
  const onlineStaff = data.branches.reduce((total, branch) => total + branch.staff_online, 0);
  const monthlyRevenue = data.branches.reduce((total, branch) => total + branch.revenue_month, 0);
  const stockAlerts = data.inventory.filter((item) =>
    ["low_stock", "out_of_stock", "expiring"].includes(item.status),
  );

  return (
    <DemoFrame
      eyebrow="Growing clinic"
      title={`${data.tenant.name} operations`}
      description="Coordinate staff access, daily performance, payments, and stock across clinic locations."
      accent="green"
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatTile label="Clinic locations" value={data.branches.length} icon={Activity} accent="green" />
        <StatTile label="Clinical staff" value={data.doctors.length} icon={ShieldCheck} accent="blue" />
        <StatTile label="Staff online" value={onlineStaff} icon={Users} accent="violet" />
        <StatTile label="Monthly branch revenue" value={formatUgandanCurrency(monthlyRevenue)} icon={WalletCards} accent="amber" />
      </div>

      <div className="mt-5 grid items-start gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <Panel title="Location pulse" description="Compare patient activity and reported revenue by branch.">
          <div className="grid gap-3 sm:grid-cols-2">
            {data.branches.map((branch) => (
              <div key={branch.id} className="rounded-lg border border-slate-200 p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-bold text-slate-900">{branch.name}</p>
                  <span className={`rounded-full px-2 py-1 text-xs font-bold capitalize ${branch.status === "attention" ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"}`}>
                    {branch.status}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-500">{branch.region}</p>
                <div className="mt-4 flex justify-between gap-3 text-sm">
                  <span className="text-slate-500">{branch.patients_today} patients</span>
                  <span className="font-semibold text-slate-800">{formatUgandanCurrency(branch.revenue_month)}</span>
                </div>
                <p className="mt-1 text-xs text-slate-500">{branch.staff_online} staff online</p>
              </div>
            ))}
            {!data.branches.length ? <EmptyState>No branch activity is available.</EmptyState> : null}
          </div>
        </Panel>

        <div className="space-y-5">
          <Panel title="Staff access control" description="Review clinical team accounts and role permissions.">
            <div className="space-y-3">
              {data.doctors.slice(0, 4).map((doctor) => (
                <div key={doctor.id} className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-slate-900">{doctor.full_name}</p>
                    <p className="text-sm text-slate-500">{doctor.specialization}</p>
                  </div>
                  <span className="text-xs font-bold capitalize text-slate-600">{doctor.status}</span>
                </div>
              ))}
            </div>
            <DemoLink href="/dashboard/staff" label="Manage staff access" />
          </Panel>
          <div className="grid gap-4 sm:grid-cols-2">
            <FeatureLink
              href="/dashboard/billing"
              icon={CreditCard}
              title="Payments"
              description="Review invoices and collection status."
            />
            <FeatureLink
              href="/dashboard/reports"
              icon={ClipboardCheck}
              title="Daily reports"
              description="Compare performance across locations."
            />
          </div>
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
            <div className="flex items-center gap-2 font-bold text-amber-900">
              <AlertTriangle className="size-4" />
              Stock alerts
            </div>
            <p className="mt-1 text-sm text-amber-800">
              {stockAlerts.length} item{stockAlerts.length === 1 ? "" : "s"} need a stock or expiry check.
            </p>
            <DemoLink href="/dashboard/inventory" label="Review stock" />
          </div>
        </div>
      </div>
    </DemoFrame>
  );
}

function HospitalPlanDashboard({ data }: { data: DashboardData }) {
  const pendingLabs = data.labResults.filter((result) =>
    ["requested", "processing"].includes(result.status),
  );
  const activePrescriptions = data.prescriptions.filter(
    (prescription) => !["collected", "cancelled"].includes(prescription.status),
  );
  const reportPeriod = data.revenue.slice(-4);

  return (
    <DemoFrame
      eyebrow="Hospital plan"
      title={`${data.tenant.name} command center`}
      description="Coordinate admissions, laboratory work, pharmacy operations, and advanced reporting."
      accent="violet"
    >
      <div className="grid gap-5 xl:grid-cols-[1fr_0.72fr]">
        <section className="rounded-xl bg-slate-950 p-6 text-white shadow-sm sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-300">Hospital operations</p>
          <h2 className="mt-3 text-2xl font-black sm:text-3xl">Clinical services at a glance</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300">
            Move between inpatient admissions, diagnostic work, and medication services without losing the wider facility picture.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <DemoLink href="/dashboard/admissions" label="Open admissions" inverted />
            <DemoLink href="/dashboard/labs" label="Open laboratory" inverted />
          </div>
        </section>
        <div className="grid gap-4 sm:grid-cols-2">
          <StatTile label="Patient records" value={data.patients.length} icon={Users} accent="violet" />
          <StatTile label="Lab work in progress" value={pendingLabs.length} icon={FlaskConical} accent="amber" />
          <StatTile label="Active prescriptions" value={activePrescriptions.length} icon={Pill} accent="green" />
          <StatTile label="Reporting periods" value={reportPeriod.length} icon={LineChart} accent="blue" />
        </div>
      </div>

      <div className="mt-5 grid items-start gap-5 xl:grid-cols-3">
        <Panel title="Admissions desk" description="Ward intake, bed movement, and discharge follow-up.">
          <div className="rounded-lg bg-violet-50 p-4">
            <p className="font-bold text-violet-950">Inpatient workflow</p>
            <p className="mt-1 text-sm leading-6 text-violet-800">
              Review active admissions, ward assignments, discharge readiness, and related billing.
            </p>
          </div>
          <DemoLink href="/dashboard/admissions" label="Manage admissions" />
        </Panel>

        <Panel title="Laboratory queue" description="Requested and processing tests that need follow-up.">
          <div className="space-y-3">
            {data.labResults.slice(0, 4).map((result) => (
              <div key={result.id} className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-semibold text-slate-900">{result.test_name}</p>
                  <p className="text-xs text-slate-500">{patientName(data, result.patient_id)}</p>
                </div>
                <span className="text-xs font-bold capitalize text-slate-600">{result.status}</span>
              </div>
            ))}
            {!data.labResults.length ? <EmptyState>No laboratory requests are listed.</EmptyState> : null}
          </div>
          <DemoLink href="/dashboard/labs" label="Open laboratory" />
        </Panel>

        <Panel title="Pharmacy operations" description="Monitor dispensing and essential stock alerts.">
          <div className="space-y-3">
            {data.inventory
              .filter((item) => item.status !== "in_stock")
              .slice(0, 3)
              .map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-slate-900">{item.name}</p>
                  <span className="text-xs font-bold capitalize text-amber-700">{item.status.replace(/_/g, " ")}</span>
                </div>
              ))}
            <p className="rounded-lg bg-emerald-50 p-3 text-sm font-semibold text-emerald-900">
              {activePrescriptions.length} prescription{activePrescriptions.length === 1 ? "" : "s"} awaiting pharmacy follow-up.
            </p>
          </div>
          <DemoLink href="/dashboard/pharmacy" label="Open pharmacy services" />
        </Panel>
      </div>

      <Panel
        className="mt-5"
        title="Advanced reporting"
        description="Review facility revenue trends and operational reports."
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {reportPeriod.map((period) => (
            <div key={period.month} className="rounded-lg bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-500">{period.month}</p>
              <p className="mt-1 font-black text-slate-900">{formatUgandanCurrency(period.revenue)}</p>
              <p className="mt-1 text-xs text-slate-500">{period.appointments} appointments</p>
            </div>
          ))}
          {!reportPeriod.length ? <EmptyState>No reporting data is available yet.</EmptyState> : null}
        </div>
        <DemoLink href="/dashboard/reports" label="Open advanced reports" />
      </Panel>
    </DemoFrame>
  );
}

function DemoFrame({
  accent,
  children,
  description,
  eyebrow,
  title,
}: {
  accent: "blue" | "green" | "violet";
  children: React.ReactNode;
  description: string;
  eyebrow: string;
  title: string;
}) {
  const eyebrowClass = {
    blue: "text-sky-700",
    green: "text-emerald-700",
    violet: "text-violet-700",
  }[accent];

  return (
    <div className="mx-auto max-w-[1400px] pb-8">
      <p className={`text-xs font-black uppercase tracking-[0.2em] ${eyebrowClass}`}>{eyebrow}</p>
      <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">{title}</h1>
      <p className="mt-2 max-w-3xl text-base font-medium leading-7 text-slate-600">{description}</p>
      <div className="mt-6">{children}</div>
    </div>
  );
}

function StatTile({
  accent = "blue",
  icon: Icon,
  label,
  value,
}: {
  accent?: "amber" | "blue" | "green" | "rose" | "violet";
  icon: LucideIcon;
  label: string;
  value: number | string;
}) {
  const accentClasses = {
    amber: "bg-amber-100 text-amber-800",
    blue: "bg-sky-100 text-sky-800",
    green: "bg-emerald-100 text-emerald-800",
    rose: "bg-rose-100 text-rose-800",
    violet: "bg-violet-100 text-violet-800",
  }[accent];

  return (
    <Card>
      <CardContent className="flex min-h-[104px] items-center gap-4">
        <div className={`grid size-11 shrink-0 place-items-center rounded-lg ${accentClasses}`}>
          <Icon className="size-5" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-xl font-black text-slate-950">{value}</p>
          <p className="text-sm font-semibold text-slate-500">{label}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function Panel({
  children,
  className = "",
  description,
  title,
}: {
  children: React.ReactNode;
  className?: string;
  description: string;
  title: string;
}) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

function FeatureLink({
  description,
  href,
  icon: Icon,
  title,
}: {
  description: string;
  href: string;
  icon: LucideIcon;
  title: string;
}) {
  return (
    <Link
      href={href}
      className="block rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-sky-300 hover:bg-sky-50"
    >
      <Icon className="size-5 text-sky-700" />
      <h2 className="mt-3 font-black text-slate-950">{title}</h2>
      <p className="mt-1 text-sm leading-6 text-slate-600">{description}</p>
    </Link>
  );
}

function DemoLink({
  href,
  inverted = false,
  label,
}: {
  href: string;
  inverted?: boolean;
  label: string;
}) {
  return (
    <Link
      href={href}
      className={`mt-4 inline-flex items-center gap-2 text-sm font-bold ${
        inverted ? "text-violet-200 hover:text-white" : "text-sky-700 hover:text-sky-900"
      }`}
    >
      {label}
      <ClipboardCheck className="size-4" />
    </Link>
  );
}

function EmptyState({ children }: { children: React.ReactNode }) {
  return <p className="py-4 text-sm text-slate-500">{children}</p>;
}

function patientName(data: DashboardData, patientId: string) {
  return data.patients.find((patient) => patient.id === patientId)?.full_name ?? "Patient record";
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-UG", {
    day: "numeric",
    month: "short",
  }).format(new Date(value));
}

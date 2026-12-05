import { format } from "date-fns";
import { redirect } from "next/navigation";
import {
  ClipboardList,
  FileText,
  FlaskConical,
  Pill,
  Stethoscope,
  Timer,
} from "lucide-react";
import { PageHeading } from "@/components/dashboard/page-heading";
import { WorkflowActionButton } from "@/components/dashboard/workflow-action-button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getDashboardData } from "@/lib/data/repositories";
import type { Appointment, DashboardData, Doctor } from "@/lib/types";

const appointmentTone = {
  pending: "amber",
  confirmed: "blue",
  completed: "green",
  cancelled: "rose",
} as const;

const doctorTone = {
  available: "green",
  busy: "amber",
  offline: "slate",
} as const;

export default async function ConsultationsPage() {
  const data = await getDashboardData();

  if (data.tenant.tenant_kind === "pharmacy") {
    redirect("/dashboard/prescriptions");
  }

  const today = todayInEastAfrica();
  const todaysAppointments = data.appointments.filter(
    (appointment) => dateKeyInEastAfrica(appointment.scheduled_at) === today,
  );
  const visitRecordsToday = data.visitRecords.filter(
    (visit) => dateKeyInEastAfrica(visit.visited_at) === today,
  );
  const waiting = todaysAppointments.filter(
    (appointment) => appointment.status === "pending" || appointment.status === "confirmed",
  );
  const doctorsInConsultation = data.doctors.filter((doctor) => doctor.status === "busy");
  const completedConsultations = Math.max(
    todaysAppointments.filter((appointment) => appointment.status === "completed").length,
    visitRecordsToday.length,
  );

  return (
    <div>
      <PageHeading
        eyebrow="Consultation desk"
        title="Consultations and doctor schedules"
        description="Doctor workload, active rooms, consultation notes, lab requests, and prescription handoff."
        actions={
          <WorkflowActionButton
            title="New consultation"
            description="Consultation capture is ready for patient, doctor, diagnosis, lab request, prescription, and billing details."
          >
            <Stethoscope className="size-4" />
            New consultation
          </WorkflowActionButton>
        }
      />

      <div className="mb-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <SummaryCard icon={ClipboardList} label="Consultations today" value={String(todaysAppointments.length)} />
        <SummaryCard icon={Stethoscope} label="Active consultations" value={String(doctorsInConsultation.length)} tone="amber" />
        <SummaryCard icon={FileText} label="Completed" value={String(completedConsultations)} tone="green" />
        <SummaryCard icon={Timer} label="Doctor schedules" value={String(data.doctors.length)} />
      </div>

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.65fr)]">
        <Card>
          <CardHeader>
            <CardTitle>Today&apos;s consultation queue</CardTitle>
            <CardDescription>Patients waiting, in consultation, or ready for clinical handoff.</CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto p-0">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-slate-100 bg-slate-50 text-xs uppercase tracking-normal text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Time</th>
                  <th className="px-5 py-3 font-semibold">Patient</th>
                  <th className="px-5 py-3 font-semibold">Doctor</th>
                  <th className="px-5 py-3 font-semibold">Reason</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {(todaysAppointments.length ? todaysAppointments : data.appointments.slice(0, 5)).map((appointment) => (
                  <tr key={appointment.id} className="hover:bg-slate-50/80">
                    <td className="px-5 py-4 font-semibold text-slate-950">
                      {format(new Date(appointment.scheduled_at), "HH:mm")}
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-950">{patientName(data, appointment)}</p>
                      <p className="mt-1 text-xs text-slate-500">{appointment.patient?.phone}</p>
                    </td>
                    <td className="px-5 py-4 text-slate-700">{doctorName(data, appointment)}</td>
                    <td className="px-5 py-4 text-slate-700">{appointment.reason}</td>
                    <td className="px-5 py-4">
                      <Badge tone={appointmentTone[appointment.status]} className="capitalize">
                        {appointment.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>

        <div className="grid gap-5">
          <Card>
            <CardHeader>
              <CardTitle>Rooms and schedules</CardTitle>
              <CardDescription>Doctor status, rooms, and consultation capacity.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3">
              {data.doctors.map((doctor) => (
                <DoctorSchedule key={doctor.id} doctor={doctor} />
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Clinical handoff</CardTitle>
              <CardDescription>Consultation outputs that move work to lab, pharmacy, and EMR.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3">
              <HandoffRow icon={FileText} label="EMR notes" value={`${data.visitRecords.length} visit records`} />
              <HandoffRow icon={FlaskConical} label="Lab requests" value={`${data.labResults.length} requests`} />
              <HandoffRow icon={Pill} label="Prescriptions" value={`${data.clinicalPrescriptions.length} doctor prescriptions`} />
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {waiting.slice(0, 3).map((appointment) => (
          <Card key={appointment.id}>
            <CardContent>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-slate-950">{patientName(data, appointment)}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{appointment.reason}</p>
                </div>
                <Badge tone={appointmentTone[appointment.status]} className="capitalize">
                  {appointment.status}
                </Badge>
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-normal text-slate-400">
                Doctor
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-700">{doctorName(data, appointment)}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function SummaryCard({
  icon: Icon,
  label,
  tone = "blue",
  value,
}: {
  icon: typeof ClipboardList;
  label: string;
  tone?: "blue" | "amber" | "green";
  value: string;
}) {
  const toneClass = {
    amber: "bg-amber-50 text-amber-700",
    blue: "bg-sky-50 text-sky-700",
    green: "bg-emerald-50 text-emerald-700",
  }[tone];

  return (
    <Card>
      <CardContent className="flex items-center gap-4">
        <div className={`grid size-12 place-items-center rounded-lg ${toneClass}`}>
          <Icon className="size-5" />
        </div>
        <div>
          <p className="text-2xl font-semibold text-slate-950">{value}</p>
          <p className="text-sm text-slate-500">{label}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function DoctorSchedule({ doctor }: { doctor: Doctor }) {
  return (
    <div className="rounded-lg border border-slate-100 p-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-950">{doctor.full_name}</p>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            {doctor.specialization} - {doctor.room}
          </p>
        </div>
        <Badge tone={doctorTone[doctor.status]} className="capitalize">
          {doctor.status}
        </Badge>
      </div>
      <p className="mt-3 rounded-lg bg-slate-50 p-2 text-xs font-semibold text-slate-600">
        Mon-Fri - 08:00-16:30 - 30 min slots
      </p>
    </div>
  );
}

function HandoffRow({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof FileText;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-slate-100 p-3">
      <div className="grid size-10 place-items-center rounded-lg bg-sky-50 text-sky-700">
        <Icon className="size-4" />
      </div>
      <div>
        <p className="text-sm font-semibold text-slate-950">{label}</p>
        <p className="mt-1 text-xs text-slate-500">{value}</p>
      </div>
    </div>
  );
}

function patientName(data: DashboardData, appointment: Appointment) {
  return (
    appointment.patient?.full_name ??
    data.patients.find((patient) => patient.id === appointment.patient_id)?.full_name ??
    "Walk-in patient"
  );
}

function doctorName(data: DashboardData, appointment: Appointment) {
  return (
    appointment.doctor?.full_name ??
    data.doctors.find((doctor) => doctor.id === appointment.doctor_id)?.full_name ??
    "Doctor pending"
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

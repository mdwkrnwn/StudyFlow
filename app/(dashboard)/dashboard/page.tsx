import { CalendarDays, CheckCircle2, Clock3 } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <section>
        <p className="text-sm font-medium text-indigo-600">
          Wednesday, December 30, 2026
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
          Good evening, Student 👋
        </h1>

        <p className="mt-2 text-slate-500">
          Ready to make today a productive day?
        </p>
      </section>

      <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <SummaryCard
          title="Tasks Completed"
          value="0 / 8"
          icon={<CheckCircle2 size={22} />}
        />

        <SummaryCard
          title="Study Hours"
          value="0h 00m"
          icon={<Clock3 size={22} />}
        />

        <SummaryCard
          title="Upcoming Exams"
          value="3"
          icon={<CalendarDays size={22} />}
        />
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Welcome to StudyFlow
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Your personal workspace to organize tasks, plan study sessions, and
          track your academic progress.
        </p>
      </section>
    </div>
  );
}

interface SummaryCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
}

function SummaryCard({ title, value, icon }: SummaryCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>

        <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
          {icon}
        </div>
      </div>

      <p className="mt-5 text-3xl font-bold text-slate-900">{value}</p>
    </div>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CalendarDays,
  ClipboardList,
  GraduationCap,
  Timer,
  ChartNoAxesColumn,
  Settings,
  BookOpen,
  PanelLeftClose,
} from "lucide-react";

const navigation = [
  {
    label: "Overview",
    items: [
      {
        name: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    label: "Study Management",
    items: [
      {
        name: "My Tasks",
        href: "/tasks",
        icon: ClipboardList,
      },
      {
        name: "Study Planner",
        href: "/planner",
        icon: CalendarDays,
      },
      {
        name: "Exam Schedule",
        href: "/exams",
        icon: GraduationCap,
      },
    ],
  },
  {
    label: "Productivity",
    items: [
      {
        name: "Focus Timer",
        href: "/focus",
        icon: Timer,
      },
      {
        name: "My Progress",
        href: "/progress",
        icon: ChartNoAxesColumn,
      },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 flex h-screen w-[260px] flex-col border-r border-slate-200 bg-white">
      <div className="flex h-[76px] items-center gap-3 border-b border-slate-100 px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
          <BookOpen size={21} />
        </div>

        <div>
          <h1 className="text-lg font-bold tracking-tight text-slate-900">
            StudyFlow
          </h1>
          <p className="text-xs text-slate-500">Study smarter, not harder</p>
        </div>
      </div>

      <nav className="flex-1 space-y-7 overflow-y-auto px-4 py-6">
        {navigation.map((section) => (
          <div key={section.label}>
            <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {section.label}
            </p>

            <div className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors ${
                      active
                        ? "bg-indigo-50 text-indigo-600"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    <Icon size={19} />
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-slate-100 p-4">
        <Link
          href="/settings"
          className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-600 transition-colors hover:bg-slate-50"
        >
          <Settings size={19} />
          Settings
        </Link>

        <div className="mt-4 flex items-center gap-3 rounded-xl bg-slate-50 p-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-600">
            S
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-slate-900">
              Student
            </p>
            <p className="text-xs text-slate-500">Free Plan</p>
          </div>

          <PanelLeftClose size={17} className="text-slate-400" />
        </div>
      </div>
    </aside>
  );
}

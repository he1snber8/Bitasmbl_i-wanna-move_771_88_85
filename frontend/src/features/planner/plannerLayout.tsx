import Link from "next/link";
import { ReactNode } from "react";

const navigation = [
  { label: "Dashboard", href: "/" },
  { label: "Team members", href: "/team" },
  { label: "Weekly planning", href: "/planning" },
];

export default function PlannerLayout({
  children,
  title,
  subtitle,
}: {
  children: ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <main className="min-h-screen bg-[#f7f7fb] text-slate-900">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-slate-200 bg-white p-6 lg:block">
        <div className="mb-12 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 font-bold text-white">
            P
          </div>
          <div>
            <h2 className="font-bold">Planwise</h2>
            <p className="text-xs text-slate-400">Workspace</p>
          </div>
        </div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Workspace
        </p>
        \
        <nav className="space-y-2">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block rounded-xl px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-violet-50 hover:text-violet-700"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-violet-50 p-4">
          <p className="text-sm font-semibold text-violet-900">
            Keep your team aligned
          </p>
          <p className="mt-1 text-xs leading-5 text-violet-700">
            Plan work, track progress and deliver projects together.
          </p>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="flex flex-col gap-4 border-b border-slate-200 bg-white px-6 py-5 sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-violet-600">
              Workspace / Planner
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight">{title}</h1>
            <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
          </div>

          <div className="flex items-center gap-3">
            <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
              ● Workspace active
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 text-sm font-bold text-violet-700">
              JD
            </div>
          </div>
        </header>

        <section className="p-6 lg:p-10">{children}</section>
      </div>
    </main>
  );
}
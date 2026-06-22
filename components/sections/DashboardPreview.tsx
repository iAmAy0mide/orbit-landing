"use client"

import { useState, useEffect } from "react"
import { Section }             from "@/components/layout/Section"
import { Badge }               from "@/components/ui/Badge"

const tabs = ["Clients", "Invoices", "Deadlines"] as const
type Tab = typeof tabs[number]

type Row = { cells: string[]; badge?: { label: string; variant: "success" | "warning" | "danger" | "neutral" | "primary" } }

const data: Record<Tab, { cols: string[]; rows: Row[] }> = {
  Clients: {
    cols: ["Name", "Active projects", "Revenue", "Status"],
    rows: [
      { cells: ["Acme Corp",     "3 projects", "$8,400"],  badge: { label: "Active",  variant: "success" } },
      { cells: ["Bright Studio", "1 project",  "$1,200"],  badge: { label: "Overdue", variant: "warning" } },
      { cells: ["Nova Labs",     "2 projects", "$5,600"],  badge: { label: "Active",  variant: "success" } },
      { cells: ["Peak Digital",  "On hold",    "$0"],      badge: { label: "Paused",  variant: "neutral" } },
    ],
  },
  Invoices: {
    cols: ["Invoice", "Client", "Amount", "Status"],
    rows: [
      { cells: ["INV-0041", "Acme Corp",     "$2,400"], badge: { label: "Paid",    variant: "success" } },
      { cells: ["INV-0042", "Bright Studio", "$850"],   badge: { label: "Overdue", variant: "warning" } },
      { cells: ["INV-0043", "Nova Labs",     "$3,150"], badge: { label: "Sent",    variant: "primary" } },
      { cells: ["INV-0044", "Peak Digital",  "$1,800"], badge: { label: "Draft",   variant: "neutral" } },
    ],
  },
  Deadlines: {
    cols: ["Project", "Client", "Due", "Status"],
    rows: [
      { cells: ["Brand refresh",  "Acme Corp",     "Aug 14"], badge: { label: "Due soon",    variant: "warning" } },
      { cells: ["Landing page",   "Nova Labs",     "Aug 20"], badge: { label: "On track",    variant: "success" } },
      { cells: ["Copy rewrite",   "Bright Studio", "Aug 8"],  badge: { label: "Overdue",     variant: "danger"  } },
      { cells: ["App UI audit",   "Peak Digital",  "Sep 1"],  badge: { label: "Not started", variant: "neutral" } },
    ],
  },
}

export function DashboardPreview() {
  const [active, setActive] = useState<Tab>("Clients")

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    )
    document.querySelectorAll('.reveal').forEach(el => { el.classList.add('will-animate'); observer.observe(el); })
    return () => observer.disconnect()
  }, [])

  const { cols, rows } = data[active]

  return (
    <Section id="preview" className="bg-surface-raised">
      {/* Header */}
      <div className="text-center max-w-[600px] mx-auto mb-16 reveal">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary mb-4">In action</p>
        <h2 className="text-[2.5rem] font-black tracking-[-0.025em] text-secondary-bold leading-[1.1]">
          Your whole business, one tab.
        </h2>
        <p className="mt-5 text-secondary leading-relaxed text-[1.0625rem]">
          No complex setup. Add a client, create a project, send an invoice —
          it takes minutes, not days.
        </p>
      </div>

      {/* Browser mockup */}
      <div className="reveal mx-auto max-w-[920px] rounded-2xl overflow-hidden"
        style={{ boxShadow: "0 0 0 1px rgba(124,58,237,0.12), 0 32px 80px rgba(13,10,26,0.12), 0 8px 24px rgba(13,10,26,0.06)" }}
      >
        {/* Chrome bar */}
        <div className="flex items-center gap-2 px-5 py-3.5 bg-secondary-bold border-b border-dark-border">
          <span className="h-3 w-3 rounded-full bg-danger/60" />
          <span className="h-3 w-3 rounded-full bg-warning/60" />
          <span className="h-3 w-3 rounded-full bg-success/60" />
          <div className="ml-4 bg-white/8 rounded-md px-3 py-1 text-[11px] text-white/30 font-mono">
            app.orbit.io/dashboard
          </div>
        </div>

        {/* Tab bar */}
        <div className="flex gap-0 border-b border-secondary-border bg-surface px-6">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={`px-5 py-3.5 text-sm font-medium border-b-2 transition-all duration-200 ${
                active === tab
                  ? "border-primary text-primary"
                  : "border-transparent text-secondary hover:text-secondary-bold"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="bg-surface overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-secondary-border bg-surface-raised">
                {cols.map(c => (
                  <th key={c} className="px-6 py-3.5 text-left text-[11px] font-semibold text-secondary uppercase tracking-wider">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr
                  key={i}
                  className="border-b border-secondary-border last:border-0 hover:bg-primary-subtle/40 transition-colors duration-150"
                >
                  <td className="px-6 py-4 font-semibold text-secondary-bold">{row.cells[0]}</td>
                  <td className="px-6 py-4 text-secondary">{row.cells[1]}</td>
                  <td className="px-6 py-4 font-mono text-secondary">{row.cells[2]}</td>
                  <td className="px-6 py-4">
                    {row.badge && <Badge variant={row.badge.variant}>{row.badge.label}</Badge>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bottom bar */}
        <div className="bg-surface border-t border-secondary-border px-6 py-3 flex items-center justify-between">
          <p className="text-[12px] text-secondary">{rows.length} records</p>
          <button className="text-[12px] font-medium text-primary hover:text-primary-bold transition-colors">
            + Add new →
          </button>
        </div>
      </div>
    </Section>
  )
}
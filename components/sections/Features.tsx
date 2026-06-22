"use client"

import { useEffect } from "react"
import { Section }   from "@/components/layout/Section"

const features = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
      </svg>
    ),
    title: "Client hub",
    body: "Every client gets their own space — contacts, briefs, files, notes, and full project history in one place. No more hunting.",
    accent: false,
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
      </svg>
    ),
    title: "Project tracking",
    body: "Create projects, set deadlines, attach briefs, and see everything in progress at a glance. Know exactly where every piece of work stands.",
    accent: false,
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
      </svg>
    ),
    title: "Smart invoicing",
    body: "Generate professional invoices in seconds. Automatic reminders chase late payments — firmly but politely — so you never have to.",
    accent: true,
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
      </svg>
    ),
    title: "Deadline view",
    body: "One timeline across all clients and projects. Never double-book a deadline or miss a delivery again.",
    accent: false,
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
    title: "Revenue dashboard",
    body: "Monthly income, outstanding amounts, your most valuable clients — visible at a glance. Know your numbers without opening a spreadsheet.",
    accent: false,
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
    ),
    title: "Client portal",
    body: "Give clients a private link to view project status, approve deliverables, and download invoices. Coming soon.",
    accent: false,
    soon: true,
  },
]

export function Features() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    )
    document.querySelectorAll('.reveal').forEach(el => { el.classList.add('will-animate'); observer.observe(el); })
    return () => observer.disconnect()
  }, [])

  return (
    <Section id="features" className="bg-surface">
      {/* Header */}
      <div className="text-center max-w-[600px] mx-auto mb-16 reveal">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary mb-4">Features</p>
        <h2 className="text-[2.5rem] font-black tracking-[-0.025em] text-secondary-bold leading-[1.1]">
          Everything you need. Nothing you don't.
        </h2>
        <p className="mt-5 text-secondary leading-relaxed text-[1.0625rem]">
          Orbit is deliberately focused. Every feature exists because a real freelancer
          needed it — no bloat, no enterprise complexity.
        </p>
      </div>

      {/* Feature grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {features.map((f, i) => (
          <div
            key={f.title}
            className={`reveal reveal-delay-${(i % 3) + 1} group relative rounded-2xl p-7 transition-all duration-300 cursor-default ${
              f.accent
                ? "bg-primary text-white shadow-[0_8px_32px_rgba(124,58,237,0.35)]"
                : "bg-surface border border-secondary-border hover:border-primary/30 hover:shadow-hover"
            }`}
          >
            {f.soon && (
              <span className="absolute top-5 right-5 text-[10px] font-semibold uppercase tracking-wider text-secondary px-2 py-0.5 rounded-full border border-secondary-border">
                Soon
              </span>
            )}
            <div className={`mb-5 inline-flex p-2.5 rounded-xl ${
              f.accent
                ? "bg-white/15 text-white"
                : "bg-primary-subtle text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300"
            }`}>
              {f.icon}
            </div>
            <h3 className={`font-bold text-[1.0625rem] mb-2.5 tracking-tight ${f.accent ? "text-white" : "text-secondary-bold"}`}>
              {f.title}
            </h3>
            <p className={`text-sm leading-relaxed ${f.accent ? "text-white/75" : "text-secondary"}`}>
              {f.body}
            </p>
          </div>
        ))}
      </div>
    </Section>
  )
}
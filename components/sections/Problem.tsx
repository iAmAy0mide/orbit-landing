"use client"

import { useEffect } from "react"
import { Section }   from "@/components/layout/Section"

const pains = [
  {
    num: "01",
    heading: "Briefs lost in email threads",
    body: "You spend 20 minutes searching for the attachment a client sent three weeks ago. Every single time. The work suffers. The relationship suffers.",
    stat: "73%",
    statLabel: "of freelancers lose billable hours to disorganisation weekly",
  },
  {
    num: "02",
    heading: "Chasing invoices is humiliating",
    body: "Following up on unpaid invoices feels awkward. So you wait. And wait. Meanwhile your cash flow tightens and your resentment grows.",
    stat: "47 days",
    statLabel: "average time freelancers wait to get paid without automated reminders",
  },
  {
    num: "03",
    heading: "Five tools, zero clarity",
    body: "Notion, Sheets, Wave, Gmail, Calendly — none of them talk to each other. You spend more time maintaining the system than using it.",
    stat: "4.2 hrs",
    statLabel: "per week lost switching between disconnected tools",
  },
]

export function Problem() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.15 }
    )
    document.querySelectorAll('.reveal').forEach(el => { el.classList.add('will-animate'); observer.observe(el); })
    return () => observer.disconnect()
  }, [])

  return (
    <Section className="bg-surface-raised">
      {/* Header */}
      <div className="max-w-[560px] mb-20 reveal">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary mb-4">The problem</p>
        <h2 className="text-[2.5rem] font-black tracking-[-0.025em] text-secondary-bold leading-[1.1]">
          Running your business shouldn't feel like a second job.
        </h2>
        <p className="mt-5 text-secondary leading-relaxed text-[1.0625rem]">
          Most tools are built for agencies. You end up stitching together workarounds
          that burn time and let real work fall through the cracks.
        </p>
      </div>

      {/* Pain points — large numbered layout */}
      <div className="flex flex-col divide-y divide-secondary-border">
        {pains.map((p, i) => (
          <div
            key={p.num}
            className={`reveal reveal-delay-${i + 1} grid md:grid-cols-[1fr_280px] gap-8 py-12 items-start`}
          >
            <div className="flex gap-6 items-start">
              <span className="text-[3rem] font-black text-secondary-border leading-none select-none shrink-0 mt-1">
                {p.num}
              </span>
              <div>
                <h3 className="text-xl font-bold text-secondary-bold mb-3 tracking-tight">{p.heading}</h3>
                <p className="text-secondary leading-relaxed">{p.body}</p>
              </div>
            </div>
            {/* Stat callout */}
            <div
              className="rounded-2xl p-6"
              style={{
                background: "linear-gradient(135deg, #F5F3FF 0%, #EDE9FE 100%)",
                border: "1px solid rgba(124,58,237,0.12)"
              }}
            >
              <p className="text-[2.25rem] font-black text-primary leading-none mb-2">{p.stat}</p>
              <p className="text-[13px] text-primary-text leading-snug">{p.statLabel}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
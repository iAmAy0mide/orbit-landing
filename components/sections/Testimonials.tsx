"use client"

import { useState, useEffect } from "react"
import { Section } from "@/components/layout/Section"
import { cn }      from "@/lib/cn"

const testimonials = [
  {
    quote: "I used to spend Sunday evenings updating spreadsheets and chasing invoices. Orbit fully automated that. I genuinely got my weekends back.",
    name: "Kofi Asante",
    role: "UI/UX Designer",
    location: "Lagos",
    avatar: "KA",
    revenue: "$8,400/mo",
    tag: "Saves 6hrs/week",
  },
  {
    quote: "The invoice reminder alone paid for itself in the first week. A client I'd been too awkward to chase paid within 2 hours of the automatic nudge.",
    name: "Sara Müller",
    role: "Freelance Copywriter",
    location: "Berlin",
    avatar: "SM",
    revenue: "$4,200/mo",
    tag: "Paid 3 days faster",
  },
  {
    quote: "Every tool I tried was either too simple or too complicated. Orbit is exactly the right size for someone running their own thing.",
    name: "James Thornton",
    role: "Frontend Developer",
    location: "London",
    avatar: "JT",
    revenue: "$11,000/mo",
    tag: "Replaced 4 tools",
  },
]

const stars = [1,2,3,4,5]

export function Testimonials() {
  const [active, setActive] = useState(0)

  // Auto-rotate
  useEffect(() => {
    const t = setInterval(() => setActive(a => (a + 1) % testimonials.length), 5000)
    return () => clearInterval(t)
  }, [])

  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible") }),
      { threshold: 0.1 }
    )
    document.querySelectorAll(".reveal").forEach(el => { el.classList.add("will-animate"); observer.observe(el) })
    return () => observer.disconnect()
  }, [])

  const t = testimonials[active]

  return (
    <Section className="bg-surface overflow-hidden">

      {/* Header */}
      <div className="text-center max-w-[540px] mx-auto mb-16 reveal">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary mb-4">Testimonials</p>
        <h2 className="text-[2.5rem] font-black tracking-[-0.025em] text-secondary-bold leading-[1.1]">
          Freelancers who made the switch.
        </h2>
        <p className="mt-4 text-secondary leading-relaxed">
          Real results from real solo freelancers — not agencies, not teams.
        </p>
      </div>

      <div className="reveal max-w-[860px] mx-auto">

        {/* Main featured card */}
        <div
          className="relative rounded-3xl p-10 mb-6 overflow-hidden transition-all duration-500"
          style={{
            background: "linear-gradient(145deg, #0D0A1A 0%, #16112B 100%)",
            boxShadow: "0 0 0 1px rgba(124,58,237,0.2), 0 32px 80px rgba(124,58,237,0.12), 0 8px 24px rgba(0,0,0,0.2)"
          }}
        >
          {/* Orb behind quote */}
          <div
            className="absolute top-[-60px] right-[-60px] w-[260px] h-[260px] rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(124,58,237,0.2) 0%, transparent 70%)", filter: "blur(40px)" }}
          />

          {/* Tag */}
          <div className="mb-8">
            <span
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-primary uppercase tracking-wider px-3 py-1 rounded-full"
              style={{ background: "rgba(124,58,237,0.15)", border: "1px solid rgba(124,58,237,0.25)" }}
            >
              ✦ {t.tag}
            </span>
          </div>

          {/* Stars */}
          <div className="flex gap-1 mb-6">
            {stars.map(s => (
              <svg key={s} width="16" height="16" viewBox="0 0 16 16" fill="#7C3AED">
                <path d="M8 1l1.8 3.6L14 5.2l-3 2.9.7 4.1L8 10.2l-3.7 1.9.7-4.1-3-2.9 4.2-.6z"/>
              </svg>
            ))}
          </div>

          {/* Quote */}
          <blockquote
            className="text-[1.25rem] font-medium text-white leading-[1.6] mb-10 max-w-[680px]"
            key={active}
            style={{ animation: "fadeSlideIn 0.4s cubic-bezier(0.16,1,0.3,1)" }}
          >
            "{t.quote}"
          </blockquote>

          {/* Author row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div
                className="h-12 w-12 rounded-2xl flex items-center justify-center text-white text-sm font-bold shrink-0"
                style={{ background: "linear-gradient(135deg, #7C3AED, #A78BFA)", boxShadow: "0 0 20px rgba(124,58,237,0.4)" }}
              >
                {t.avatar}
              </div>
              <div>
                <p className="text-white font-semibold text-[15px]">{t.name}</p>
                <p className="text-white/40 text-[13px]">{t.role} · {t.location}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-black text-white">{t.revenue}</p>
              <p className="text-[11px] text-white/30 mt-0.5">managed in Orbit</p>
            </div>
          </div>
        </div>

        {/* Selector pills */}
        <div className="flex gap-3 justify-center">
          {testimonials.map((person, i) => (
            <button
              key={person.name}
              onClick={() => setActive(i)}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-2xl border transition-all duration-300 text-left",
                active === i
                  ? "border-primary/40 bg-primary-subtle shadow-[0_0_0_1px_rgba(124,58,237,0.2)]"
                  : "border-secondary-border bg-surface hover:border-primary/20 hover:bg-primary-subtle/50"
              )}
            >
              <div
                className={cn(
                  "h-8 w-8 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 transition-all duration-300",
                  active === i
                    ? "text-white"
                    : "text-secondary bg-secondary-subtle"
                )}
                style={active === i ? { background: "linear-gradient(135deg, #7C3AED, #A78BFA)" } : {}}
              >
                {person.avatar}
              </div>
              <div className="hidden sm:block">
                <p className={cn("text-[13px] font-semibold leading-none mb-0.5", active === i ? "text-primary" : "text-secondary-bold")}>
                  {person.name}
                </p>
                <p className="text-[11px] text-secondary">{person.role}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Progress bar */}
        <div className="mt-5 mx-auto max-w-[200px] h-px bg-secondary-border rounded-full overflow-hidden">
          <div
            key={active}
            className="h-full bg-primary rounded-full"
            style={{ animation: "progress 5s linear forwards" }}
          />
        </div>
      </div>

      <style>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes progress {
          from { width: 0%; }
          to   { width: 100%; }
        }
      `}</style>
    </Section>
  )
}
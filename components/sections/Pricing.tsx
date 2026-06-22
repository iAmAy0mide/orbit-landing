"use client"

import { useEffect } from "react"
import { Button }    from "@/components/ui/Button"
import { Section }   from "@/components/layout/Section"

const included = [
  { label: "Unlimited clients & projects",      hot: false },
  { label: "Professional invoice generation",   hot: false },
  { label: "Automatic payment reminders",       hot: true  },
  { label: "Deadline & project tracker",        hot: false },
  { label: "Revenue & earnings dashboard",      hot: false },
  { label: "Client portal (coming soon)",       hot: false },
  { label: "Founding member badge & community", hot: false },
]

export function Pricing() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    )
    document.querySelectorAll('.reveal').forEach(el => { el.classList.add('will-animate'); observer.observe(el); })
    return () => observer.disconnect()
  }, [])

  return (
    <Section id="pricing" className="bg-surface-raised">
      {/* Header */}
      <div className="text-center max-w-[520px] mx-auto mb-16 reveal">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary mb-4">Pricing</p>
        <h2 className="text-[2.5rem] font-black tracking-[-0.025em] text-secondary-bold leading-[1.1]">
          Simple. No surprises. Ever.
        </h2>
        <p className="mt-5 text-secondary leading-relaxed">
          Free while we're in early access. Lock in the founding rate before public launch.
        </p>
      </div>

      {/* Pricing card */}
      <div className="reveal mx-auto max-w-[440px]">
        <div
          className="relative rounded-3xl p-8 overflow-hidden"
          style={{
            background: "linear-gradient(145deg, #0D0A1A 0%, #16112B 100%)",
            boxShadow: "0 0 0 1px rgba(124,58,237,0.3), 0 32px 80px rgba(124,58,237,0.2), 0 8px 32px rgba(0,0,0,0.3)"
          }}
        >
          {/* Background orb inside card */}
          <div
            className="absolute top-[-60px] right-[-60px] w-[200px] h-[200px] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(124,58,237,0.3) 0%, transparent 70%)", filter: "blur(30px)" }}
          />

          {/* Badge */}
          <div className="relative flex items-center justify-between mb-8">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-primary-subtle bg-primary/20 border border-primary/30 rounded-full px-3 py-1">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Early access — 47 spots left
            </span>
          </div>

          {/* Price */}
          <div className="relative mb-8">
            <p className="text-[12px] font-medium text-white/40 uppercase tracking-wider mb-2">Founding member</p>
            <div className="flex items-baseline gap-2">
              <span className="text-[3.5rem] font-black text-white leading-none">$9</span>
              <div>
                <p className="text-white/60 text-sm">/ month</p>
                <p className="text-white/30 text-xs line-through">$19 after launch</p>
              </div>
            </div>
            <p className="mt-2 text-[13px] text-white/40">Billed monthly · cancel anytime</p>
          </div>

          {/* Features */}
          <ul className="relative flex flex-col gap-3 mb-8">
            {included.map(item => (
              <li key={item.label} className="flex items-center gap-3">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary text-[11px]">
                  ✓
                </span>
                <span className={`text-sm ${item.hot ? "text-white font-medium" : "text-white/60"}`}>
                  {item.label}
                  {item.hot && <span className="ml-2 text-[10px] font-semibold text-primary uppercase tracking-wide">popular</span>}
                </span>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="relative">
            <Button size="lg" className="w-full bg-primary hover:bg-primary-bold text-white">
              Join the waitlist →
            </Button>
            <p className="text-center text-[12px] text-white/30 mt-3">
              Free during beta · Founding rate locked forever
            </p>
          </div>
        </div>
      </div>

      {/* Below card trust line */}
      <p className="reveal text-center text-sm text-secondary mt-10">
        Already trusted by <span className="font-semibold text-secondary-bold">200+ freelancers</span> in 18 countries.
        No credit card required during beta.
      </p>
    </Section>
  )
}
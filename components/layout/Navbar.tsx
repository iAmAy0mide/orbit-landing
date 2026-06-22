"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { cn } from "@/lib/cn"

const links = [
  { label: "Features", href: "#features" },
  { label: "Preview",  href: "#preview"  },
  { label: "Pricing",  href: "#pricing"  },
]

export function Navbar() {
  const [open,     setOpen]     = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active,   setActive]   = useState("")

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      {/* ── Desktop: floating pill navbar ── */}
      <header className="fixed top-5 inset-x-0 z-50 hidden md:flex justify-center pointer-events-none">
        <div
          className={cn(
            "pointer-events-auto flex items-center gap-1 rounded-2xl px-2 py-2 transition-all duration-500",
            scrolled
              ? "bg-[rgba(13,10,26,0.85)] backdrop-blur-2xl shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_8px_40px_rgba(0,0,0,0.4),0_0_80px_rgba(124,58,237,0.08)]"
              : "bg-[rgba(13,10,26,0.5)] backdrop-blur-xl shadow-[0_0_0_1px_rgba(255,255,255,0.06)]"
          )}
        >
          {/* Logo mark */}
          <Link
            href="/"
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-white font-semibold text-[14px] hover:bg-white/5 transition-colors"
          >
            <span
              className="flex h-6 w-6 items-center justify-center rounded-lg text-white text-[11px] font-black"
              style={{ background: "linear-gradient(135deg, #7C3AED, #A78BFA)", boxShadow: "0 0 12px rgba(124,58,237,0.6)" }}
            >
              O
            </span>
            Orbit
          </Link>

          {/* Divider */}
          <span className="w-px h-4 bg-white/10 mx-1" />

          {/* Nav links */}
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setActive(l.href)}
              className={cn(
                "relative px-4 py-1.5 rounded-xl text-[13px] font-medium transition-all duration-200",
                active === l.href
                  ? "text-white bg-white/10"
                  : "text-white/50 hover:text-white hover:bg-white/6"
              )}
            >
              {/* Active dot */}
              {active === l.href && (
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary" />
              )}
              {l.label}
            </Link>
          ))}

          {/* Divider */}
          <span className="w-px h-4 bg-white/10 mx-1" />

          {/* Actions */}
          <Link
            href="#"
            className="px-4 py-1.5 rounded-xl text-[13px] font-medium text-white/50 hover:text-white hover:bg-white/6 transition-all duration-200"
          >
            Log in
          </Link>
          <Link
            href="#"
            className="px-4 py-1.5 rounded-xl text-[13px] font-semibold text-white transition-all duration-200"
            style={{
              background: "linear-gradient(135deg, #7C3AED 0%, #6D28D9 100%)",
              boxShadow: "0 0 0 1px rgba(124,58,237,0.5), 0 2px 12px rgba(124,58,237,0.3)"
            }}
          >
            Get started →
          </Link>
        </div>
      </header>

      {/* ── Mobile: top bar ── */}
      <header className="fixed top-0 inset-x-0 z-50 md:hidden">
        <div
          className="flex items-center justify-between px-5 py-4"
          style={{ background: "rgba(13,10,26,0.9)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}
        >
          <Link href="/" className="flex items-center gap-2 text-white font-semibold text-[15px]">
            <span
              className="flex h-7 w-7 items-center justify-center rounded-xl text-white text-xs font-black"
              style={{ background: "linear-gradient(135deg, #7C3AED, #A78BFA)", boxShadow: "0 0 10px rgba(124,58,237,0.5)" }}
            >
              O
            </span>
            Orbit
          </Link>

          <button
            onClick={() => setOpen(o => !o)}
            aria-label="Toggle menu"
            className="flex flex-col justify-center gap-[5px] w-8 h-8 p-1"
          >
            <span className={cn("block h-px bg-white/70 transition-all duration-300 origin-center", open ? "rotate-45 translate-y-[6px]" : "w-5")} />
            <span className={cn("block h-px bg-white/70 transition-all duration-300 w-3.5", open ? "opacity-0" : "")} />
            <span className={cn("block h-px bg-white/70 transition-all duration-300 origin-center", open ? "-rotate-45 -translate-y-[6px] w-5" : "w-4")}>
            </span>
          </button>
        </div>

        {/* Mobile dropdown */}
        <div
          className={cn(
            "overflow-hidden transition-all duration-300",
            open ? "max-h-[320px] opacity-100" : "max-h-0 opacity-0"
          )}
          style={{ background: "rgba(13,10,26,0.97)", backdropFilter: "blur(24px)" }}
        >
          <div className="px-5 pt-2 pb-6 flex flex-col gap-1">
            {links.map(l => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-xl text-sm text-white/60 hover:text-white hover:bg-white/6 transition-all"
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-3 pt-3 flex flex-col gap-2" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
              <Link href="#" className="px-4 py-2.5 rounded-xl text-sm text-white/60 hover:text-white hover:bg-white/6 transition-all text-center">
                Log in
              </Link>
              <Link
                href="#"
                className="px-4 py-2.5 rounded-xl text-sm font-semibold text-white text-center"
                style={{ background: "linear-gradient(135deg, #7C3AED, #6D28D9)", boxShadow: "0 0 0 1px rgba(124,58,237,0.4)" }}
              >
                Get started →
              </Link>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}
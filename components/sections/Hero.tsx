"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/Button"
import { Badge } from "../ui/Badge"

export function Hero() {
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.target.classList.toggle("visible", e.isIntersecting)),
      { threshold: 0.1 }
    )
    document.querySelectorAll(".reveal").forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="relative min-h-screen bg-dark overflow-hidden flex flex-col justify-between selection:bg-primary selection:text-white">
      
      {/* Dynamic Background Depth Layers */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="orb w-187.5 h-[750px] bg-primary opacity-[0.14] -top-75 left-[50%] -translate-x-[50%]" />
        <div className="orb w-[550px] h-[550px] bg-violet-600 opacity-[0.08] top-[15vh] right-[-150px]" />
        <div className="orb w-[450px] h-[450px] bg-indigo-900 opacity-[0.12] bottom-[10vh] left-[-150px]" />
      </div>

      {/* Modern Grid Texture with Masking */}
      <div 
        className="absolute inset-0 opacity-[0.06] z-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse at 50% 20%, black 40%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 20%, black 40%, transparent 80%)"
        }}
      />

      <div className="relative z-10 flex-1 mx-auto w-full max-w-[var(--max-w-content)] px-6 lg:px-8 pt-32 md:pt-40 flex flex-col items-center">
        
        {/* Eyebrow */}
        <div className="reveal flex items-center mb-6">
          <Badge 
            variant="dark" 
            className="bg-[var(--color-dark-raised)] border border-[var(--color-dark-border)] text-white/80 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide shadow-xs"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)] shadow-[0_0_8px_var(--color-primary)] animate-pulse inline-block mr-2" />
            Built for solo freelancers
          </Badge>
        </div>

        {/* Headline */}
        <h1 className="reveal reveal-delay-1 text-center font-black text-[2.75rem] sm:text-[3.75rem] md:text-[5rem] lg:text-[5.5rem] leading-[1.02] tracking-[-0.04em] text-white max-w-[900px] balance">
          Every client. <br className="sm:hidden" />
          Every invoice. <br />
          <span className="text-gradient drop-shadow-[0_2px_20px_rgba(124,58,237,0.15)]">One calm place.</span>
        </h1>

        {/* Subtitle */}
        <p className="reveal reveal-delay-2 mt-6 text-center text-base sm:text-lg md:text-xl text-[var(--color-dark-muted)] max-w-[560px] leading-relaxed tracking-wide">
          Stop juggling spreadsheets, chasing payments, and losing briefs in email.
          Orbit keeps your freelance business running while you focus on the work.
        </p>

        {/* Action Triggers */}
        <div className="reveal reveal-delay-3 mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto px-4">
          <Button 
            size="lg" 
            className="w-full sm:w-auto bg-[var(--color-primary)] hover:bg-[var(--color-primary-bold)] text-white font-semibold tracking-wide px-8 py-6 rounded-[var(--radius-lg)] shadow-[var(--shadow-glow)] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] group"
          >
            Start for free
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none" className="ml-2 transform group-hover:translate-x-1 transition-transform">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Button>
          <Button 
            size="lg" 
            variant="dark"
            className="w-full sm:w-auto bg-[var(--color-dark-raised)] hover:bg-[var(--color-dark)] text-white font-medium tracking-wide px-8 py-6 rounded-[var(--radius-lg)] border border-[var(--color-dark-border)] hover:border-white/20 transition-all duration-300 backdrop-blur-xs"
          >
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none" className="mr-2 text-[var(--color-primary)]">
              <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M6.5 5.5l4 2.5-4 2.5V5.5z" fill="currentColor"/>
            </svg>
            Watch 90s demo
          </Button>
        </div>

        {/* Trust Badge */}
        <p className="reveal reveal-delay-4 mt-5 text-xs text-white/30 tracking-widest font-medium uppercase">
          Free for up to 3 clients · No card required
        </p>

        {/* App Showcase Preview Window */}
        <div className="reveal reveal-delay-4 mt-16 md:mt-24 w-full max-w-[940px] mx-auto px-2 md:px-0 relative group">
          <div className="absolute inset-0 bg-[var(--color-primary)] opacity-20 rounded-[var(--radius-2xl)] blur-3xl scale-95 group-hover:opacity-25 transition-opacity duration-500" />
          <div
            ref={cardRef}
            className="animate-float rounded-[var(--radius-xl)] md:rounded-[var(--radius-2xl)] overflow-hidden border border-[var(--color-dark-border)] shadow-[var(--shadow-glow)] backdrop-blur-md relative"
            style={{ 
              boxShadow: "0 0 0 1px rgba(124,58,237,0.15), 0 32px 96px rgba(13,10,26,0.7), 0 12px 40px rgba(0,0,0,0.5)" 
            }}
          >
            {/* Window Controls */}
            <div className="flex items-center justify-between px-5 py-4 bg-[var(--color-dark-raised)] border-b border-[var(--color-dark-border)]">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[var(--color-danger)]/70 backdrop-blur-xs border border-red-500/20" />
                <span className="h-3 w-3 rounded-full bg-[var(--color-warning)]/70 backdrop-blur-xs border border-amber-500/20" />
                <span className="h-3 w-3 rounded-full bg-[var(--color-success)]/70 backdrop-blur-xs border border-emerald-500/20" />
              </div>
              <div className="flex-1 max-w-[280px] mx-auto bg-black/40 border border-[var(--color-dark-border)] rounded-[var(--radius-md)] px-4 py-1.5 text-[11px] text-white/40 font-mono text-center tracking-wide select-none">
                app.orbit.io/dashboard
              </div>
              <div className="w-12" /> {/* Layout balancer */}
            </div>

            {/* Inner Dashboard Layout Shell */}
            <div className="grid grid-cols-1 md:grid-cols-[230px_1fr] bg-[var(--color-dark)]" style={{ minHeight: 420 }}>
              
              {/* Internal App Navigation panel */}
              <div className="hidden md:flex border-r border-[var(--color-dark-border)] p-4 flex-col justify-between bg-black/20">
                <div className="flex flex-col gap-1.5">
                  <div className="px-3 py-2.5 mb-4 flex items-center gap-3 border-b border-[var(--color-dark-border)]/50 pb-4">
                    <span className="flex h-8 w-8 items-center justify-center rounded-[var(--radius-md)] bg-linear-to-br from-[var(--color-primary)] to-purple-600 text-white text-sm font-black shadow-md shadow-purple-900/40">O</span>
                    <span className="text-sm font-bold tracking-tight text-white/90">Orbit Studio</span>
                  </div>
                  {[
                    { label: "Dashboard", icon: "⊞", active: true },
                    { label: "Clients",   icon: "◎", active: false },
                    { label: "Projects",  icon: "◈", active: false },
                    { label: "Invoices",  icon: "⊟", active: false },
                    { label: "Settings",  icon: "⊙", active: false },
                  ].map(item => (
                    <div
                      key={item.label}
                      className={`flex items-center gap-3 rounded-[var(--radius-md)] px-3 py-2.5 text-[13px] font-medium tracking-wide transition-all duration-200 cursor-pointer ${
                        item.active
                          ? "bg-[var(--color-primary)] text-white shadow-xs"
                          : "text-white/40 hover:text-white/80 hover:bg-white/5"
                      }`}
                    >
                      <span className={`text-base ${item.active ? "text-white" : "text-white/30"}`}>{item.icon}</span>
                      {item.label}
                    </div>
                  ))}
                </div>
                
                {/* Embedded Profile Status Indicator */}
                <div className="pt-4 border-t border-[var(--color-dark-border)]">
                  <div className="flex items-center gap-3 px-2 py-1.5 rounded-[var(--radius-md)] hover:bg-white/5 transition-colors cursor-pointer">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-purple-500 to-indigo-500 p-px">
                      <div className="h-full w-full rounded-full bg-[var(--color-dark-raised)] flex items-center justify-center text-xs text-purple-300 font-bold">A</div>
                    </div>
                    <div className="truncate">
                      <p className="text-[12px] text-white/90 font-semibold leading-tight">Ayomide</p>
                      <p className="text-[10px] text-white/40 font-mono mt-0.5">@BuildWithAyo</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Functional Interactive Preview Panel */}
              <div className="p-5 md:p-7 bg-gradient-to-b from-[#0F0B24] to-[#0A0818]">
                
                {/* Live Core Metrics Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                  {[
                    { label: "Active clients",  val: "8",       sub: "2 added this month",   color: "text-[var(--color-primary)] bg-purple-500/5 border-purple-500/10" },
                    { label: "Invoiced (Aug)",  val: "$6,400", sub: "↑ 12% vs last month", color: "text-[var(--color-success)] bg-emerald-500/5 border-emerald-500/10" },
                    { label: "Pending payment", val: "$1,850", sub: "2 invoices out",       color: "text-[var(--color-warning)] bg-amber-500/5 border-amber-500/10" },
                  ].map(s => (
                    <div
                      key={s.label}
                      className={`rounded-[var(--radius-xl)] p-4 border transition-all duration-300 hover:bg-white/5 bg-white/[0.02] border-[var(--color-dark-border)]`}
                    >
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-white/30 mb-2">{s.label}</p>
                      <p className="text-2xl md:text-3xl font-black text-white tracking-tight leading-none">{s.val}</p>
                      <p className={`text-[11px] font-medium mt-2 px-2 py-0.5 rounded-md inline-block ${s.color}`}>{s.sub}</p>
                    </div>
                  ))}
                </div>

                {/* Client Operations Registry */}
                <div className="rounded-[var(--radius-xl)] overflow-hidden border border-[var(--color-dark-border)] bg-black/20 backdrop-blur-xs">
                  <div className="grid grid-cols-[1.2fr_1fr_0.8fr_0.8fr] gap-4 px-5 py-3 text-[10px] font-bold uppercase tracking-widest text-white/30 border-b border-[var(--color-dark-border)] bg-white/[0.01]">
                    <span>Client</span>
                    <span>Project</span>
                    <span>Status</span>
                    <span className="text-right">Invoice</span>
                  </div>
                  <div className="divide-y divide-[var(--color-dark-border)]">
                    {[
                      { name: "Acme Corp",     proj: "Brand refresh",   status: "Active",  statusColor: "text-[var(--color-success)] bg-[var(--color-success-subtle)]/10 border-emerald-500/20",  inv: "$2,400" },
                      { name: "Bright Studio", proj: "Landing page",    status: "Overdue", statusColor: "text-[var(--color-danger)] bg-[var(--color-danger-subtle)]/10 border-red-500/20",   inv: "$850"   },
                      { name: "Nova Labs",     proj: "App UI audit",    status: "Active",  statusColor: "text-[var(--color-success)] bg-[var(--color-success-subtle)]/10 border-emerald-500/20",  inv: "$3,150" },
                    ].map(row => (
                      <div
                        key={row.name}
                        className="grid grid-cols-[1.2fr_1fr_0.8fr_0.8fr] gap-4 px-5 py-3.5 items-center text-[13px] hover:bg-white/[0.02] transition-colors"
                      >
                        <span className="font-semibold text-white/90">{row.name}</span>
                        <span className="text-white/40 truncate font-medium">{row.proj}</span>
                        <div>
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${row.statusColor}`}>
                            {row.status}
                          </span>
                        </div>
                        <span className="text-right font-mono font-bold text-white/80">{row.inv}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Strategic Masked Interface Fade Transition */}
      <div className="h-32 bg-gradient-to-b from-transparent to-[var(--color-surface-raised)] relative z-20 -mt-16 pointer-events-none" />
    </section>
  )
}



// "use client"

// import { useEffect, useRef } from "react"
// import { Button } from "@/components/ui/Button"
// import { Badge } from "../ui/Badge"

// export function Hero() {
//   const cardRef = useRef<HTMLDivElement>(null)

//   useEffect(() => {
//     // Scroll reveal setup
//     const observer = new IntersectionObserver(
//       (entries) => entries.forEach(e => e.target.classList.toggle("visible", e.isIntersecting)),
//       { threshold: 0.1 }
//     )
//     document.querySelectorAll(".reveal").forEach(el => observer.observe(el))
//     return () => observer.disconnect()
//   }, [])

//   return (
//     <section className="relative min-h-screen bg-dark overflow-hidden flex flex-col">

//       {/* Background orbs */}
//       <div className="orb w-[600px] h-[600px] bg-primary/20 top-[-200px] left-[50%] translate-x-[-50%]" />
//       <div className="orb w-[400px] h-[400px] bg-violet-800/15 top-[200px] right-[-100px]" />
//       <div className="orb w-[300px] h-[300px] bg-violet-900/20 bottom-[0px] left-[-80px]" />

//       {/* Grid texture overlay */}
//       <div
//         className="absolute inset-0 opacity-[0.03]"
//         style={{
//           backgroundImage: "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
//           backgroundSize: "64px 64px"
//         }}
//       />

//       <div className="relative flex-1 mx-auto w-full max-w-[1120px] px-6 lg:px-8 pt-36 pb-0 flex flex-col items-center">

//         {/* Eyebrow */}
//         <div className="reveal flex items-center gap-2 mb-8">
//           <Badge variant="dark">
//             <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse inline-block" />
//             Built for solo freelancers
//           </Badge>
//         </div>

//         {/* Headline */}
//         <h1 className="reveal reveal-delay-1 text-center font-black text-[3.25rem] md:text-[4.5rem] leading-[1.05] tracking-[-0.03em] text-white max-w-[820px]">
//           Every client.
//           Every invoice.
//           <span className="text-gradient block">One calm place.</span>
//         </h1>

//         {/* Sub */}
//         <p className="reveal reveal-delay-2 mt-6 text-center text-lg text-white/55 max-w-[520px] leading-relaxed">
//           Stop juggling spreadsheets, chasing payments, and losing briefs in email.
//           Orbit keeps your freelance business running while you focus on the work.
//         </p>

//         {/* CTAs */}
//         <div className="reveal reveal-delay-3 mt-10 flex flex-col sm:flex-row items-center gap-3">
//           <Button size="lg">
//             Start for free
//             <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="ml-0.5">
//               <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
//             </svg>
//           </Button>
//           <Button size="lg" variant="dark">
//             <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
//               <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5"/>
//               <path d="M6.5 5.5l4 2.5-4 2.5V5.5z" fill="currentColor"/>
//             </svg>
//             Watch 90s demo
//           </Button>
//         </div>

//         <p className="reveal reveal-delay-4 mt-4 text-xs text-white/30 tracking-wide">
//           Free for up to 3 clients · No card required
//         </p>

//         {/* Hero card — the signature element */}
//         <div className="reveal reveal-delay-4 mt-20 w-full max-w-[860px] mx-auto">
//           <div
//             ref={cardRef}
//             className="animate-float rounded-2xl overflow-hidden"
//             style={{ boxShadow: "0 0 0 1px rgba(124,58,237,0.25), 0 24px 80px rgba(124,58,237,0.2), 0 8px 32px rgba(0,0,0,0.4)" }}
//           >
//             {/* Browser chrome */}
//             <div className="flex items-center gap-2 px-5 py-3.5 bg-dark-raised border-b border-dark-border">
//               <span className="h-3 w-3 rounded-full bg-danger/60" />
//               <span className="h-3 w-3 rounded-full bg-warning/60" />
//               <span className="h-3 w-3 rounded-full bg-success/60" />
//               <div className="ml-4 flex-1 max-w-[220px] bg-white/5 rounded-md px-3 py-1 text-[11px] text-white/30 font-mono">
//                 app.orbit.io/dashboard
//               </div>
//             </div>

//             {/* App shell */}
//             <div className="grid grid-cols-[220px_1fr] bg-dark" style={{ minHeight: 380 }}>
//               {/* Sidebar */}
//               <div className="border-r border-dark-border p-4 flex flex-col gap-1">
//                 <div className="px-3 py-2 mb-3 flex items-center gap-2.5">
//                   <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-white text-xs font-bold">O</span>
//                   <span className="text-sm font-semibold text-white">Orbit</span>
//                 </div>
//                 {[
//                   { label: "Dashboard", icon: "⊞", active: true },
//                   { label: "Clients",   icon: "◎", active: false },
//                   { label: "Projects",  icon: "◈", active: false },
//                   { label: "Invoices",  icon: "⊟", active: false },
//                   { label: "Settings",  icon: "⊙", active: false },
//                 ].map(item => (
//                   <div
//                     key={item.label}
//                     className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] transition-colors ${
//                       item.active
//                         ? "bg-primary/20 text-white font-medium"
//                         : "text-white/40 hover:text-white/70 hover:bg-white/5"
//                     }`}
//                   >
//                     <span className={item.active ? "text-primary" : ""}>{item.icon}</span>
//                     {item.label}
//                   </div>
//                 ))}
//                 <div className="mt-auto pt-4 border-t border-dark-border">
//                   <div className="flex items-center gap-2.5 px-3">
//                     <div className="h-7 w-7 rounded-full bg-primary/30 flex items-center justify-center text-xs text-primary font-bold">A</div>
//                     <div>
//                       <p className="text-[12px] text-white font-medium">Ayomide</p>
//                       <p className="text-[10px] text-white/30">Freelancer</p>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Main content */}
//               <div className="p-6 bg-[#0A0818]">
//                 {/* Stats row */}
//                 <div className="grid grid-cols-3 gap-3 mb-5">
//                   {[
//                     { label: "Active clients",  val: "8",      sub: "2 added this month",  color: "text-primary" },
//                     { label: "Invoiced (Aug)",  val: "$6,400", sub: "↑ 12% vs last month", color: "text-success" },
//                     { label: "Pending payment", val: "$1,850", sub: "2 invoices out",       color: "text-warning" },
//                   ].map(s => (
//                     <div
//                       key={s.label}
//                       className="rounded-xl p-4"
//                       style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
//                     >
//                       <p className="text-[11px] text-white/40 mb-1.5">{s.label}</p>
//                       <p className="text-2xl font-bold text-white leading-none">{s.val}</p>
//                       <p className={`text-[11px] mt-1.5 ${s.color}`}>{s.sub}</p>
//                     </div>
//                   ))}
//                 </div>

//                 {/* Client table */}
//                 <div
//                   className="rounded-xl overflow-hidden"
//                   style={{ border: "1px solid rgba(255,255,255,0.06)" }}
//                 >
//                   <div className="grid grid-cols-[1fr_100px_90px_90px] gap-2 px-4 py-2.5 text-[10px] font-medium uppercase tracking-wider text-white/25"
//                     style={{ background: "rgba(255,255,255,0.02)" }}>
//                     <span>Client</span>
//                     <span>Project</span>
//                     <span>Status</span>
//                     <span className="text-right">Invoice</span>
//                   </div>
//                   {[
//                     { name: "Acme Corp",     proj: "Brand refresh",   status: "Active",  statusColor: "text-success bg-success/10",  inv: "$2,400" },
//                     { name: "Bright Studio", proj: "Landing page",    status: "Overdue", statusColor: "text-warning bg-warning/10",  inv: "$850"   },
//                     { name: "Nova Labs",     proj: "App UI audit",    status: "Active",  statusColor: "text-success bg-success/10",  inv: "$3,150" },
//                   ].map(row => (
//                     <div
//                       key={row.name}
//                       className="grid grid-cols-[1fr_100px_90px_90px] gap-2 px-4 py-3 items-center text-[12px]"
//                       style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}
//                     >
//                       <span className="font-medium text-white">{row.name}</span>
//                       <span className="text-white/40 truncate">{row.proj}</span>
//                       <span>
//                         <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium ${row.statusColor}`}>
//                           {row.status}
//                         </span>
//                       </span>
//                       <span className="text-right font-mono text-white/70">{row.inv}</span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Bottom fade into next section */}
//       <div className="h-24 bg-linear-to-b from-transparent to-surface-raised relative z-10 -mt-px" />
//     </section>
//   )
// }
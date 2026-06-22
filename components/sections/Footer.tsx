import Link from "next/link"

const links = {
  Product: ["Features", "Pricing", "Changelog", "Roadmap"],
  Company: ["About", "Blog", "Careers", "Press"],
  Legal:   ["Privacy", "Terms", "Cookies"],
}

export function Footer() {
  return (
    <footer className="bg-secondary-bold border-t border-dark-border">
      <div className="mx-auto max-w-[1120px] px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-[2fr_1fr_1fr_1fr] gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 text-white font-semibold text-[15px] mb-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary shadow-[0_0_12px_rgba(124,58,237,0.5)] text-white text-sm font-bold">
                O
              </span>
              Orbit
            </div>
            <p className="text-[13px] text-white/40 leading-relaxed max-w-[220px]">
              The freelance business hub built for one — you.
            </p>
            <div className="flex gap-3 mt-6">
              <a href="https://twitter.com/" className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/8 text-white/40 hover:text-white hover:bg-white/15 transition-all text-xs">
                𝕏
              </a>
              <a href="#" className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/8 text-white/40 hover:text-white hover:bg-white/15 transition-all text-xs">
                in
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-white/30 mb-4">{section}</p>
              <ul className="flex flex-col gap-2.5">
                {items.map(item => (
                  <li key={item}>
                    <Link href="#" className="text-[13px] text-white/50 hover:text-white transition-colors duration-150">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-6 border-t border-dark-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[12px] text-white/25">
            © {new Date().getFullYear()} Orbit. Built for freelancers, by a freelancer.
          </p>
          <p className="text-[12px] text-white/25">
            Made with precision in Lagos 🇳🇬
          </p>
        </div>
      </div>
    </footer>
  )
}
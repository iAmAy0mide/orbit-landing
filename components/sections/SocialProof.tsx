import { Section } from "@/components/layout/Section"

const quotes = [
  { text: "Finally deleted my 6-tab spreadsheet.", author: "Kofi A., UI designer" },
  { text: "Got paid 3 days faster just from the reminders.", author: "Sara M., copywriter" },
  { text: "Feels like it was made exactly for how I work.", author: "James T., dev" },
  { text: "The invoice flow alone is worth the price.", author: "Yemi O., brand designer" },
  { text: "I onboarded a new client in under 4 minutes.", author: "Priya S., consultant" },
  { text: "Finally deleted my 6-tab spreadsheet.", author: "Kofi A., UI designer" },
  { text: "Got paid 3 days faster just from the reminders.", author: "Sara M., copywriter" },
  { text: "Feels like it was made exactly for how I work.", author: "James T., dev" },
  { text: "The invoice flow alone is worth the price.", author: "Yemi O., brand designer" },
  { text: "I onboarded a new client in under 4 minutes.", author: "Priya S., consultant" },
]

export function SocialProof() {
  return (
    <section className="w-full py-12 border-y border-secondary-border bg-surface overflow-hidden">
      <div className="flex gap-12 animate-marquee w-max">
        {quotes.map((q, i) => (
          <div key={i} className="flex items-center gap-12 shrink-0">
            <div className="flex flex-col gap-0.5">
              <p className="text-[13px] font-medium text-secondary-bold whitespace-nowrap">"{q.text}"</p>
              <p className="text-[12px] text-secondary whitespace-nowrap">{q.author}</p>
            </div>
            <span className="text-secondary-border text-lg select-none">·</span>
          </div>
        ))}
      </div>
    </section>
  )
}
import { Navbar }           from "@/components/layout/Navbar"
import { Hero }             from "@/components/sections/Hero"
import { SocialProof }      from "@/components/sections/SocialProof"
import { Problem }          from "@/components/sections/Problem"
import { Features }         from "@/components/sections/Features"
import { DashboardPreview } from "@/components/sections/DashboardPreview"
import { Testimonials }     from "@/components/sections/Testimonials"
import { Pricing }          from "@/components/sections/Pricing"
import { Footer }           from "@/components/sections/Footer"

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <Problem />
        <Features />
        <DashboardPreview />
        <Testimonials />
        <Pricing />
      </main>
      <Footer />
    </>
  )
}
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import MarketingSection from "@/components/marketing-section"
import OurWorkSection from "@/components/our-work-section"
import CoachHelpSection from "@/components/coach-help-section"
import ContactCtaSection from "@/components/contact-cta-section"

export default function Page() {
  return (
    <main className="min-h-dvh bg-white text-slate-900">
      <Navbar />
      <div className="pt-20">
        <Hero />
        <MarketingSection />
        <OurWorkSection />
        <CoachHelpSection />
        <ContactCtaSection />
      </div>
    </main>
  )
}

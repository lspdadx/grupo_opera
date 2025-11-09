import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { StatsSection } from "@/components/stats-section"
import { SalesTeamSection } from "@/components/sales-team-section"
import { BuyersSection } from "@/components/buyers-section"
import { TrustedCompaniesSection } from "@/components/trusted-companies-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0e3d]">
      <Header />
      <HeroSection />
      <StatsSection />
      <SalesTeamSection />
      <BuyersSection />
      <TrustedCompaniesSection />
      <HowItWorksSection />
      <CTASection />
      <Footer />
    </div>
  )
}

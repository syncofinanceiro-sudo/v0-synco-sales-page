import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { HowItWorks } from "@/components/how-it-works"
import { Dashboard } from "@/components/dashboard"
import { Testimonials } from "@/components/testimonials"
import { Savings } from "@/components/savings"
import { FAQ } from "@/components/faq"
import { Pricing } from "@/components/pricing"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="gradient-bg min-h-screen">
      <Header />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Dashboard />
        <Testimonials />
        <Savings />
        <FAQ />
        <Pricing />
      </main>
      <Footer />
    </div>
  )
}

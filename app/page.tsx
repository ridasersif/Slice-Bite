import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { MenuSection } from "@/components/menu-section"
import { OffersSection } from "@/components/offers-section"
import { AboutSection } from "@/components/about-section"
import { ReviewsSection } from "@/components/reviews-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <MenuSection />
      <OffersSection />
      <AboutSection />
      <ReviewsSection />
      <ContactSection />
      <Footer />
    </main>
  )
}

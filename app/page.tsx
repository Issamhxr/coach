import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ProgramsSection } from "@/components/programs-section"
import { TransformationsSection } from "@/components/transformations-section"
import { NutritionSection } from "@/components/nutrition-section"
import { ContactSection } from "@/components/contact-section"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ProgramsSection />
      <TransformationsSection />
      <NutritionSection />
      <ContactSection />
      <Footer />
    </main>
  )
}

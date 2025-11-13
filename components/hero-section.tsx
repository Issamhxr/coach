import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/athletic-man-doing-calisthenics-muscle-up-outdoor-.jpg"
          alt="Calisthenics training"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8 animate-fade-in-up">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold leading-tight text-balance">
            Transform Your Body and <span className="text-primary">Mindset</span>
          </h1>
          <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Through strength, balance, and discipline. Professional coaching in calisthenics, bodybuilding, and
            nutrition.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-lg px-8 py-6">
              <a href="https://wa.me/34631902531" target="_blank" rel="noopener noreferrer">
                Start Your Journey
                <ArrowRight className="ml-2" size={20} />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
            >
              <a href="#programs">View Programs</a>
            </Button>
          </div>
          <div className="pt-8 flex flex-col sm:flex-row gap-8 sm:gap-12 justify-center items-center text-sm">
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-primary">5+</div>
              <div className="text-muted-foreground">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-primary">100+</div>
              <div className="text-muted-foreground">Clients Transformed</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-primary">Spain</div>
              <div className="text-muted-foreground">Based</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-primary rounded-full" />
        </div>
      </div>
    </section>
  )
}

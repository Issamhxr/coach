import { Card, CardContent } from "@/components/ui/card"
import { Quote } from "lucide-react"

export function TransformationsSection() {
  const testimonials = [
    {
      name: "Carlos M.",
      result: "Lost 15kg in 4 months",
      quote:
        "The combination of calisthenics and nutrition guidance completely changed my life. I feel stronger and more confident than ever.",
      image: "/fit-man-transformation-before-after.jpg",
    },
    {
      name: "Ana R.",
      result: "Gained 8kg muscle",
      quote:
        "I never thought I could build this much strength with bodyweight training. The personalized approach made all the difference.",
      image: "/athletic-woman-strong-fitness-transformation.jpg",
    },
    {
      name: "Miguel S.",
      result: "First muscle-up achieved",
      quote:
        "From zero pull-ups to muscle-ups in 6 months. The progressive training plan and constant support kept me motivated throughout.",
      image: "/man-doing-muscle-up-calisthenics-achievement.jpg",
    },
  ]

  return (
    <section id="transformations" className="py-20 sm:py-32 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            Real <span className="text-primary">Transformations</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            See what's possible with dedication, proper guidance, and a proven system.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-border overflow-hidden">
              <div className="aspect-square relative">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="font-bold text-lg">{testimonial.name}</div>
                  <div className="text-primary text-sm font-semibold">{testimonial.result}</div>
                </div>
              </div>
              <CardContent className="pt-6">
                <Quote className="text-primary mb-3" size={24} />
                <p className="text-muted-foreground text-sm leading-relaxed">{testimonial.quote}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Motivational Quote */}
        <div className="mt-16 text-center max-w-3xl mx-auto">
          <blockquote className="text-2xl sm:text-3xl font-bold text-balance">
            "The body achieves what the mind believes."
          </blockquote>
          <p className="text-muted-foreground mt-4">Your transformation starts with the decision to begin.</p>
        </div>
      </div>
    </section>
  )
}

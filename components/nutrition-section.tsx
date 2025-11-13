import { Card, CardContent } from "@/components/ui/card"
import { Apple, Droplets, Zap, Shield } from "lucide-react"

export function NutritionSection() {
  const benefits = [
    {
      icon: Zap,
      title: "Natural Energy",
      description: "Quick-absorbing natural sugars for instant fuel",
    },
    {
      icon: Shield,
      title: "Rich in Nutrients",
      description: "Packed with potassium, magnesium, and fiber",
    },
    {
      icon: Droplets,
      title: "Muscle Recovery",
      description: "Anti-inflammatory properties aid recovery",
    },
    {
      icon: Apple,
      title: "Digestive Health",
      description: "High fiber content supports gut health",
    },
  ]

  return (
    <section id="nutrition" className="py-20 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="space-y-6 order-2 lg:order-1">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-balance">
              The Power of <span className="text-primary">Natural Nutrition</span>
            </h2>
            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              Nutrition is the foundation of any transformation. I emphasize whole, natural foods with a special focus
              on dates—nature's perfect pre and post-workout fuel.
            </p>
            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              Dates have been used by athletes for centuries for good reason. They provide sustained energy, support
              muscle recovery, and are packed with essential minerals that enhance performance and overall health.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon
                return (
                  <div key={index} className="flex gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="text-primary" size={20} />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{benefit.title}</h3>
                      <p className="text-sm text-muted-foreground">{benefit.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2">
            <Card className="border-primary/20 overflow-hidden">
              <CardContent className="p-0">
                <img
                  src="/fresh-dates-fruit-healthy-nutrition-natural-food.jpg"
                  alt="Fresh dates and natural nutrition"
                  className="w-full h-full object-cover"
                />
              </CardContent>
            </Card>
            <div className="mt-6 p-6 bg-card rounded-lg border border-border">
              <h3 className="font-bold text-xl mb-2">Nutrition Philosophy</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                I believe in sustainable, enjoyable nutrition that fuels your training and supports your lifestyle. No
                extreme diets—just smart, balanced eating with foods that work for your body.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

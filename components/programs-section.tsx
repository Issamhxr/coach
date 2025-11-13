import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Check } from "lucide-react"

export function ProgramsSection() {
  const programs = [
    {
      title: "Online Coaching",
      description: "Personalized training programs delivered remotely",
      features: [
        "Custom workout plans",
        "Weekly check-ins",
        "Form video analysis",
        "Progress tracking",
        "24/7 WhatsApp support",
      ],
      highlight: false,
    },
    {
      title: "Nutrition Guidance",
      description: "Tailored meal plans for optimal performance",
      features: [
        "Personalized meal plans",
        "Natural food focus",
        "Dates & recovery foods",
        "Macro calculations",
        "Recipe suggestions",
      ],
      highlight: true,
    },
    {
      title: "Complete Transformation",
      description: "Full coaching package for maximum results",
      features: [
        "Training + Nutrition",
        "Daily accountability",
        "Lifestyle coaching",
        "Supplement guidance",
        "Priority support",
      ],
      highlight: false,
    },
  ]

  return (
    <section id="programs" className="py-20 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            Coaching <span className="text-primary">Programs</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Choose the program that fits your goals. All plans include direct WhatsApp access for personalized support.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {programs.map((program, index) => (
            <Card
              key={index}
              className={`relative ${
                program.highlight ? "border-primary shadow-xl shadow-primary/20 scale-105" : "border-border"
              }`}
            >
              {program.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </div>
              )}
              <CardHeader className="space-y-4 pb-8">
                <h3 className="text-2xl font-bold">{program.title}</h3>
                <p className="text-muted-foreground text-sm">{program.description}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                {program.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="text-primary" size={14} />
                    </div>
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </CardContent>
              <CardFooter>
                <Button
                  asChild
                  className={`w-full ${
                    program.highlight ? "bg-accent hover:bg-accent/90" : "bg-primary hover:bg-primary/90"
                  }`}
                >
                  <a href="https://wa.me/34631902531" target="_blank" rel="noopener noreferrer">
                    Contact on WhatsApp
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

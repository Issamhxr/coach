import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MessageCircle, MapPin, Clock } from "lucide-react"

export function ContactSection() {
  return (
    <section id="contact" className="py-20 sm:py-32 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance">
              Ready to <span className="text-primary">Start?</span>
            </h2>
            <p className="text-lg text-muted-foreground text-pretty">
              Let's discuss your goals and create a personalized plan for your transformation.
            </p>
          </div>

          <Card className="border-primary/20 overflow-hidden">
            <CardContent className="p-8 sm:p-12">
              <div className="text-center space-y-8">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <MessageCircle className="text-primary" size={40} />
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-2">Contact Me on WhatsApp</h3>
                  <p className="text-muted-foreground mb-6">Get instant responses and personalized coaching advice</p>
                  <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-lg px-8 py-6">
                    <a href="https://wa.me/34631902531" target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="mr-2" size={20} />
                      Chat on WhatsApp
                    </a>
                  </Button>
                  <p className="text-sm text-muted-foreground mt-4">+34 631 902 531</p>
                </div>

                <div className="grid sm:grid-cols-2 gap-6 pt-8 border-t border-border">
                  <div className="flex items-center gap-3 justify-center sm:justify-start">
                    <MapPin className="text-primary flex-shrink-0" size={20} />
                    <div className="text-left">
                      <div className="font-semibold">Location</div>
                      <div className="text-sm text-muted-foreground">Based in Spain</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 justify-center sm:justify-start">
                    <Clock className="text-primary flex-shrink-0" size={20} />
                    <div className="text-left">
                      <div className="font-semibold">Response Time</div>
                      <div className="text-sm text-muted-foreground">Within 24 hours</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground text-sm">
              Have questions? Don't hesitate to reach out. I'm here to help you achieve your fitness goals.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

import Link from "next/link"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold text-primary mb-4">AMIN HACIB </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Professional coaching in calisthenics, bodybuilding, and nutrition. Transform your body and mindset
              through strength, balance, and discipline.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              <Link href="#about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                About
              </Link>
              <Link href="#programs" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Programs
              </Link>
              <Link
                href="#transformations"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Transformations
              </Link>
              <Link href="#nutrition" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Nutrition
              </Link>
              <Link href="#contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Contact
              </Link>
            </nav>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Get in Touch</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>Based in Spain</p>
              <p>5+ Years Experience</p>
              <a
                href="https://wa.me/34631902531"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-primary hover:underline"
              >
                +34 631 902 531
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>© {currentYear} AMIN HACIB. All rights reserved. Built with passion for fitness.</p>
        </div>
      </div>
    </footer>
  )
}

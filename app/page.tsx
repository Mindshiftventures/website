import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-background/80 backdrop-blur-md z-50 border-b border-border">
        <div className="max-w-[1200px] mx-auto px-5 h-[56px] flex items-center justify-between">
          <Link href="/" className="text-lg text-foreground">
            Mindshift Ventures
          </Link>
          <div className="flex items-center gap-6">
            <Link href="#about" className="text-small text-muted hover:text-foreground transition-colors">
              About
            </Link>
            <Link href="#services" className="text-small text-muted hover:text-foreground transition-colors">
              Services
            </Link>
            <Link href="#contact" className="text-small text-muted hover:text-foreground transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-16 min-h-screen flex items-center">
        <div className="max-w-[1200px] mx-auto px-5 py-12">
          <div className="max-w-[800px]">
            <h1 className="text-3xl md:text-[64px] md:leading-[1.05] text-foreground mb-5">
              Building the future,<br />
              one venture at a time.
            </h1>
            <p className="text-xl text-muted mb-8 max-w-[600px]">
              Mindshift Ventures is a UK-based technology studio. We build innovative 
              software products and partner with ambitious founders to bring ideas to life.
            </p>
            <div className="flex gap-4">
              <Link 
                href="#contact"
                className="inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-white px-6 py-3 rounded-lg text-base font-medium transition-colors"
              >
                Get in Touch
              </Link>
              <Link 
                href="#about"
                className="inline-flex items-center justify-center bg-surface hover:bg-border text-foreground px-6 py-3 rounded-lg text-base font-medium transition-colors"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-12 bg-surface">
        <div className="max-w-[1200px] mx-auto px-5">
          <h2 className="text-2xl text-foreground mb-8">About Us</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-base text-muted mb-5">
                Mindshift Ventures is a technology development company headquartered in the United Kingdom. 
                We specialise in building high-quality software products, from concept through to launch and beyond.
              </p>
              <p className="text-base text-muted mb-5">
                Our team combines deep technical expertise with product thinking to create solutions 
                that matter. We work across mobile, web, and emerging platforms to deliver 
                exceptional user experiences.
              </p>
              <p className="text-base text-muted">
                Whether developing our own ventures or partnering with forward-thinking organisations, 
                we bring the same commitment to quality and innovation to every project.
              </p>
            </div>
            <div className="bg-background rounded-lg p-6">
              <h3 className="text-lg text-foreground mb-4">Our Focus</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <span className="text-base text-muted">Mobile application development (iOS & Android)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <span className="text-base text-muted">Web platforms and SaaS products</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <span className="text-base text-muted">AI and machine learning integration</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <span className="text-base text-muted">Technical consulting and strategy</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-12">
        <div className="max-w-[1200px] mx-auto px-5">
          <h2 className="text-2xl text-foreground mb-8">What We Do</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface rounded-lg p-6">
              <h3 className="text-lg text-foreground mb-3">Product Development</h3>
              <p className="text-base text-muted">
                End-to-end product development from initial concept through design, 
                development, and launch. We build products that users love.
              </p>
            </div>
            <div className="bg-surface rounded-lg p-6">
              <h3 className="text-lg text-foreground mb-3">Venture Building</h3>
              <p className="text-base text-muted">
                We identify opportunities and build our own technology ventures, 
                applying our expertise to create valuable products and services.
              </p>
            </div>
            <div className="bg-surface rounded-lg p-6">
              <h3 className="text-lg text-foreground mb-3">Technical Partnership</h3>
              <p className="text-base text-muted">
                Partner with us to accelerate your product development. We bring 
                technical excellence and product insight to ambitious projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-12 bg-surface">
        <div className="max-w-[1200px] mx-auto px-5">
          <h2 className="text-2xl text-foreground mb-8">Contact Us</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-base text-muted mb-6">
                We&apos;re always interested in hearing about new projects and opportunities. 
                Get in touch to discuss how we can work together.
              </p>
              <div className="space-y-4">
                <div>
                  <h4 className="text-small font-medium text-foreground mb-1">Email</h4>
                  <a 
                    href="mailto:hello@mindshiftventures.uk" 
                    className="text-base text-primary hover:text-primary-hover transition-colors"
                  >
                    hello@mindshiftventures.uk
                  </a>
                </div>
                <div>
                  <h4 className="text-small font-medium text-foreground mb-1">Location</h4>
                  <p className="text-base text-muted">
                    London, United Kingdom
                  </p>
                </div>
                <div>
                  <h4 className="text-small font-medium text-foreground mb-1">Company Registration</h4>
                  <p className="text-base text-muted">
                    Registered in England and Wales
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-background rounded-lg p-6">
              <form 
                action="https://formspree.io/f/placeholder" 
                method="POST"
                className="space-y-4"
              >
                <div>
                  <label htmlFor="name" className="block text-small font-medium text-foreground mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full bg-background border border-border rounded-lg px-4 py-3 text-base text-foreground placeholder:text-muted focus:outline-none focus:border-primary transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-small font-medium text-foreground mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full bg-background border border-border rounded-lg px-4 py-3 text-base text-foreground placeholder:text-muted focus:outline-none focus:border-primary transition-colors"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-small font-medium text-foreground mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    className="w-full bg-background border border-border rounded-lg px-4 py-3 text-base text-foreground placeholder:text-muted focus:outline-none focus:border-primary transition-colors resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary-hover text-white px-6 py-3 rounded-lg text-base font-medium transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-small text-muted">
              © {new Date().getFullYear()} Mindshift Ventures Ltd. All rights reserved.
            </div>
            <div className="flex gap-6">
              <Link href="/privacy" className="text-small text-muted hover:text-foreground transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-small text-muted hover:text-foreground transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

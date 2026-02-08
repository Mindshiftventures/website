import Link from "next/link";

export const metadata = {
  title: "About | Mindshift Ventures",
  description: "Learn about Mindshift Ventures - a technology ventures studio engineering freedom through technology and innovation.",
};

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-[120px] pb-16">
        <div className="max-w-[1200px] mx-auto px-6">
          <h1 className="text-3xl md:text-[56px] md:leading-[1.1] text-foreground mb-6">
            About Mindshift Ventures
          </h1>
          <p className="text-lg text-muted max-w-[700px]">
            A technology ventures studio based in the United Kingdom, building the 
            future through AI-powered products and services.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-surface border-y-2 border-border">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl text-foreground mb-6">Our Mission</h2>
              <p className="text-base text-muted mb-5">
                We exist to engineer freedom through technology and innovation. 
                That means building products that give people more control, more 
                capabilities, and more possibilities.
              </p>
              <p className="text-base text-muted mb-5">
                In a world where technology often feels constraining or overwhelming, 
                we&apos;re creating tools that empower. Products that respect users. 
                Systems that work for people, not the other way around.
              </p>
              <p className="text-base text-muted">
                This isn&apos;t just our business model – it&apos;s our philosophy.
              </p>
            </div>
            <div className="bg-background border-2 border-border p-8">
              <h3 className="text-xl text-foreground mb-6">Core Values</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="text-label text-foreground mb-2">Innovation First</h4>
                  <p className="text-small text-muted">
                    We push boundaries and explore emerging technologies to create 
                    products that define the future.
                  </p>
                </div>
                <div>
                  <h4 className="text-label text-foreground mb-2">Quality Over Speed</h4>
                  <p className="text-small text-muted">
                    We build things properly. No shortcuts, no compromises on 
                    craftsmanship and user experience.
                  </p>
                </div>
                <div>
                  <h4 className="text-label text-foreground mb-2">User Freedom</h4>
                  <p className="text-small text-muted">
                    Technology should empower, not constrain. We design products 
                    that respect user autonomy.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-16">
        <div className="max-w-[1200px] mx-auto px-6">
          <h2 className="text-2xl text-foreground mb-8">What We Do</h2>
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div>
              <h3 className="text-xl text-foreground mb-4">Venture Building</h3>
              <p className="text-base text-muted mb-4">
                We identify opportunities at the intersection of emerging technology 
                and real human needs, then build products to address them.
              </p>
              <p className="text-base text-muted">
                Our ventures span AI-powered productivity tools, developer utilities, 
                and platforms that make complex technology accessible to everyone.
              </p>
            </div>
            <div>
              <h3 className="text-xl text-foreground mb-4">Technology Services</h3>
              <p className="text-base text-muted mb-4">
                We partner with ambitious founders and organizations to accelerate 
                their product development and bring their vision to life.
              </p>
              <p className="text-base text-muted">
                From technical strategy to full-stack development, we provide the 
                expertise needed to build world-class products.
              </p>
            </div>
          </div>

          <div className="bg-surface border-2 border-border p-8">
            <h3 className="text-xl text-foreground mb-6">Technical Expertise</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-label text-foreground mb-3">Technologies</h4>
                <ul className="space-y-2">
                  <li className="text-small text-muted">• Next.js, React, TypeScript</li>
                  <li className="text-small text-muted">• Python, FastAPI, Django</li>
                  <li className="text-small text-muted">• iOS & Android Development</li>
                  <li className="text-small text-muted">• AI/ML Integration (OpenAI, Anthropic)</li>
                  <li className="text-small text-muted">• Cloud Infrastructure (Vercel, AWS)</li>
                </ul>
              </div>
              <div>
                <h4 className="text-label text-foreground mb-3">Capabilities</h4>
                <ul className="space-y-2">
                  <li className="text-small text-muted">• Product Strategy & Design</li>
                  <li className="text-small text-muted">• Full-Stack Development</li>
                  <li className="text-small text-muted">• API Design & Integration</li>
                  <li className="text-small text-muted">• Technical Architecture</li>
                  <li className="text-small text-muted">• DevOps & Deployment</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Info */}
      <section className="py-16 bg-surface border-t-2 border-border">
        <div className="max-w-[1200px] mx-auto px-6">
          <h2 className="text-2xl text-foreground mb-8">Company Information</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-label text-foreground mb-2">Location</h3>
              <p className="text-base text-muted">
                United Kingdom
              </p>
            </div>
            <div>
              <h3 className="text-label text-foreground mb-2">Registration</h3>
              <p className="text-base text-muted">
                Registered in England and Wales
              </p>
            </div>
            <div>
              <h3 className="text-label text-foreground mb-2">Industry</h3>
              <p className="text-base text-muted">
                Technology Ventures & Software Development
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <h2 className="text-2xl text-foreground mb-4">Want to Work With Us?</h2>
          <p className="text-base text-muted mb-8 max-w-[600px] mx-auto">
            We&apos;re always interested in hearing about new projects and partnerships.
          </p>
          <Link 
            href="/contact"
            className="inline-flex items-center justify-center bg-accent hover:bg-accent-dark text-white border-2 border-border px-8 py-4 text-small font-bold uppercase tracking-wide transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}

import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-[120px] pb-16">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="max-w-[900px]">
            <h1 className="text-3xl md:text-[64px] md:leading-[1.1] text-foreground mb-6">
              Engineering Freedom<br />
              Through Technology
            </h1>
            <p className="text-lg text-muted mb-8 max-w-[700px]">
              Mindshift Ventures is a technology ventures studio building AI-powered 
              products and services. We turn ambitious ideas into reality.
            </p>
            <div className="flex gap-4">
              <Link 
                href="/contact"
                className="inline-flex items-center justify-center bg-accent hover:bg-accent-dark text-white border-2 border-border px-6 py-3 text-small font-bold uppercase tracking-wide transition-colors"
              >
                Get in Touch
              </Link>
              <Link 
                href="/about"
                className="inline-flex items-center justify-center bg-transparent hover:bg-border text-foreground border-2 border-border px-6 py-3 text-small font-bold uppercase tracking-wide transition-colors"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-16 bg-surface border-y-2 border-border">
        <div className="max-w-[1200px] mx-auto px-6">
          <h2 className="text-2xl text-foreground mb-8">What We Build</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-background border-2 border-border p-6">
              <h3 className="text-lg text-foreground mb-3">AI-Powered Products</h3>
              <p className="text-base text-muted">
                Leveraging cutting-edge AI and machine learning to create intelligent 
                products that solve real problems.
              </p>
            </div>
            <div className="bg-background border-2 border-border p-6">
              <h3 className="text-lg text-foreground mb-3">Technology Services</h3>
              <p className="text-base text-muted">
                Full-stack development, technical consulting, and product strategy 
                for forward-thinking organizations.
              </p>
            </div>
            <div className="bg-background border-2 border-border p-6">
              <h3 className="text-lg text-foreground mb-3">Innovation Lab</h3>
              <p className="text-base text-muted">
                Experimenting with emerging technologies and building the next 
                generation of digital products.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-16">
        <div className="max-w-[1200px] mx-auto px-6">
          <h2 className="text-2xl text-foreground mb-8">Our Approach</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-base text-muted mb-5">
                We believe technology should empower people, not constrain them. 
                Every product we build is designed with this principle in mind.
              </p>
              <p className="text-base text-muted mb-5">
                Our team combines deep technical expertise with product thinking, 
                design sensibility, and an obsession with quality. We don&apos;t just 
                write code – we craft experiences.
              </p>
              <p className="text-base text-muted">
                Whether developing our own ventures or partnering with ambitious 
                founders, we bring the same commitment to excellence and innovation 
                to every project.
              </p>
            </div>
            <div className="bg-surface border-2 border-border p-6">
              <h3 className="text-lg text-foreground mb-4">Core Capabilities</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-accent mt-2 flex-shrink-0" />
                  <span className="text-base text-muted">Mobile & Web Development</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-accent mt-2 flex-shrink-0" />
                  <span className="text-base text-muted">AI & Machine Learning Integration</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-accent mt-2 flex-shrink-0" />
                  <span className="text-base text-muted">Product Design & Strategy</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-accent mt-2 flex-shrink-0" />
                  <span className="text-base text-muted">Technical Architecture & Infrastructure</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-accent mt-2 flex-shrink-0" />
                  <span className="text-base text-muted">API Development & Integration</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-surface border-t-2 border-border">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <h2 className="text-2xl text-foreground mb-4">Ready to Build Something Great?</h2>
          <p className="text-base text-muted mb-8 max-w-[600px] mx-auto">
            Let&apos;s discuss how we can help bring your ideas to life.
          </p>
          <Link 
            href="/contact"
            className="inline-flex items-center justify-center bg-accent hover:bg-accent-dark text-white border-2 border-border px-8 py-4 text-small font-bold uppercase tracking-wide transition-colors"
          >
            Start a Conversation
          </Link>
        </div>
      </section>
    </div>
  );
}

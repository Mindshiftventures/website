import Link from "next/link";

export const metadata = {
  title: "Terms of Service | Mindshift Ventures",
  description: "Terms of service for Mindshift Ventures Ltd.",
};

export default function Terms() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-background/80 backdrop-blur-md z-50 border-b border-border">
        <div className="max-w-[1200px] mx-auto px-5 h-[56px] flex items-center justify-between">
          <Link href="/" className="text-lg text-foreground">
            Mindshift Ventures
          </Link>
        </div>
      </nav>

      {/* Content */}
      <main className="pt-16 py-12">
        <div className="max-w-[800px] mx-auto px-5">
          <h1 className="text-2xl text-foreground mb-8">Terms of Service</h1>
          
          <div className="space-y-6 text-base text-muted">
            <p>
              <strong className="text-foreground">Last updated:</strong> January 2025
            </p>

            <section>
              <h2 className="text-lg text-foreground mb-3">1. Acceptance of Terms</h2>
              <p>
                By accessing and using the Mindshift Ventures website, you accept and agree to be bound 
                by the terms and provisions of this agreement. If you do not agree to these terms, 
                please do not use our website.
              </p>
            </section>

            <section>
              <h2 className="text-lg text-foreground mb-3">2. Use of Website</h2>
              <p>
                This website is provided for informational purposes about Mindshift Ventures Ltd and our 
                services. You agree to use this website only for lawful purposes and in a way that does 
                not infringe upon the rights of others.
              </p>
            </section>

            <section>
              <h2 className="text-lg text-foreground mb-3">3. Intellectual Property</h2>
              <p>
                All content on this website, including text, graphics, logos, and software, is the 
                property of Mindshift Ventures Ltd and is protected by intellectual property laws. 
                You may not reproduce, distribute, or create derivative works without our written permission.
              </p>
            </section>

            <section>
              <h2 className="text-lg text-foreground mb-3">4. Limitation of Liability</h2>
              <p>
                Mindshift Ventures Ltd shall not be liable for any indirect, incidental, special, 
                consequential, or punitive damages arising out of your access to or use of this website.
              </p>
            </section>

            <section>
              <h2 className="text-lg text-foreground mb-3">5. Third-Party Links</h2>
              <p>
                Our website may contain links to third-party websites. We are not responsible for the 
                content or practices of any linked websites.
              </p>
            </section>

            <section>
              <h2 className="text-lg text-foreground mb-3">6. Changes to Terms</h2>
              <p>
                We reserve the right to modify these terms at any time. Continued use of the website 
                after changes constitutes acceptance of the modified terms.
              </p>
            </section>

            <section>
              <h2 className="text-lg text-foreground mb-3">7. Governing Law</h2>
              <p>
                These terms shall be governed by and construed in accordance with the laws of England 
                and Wales, without regard to its conflict of law provisions.
              </p>
            </section>

            <section>
              <h2 className="text-lg text-foreground mb-3">8. Contact</h2>
              <p>
                For questions about these terms, please contact us at:{" "}
                <a href="mailto:hello@mindshiftventures.uk" className="text-primary hover:text-primary-hover">
                  hello@mindshiftventures.uk
                </a>
              </p>
            </section>
          </div>

          <div className="mt-12">
            <Link href="/" className="text-primary hover:text-primary-hover transition-colors">
              ← Back to Home
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

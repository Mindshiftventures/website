import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | Mindshift Ventures",
  description: "Privacy policy for Mindshift Ventures Ltd.",
};

export default function Privacy() {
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
          <h1 className="text-2xl text-foreground mb-8">Privacy Policy</h1>
          
          <div className="space-y-6 text-base text-muted">
            <p>
              <strong className="text-foreground">Last updated:</strong> January 2025
            </p>

            <section>
              <h2 className="text-lg text-foreground mb-3">1. Introduction</h2>
              <p>
                Mindshift Ventures Ltd (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is committed to protecting your privacy. 
                This policy explains how we collect, use, and safeguard your information when you visit our website 
                or use our services.
              </p>
            </section>

            <section>
              <h2 className="text-lg text-foreground mb-3">2. Information We Collect</h2>
              <p className="mb-3">We may collect the following types of information:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Contact information (name, email address) when you submit our contact form</li>
                <li>Usage data and analytics to improve our website</li>
                <li>Any other information you choose to provide</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg text-foreground mb-3">3. How We Use Your Information</h2>
              <p className="mb-3">We use the information we collect to:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Respond to your inquiries and communications</li>
                <li>Improve our website and services</li>
                <li>Comply with legal obligations</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg text-foreground mb-3">4. Data Security</h2>
              <p>
                We implement appropriate technical and organisational measures to protect your personal 
                information against unauthorised access, alteration, disclosure, or destruction.
              </p>
            </section>

            <section>
              <h2 className="text-lg text-foreground mb-3">5. Your Rights</h2>
              <p>
                Under UK data protection law, you have rights including access to your data, rectification, 
                erasure, and the right to object to processing. To exercise these rights, please contact us.
              </p>
            </section>

            <section>
              <h2 className="text-lg text-foreground mb-3">6. Contact Us</h2>
              <p>
                If you have questions about this privacy policy, please contact us at:{" "}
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

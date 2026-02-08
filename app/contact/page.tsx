export const metadata = {
  title: "Contact | Mindshift Ventures",
  description: "Get in touch with Mindshift Ventures. Let's discuss how we can help bring your ideas to life.",
};

export default function Contact() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-[120px] pb-16">
        <div className="max-w-[1200px] mx-auto px-6">
          <h1 className="text-3xl md:text-[56px] md:leading-[1.1] text-foreground mb-6">
            Get in Touch
          </h1>
          <p className="text-lg text-muted max-w-[700px]">
            We&apos;re always interested in hearing about new projects, partnerships, 
            and opportunities. Let&apos;s start a conversation.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="pb-16">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-2xl text-foreground mb-8">Contact Information</h2>
              
              <div className="space-y-8">
                <div className="bg-surface border-2 border-border p-6">
                  <h3 className="text-label text-foreground mb-3">Email</h3>
                  <a 
                    href="mailto:contact@mindshiftventures.com" 
                    className="text-base text-accent hover:text-accent-dark transition-colors break-all"
                  >
                    contact@mindshiftventures.com
                  </a>
                  <p className="text-small text-muted mt-3">
                    For general inquiries, partnership opportunities, and project discussions.
                  </p>
                </div>

                <div className="bg-surface border-2 border-border p-6">
                  <h3 className="text-label text-foreground mb-3">Location</h3>
                  <p className="text-base text-muted mb-2">
                    United Kingdom
                  </p>
                  <p className="text-small text-muted">
                    We operate remotely with team members across the UK.
                  </p>
                </div>

                <div className="bg-surface border-2 border-border p-6">
                  <h3 className="text-label text-foreground mb-3">Business Hours</h3>
                  <p className="text-base text-muted mb-2">
                    Monday - Friday: 9:00 AM - 6:00 PM GMT
                  </p>
                  <p className="text-small text-muted">
                    We typically respond within 24-48 hours.
                  </p>
                </div>

                <div className="bg-surface border-2 border-border p-6">
                  <h3 className="text-label text-foreground mb-3">Company Details</h3>
                  <div className="space-y-2">
                    <p className="text-base text-muted">
                      <span className="font-bold">Name:</span> Mindshift Ventures Ltd
                    </p>
                    <p className="text-base text-muted">
                      <span className="font-bold">Registration:</span> England and Wales
                    </p>
                    <p className="text-base text-muted">
                      <span className="font-bold">Industry:</span> Technology & Software Development
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-2xl text-foreground mb-8">Send Us a Message</h2>
              
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-label text-foreground mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full bg-surface border-2 border-border px-4 py-3 text-base text-foreground placeholder:text-muted focus:outline-none focus:border-accent transition-colors"
                    placeholder="John Smith"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-label text-foreground mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full bg-surface border-2 border-border px-4 py-3 text-base text-foreground placeholder:text-muted focus:outline-none focus:border-accent transition-colors"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-label text-foreground mb-2">
                    Company (Optional)
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    className="w-full bg-surface border-2 border-border px-4 py-3 text-base text-foreground placeholder:text-muted focus:outline-none focus:border-accent transition-colors"
                    placeholder="Your Company"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-label text-foreground mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    className="w-full bg-surface border-2 border-border px-4 py-3 text-base text-foreground placeholder:text-muted focus:outline-none focus:border-accent transition-colors"
                    placeholder="What would you like to discuss?"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-label text-foreground mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    required
                    className="w-full bg-surface border-2 border-border px-4 py-3 text-base text-foreground placeholder:text-muted focus:outline-none focus:border-accent transition-colors resize-none"
                    placeholder="Tell us about your project or inquiry..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-accent hover:bg-accent-dark text-white border-2 border-border px-6 py-4 text-small font-bold uppercase tracking-wide transition-colors"
                >
                  Send Message
                </button>

                <p className="text-small text-muted">
                  By submitting this form, you agree to our{" "}
                  <a href="/privacy" className="text-accent hover:text-accent-dark">
                    Privacy Policy
                  </a>
                  .
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Additional CTA */}
      <section className="py-16 bg-surface border-t-2 border-border">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-background border-2 border-border p-8">
              <h3 className="text-xl text-foreground mb-4">Partnership Inquiries</h3>
              <p className="text-base text-muted mb-4">
                Interested in partnering with us on a venture or project? We&apos;re 
                always open to exploring new collaborations.
              </p>
              <p className="text-small text-muted">
                Email us at{" "}
                <a href="mailto:partnerships@mindshiftventures.com" className="text-accent hover:text-accent-dark">
                  partnerships@mindshiftventures.com
                </a>
              </p>
            </div>
            <div className="bg-background border-2 border-border p-8">
              <h3 className="text-xl text-foreground mb-4">Media & Press</h3>
              <p className="text-base text-muted mb-4">
                For media inquiries, press releases, or interview requests, please 
                reach out to our communications team.
              </p>
              <p className="text-small text-muted">
                Email us at{" "}
                <a href="mailto:press@mindshiftventures.com" className="text-accent hover:text-accent-dark">
                  press@mindshiftventures.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export const metadata = {
  title: "Privacy Policy | Mindshift Ventures",
  description: "Privacy Policy for Mindshift Ventures. Learn how we collect, use, and protect your personal information.",
};

export default function Privacy() {
  const lastUpdated = "February 8, 2026";

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-[120px] pb-16 bg-surface border-b-2 border-border">
        <div className="max-w-[900px] mx-auto px-6">
          <h1 className="text-3xl md:text-[48px] md:leading-[1.1] text-foreground mb-4">
            Privacy Policy
          </h1>
          <p className="text-base text-muted">
            Last Updated: {lastUpdated}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="max-w-[900px] mx-auto px-6">
          <div className="space-y-12">
            {/* Introduction */}
            <div>
              <h2 className="text-2xl text-foreground mb-4">Introduction</h2>
              <p className="text-base text-muted mb-4">
                Mindshift Ventures Ltd (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting 
                your privacy. This Privacy Policy explains how we collect, use, disclose, and 
                safeguard your information when you visit our website or use our services.
              </p>
              <p className="text-base text-muted">
                Please read this privacy policy carefully. If you do not agree with the terms 
                of this privacy policy, please do not access our website or use our services.
              </p>
            </div>

            {/* Information We Collect */}
            <div>
              <h2 className="text-2xl text-foreground mb-4">Information We Collect</h2>
              
              <h3 className="text-xl text-foreground mb-3 mt-6">Personal Information</h3>
              <p className="text-base text-muted mb-4">
                We may collect personal information that you voluntarily provide to us when you:
              </p>
              <ul className="space-y-2 mb-4">
                <li className="text-base text-muted">• Express interest in our products or services</li>
                <li className="text-base text-muted">• Contact us via email or contact forms</li>
                <li className="text-base text-muted">• Subscribe to our newsletter or communications</li>
                <li className="text-base text-muted">• Use our applications or services</li>
              </ul>
              <p className="text-base text-muted">
                This information may include your name, email address, company name, phone number, 
                and any other information you choose to provide.
              </p>

              <h3 className="text-xl text-foreground mb-3 mt-6">Automatically Collected Information</h3>
              <p className="text-base text-muted mb-4">
                When you visit our website, we may automatically collect certain information about 
                your device, including:
              </p>
              <ul className="space-y-2">
                <li className="text-base text-muted">• IP address and browser type</li>
                <li className="text-base text-muted">• Operating system and device information</li>
                <li className="text-base text-muted">• Pages visited and time spent on pages</li>
                <li className="text-base text-muted">• Referring website addresses</li>
              </ul>
            </div>

            {/* How We Use Your Information */}
            <div>
              <h2 className="text-2xl text-foreground mb-4">How We Use Your Information</h2>
              <p className="text-base text-muted mb-4">
                We use the information we collect to:
              </p>
              <ul className="space-y-2">
                <li className="text-base text-muted">• Respond to your inquiries and provide customer support</li>
                <li className="text-base text-muted">• Deliver and improve our products and services</li>
                <li className="text-base text-muted">• Send you updates, newsletters, and marketing communications (with your consent)</li>
                <li className="text-base text-muted">• Analyze usage patterns and improve our website</li>
                <li className="text-base text-muted">• Comply with legal obligations and protect our rights</li>
                <li className="text-base text-muted">• Prevent fraud and maintain security</li>
              </ul>
            </div>

            {/* Disclosure of Your Information */}
            <div>
              <h2 className="text-2xl text-foreground mb-4">Disclosure of Your Information</h2>
              <p className="text-base text-muted mb-4">
                We may share your information in the following circumstances:
              </p>
              <ul className="space-y-2 mb-4">
                <li className="text-base text-muted">
                  <span className="font-bold">Service Providers:</span> We may share information with third-party 
                  service providers who perform services on our behalf (e.g., hosting, analytics, email delivery).
                </li>
                <li className="text-base text-muted">
                  <span className="font-bold">Business Transfers:</span> In connection with any merger, sale of 
                  company assets, financing, or acquisition of all or a portion of our business.
                </li>
                <li className="text-base text-muted">
                  <span className="font-bold">Legal Requirements:</span> When required by law or to protect our 
                  rights, property, or safety, or that of others.
                </li>
                <li className="text-base text-muted">
                  <span className="font-bold">With Your Consent:</span> We may share information with your explicit 
                  consent for specific purposes.
                </li>
              </ul>
              <p className="text-base text-muted">
                We do not sell your personal information to third parties.
              </p>
            </div>

            {/* Data Security */}
            <div>
              <h2 className="text-2xl text-foreground mb-4">Data Security</h2>
              <p className="text-base text-muted mb-4">
                We implement appropriate technical and organizational security measures to protect 
                your personal information against unauthorized access, alteration, disclosure, or 
                destruction.
              </p>
              <p className="text-base text-muted">
                However, no method of transmission over the Internet or electronic storage is 100% 
                secure. While we strive to use commercially acceptable means to protect your personal 
                information, we cannot guarantee its absolute security.
              </p>
            </div>

            {/* Data Retention */}
            <div>
              <h2 className="text-2xl text-foreground mb-4">Data Retention</h2>
              <p className="text-base text-muted">
                We retain your personal information only for as long as necessary to fulfill the 
                purposes outlined in this Privacy Policy, unless a longer retention period is required 
                or permitted by law. When we no longer need your information, we will securely delete 
                or anonymize it.
              </p>
            </div>

            {/* Your Rights */}
            <div>
              <h2 className="text-2xl text-foreground mb-4">Your Rights</h2>
              <p className="text-base text-muted mb-4">
                Depending on your location, you may have certain rights regarding your personal 
                information, including:
              </p>
              <ul className="space-y-2">
                <li className="text-base text-muted">• <span className="font-bold">Access:</span> Request access to your personal information</li>
                <li className="text-base text-muted">• <span className="font-bold">Correction:</span> Request correction of inaccurate information</li>
                <li className="text-base text-muted">• <span className="font-bold">Deletion:</span> Request deletion of your personal information</li>
                <li className="text-base text-muted">• <span className="font-bold">Opt-out:</span> Opt-out of marketing communications</li>
                <li className="text-base text-muted">• <span className="font-bold">Data Portability:</span> Request a copy of your data in a portable format</li>
              </ul>
              <p className="text-base text-muted mt-4">
                To exercise these rights, please contact us at{" "}
                <a href="mailto:privacy@mindshiftventures.com" className="text-accent hover:text-accent-dark">
                  privacy@mindshiftventures.com
                </a>
              </p>
            </div>

            {/* Cookies */}
            <div>
              <h2 className="text-2xl text-foreground mb-4">Cookies and Tracking</h2>
              <p className="text-base text-muted mb-4">
                We may use cookies and similar tracking technologies to collect information about 
                your browsing activities. Cookies are small data files stored on your device.
              </p>
              <p className="text-base text-muted">
                You can control cookies through your browser settings. However, disabling cookies 
                may affect your ability to use certain features of our website.
              </p>
            </div>

            {/* Third-Party Links */}
            <div>
              <h2 className="text-2xl text-foreground mb-4">Third-Party Links</h2>
              <p className="text-base text-muted">
                Our website may contain links to third-party websites. We are not responsible for 
                the privacy practices of these external sites. We encourage you to review their 
                privacy policies before providing any personal information.
              </p>
            </div>

            {/* Children's Privacy */}
            <div>
              <h2 className="text-2xl text-foreground mb-4">Children&apos;s Privacy</h2>
              <p className="text-base text-muted">
                Our services are not directed to individuals under the age of 16. We do not knowingly 
                collect personal information from children. If you believe we have collected information 
                from a child, please contact us immediately.
              </p>
            </div>

            {/* International Users */}
            <div>
              <h2 className="text-2xl text-foreground mb-4">International Data Transfers</h2>
              <p className="text-base text-muted">
                Your information may be transferred to and processed in countries other than your country 
                of residence. These countries may have data protection laws that differ from those of your 
                country. We take appropriate measures to ensure your information receives adequate protection.
              </p>
            </div>

            {/* Changes to Policy */}
            <div>
              <h2 className="text-2xl text-foreground mb-4">Changes to This Privacy Policy</h2>
              <p className="text-base text-muted">
                We may update this Privacy Policy from time to time. We will notify you of any changes 
                by posting the new Privacy Policy on this page and updating the &quot;Last Updated&quot; date. 
                You are advised to review this Privacy Policy periodically for any changes.
              </p>
            </div>

            {/* Contact */}
            <div className="bg-surface border-2 border-border p-8">
              <h2 className="text-2xl text-foreground mb-4">Contact Us</h2>
              <p className="text-base text-muted mb-4">
                If you have any questions about this Privacy Policy or our data practices, please 
                contact us:
              </p>
              <div className="space-y-2">
                <p className="text-base text-muted">
                  <span className="font-bold">Email:</span>{" "}
                  <a href="mailto:privacy@mindshiftventures.com" className="text-accent hover:text-accent-dark">
                    privacy@mindshiftventures.com
                  </a>
                </p>
                <p className="text-base text-muted">
                  <span className="font-bold">Company:</span> Mindshift Ventures Ltd
                </p>
                <p className="text-base text-muted">
                  <span className="font-bold">Location:</span> United Kingdom
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

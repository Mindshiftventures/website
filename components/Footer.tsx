import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-surface border-t-2 border-border py-8">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          <div>
            <h3 className="text-lg font-bold text-foreground mb-3">Mindshift Ventures</h3>
            <p className="text-small text-muted max-w-[400px]">
              Technology ventures studio building AI-powered products and services.
              Engineering freedom through technology and innovation.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="text-label text-foreground mb-3">Company</h4>
              <div className="flex flex-col gap-2">
                <Link href="/" className="text-small text-muted hover:text-foreground transition-colors">
                  Home
                </Link>
                <Link href="/about" className="text-small text-muted hover:text-foreground transition-colors">
                  About
                </Link>
                <Link href="/contact" className="text-small text-muted hover:text-foreground transition-colors">
                  Contact
                </Link>
              </div>
            </div>
            <div>
              <h4 className="text-label text-foreground mb-3">Legal</h4>
              <div className="flex flex-col gap-2">
                <Link href="/privacy" className="text-small text-muted hover:text-foreground transition-colors">
                  Privacy Policy
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t-2 border-border">
          <p className="text-small text-muted">
            © {new Date().getFullYear()} Mindshift Ventures Ltd. All rights reserved. Registered in England and Wales.
          </p>
        </div>
      </div>
    </footer>
  );
}

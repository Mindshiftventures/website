import Link from "next/link";

export default function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-surface z-50 border-b-2 border-border">
      <div className="max-w-[1200px] mx-auto px-6 h-[72px] flex items-center justify-between">
        <Link href="/" className="text-lg font-bold text-foreground uppercase tracking-wide hover:text-accent transition-colors">
          Mindshift Ventures
        </Link>
        <div className="flex items-center gap-8">
          <Link href="/" className="text-small text-foreground uppercase tracking-wide hover:text-accent transition-colors">
            Home
          </Link>
          <Link href="/about" className="text-small text-foreground uppercase tracking-wide hover:text-accent transition-colors">
            About
          </Link>
          <Link href="/contact" className="text-small text-foreground uppercase tracking-wide hover:text-accent transition-colors">
            Contact
          </Link>
          <Link href="/privacy" className="text-small text-muted uppercase tracking-wide hover:text-foreground transition-colors">
            Privacy
          </Link>
        </div>
      </div>
    </nav>
  );
}

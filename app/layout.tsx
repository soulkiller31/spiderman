import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "TechBuddy31 | Website Development in Jaipur", template: "%s | TechBuddy31" },
  description: "TechBuddy31 designs and develops business websites, landing pages and online stores in Jaipur, Rajasthan. Call 7850009815.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        <header className="shell site-header">
          <Link href="/" className="brand"><span aria-hidden="true">↗</span> TechBuddy<b>31</b></Link>
          <nav aria-label="Main navigation">
            <Link href="/#services">Services</Link>
            <Link href="/#contact">Contact</Link>
          </nav>
        </header>
        {children}
        <footer className="shell site-footer">
          <Link href="/" className="brand">TechBuddy<b>31</b></Link>
          <span>Jaipur, Rajasthan, India</span>
          <nav aria-label="Legal">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
          </nav>
        </footer>
      </body>
    </html>
  );
}

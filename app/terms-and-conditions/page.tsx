import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function TermsAndConditions() {
  return (
    <main className="shell legal">
      <h1>Terms &amp; Conditions</h1>
      <p>These terms apply to your use of the TechBuddy31 website. TechBuddy31 provides website development services from Jaipur, Rajasthan, India.</p>
      <h2>Website use</h2>
      <p>You may use this website to learn about our services and contact us. Use it lawfully and avoid activity that interferes with its operation.</p>
      <h2>Project agreements</h2>
      <p>Service descriptions are general. The project scope, deliverables, schedule, pricing, payment and cancellation terms are set out in the agreement for each project.</p>
      <h2>Content and ownership</h2>
      <p>Use website content only where you have permission or a legal right to do so. If you supply content for a project, you are responsible for having the rights to use it. Ownership and licensing of project deliverables are governed by the project agreement.</p>
      <h2>Contact</h2>
      <p>For questions about these terms or a project agreement, call <a href="tel:+917850009815">7850009815</a>.</p>
    </main>
  );
}

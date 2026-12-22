import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPolicy() {
  return (
    <main className="shell legal">
      <h1>Privacy Policy</h1>
      <p>This policy describes how TechBuddy31 handles information when you visit this website or contact us about website development services.</p>
      <h2>Information you share</h2>
      <p>When you call us, you may share your name, phone number, business details and project requirements. We use that information to respond, prepare quotes and communicate about your project.</p>
      <h2>Website hosting and fonts</h2>
      <p>Netlify hosts this website. The hosting service may process technical information such as your IP address and request details to deliver and protect the site. Your browser also requests fonts from Google Fonts, which receives technical information such as your IP address when serving them.</p>
      <h2>Sharing and retention</h2>
      <p>We may share information with providers who help deliver an agreed service or when required by law. We keep enquiry and project information as needed to handle the request, provide services and meet applicable obligations.</p>
      <h2>Privacy enquiries</h2>
      <p>To ask about your information or request access, correction or deletion, call <a href="tel:+917850009815">7850009815</a>. TechBuddy31 is based in Jaipur, Rajasthan, India.</p>
    </main>
  );
}

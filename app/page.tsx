const services = [
  { title: "Business websites", description: "Give customers a clear place to learn about your business, explore your services and get in touch." },
  { title: "Landing pages", description: "Give your campaign or launch a focused page with a clear next step for visitors." },
  { title: "Online stores", description: "Showcase your products with a storefront designed for browsing and shopping on any screen." },
];

export default function Home() {
  return (
    <main className="shell">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Web design &amp; development · Jaipur</p>
          <h1>Websites built around <em>your business.</em></h1>
          <p>TechBuddy31 builds websites for businesses that want to explain what they do, reach customers and sell online.</p>
          <a className="button" href="#contact">Discuss your project <span aria-hidden="true">↗</span></a>
        </div>
        <div className="art" aria-hidden="true">
          <div className="browser">
            <div className="browser-bar"><i /><i /><i /><span>techbuddy31</span></div>
            <div className="browser-content"><div className="art-copy"><i /><i /><i /><i /></div><div className="art-tile">↗</div></div>
            <div className="browser-bottom"><i /><i /><i /></div>
          </div>
        </div>
      </section>
      <section id="services" className="services">
        <h2>What we build</h2>
        <div>
          {services.map(({ title, description }) => (
            <article key={title}><h3>{title}</h3><p>{description}</p></article>
          ))}
        </div>
      </section>
      <section id="contact" className="contact">
        <div><h2>Tell us about your project.</h2><p>Jaipur, Rajasthan, India</p></div>
        <a className="button" href="tel:+917850009815">Call 7850009815 <span aria-hidden="true">↗</span></a>
      </section>
    </main>
  );
}

const services = [
  {
    title: "Website Design & Development",
    description:
      "Professional, responsive websites designed to help businesses establish their online presence.",
  },
  {
    title: "E-commerce Solutions",
    description:
      "Online stores, product management, checkout systems, and digital commerce solutions.",
  },
  {
    title: "Business Automation & AI",
    description:
      "Smarter business workflows, automation tools, and AI-powered solutions.",
  },
  {
    title: "SEO & Digital Marketing",
    description:
      "Improve online visibility and help customers discover your business.",
  },
  {
    title: "IT & Technology Solutions",
    description:
      "Technology services and digital infrastructure to support business operations.",
  },
];

export default function HomePage() {
  return (
    <main>
      <header className="site-header">
        <a href="/" className="logo">
          NEXORA<span> TECHNOLOGIES</span>
        </a>

        <nav aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#contact" className="header-button">
          Get Started
        </a>
      </header>

      <section id="home" className="hero">
        <div className="hero-content">
          <p className="eyebrow">WEB DESIGN • DEVELOPMENT • DIGITAL SOLUTIONS</p>

          <h1>
            Technology That Moves
            <span> Your Business Forward.</span>
          </h1>

          <p className="hero-description">
            We build professional websites, powerful digital experiences,
            and technology solutions that help businesses grow.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="primary-button">
              Start Your Project
            </a>
            <a href="#services" className="secondary-button">
              Explore Services
            </a>
          </div>
        </div>
      </section>

      <section id="services" className="services-section">
        <div className="section-heading">
          <p className="eyebrow">WHAT WE DO</p>
          <h2>Digital Solutions Built Around Your Business</h2>
          <p>
            From your first website to more advanced business systems,
            Nexora helps bring your digital vision to life.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="about-section">
        <p className="eyebrow">ABOUT NEXORA</p>
        <h2>Your Technology Partner for What's Next.</h2>
        <p>
          We help businesses build, improve, and manage their digital
          operations through practical technology and development solutions.
        </p>
      </section>

      <section id="contact" className="contact-section">
        <p className="eyebrow">LET'S BUILD SOMETHING</p>
        <h2>Have a Project in Mind?</h2>
        <p>
          Tell us what your business needs. Let's explore how we can help.
        </p>
        <a href="mailto:info@nexoratechnologies.com" className="primary-button">
          Contact Nexora
        </a>
      </section>

      <footer className="site-footer">
        <p>© {new Date().getFullYear()} Nexora Technologies. All rights reserved.</p>
      </footer>
    </main>
  );
}
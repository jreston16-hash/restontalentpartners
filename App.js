import React from 'react';

export default function App() {
  return (
    <div className="site-wrapper">
      {/* Header */}
      <header className="header">
        <div className="header-inner">
          <div className="logo-group">
            <img src="%PUBLIC_URL%/logo.png" alt="Reston Talent Partners" className="logo-small" />
            <h1 className="brand-title">Reston Talent Partners</h1>
          </div>
          <nav className="nav">
            <a href="#services">Servicios</a>
            <a href="#about">Sobre mí</a>
            <a href="#talent">Talentos</a>
            <a href="#contact">Contacto</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <img src="%PUBLIC_URL%/logo.png" alt="Reston Logo" className="logo-hero fade-in" />
        <h2 className="hero-title slide-up">Elegancia. Precisión. Talento.</h2>
        <p className="hero-subtitle fade-in-delayed">
          Consultora boutique de Recursos Humanos enfocada en reclutamiento estratégico, onboarding y desarrollo profesional para empresas locales e internacionales.
        </p>

        <div className="hero-buttons fade-in">
          <a href="#contact" className="btn-secondary">Contactar</a>
          <a href="#services" className="btn-primary">Servicios</a>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="section">
        <h3 className="section-title">Servicios</h3>

        <div className="cards-grid">
          <div className="card fade-up">
            <h4 className="card-title">Reclutamiento & Selección</h4>
            <p className="card-text">
              Búsquedas operativas, administrativas, mandos medios y perfiles especializados. Evaluación profesional y presentación ejecutiva.
            </p>
          </div>

          <div className="card fade-up">
            <h4 className="card-title">Onboarding & Cultura</h4>
            <p className="card-text">
              Programas de integración y experiencia del empleado. Acompañamiento en los primeros 90 días y diseño de cultura.
            </p>
          </div>

          <div className="card fade-up">
            <h4 className="card-title">Consultoría en RRHH</h4>
            <p className="card-text">
              Políticas para pymes, descripciones de puesto, estructura organizacional y soporte integral al equipo de liderazgo.
            </p>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section section-alt">
        <h3 className="section-title">Sobre mí</h3>
        <p className="about-text fade-in">
          Soy Julieta Reston, Licenciada en Recursos Humanos y fundadora de Reston Talent Partners. Me especializo en reclutamiento estratégico, desarrollo profesional y acompañamiento integral para empresas locales e internacionales. Mi enfoque es humano, minimalista y orientado a resultados.
        </p>
      </section>

      {/* Talent CTA */}
      <section id="talent" className="section">
        <h3 className="section-title">Sumate a la base de talentos</h3>
        <p className="section-subtitle fade-in">
          Completá el formulario y conectate con oportunidades reales y empresas internacionales.
        </p>
        <a href="#" className="btn-primary fade-in">Ir al formulario</a>
      </section>

      {/* Contact */}
      <section id="contact" className="section section-alt">
        <h3 className="section-title">Contacto</h3>
        <p className="about-text fade-in">
          ¿Querés trabajar conmigo o necesitás cubrir una posición? Estoy acá para ayudarte.
        </p>
        <a href="mailto:restontalentpartners@gmail.com" className="btn-primary fade-in">Enviar mensaje</a>
      </section>

      <footer className="footer">© {new Date().getFullYear()} Reston Talent Partners. Todos los derechos reservados.</footer>
    </div>
  );
}

import './HeroSection.css'

function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-copy">
        <span className="hero-tag">Software para pequeñas empresas</span>
        <h1>Gestiona tu stock de bodega con claridad y rapidez</h1>
        <p>
          Controla entradas, salidas y cantidades en tiempo real. Simplifica la administración
          de inventario para que puedas concentrarte en hacer crecer tu negocio.
        </p>
        <div className="hero-actions">
          <a href="#stock" className="hero-button">
            Ver la herramienta
          </a>
          <a href="#plans" className="hero-link">
            Conoce nuestros planes
          </a>
        </div>
      </div>
      <div className="hero-visual">
        <img
          className="hero-image"
          src="/src/assets/hero-image.svg"
          alt="Almacén moderno"
          loading="lazy"
        />
      </div>
    </section>
  )
}

export default HeroSection

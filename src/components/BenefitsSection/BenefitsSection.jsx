import './BenefitsSection.css'

const benefits = [
  {
    title: 'Inventario centralizado',
    description: 'Guarda todos los productos de tu bodega en un solo lugar accesible y fácil de usar.'
  },
  {
    title: 'Actualizaciones rápidas',
    description: 'Aumenta o disminuye cantidades en segundos y mantén el stock siempre actualizado.'
  },
  {
    title: 'Reportes claros',
    description: 'Consulta el estado de tus productos y toma decisiones basadas en datos reales.'
  }
]

function BenefitsSection() {
  return (
    <section className="benefits-section">
      <div className="section-header">
        <span>Cómo te ayudamos</span>
        <h2>Más agilidad para tu bodega</h2>
        <p>
          Nuestra plataforma está diseñada para ofrecer una experiencia clara y práctica,
          pensada para equipos pequeños que necesitan resultados inmediatos.
        </p>
      </div>
      <div className="benefits-grid">
        {benefits.map((item) => (
          <article key={item.title} className="benefit-card">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default BenefitsSection

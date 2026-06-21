import { useEffect, useState } from 'react'
import './PricingSection.css'

const STORAGE_PLAN_KEY = 'stock-manager-plan'

const plans = [
  {
    name: 'Básico',
    price: '$9.99/mes',
    description: 'Ideal para bodegas pequeñas con hasta 50 productos.',
    features: ['Cantidad ilimitada de usuarios', 'Actualizaciones en tiempo real', 'Soporte por email']
  },
  {
    name: 'Profesional',
    price: '$19.99/mes',
    description: 'Para negocios en crecimiento con gestión avanzada de stock.',
    features: ['Alertas de stock bajo', 'Historial de movimientos', 'Soporte prioritario']
  },
  {
    name: 'Premium',
    price: '$29.99/mes',
    description: 'Control completo para empresas que requieren mayor seguimiento.',
    features: ['Automatización de inventario', 'Reportes descargables', 'Capacitación inicial']
  }
]

function PricingSection() {
  const [selectedPlan, setSelectedPlan] = useState(() => {
    return window.localStorage.getItem(STORAGE_PLAN_KEY) || 'Básico'
  })

  useEffect(() => {
    window.localStorage.setItem(STORAGE_PLAN_KEY, selectedPlan)
  }, [selectedPlan])

  return (
    <section id="plans" className="pricing-section">
      <div className="section-header">
        <span>Nuestros planes</span>
        <h2>Escoge el plan que mejor se adapte a tu bodega</h2>
        <p>
          Comienza con una versión ligera o elige el plan Premium para un control completo de tu inventario.
        </p>
      </div>
      <div className="pricing-grid">
        {plans.map((plan) => {
          const isSelected = plan.name === selectedPlan
          return (
            <article
              key={plan.name}
              className={`pricing-card ${isSelected ? 'pricing-card--active' : ''}`}
              onClick={() => setSelectedPlan(plan.name)}
            >
              <div className="pricing-card-header">
                <h3>{plan.name}</h3>
                <strong>{plan.price}</strong>
              </div>
              <p>{plan.description}</p>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <button type="button">
                {isSelected ? 'Seleccionado' : 'Elegir plan'}
              </button>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default PricingSection

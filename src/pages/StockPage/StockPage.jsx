import { useEffect, useMemo, useState } from 'react'
import ProductForm from '../../components/ProductForm/ProductForm.jsx'
import ProductList from '../../components/ProductList/ProductList.jsx'
import InventoryMap from '../../components/InventoryMap/InventoryMap.jsx'
import ClientDataForm from '../../components/ClientDataForm/ClientDataForm.jsx'
import './StockPage.css'

const PLAN_KEY = 'stock-manager-plan'
const REGISTERED_BUSINESSES_KEY = 'stock-manager-registered-businesses'
const ACTIVE_BUSINESS_ID_KEY = 'stock-manager-active-business-id'
const PRODUCT_KEY_PREFIX = 'stock-manager-products-'

const businessTypeOptions = [
  'Tienda de ropa',
  'Supermercado',
  'Farmacia',
  'Librería',
  'Electrónica',
  'Restaurante',
  'Ferretería',
  'Otro'
]

const planExtras = {
  Básico: [
    'Alta de productos',
    'Ajuste manual de cantidades',
    'Eliminación rápida de artículos'
  ],
  Profesional: [
    'Alertas de stock bajo',
    'Historial de movimientos',
    'Vista de productos críticos'
  ],
  Premium: [
    'Reportes mensuales',
    'Exportar inventarios',
    'Importar datos CSV'
  ]
}

const availablePlans = ['Básico', 'Profesional', 'Premium']

function StockPage() {
  const [businessId, setBusinessId] = useState(() => {
    return window.localStorage.getItem(ACTIVE_BUSINESS_ID_KEY) || ''
  })

  const [businesses, setBusinesses] = useState(() =>
    JSON.parse(window.localStorage.getItem(REGISTERED_BUSINESSES_KEY) || '{}')
  )

  const [products, setProducts] = useState([])

  const [plan, setPlan] = useState(() => {
    const activeId = window.localStorage.getItem(ACTIVE_BUSINESS_ID_KEY) || ''
    const registered = JSON.parse(window.localStorage.getItem(REGISTERED_BUSINESSES_KEY) || '{}')
    return registered[activeId]?.plan || 'Básico'
  })

  const [showAlerts, setShowAlerts] = useState(false)

  const [clientDataComplete, setClientDataComplete] = useState(() => {
    const activeId = window.localStorage.getItem(ACTIVE_BUSINESS_ID_KEY) || ''
    const registered = JSON.parse(window.localStorage.getItem(REGISTERED_BUSINESSES_KEY) || '{}')
    return !!registered[activeId]
  })

  const currentBusiness = businessId ? businesses[businessId] : null

  useEffect(() => {
    window.localStorage.setItem(REGISTERED_BUSINESSES_KEY, JSON.stringify(businesses))
  }, [businesses])

  useEffect(() => {
    if (businessId) {
      window.localStorage.setItem(ACTIVE_BUSINESS_ID_KEY, businessId)
    } else {
      window.localStorage.removeItem(ACTIVE_BUSINESS_ID_KEY)
    }
  }, [businessId])

  useEffect(() => {
    if (!businessId) {
      setProducts([])
      return
    }

    const stored = window.localStorage.getItem(`${PRODUCT_KEY_PREFIX}${businessId}`)
    setProducts(stored ? JSON.parse(stored) : [])
  }, [businessId])

  useEffect(() => {
    if (!businessId) return
    window.localStorage.setItem(`${PRODUCT_KEY_PREFIX}${businessId}`, JSON.stringify(products))
  }, [products, businessId])

  useEffect(() => {
    window.localStorage.setItem(PLAN_KEY, plan)
  }, [plan])

  useEffect(() => {
    if (businessId && businesses[businessId]?.plan) {
      setPlan(businesses[businessId].plan)
    }
  }, [businessId, businesses])

  const businessList = Object.entries(businesses).map(([id, data]) => ({
    id,
    ...data
  }))

  const getMaxCompanies = () => {
    const activePlan = currentBusiness?.plan || plan
    if (activePlan === 'Premium') return 5
    if (activePlan === 'Profesional') return 3
    return 1
  }

  const handleSelectCompany = (event) => {
    const id = event.target.value
    setBusinessId(id)
    setClientDataComplete(true)
    if (businesses[id]?.plan) {
      setPlan(businesses[id].plan)
    }
  }

  const handlePlanChange = (nextPlan) => {
    setPlan(nextPlan)
    if (businessId) {
      setBusinesses((currentBusinesses) => ({
        ...currentBusinesses,
        [businessId]: {
          ...currentBusinesses[businessId],
          plan: nextPlan
        }
      }))
    }
  }

  const handleAddNewCompany = () => {
    const max = getMaxCompanies()
    if (businessList.length >= max) {
      window.alert(
        `Con tu plan ${currentBusiness?.plan || plan} solo puedes tener hasta ${max} empresas.`
      )
      return
    }
    setBusinessId('')
    setClientDataComplete(false)
    setProducts([])
  }

  const handleClientDataSubmitted = (clientData) => {
    let id = businessId
    const updatedBusinesses = { ...businesses }
    const timestamp = new Date().toISOString()

    if (!id) {
      id = crypto.randomUUID()
      setBusinessId(id)
    }

    const existing = updatedBusinesses[id] || {}
    updatedBusinesses[id] = {
      ...existing,
      company: clientData.company,
      type: clientData.type,
      plan,
      clientData,
      registeredAt: existing.registeredAt || timestamp,
      updatedAt: timestamp
    }

    setBusinesses(updatedBusinesses)
    setClientDataComplete(true)
  }

  const handleResetCompany = () => {
    const confirmed = window.confirm(
      '¿Estás seguro de que quieres eliminar tu empresa? Esta acción borrará tus datos y productos registrados.'
    )

    if (!confirmed) {
      return
    }

    if (!businessId) return

    const updatedBusinesses = { ...businesses }
    delete updatedBusinesses[businessId]
    setBusinesses(updatedBusinesses)

    window.localStorage.removeItem(`${PRODUCT_KEY_PREFIX}${businessId}`)

    const remainingIds = Object.keys(updatedBusinesses)
    if (remainingIds.length > 0) {
      const nextId = remainingIds[0]
      setBusinessId(nextId)
      setClientDataComplete(true)
    } else {
      setBusinessId('')
      setClientDataComplete(false)
      setProducts([])
      setPlan('Básico')
    }

    setShowAlerts(false)
  }

  const handleAddProduct = (product) => {
    setProducts((current) => [
      ...current,
      { ...product, id: crypto.randomUUID() }
    ])
  }

  const handleUpdateQuantity = (id, change) => {
    setProducts((current) =>
      current.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(0, item.quantity + change) }
          : item
      )
    )
  }

  const handleRemoveProduct = (id) => {
    setProducts((current) => current.filter((item) => item.id !== id))
  }

  const alertThreshold = plan === 'Premium' ? 10 : 5
  const alertProducts = useMemo(
    () => products.filter((product) => product.quantity <= alertThreshold),
    [products, alertThreshold]
  )

  const exportInventory = () => {
    const csvRows = [
      ['Nombre', 'SKU', 'Cantidad'],
      ...products.map((product) => [product.name, product.sku, product.quantity])
    ]
    const csvContent = csvRows.map((row) => row.join(',')).join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = 'inventario.csv'
    link.click()
  }

  return (
    !clientDataComplete ? (
      <ClientDataForm
        initialData={currentBusiness?.clientData}
        onDataSubmitted={handleClientDataSubmitted}
        businessTypeOptions={businessTypeOptions}
      />
    ) : (
    <section className="stock-page">
      <div className="stock-page-header">
        <div>
          <span>Herramienta de stock</span>
          <h2>{plan} - Gestión inteligente</h2>
          <p>
            Accede a la gestión de productos desde una sección dedicada para que tu flujo sea más profesional.
          </p>
          {currentBusiness && (
            <div className="business-info">
              <strong>Empresa:</strong> {currentBusiness.company} — {currentBusiness.type}
            </div>
          )}
          <div className="plan-badge">Plan actual: {plan}</div>
          {businessList.length > 0 && (
            <div className="company-switcher">
              <label htmlFor="companySelect">Seleccionar empresa</label>
              <select
                id="companySelect"
                value={businessId}
                onChange={handleSelectCompany}
                className="business-select"
              >
                {businessList.map((business) => (
                  <option key={business.id} value={business.id}>
                    {business.company} ({business.type})
                  </option>
                ))}
              </select>
            </div>
          )}
          <div className="company-action-row">
            <button type="button" className="action-button action-button--secondary" onClick={handleAddNewCompany}>
              Agregar nueva empresa
            </button>
            <span className="company-limit">
              {businessList.length}/{getMaxCompanies()} empresas usadas
            </span>
          </div>
          <div className="plan-switcher">
            {availablePlans.map((option) => (
              <button
                key={option}
                type="button"
                className={`plan-switcher-button ${option === plan ? 'plan-switcher-button--active' : ''}`}
                onClick={() => handlePlanChange(option)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
        <div className="page-actions">
          {(plan === 'Profesional' || plan === 'Premium') && (
            <button type="button" className="action-button" onClick={() => setShowAlerts((value) => !value)}>
              {showAlerts ? 'Ocultar alertas' : 'Ver alertas'}
            </button>
          )}
          {plan === 'Premium' && (
            <button type="button" className="action-button action-button--primary" onClick={exportInventory}>
              Exportar inventario
            </button>
          )}
          <button type="button" className="action-button action-button--danger" onClick={handleResetCompany}>
            Eliminar empresa y reiniciar
          </button>
          <a href="#home" className="back-link">
            Volver al inicio
          </a>
        </div>
      </div>

      <section className="plan-enhancements">
        <div className="enhancements-card">
          <h3>Funciones disponibles</h3>
          <ul>
            {planExtras[plan].map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>
        {plan !== 'Básico' && (
          <div className="enhancements-card enhancements-card--highlight">
            <h3>{plan === 'Profesional' ? 'Soporte y control mejorado' : 'Experiencia avanzada'}</h3>
            <p>
              {plan === 'Profesional'
                ? 'Visualiza artículos críticos y recibe advertencias de stock bajo.'
                : 'Obtén reportes y exportaciones para un control completo de tu inventario.'}
            </p>
          </div>
        )}
      </section>

      {showAlerts && alertProducts.length > 0 && (
        <section className="alert-panel">
          <h3>Productos con stock bajo</h3>
          <p>Los siguientes productos requieren atención inmediata:</p>
          <ul>
            {alertProducts.map((product) => (
              <li key={product.id}>
                {product.name} ({product.sku}) — {product.quantity} unidades
              </li>
            ))}
          </ul>
        </section>
      )}

      <InventoryMap products={products} />

      <div className="app-grid">
        <ProductForm onAddProduct={handleAddProduct} />
        <ProductList
          products={products}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveProduct={handleRemoveProduct}
          plan={plan}
        />
      </div>
    </section>
    )
  )
}

export default StockPage

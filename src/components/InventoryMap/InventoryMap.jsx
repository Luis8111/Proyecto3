import './InventoryMap.css'

function InventoryMap({ products }) {
  const total = products.reduce((sum, item) => sum + item.quantity, 0)
  const levels = [
    { label: 'Alto', threshold: 20, color: '#22c55e' },
    { label: 'Medio', threshold: 10, color: '#f59e0b' },
    { label: 'Bajo', threshold: 0, color: '#ef4444' }
  ]

  const level = levels.find((item) => total >= item.threshold) || levels[2]

  return (
    <section className="inventory-map">
      <div className="map-card">
        <div className="map-header">
          <h3>Mapa de inventario</h3>
          <span className="map-level" style={{ background: level.color }}>
            {level.label}
          </span>
        </div>
        <div className="map-body">
          <div className="map-visual">
            {products.slice(0, 6).map((product) => {
              const width = Math.max(40, Math.min(180, product.quantity * 8))
              return (
                <div key={product.id} className="map-bar" style={{ width, background: level.color }}>
                  <span>{product.sku}</span>
                  <strong>{product.quantity}</strong>
                </div>
              )
            })}
          </div>
        </div>
        <div className="map-footer">
          <p>Total en bodega: <strong>{total}</strong> unidades</p>
          <p>{products.length} productos registrados</p>
        </div>
      </div>
    </section>
  )
}

export default InventoryMap

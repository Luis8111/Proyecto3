import './ProductList.css'

function ProductList({ products, onUpdateQuantity, onRemoveProduct, plan }) {
  if (products.length === 0) {
    return <p className="empty-state">No hay productos en stock.</p>
  }

  return (
    <div className="product-list">
      <h2>Inventario</h2>
      <div className="product-grid">
        {products.map((product) => {
          const lowStock = plan !== 'Básico' && product.quantity <= 5
          return (
            <article key={product.id} className={`product-card ${lowStock ? 'product-card--alert' : ''}`}>
              <div className="product-header">
                <span>{product.name}</span>
                <strong>{product.sku}</strong>
              </div>
              <div className="product-quantity">Cantidad: {product.quantity}</div>
              {plan === 'Premium' && (
                <div className="product-meta">Fecha de última actualización: ahora</div>
              )}
              <div className="product-actions">
                <button onClick={() => onUpdateQuantity(product.id, -1)} disabled={product.quantity <= 0}>
                  -
                </button>
                <button onClick={() => onUpdateQuantity(product.id, 1)}>+</button>
                <button className="remove-button" onClick={() => onRemoveProduct(product.id)}>
                  Eliminar
                </button>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}

export default ProductList

import { useState } from 'react'
import './ProductForm.css'

function ProductForm({ onAddProduct }) {
  const [name, setName] = useState('')
  const [sku, setSku] = useState('')
  const [quantity, setQuantity] = useState(0)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!name.trim() || !sku.trim() || quantity < 0) return

    onAddProduct({
      name: name.trim(),
      sku: sku.trim(),
      quantity: Number(quantity)
    })

    setName('')
    setSku('')
    setQuantity(0)
  }

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h2>Agregar producto</h2>
      <div className="field-group">
        <label>Nombre</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ej. Lápices"
        />
      </div>
      <div className="field-group">
        <label>SKU</label>
        <input
          value={sku}
          onChange={(e) => setSku(e.target.value)}
          placeholder="Ej. LAP-001"
        />
      </div>
      <div className="field-group">
        <label>Cantidad</label>
        <input
          type="number"
          min="0"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
      </div>
      <button type="submit">Guardar producto</button>
    </form>
  )
}

export default ProductForm

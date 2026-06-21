import { useState } from 'react'
import './ClientDataForm.css'

function ClientDataForm({ initialData, onDataSubmitted, businessTypeOptions }) {
  const [formData, setFormData] = useState(() => {
    if (initialData) {
      return {
        ...initialData,
        latitude: initialData.latitude ?? null,
        longitude: initialData.longitude ?? null
      }
    }

    return {
      ownerName: '',
      email: '',
      phone: '',
      company: '',
      city: '',
      type: '',
      latitude: null,
      longitude: null
    }
  })

  const [errors, setErrors] = useState({})
  const [isGettingLocation, setIsGettingLocation] = useState(false)

  const handleGetLocation = () => {
    setIsGettingLocation(true)
    
    if (!navigator.geolocation) {
      setErrors((prev) => ({
        ...prev,
        location: 'Geolocalización no disponible en tu navegador'
      }))
      setIsGettingLocation(false)
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setFormData((prev) => ({
          ...prev,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        }))
        setErrors((prev) => {
          const newErrors = { ...prev }
          delete newErrors.location
          return newErrors
        })
        setIsGettingLocation(false)
      },
      (error) => {
        setErrors((prev) => ({
          ...prev,
          location: 'No pudimos acceder a tu ubicación. Asegúrate de haber dado permisos.'
        }))
        setIsGettingLocation(false)
      }
    )
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.ownerName.trim()) {
      newErrors.ownerName = 'El nombre del propietario es requerido'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El email es requerido'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'El email no es válido'
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'El teléfono es requerido'
    } else if (!/^\+?[\d\s\-()]{7,}$/.test(formData.phone)) {
      newErrors.phone = 'El teléfono no es válido'
    }

    if (!formData.type.trim()) {
      newErrors.type = 'El tipo de negocio es requerido'
    }

    if (!formData.company.trim()) {
      newErrors.company = 'El nombre de la empresa es requerido'
    }

    if (!formData.city.trim()) {
      newErrors.city = 'La ciudad es requerida'
    }

    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validateForm()

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    onDataSubmitted(formData)
  }

  return (
    <section className="client-data-form-section">
      <div className="form-container">
        <div className="form-header">
          <h2>Datos de tu empresa</h2>
          <p>Completa tu información para comenzar a usar la herramienta</p>
        </div>

        <form onSubmit={handleSubmit} className="client-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="ownerName">Nombre del propietario/contacto *</label>
              <input
                type="text"
                id="ownerName"
                name="ownerName"
                value={formData.ownerName}
                onChange={handleChange}
                placeholder="Tu nombre completo"
                className={errors.ownerName ? 'input-error' : ''}
              />
              {errors.ownerName && <span className="error-text">{errors.ownerName}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="tu@email.com"
                className={errors.email ? 'input-error' : ''}
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="phone">Teléfono *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+1 (555) 123-4567"
                className={errors.phone ? 'input-error' : ''}
              />
              {errors.phone && <span className="error-text">{errors.phone}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="type">Tipo de negocio *</label>
              <select
                id="type"
                name="type"
                value={formData.type}
                onChange={handleChange}
                className={errors.type ? 'input-error' : ''}
              >
                <option value="">Selecciona el tipo de negocio</option>
                {businessTypeOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {errors.type && <span className="error-text">{errors.type}</span>}
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="company">Nombre de la empresa *</label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Mi empresa"
                className={errors.company ? 'input-error' : ''}
              />
              {errors.company && <span className="error-text">{errors.company}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="city">Ciudad *</label>
              <input
                type="text"
                id="city"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Tu ciudad"
                className={errors.city ? 'input-error' : ''}
              />
              {errors.city && <span className="error-text">{errors.city}</span>}
            </div>
          </div>

          <div className="location-section">
            <h3>Ubicación de tu tienda (opcional)</h3>
            <p className="location-description">
              Agrega la ubicación de tu tienda para que aparezca en el mapa del panel de administración.
            </p>
            {formData.latitude && formData.longitude ? (
              <div className="location-confirmed">
                <div className="location-badge">
                  ✓ Ubicación guardada
                </div>
                <p className="location-coords">
                  Latitud: {formData.latitude.toFixed(4)} | Longitud: {formData.longitude.toFixed(4)}
                </p>
                <button
                  type="button"
                  className="location-button location-button--secondary"
                  onClick={handleGetLocation}
                  disabled={isGettingLocation}
                >
                  {isGettingLocation ? 'Obteniendo ubicación...' : 'Actualizar ubicación'}
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="location-button"
                onClick={handleGetLocation}
                disabled={isGettingLocation}
              >
                {isGettingLocation ? 'Obteniendo tu ubicación...' : '📍 Obtener mi ubicación'}
              </button>
            )}
            {errors.location && <span className="error-text">{errors.location}</span>}
          </div>

          <button type="submit" className="submit-button">
            Continuar a la herramienta
          </button>
        </form>

        <a href="#home" className="back-link-form">
          Volver al inicio
        </a>
      </div>
    </section>
  )
}

export default ClientDataForm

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

  const handleBlur = (e) => {
    const { name, value } = e.target
    const message = validateField(name, value)
    setErrors((prev) => ({
      ...prev,
      [name]: message
    }))
  }

  const validateField = (name, value) => {
    const trimmed = (value ?? '').trim()

    switch (name) {
      case 'ownerName':
        if (!trimmed) return 'El nombre del propietario es requerido'
        if (trimmed.length < 3) return 'Ingresa al menos 3 caracteres'
        return ''
      case 'email':
        if (!trimmed) return 'El email es requerido'
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return 'El email no es válido (ej: nombre@dominio.com)'
        return ''
      case 'phone': {
        if (!trimmed) return 'El teléfono es requerido'
        const digits = trimmed.replace(/\D/g, '')
        if (!/^\+?[\d\s\-()]+$/.test(trimmed)) return 'El teléfono solo puede contener números, espacios, +, - y ()'
        if (digits.length < 8) return 'El teléfono debe tener al menos 8 dígitos'
        return ''
      }
      case 'type':
        if (!trimmed) return 'El tipo de negocio es requerido'
        return ''
      case 'company':
        if (!trimmed) return 'El nombre de la empresa es requerido'
        return ''
      case 'city':
        if (!trimmed) return 'La ciudad es requerida'
        return ''
      default:
        return ''
    }
  }

  const validateForm = () => {
    const newErrors = {}

    for (const field of ['ownerName', 'email', 'phone', 'type', 'company', 'city']) {
      const message = validateField(field, formData[field])
      if (message) newErrors[field] = message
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
                onBlur={handleBlur}
                placeholder="Tu nombre completo"
                maxLength={80}
                aria-invalid={errors.ownerName ? 'true' : 'false'}
                aria-describedby={errors.ownerName ? 'ownerName-error' : undefined}
                className={errors.ownerName ? 'input-error' : ''}
              />
              {errors.ownerName && <span id="ownerName-error" className="error-text">{errors.ownerName}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="tu@email.com"
                maxLength={120}
                aria-invalid={errors.email ? 'true' : 'false'}
                aria-describedby={errors.email ? 'email-error' : undefined}
                className={errors.email ? 'input-error' : ''}
              />
              {errors.email && <span id="email-error" className="error-text">{errors.email}</span>}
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
                onBlur={handleBlur}
                placeholder="+56 9 1234 5678"
                maxLength={20}
                aria-invalid={errors.phone ? 'true' : 'false'}
                aria-describedby={errors.phone ? 'phone-error' : undefined}
                className={errors.phone ? 'input-error' : ''}
              />
              {errors.phone && <span id="phone-error" className="error-text">{errors.phone}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="type">Tipo de negocio *</label>
              <select
                id="type"
                name="type"
                value={formData.type}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={errors.type ? 'true' : 'false'}
                aria-describedby={errors.type ? 'type-error' : undefined}
                className={errors.type ? 'input-error' : ''}
              >
                <option value="">Selecciona el tipo de negocio</option>
                {businessTypeOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {errors.type && <span id="type-error" className="error-text">{errors.type}</span>}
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
                onBlur={handleBlur}
                placeholder="Mi empresa"
                maxLength={80}
                aria-invalid={errors.company ? 'true' : 'false'}
                aria-describedby={errors.company ? 'company-error' : undefined}
                className={errors.company ? 'input-error' : ''}
              />
              {errors.company && <span id="company-error" className="error-text">{errors.company}</span>}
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
                onBlur={handleBlur}
                placeholder="Tu ciudad"
                maxLength={60}
                aria-invalid={errors.city ? 'true' : 'false'}
                aria-describedby={errors.city ? 'city-error' : undefined}
                className={errors.city ? 'input-error' : ''}
              />
              {errors.city && <span id="city-error" className="error-text">{errors.city}</span>}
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

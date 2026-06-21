import { useState } from 'react'
import MapView from '../../components/MapView/MapView.jsx'
import './AdminPanel.css'

const ADMIN_PASSWORD = 'admin123'
const REGISTERED_BUSINESSES_KEY = 'stock-manager-registered-businesses'

function AdminPanel() {
  const [password, setPassword] = useState('')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true)
      setError('')
      setPassword('')
    } else {
      setError('Contraseña incorrecta')
      setPassword('')
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setPassword('')
    setError('')
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleLogin()
    }
  }

  const registeredBusinesses = JSON.parse(
    window.localStorage.getItem(REGISTERED_BUSINESSES_KEY) || '{}'
  )

  const businessList = Object.entries(registeredBusinesses).map(([id, data]) => ({
    id,
    ...data
  }))

  if (!isAuthenticated) {
    return (
      <section className="admin-panel">
        <div className="admin-container">
          <div className="login-card">
            <h2>Panel de administrador</h2>
            <p>Acceso restringido solo para propietarios</p>

            <div className="login-form">
              <input
                type="password"
                placeholder="Ingresa la contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={handleKeyPress}
                className="password-input"
                autoFocus
              />
              {error && <div className="error-message">{error}</div>}
              <button type="button" className="login-button" onClick={handleLogin}>
                Iniciar sesión
              </button>
            </div>

            <a href="#home" className="back-to-home">
              Volver al inicio
            </a>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="admin-panel">
      <div className="admin-container">
        <div className="admin-header">
          <div>
            <h2>Panel de administrador</h2>
            <p>Estadísticas de empresas registradas</p>
          </div>
          <button type="button" className="logout-button" onClick={handleLogout}>
            Cerrar sesión
          </button>
        </div>

        <div className="stats-card">
          <div className="stat">
            <div className="stat-number">{businessList.length}</div>
            <div className="stat-label">Empresas registradas</div>
          </div>
        </div>

        <div className="businesses-section">
          <h3>Empresas usando tu sitio</h3>
          {businessList.length > 0 ? (
            <div className="businesses-table">
              <div className="table-header">
                <div className="col-type">Tipo de negocio</div>
                <div className="col-plan">Plan</div>
                <div className="col-date">Fecha de registro</div>
              </div>
              {businessList.map((business) => (
                <div key={business.id} className="table-row">
                  <div className="col-type">{business.type}</div>
                  <div className="col-plan">
                    <span className={`plan-badge plan-badge--${business.plan.toLowerCase()}`}>
                      {business.plan}
                    </span>
                  </div>
                  <div className="col-date">
                    {new Date(business.registeredAt).toLocaleDateString('es-ES', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>Aún no hay empresas registradas</p>
            </div>
          )}
        </div>

        <div className="businesses-section">
          <h3>Datos de contacto de clientes</h3>
          {businessList.some((b) => b.clientData) ? (
            <div className="contact-table">
              <div className="contact-header">
                <div className="col-contact-name">Nombre</div>
                <div className="col-contact-company">Empresa</div>
                <div className="col-contact-email">Email</div>
                <div className="col-contact-phone">Teléfono</div>
                <div className="col-contact-city">Ciudad</div>
              </div>
              {businessList.map((business) => (
                business.clientData ? (
                  <div key={business.id} className="contact-row">
                    <div className="col-contact-name">{business.clientData.ownerName}</div>
                    <div className="col-contact-company">{business.clientData.company}</div>
                    <div className="col-contact-email">
                      <a href={`mailto:${business.clientData.email}`}>
                        {business.clientData.email}
                      </a>
                    </div>
                    <div className="col-contact-phone">
                      <a href={`tel:${business.clientData.phone}`}>
                        {business.clientData.phone}
                      </a>
                    </div>
                    <div className="col-contact-city">{business.clientData.city}</div>
                  </div>
                ) : null
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>Aún no hay datos de contacto disponibles</p>
            </div>
          )}
        </div>

        <div className="businesses-section">
          <h3>Ubicaciones de tiendas</h3>
          {businessList.some((b) => b.clientData?.latitude && b.clientData?.longitude) ? (
            <MapView businesses={businessList} />
          ) : (
            <div className="empty-state">
              <p>Aún no hay tiendas con ubicación registrada</p>
            </div>
          )}
        </div>

        <a href="#home" className="back-to-home">
          Volver al inicio
        </a>
      </div>
    </section>
  )
}

export default AdminPanel

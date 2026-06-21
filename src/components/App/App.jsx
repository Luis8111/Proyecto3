import { useEffect, useState } from 'react'
import HomePage from '../../pages/HomePage/HomePage.jsx'
import StockPage from '../../pages/StockPage/StockPage.jsx'
import AdminPanel from '../../pages/AdminPanel/AdminPanel.jsx'
import './App.css'

function App() {
  const getCurrentPage = () => {
    if (window.location.hash === '#stock') return 'stock'
    if (window.location.hash === '#admin') return 'admin'
    return 'home'
  }
  const [page, setPage] = useState(getCurrentPage())

  useEffect(() => {
    const handleHashChange = () => setPage(getCurrentPage())
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  return (
    <div className="app-container">
      {page === 'stock' ? <StockPage /> : page === 'admin' ? <AdminPanel /> : <HomePage />}
    </div>
  )
}

export default App

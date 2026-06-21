import BenefitsSection from '../../components/BenefitsSection/BenefitsSection.jsx'
import HeroSection from '../../components/HeroSection/HeroSection.jsx'
import PricingSection from '../../components/PricingSection/PricingSection.jsx'
import './HomePage.css'

function HomePage() {
  return (
    <main className="home-page">
      <HeroSection />
      <BenefitsSection />
      <PricingSection />
      <footer className="home-footer">
        <a href="#admin" className="admin-link" title="Panel de administración">
          ⚙️
        </a>
      </footer>
    </main>
  )
}

export default HomePage

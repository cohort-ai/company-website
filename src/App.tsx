import { Navbar } from './components/ui/Navbar'
import { Footer } from './components/ui/Footer'
import { Routes, Route, Navigate } from 'react-router-dom'
import LandingPage from './components/LandingPage'
import ContactPage from './components/ContactPage'
import ServicesPage from './components/ServicesPage'
import AboutPage from './components/AboutPage'
import AIRecruitmentPage from './components/AIRecruitmentPage'
import { ScrollToTop } from './components/ui/ScrollToTop'

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 pt-16">
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/solutions/ai-recruitment" element={<AIRecruitmentPage />} />
          {/* Redirects from old URLs */}
          <Route path="/solutions/ai-advisory" element={<Navigate to="/services" replace />} />
          <Route path="/about/mission" element={<Navigate to="/about" replace />} />
          <Route path="/about/team" element={<Navigate to="/about" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App

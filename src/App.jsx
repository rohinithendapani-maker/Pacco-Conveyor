import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Footer from './components/Footer'
import LeadPopup from './components/LeadPopup'
import Home from './pages/Home'
import About from './pages/About'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetails'
import Gallery from './pages/Gallery'
import Schemes from './pages/Schemes'
import Contact from './pages/Contact'
import Admin from './pages/Admin'

function AppContent() {
  const location = useLocation()
  const isAdmin = location.pathname === '/admin'

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:slug" element={<ProductDetails />} />
        
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/schemes" element={<Schemes />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>

      {!isAdmin && <LeadPopup />}
      {!isAdmin && <Footer />}
    </>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App

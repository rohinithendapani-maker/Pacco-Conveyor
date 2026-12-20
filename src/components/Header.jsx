
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { productsData } from '../data/productsData'
import './Header.css'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)

  const closeAll = () => {
    setMenuOpen(false)
    setDropdownOpen(false)
  }

  return (
    <div className="site-header">

      {/* TOP SOCIAL BAR */}
      <div className="header-topbar">
        <a
          href="mailto:paccoautomation@gmail.com"
          className="topbar-email"
        >
          <span>✉</span>
          paccoautomation@gmail.com
        </a>

        <div className="topbar-socials">

          <a
            href="https://www.instagram.com/paccoautomation?fqnt=bzhkMDF5em5hcTcz"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="social-icon instagram"
          >
            ◎
          </a>

          <a
            href="https://www.youtube.com/@paccoautomation"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="social-icon youtube"
          >
          ▶ 
          </a>

          <span className="topbar-divider"></span>

          <a
            href="mailto:paccoautomation@gmail.com"
            className="topbar-contact"
          >
            Contact Us
          </a>

        </div>
      </div>

      {/* MAIN HEADER */}
      <header className="header">

        <div className="logo">
          <Link to="/" onClick={closeAll} className="logo-link">
            <img src="/images/logo.png" alt="Conveyor Automation" />
            <span className="logo-slogan">
              Smart Movement. Better Productivity.
            </span>
          </Link>
        </div>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          ☰
        </button>

        <nav className={`navbar ${menuOpen ? 'active' : ''}`}>

          <Link to="/" onClick={closeAll}>Home</Link>
          <Link to="/about" onClick={closeAll}>About</Link>

          <div
            className="nav-dropdown"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <Link
              to="/products"
              className="dropdown-trigger"
              onClick={() => {
                if (window.innerWidth <= 1024) {
                  setDropdownOpen(!dropdownOpen)
                } else {
                  closeAll()
                }
              }}
            >
              Products <span className="arrow-icon">▾</span>
            </Link>

            <div className={`dropdown-menu ${dropdownOpen ? 'show' : ''}`}>
              {productsData.map((product) => (
                <Link
                  key={product.slug}
                  to={`/products/${product.slug}`}
                  className="dropdown-item"
                  onClick={closeAll}
                >
                  {product.name}
                </Link>
              ))}
            </div>
          </div>

          

          <Link to="/gallery" onClick={closeAll}>Gallery</Link>
<Link to="/schemes" onClick={closeAll}>Schemes</Link>
<Link to="/contact" onClick={closeAll}>Contact</Link>

        </nav>

        <Link to="/contact" className="quote-btn" onClick={closeAll}>
          Get a Quote
        </Link>

      </header>
    </div>
  )
}

export default Header

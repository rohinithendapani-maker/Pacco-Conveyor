
import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-about">
          <img src="/images/logo.png" alt="Conveyor Automation" />

          <p>
            Conveyor Automation is a product unit of Intero,
            providing reliable conveyor and material handling
            solutions for businesses and dealers.
          </p>

          <h4>Smart Movement. Better Productivity.</h4>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/products">Products</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact Information</h3>

          <p>No.10 Bharathi St, Om Sakthi Industrial Nagar,
            Chinnavedampatti, Coimbatore - 641049.</p>

          <p>Phone: 9361877345</p>
          <p>Email: paccoautomation@gmail.com</p>
          <p>Website: www.interopactec.com</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Conveyor Automation – A Unit of Intero. All Rights Reserved.</p>
      </div>

    </footer>
  )
}

export default Footer

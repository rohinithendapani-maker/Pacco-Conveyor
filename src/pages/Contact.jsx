
import { useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import OfficeMaps from '../components/OfficeMaps'
import { productsData } from '../data/productsData'
import API from '../api/api'
import './Contact.css'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    customerType: 'Industrial Customer',
    product: 'Belt Conveyor',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSubmitted(false)

    try {
      await API.post('enquiries/', {
        name: formData.name,
        company: formData.company,
        phone: formData.phone,
        email: formData.email || 'noemail@example.com',
        customer_type: formData.customerType,
        product: formData.product,
        message: formData.message
      })

      setSubmitted(true)

      setFormData({
        name: '',
        company: '',
        phone: '',
        email: '',
        customerType: 'Industrial Customer',
        product: 'Belt Conveyor',
        message: ''
      })
    } catch (err) {
      console.error('Enquiry submission error:', err)
      setError('Unable to submit your enquiry. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Header />

      <main className="contact-page">
        <section
          className="contact-banner-top"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(22,22,22,0.9), rgba(22,22,22,0.72)), url('/images/assemblyline.jpg')`
          }}
        >
          <div className="contact-banner-inner">
            <div className="contact-breadcrumb">
              <Link to="/">Home</Link> / <span>Contact Us</span>
            </div>
            <h1>Contact Us &amp; Get a Quote</h1>
            <p>
              Contact Conveyor Automation for your conveyor and packaging
              automation requirements.
            </p>
          </div>
        </section>

        <section className="contact-main-section">
          <div className="contact-grid">
            <div className="contact-info-panel">
              <h2>Company Contact Details</h2>
              <p className="info-intro">
                Contact Conveyor Automation for your conveyor and packaging
                automation requirements. Our team will be happy to assist you.
              </p>

              <div className="contact-detail-list">
                <div className="detail-row">
                  <div className="detail-icon-box">🏢</div>
                  <div className="detail-text">
                    <h4>Company</h4>
                    <p>Conveyor Automation – A Unit of PACCO</p>
                  </div>
                </div>

                <div className="detail-row">
                  <div className="detail-icon-box">📞</div>
                  <div className="detail-text">
                    <h4>Mobile</h4>
                    <p>+91 98433 13306<br />+91 98433 13307</p>
                  </div>
                </div>

                <div className="detail-row">
                  <div className="detail-icon-box">✉️</div>
                  <div className="detail-text">
                    <h4>Email Address</h4>
                    <p>paccoautomation@gmail.com</p>
                  </div>
                </div>

                <div className="detail-row">
                  <div className="detail-icon-box">🌐</div>
                  <div className="detail-text">
                    <h4>Website</h4>
                    <p>https://paccoautomation.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-form-card">
              <h3>Send an Enquiry / Request a Quote</h3>
              <p>
                Fill in your requirements and our team will respond with pricing
                &amp; technical details.
              </p>

              {submitted && (
                <div className="form-alert success">
                  Thank you! Your enquiry has been saved. Our team will contact you shortly.
                </div>
              )}

              {error && (
                <div className="form-alert error">{error}</div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Your Name *</label>
                    <input type="text" name="name" value={formData.name}
                      onChange={handleChange} placeholder="Enter your full name" required />
                  </div>

                  <div className="form-group">
                    <label>Company Name</label>
                    <input type="text" name="company" value={formData.company}
                      onChange={handleChange} placeholder="Your company name" />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Phone Number *</label>
                    <input type="tel" name="phone" value={formData.phone}
                      onChange={handleChange} placeholder="+91 98765 43210" required />
                  </div>

                  <div className="form-group">
                    <label>Email Address</label>
                    <input type="email" name="email" value={formData.email}
                      onChange={handleChange} placeholder="you@company.com" />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Enquiry Type</label>
                    <select name="customerType" value={formData.customerType}
                      onChange={handleChange}>
                      <option value="Industrial Customer">Industrial Customer</option>
                      <option value="Dealer / Distributor">Dealer / Distributor</option>
                      <option value="OEM / System Integrator">OEM / System Integrator</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Select Product</label>
                    <select name="product" value={formData.product}
                      onChange={handleChange}>
                      {productsData.map((item) => (
                        <option key={item.slug} value={item.name}>{item.name}</option>
                      ))}
                      <option value="Robot Solutions">Robot Solutions</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>Project Details *</label>
                  <textarea name="message" rows="4" value={formData.message}
                    onChange={handleChange}
                    placeholder="Mention required length, width, load capacity..." required />
                </div>

                <button type="submit" className="submit-quote-btn" disabled={loading}>
                  {loading ? 'Submitting...' : 'Submit Enquiry →'}
                </button>
              </form>
            </div>
          </div>
        </section>

        <OfficeMaps />
      </main>
    </>
  )
}

export default Contact


import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import API from '../api/api'
import './Products.css'

function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await API.get('products/')
        setProducts(response.data)
      } catch (err) {
        console.error('Products loading error:', err)
        setError('Unable to load products. Please try again later.')
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  return (
    <>
      <Header />

      <main className="products-page">
        <section className="products-hero">
          <span className="eyebrow">CONVEYOR AUTOMATION • A UNIT OF PACCO</span>
          <h1>Our Products</h1>
          <p>
            Explore our complete range of industrial conveyor systems engineered
            in Coimbatore for manufacturing plants, warehouses, and dealer networks.
          </p>
        </section>

        <section className="products-catalog">
          {loading ? (
            <p>Loading products...</p>
          ) : error ? (
            <p>{error}</p>
          ) : products.length === 0 ? (
            <p>No products available currently.</p>
          ) : (
            <div className="catalog-grid">
              {products.map((product, index) => (
                <Link
                  to={`/products/${product.slug}`}
                  className="catalog-card"
                  key={product.id}
                >
                  <div className="catalog-img">
                    {product.image && (
                      <img src={product.image.startsWith('http')
                        ? product.image
                        : `http://127.0.0.1:8000${product.image}`}
                        alt={product.name}
                      />
                    )}
                    <span className="catalog-num">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="catalog-body">
                    <h2>{product.name}</h2>
                    <p>{product.short_desc}</p>
                    <span className="catalog-link">
                      View Specifications →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        <section className="products-cta">
          <div>
            <h2>Need a Custom Conveyor Layout?</h2>
            <p>
              Our engineering team designs custom conveyors tailored to your
              load and floor space.
            </p>
          </div>
          <Link to="/contact" className="cta-quote-btn">
            Get a Quote →
          </Link>
        </section>
      </main>
    </>
  )
}

export default Products

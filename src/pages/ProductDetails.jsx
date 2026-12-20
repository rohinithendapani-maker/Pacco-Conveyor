import { useParams, Link } from 'react-router-dom'
import Header from '../components/Header'
import { productsData } from '../data/productsData'
import './ProductDetails.css'

function ProductDetails() {
  const { slug } = useParams()
  const staticProduct = productsData.find((item) => item.slug === slug)
  const product = staticProduct

  // Ensure relative paths like "images/belt.jpg" become "/images/belt.jpg"
  const getFixedImage = (imgPath) => {
    if (!imgPath) return '/images/beltconveyor.jpg'
    if (imgPath.startsWith('http') || imgPath.startsWith('/')) return imgPath
    return `/${imgPath}`
  }

  if (!product) {
    return (
      <>
        <Header />
        <main className="not-found-box">
          <h2>Product Not Found</h2>
          <p>The conveyor product you are looking for does not exist.</p>
          <Link to="/products" className="back-btn">← Back to All Products</Link>
        </main>
      </>
    )
  }

  return (
    <>
      <Header />

      <main className="product-details-page">
        <div className="breadcrumb-bar">
          <Link to="/">Home</Link> / <Link to="/products">Products</Link> / <span>{product.name}</span>
        </div>

        <section className="details-top">
          <div className="details-image">
            <img src={getFixedImage(product.image)} alt={product.name} />
          </div>

          <div className="details-summary">
            <span className="details-badge">PACCO AUTOMATION</span>
            <h1>{product.name}</h1>
            <p className="details-overview">{product.overview}</p>

            <div className="details-actions">
              <Link to="/contact" className="quote-primary-btn">
                Get a Quote for {product.name} →
              </Link>
              <Link to="/products" className="all-products-btn">
                View All Products
              </Link>
            </div>
          </div>
        </section>

        <section className="details-lower">
          <div className="features-box">
            <h2>Key Advantages &amp; Features</h2>
            <ul>
              {product.features.map((feat, idx) => (
                <li key={idx}>✓ {feat}</li>
              ))}
            </ul>
          </div>

          <div className="specs-box">
            <h2>Technical Specifications</h2>
            <table>
              <tbody>
                {Object.entries(product.specs).map(([key, value]) => (
                  <tr key={key}>
                    <th>{key}</th>
                    <td>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </>
  )
}

export default ProductDetails

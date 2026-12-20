
import { useEffect, useState } from 'react'
import API from '../api/api'
import './Admin.css'

const emptyProduct = {
  name: '',
  slug: '',
  short_desc: '',
  overview: '',
  features: '[]',
  specs: '{}',
  image: null,
  is_active: true,
}

const emptyGallery = {
  title: '',
  description: '',
  image: null,
}

const getImageUrl = (image) => {
  if (!image) return ''
  if (image.startsWith('http')) return image
  return `http://127.0.0.1:8000${image}`
}

function Admin() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [token, setToken] = useState(
    sessionStorage.getItem('adminToken') || ''
  )

  const [activeTab, setActiveTab] = useState('Dashboard')

  const [products, setProducts] = useState([])
  const [gallery, setGallery] = useState([])
  const [enquiries, setEnquiries] = useState([])

  // Enquiry source filter
  const [enquiryFilter, setEnquiryFilter] = useState('All')

  const [showProductForm, setShowProductForm] = useState(false)
  const [editingProductId, setEditingProductId] = useState(null)
  const [productForm, setProductForm] = useState(emptyProduct)

  const [showGalleryForm, setShowGalleryForm] = useState(false)
  const [galleryForm, setGalleryForm] = useState(emptyGallery)

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const authConfig = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }

  // Filter enquiries according to source
  const filteredEnquiries = enquiries.filter((item) => {
    if (enquiryFilter === 'Website Popup') {
      return item.customer_type === 'Website Popup'
    }

    if (enquiryFilter === 'Contact Form') {
      return item.customer_type !== 'Website Popup'
    }

    return true
  })

  // Login
  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await API.post('token/', {
        username,
        password,
      })

      sessionStorage.setItem('adminToken', response.data.access)
      sessionStorage.setItem('adminRefresh', response.data.refresh)

      setToken(response.data.access)
      setPassword('')
    } catch {
      setError('Invalid username or password.')
    } finally {
      setLoading(false)
    }
  }

  // Logout
  const handleLogout = () => {
    sessionStorage.removeItem('adminToken')
    sessionStorage.removeItem('adminRefresh')

    setToken('')
    setUsername('')
    setPassword('')
    setActiveTab('Dashboard')

    setProducts([])
    setGallery([])
    setEnquiries([])

    setEnquiryFilter('All')
    setError('')
    setSuccess('')
  }

  // Fetch data
  useEffect(() => {
    if (!token) return

    const fetchData = async () => {
      setLoading(true)
      setError('')

      try {
        if (activeTab === 'Dashboard') {
          const [productRes, galleryRes, enquiryRes] = await Promise.all([
            API.get('products/', authConfig),
            API.get('gallery/', authConfig),
            API.get('enquiries/list/', authConfig),
          ])

          setProducts(productRes.data)
          setGallery(galleryRes.data)
          setEnquiries(enquiryRes.data)
        }

        if (activeTab === 'Products') {
          const response = await API.get('products/', authConfig)
          setProducts(response.data)
        }

        if (activeTab === 'Gallery') {
          const response = await API.get('gallery/', authConfig)
          setGallery(response.data)
        }

        if (activeTab === 'Enquiries') {
          const response = await API.get('enquiries/list/', authConfig)
          setEnquiries(response.data)
        }
      } catch (err) {
        setError(
          err.response?.status === 401
            ? 'Session expired. Please login again.'
            : 'Unable to load data. Please try again.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [token, activeTab])

  // Product form reset
  const resetProductForm = () => {
    setProductForm(emptyProduct)
    setEditingProductId(null)
    setShowProductForm(false)
  }

  // Add or update product
  const handleProductSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    let features
    let specs

    try {
      features = JSON.parse(productForm.features)
      specs = JSON.parse(productForm.specs)

      if (!Array.isArray(features)) {
        throw new Error('Features must be a JSON array.')
      }

      if (
        specs === null ||
        Array.isArray(specs) ||
        typeof specs !== 'object'
      ) {
        throw new Error('Specifications must be a JSON object.')
      }
    } catch (err) {
      setError(`Invalid Features or Specifications JSON: ${err.message}`)
      return
    }

    const productData = {
      name: productForm.name,
      slug: productForm.slug,
      short_desc: productForm.short_desc,
      overview: productForm.overview,
      features,
      specs,
      is_active: productForm.is_active,
    }

    setLoading(true)

    try {
      if (productForm.image) {
        const formData = new FormData()

        Object.entries(productData).forEach(([key, value]) => {
          formData.append(
            key,
            typeof value === 'object' ? JSON.stringify(value) : value
          )
        })

        formData.append('image', productForm.image)

        if (editingProductId) {
          await API.patch(
            `products/${editingProductId}/`,
            formData,
            authConfig
          )
        } else {
          await API.post('products/', formData, authConfig)
        }
      } else {
        if (editingProductId) {
          await API.patch(
            `products/${editingProductId}/`,
            productData,
            authConfig
          )
        } else {
          await API.post('products/', productData, authConfig)
        }
      }

      const updated = await API.get('products/', authConfig)
      setProducts(updated.data)

      setSuccess(
        editingProductId
          ? 'Product updated successfully.'
          : 'Product added successfully.'
      )

      resetProductForm()
    } catch (err) {
      setError(
        err.response?.data
          ? JSON.stringify(err.response.data)
          : 'Unable to save product.'
      )
    } finally {
      setLoading(false)
    }
  }

  // Edit product
  const handleEditProduct = (product) => {
    setEditingProductId(product.id)

    setProductForm({
      name: product.name || '',
      slug: product.slug || '',
      short_desc: product.short_desc || '',
      overview: product.overview || '',
      features: JSON.stringify(product.features || [], null, 2),
      specs: JSON.stringify(product.specs || {}, null, 2),
      image: null,
      is_active: product.is_active,
    })

    setShowProductForm(true)
    setError('')
    setSuccess('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Delete product
  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return
    }

    setError('')
    setSuccess('')

    try {
      await API.delete(`products/${id}/`, authConfig)

      setProducts((prev) => prev.filter((item) => item.id !== id))
      setSuccess('Product deleted successfully.')
    } catch {
      setError('Unable to delete product.')
    }
  }

  // Add gallery image
  const handleGallerySubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!galleryForm.image) {
      setError('Please select a gallery image.')
      return
    }

    const formData = new FormData()
    formData.append('title', galleryForm.title)
    formData.append('description', galleryForm.description)
    formData.append('image', galleryForm.image)
    formData.append('is_active', 'true')

    setLoading(true)

    try {
      await API.post('gallery/', formData, authConfig)

      const response = await API.get('gallery/', authConfig)
      setGallery(response.data)

      setGalleryForm(emptyGallery)
      setShowGalleryForm(false)
      setSuccess('Gallery image uploaded successfully.')
    } catch (err) {
      setError(
        err.response?.data
          ? JSON.stringify(err.response.data)
          : 'Unable to upload gallery image.'
      )
    } finally {
      setLoading(false)
    }
  }

  // Delete gallery image
  const handleDeleteGallery = async (id) => {
    if (!window.confirm('Are you sure you want to delete this image?')) {
      return
    }

    try {
      await API.delete(`gallery/${id}/`, authConfig)

      setGallery((prev) => prev.filter((item) => item.id !== id))
      setSuccess('Gallery image deleted successfully.')
      setError('')
    } catch {
      setError('Unable to delete gallery image.')
    }
  }

  // Update enquiry status
  const handleEnquiryStatus = async (id, status) => {
    setError('')
    setSuccess('')

    try {
      await API.patch(
        `enquiries/${id}/`,
        { status },
        authConfig
      )

      setEnquiries((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, status } : item
        )
      )

      setSuccess('Enquiry status updated successfully.')
    } catch {
      setError('Unable to update enquiry status.')
    }
  }

  // Login screen
  if (!token) {
    return (
      <div className="admin-page">
        <div className="admin-card admin-login">
          <h2>PACCO Admin Login</h2>

          {error && <p className="admin-error">{error}</p>}

          <form onSubmit={handleLogin}>
            <div className="admin-form-group">
              <label>Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="admin-form-group">
              <label>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="admin-primary-btn"
              disabled={loading}
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
        </div>
      </div>
    )
  }

  // Admin dashboard
  return (
    <div className="admin-page">
      <div className="admin-container">

        <div className="admin-header">
          <div>
            <h1>PACCO Admin Panel</h1>
            <p>Conveyor Automation Website Management</p>
          </div>

          <button className="admin-logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>

        <div className="admin-tabs">
          {['Dashboard', 'Products', 'Gallery', 'Enquiries'].map((tab) => (
            <button
              key={tab}
              className={activeTab === tab ? 'active' : ''}
              onClick={() => {
                setActiveTab(tab)
                setError('')
                setSuccess('')
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {error && <p className="admin-error admin-message">{error}</p>}
        {success && <p className="admin-success admin-message">{success}</p>}

        {loading && <p className="admin-loading">Loading...</p>}

        {/* DASHBOARD */}
        {activeTab === 'Dashboard' && !loading && (
          <div className="admin-stats-grid">
            <div className="admin-stat-card">
              <span>Total Products</span>
              <h2>{products.length}</h2>
            </div>

            <div className="admin-stat-card">
              <span>Gallery Images</span>
              <h2>{gallery.length}</h2>
            </div>

            <div className="admin-stat-card">
              <span>Total Enquiries</span>
              <h2>{enquiries.length}</h2>
            </div>

            <div className="admin-stat-card">
              <span>New Enquiries</span>
              <h2>
                {enquiries.filter((item) => item.status === 'New').length}
              </h2>
            </div>
          </div>
        )}

        {/* PRODUCTS */}
        {activeTab === 'Products' && (
          <div className="admin-card">
            <div className="admin-section-header">
              <div>
                <h2>Products Management</h2>
                <p>Total Products: {products.length}</p>
              </div>

              <button
                className="admin-primary-btn"
                onClick={() => {
                  if (showProductForm) {
                    resetProductForm()
                  } else {
                    resetProductForm()
                    setShowProductForm(true)
                  }
                }}
              >
                {showProductForm ? 'Cancel' : '+ Add Product'}
              </button>
            </div>

            {showProductForm && (
              <form
                className="admin-edit-form"
                onSubmit={handleProductSubmit}
              >
                <h3>
                  {editingProductId ? 'Edit Product' : 'Add New Product'}
                </h3>

                <div className="admin-form-group">
                  <label>Product Name</label>
                  <input
                    value={productForm.name}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        name: e.target.value,
                      })
                    }
                    required
                  />
                </div>

                <div className="admin-form-group">
                  <label>Slug</label>
                  <input
                    value={productForm.slug}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        slug: e.target.value,
                      })
                    }
                    required
                  />
                </div>

                <div className="admin-form-group">
                  <label>Short Description</label>
                  <textarea
                    rows="3"
                    value={productForm.short_desc}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        short_desc: e.target.value,
                      })
                    }
                    required
                  />
                </div>

                <div className="admin-form-group">
                  <label>Overview</label>
                  <textarea
                    rows="5"
                    value={productForm.overview}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        overview: e.target.value,
                      })
                    }
                    required
                  />
                </div>

                <div className="admin-form-group">
                  <label>Features (JSON Array)</label>
                  <textarea
                    rows="5"
                    value={productForm.features}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        features: e.target.value,
                      })
                    }
                    placeholder='["Feature 1", "Feature 2"]'
                  />
                </div>

                <div className="admin-form-group">
                  <label>Specifications (JSON Object)</label>
                  <textarea
                    rows="5"
                    value={productForm.specs}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        specs: e.target.value,
                      })
                    }
                    placeholder='{"Capacity": "500 kg"}'
                  />
                </div>

                <div className="admin-form-group">
                  <label>Product Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        image: e.target.files[0] || null,
                      })
                    }
                  />
                </div>

                <div className="admin-form-group">
                  <label className="admin-checkbox-label">
                    <input
                      type="checkbox"
                      checked={productForm.is_active}
                      onChange={(e) =>
                        setProductForm({
                          ...productForm,
                          is_active: e.target.checked,
                        })
                      }
                    />
                    Active Product
                  </label>
                </div>

                <div className="admin-form-actions">
                  <button
                    type="submit"
                    className="admin-primary-btn"
                    disabled={loading}
                  >
                    {loading
                      ? 'Saving...'
                      : editingProductId
                        ? 'Update Product'
                        : 'Save Product'}
                  </button>

                  <button
                    type="button"
                    className="admin-secondary-btn"
                    onClick={resetProductForm}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {!loading && (
              <div className="admin-table-wrapper">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Image</th>
                      <th>Name</th>
                      <th>Slug</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {products.map((product) => (
                      <tr key={product.id}>
                        <td>
                          {product.image ? (
                            <img
                              className="admin-thumbnail"
                              src={getImageUrl(product.image)}
                              alt={product.name}
                            />
                          ) : (
                            'No image'
                          )}
                        </td>

                        <td>{product.name}</td>
                        <td>{product.slug}</td>

                        <td>
                          <span
                            className={
                              product.is_active
                                ? 'admin-status active-status'
                                : 'admin-status inactive-status'
                            }
                          >
                            {product.is_active ? 'Active' : 'Inactive'}
                          </span>
                        </td>

                        <td>
                          <button
                            className="admin-action-btn edit-btn"
                            onClick={() => handleEditProduct(product)}
                          >
                            Edit
                          </button>

                          <button
                            className="admin-action-btn delete-btn"
                            onClick={() => handleDeleteProduct(product.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {products.length === 0 && (
                  <p className="admin-empty">No products found.</p>
                )}
              </div>
            )}
          </div>
        )}

        {/* GALLERY */}
        {activeTab === 'Gallery' && (
          <div className="admin-card">
            <div className="admin-section-header">
              <div>
                <h2>Gallery Management</h2>
                <p>Total Images: {gallery.length}</p>
              </div>

              <button
                className="admin-primary-btn"
                onClick={() => {
                  setShowGalleryForm(!showGalleryForm)
                  setGalleryForm(emptyGallery)
                }}
              >
                {showGalleryForm ? 'Cancel' : '+ Upload Image'}
              </button>
            </div>

            {showGalleryForm && (
              <form
                className="admin-edit-form"
                onSubmit={handleGallerySubmit}
              >
                <h3>Upload Gallery Image</h3>

                <div className="admin-form-group">
                  <label>Image Title</label>
                  <input
                    value={galleryForm.title}
                    onChange={(e) =>
                      setGalleryForm({
                        ...galleryForm,
                        title: e.target.value,
                      })
                    }
                    required
                  />
                </div>

                <div className="admin-form-group">
                  <label>Description</label>
                  <textarea
                    rows="3"
                    value={galleryForm.description}
                    onChange={(e) =>
                      setGalleryForm({
                        ...galleryForm,
                        description: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="admin-form-group">
                  <label>Select Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      setGalleryForm({
                        ...galleryForm,
                        image: e.target.files[0] || null,
                      })
                    }
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="admin-primary-btn"
                  disabled={loading}
                >
                  Upload Image
                </button>
              </form>
            )}

            {!loading && (
              <div className="admin-gallery-grid">
                {gallery.map((item) => (
                  <div className="admin-gallery-item" key={item.id}>
                    <img
                      src={getImageUrl(item.image)}
                      alt={item.title}
                    />

                    <div className="admin-gallery-info">
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>

                      <button
                        className="admin-action-btn delete-btn"
                        onClick={() => handleDeleteGallery(item.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}

                {gallery.length === 0 && (
                  <p className="admin-empty">No gallery images found.</p>
                )}
              </div>
            )}
          </div>
        )}

        {/* ENQUIRIES */}
        {activeTab === 'Enquiries' && (
          <div className="admin-card">
            <div className="admin-section-header">
              <div>
                <h2>Customer Enquiries</h2>
                <p>
                  Showing {filteredEnquiries.length} of {enquiries.length} enquiries
                </p>
              </div>
            </div>

            {/* SOURCE FILTER BUTTONS */}
            <div className="admin-tabs enquiry-filter-tabs">
              {['All', 'Contact Form', 'Website Popup'].map((filter) => (
                <button
                  key={filter}
                  type="button"
                  className={enquiryFilter === filter ? 'active' : ''}
                  onClick={() => setEnquiryFilter(filter)}
                >
                  {filter}
                  {' '}
                  ({filter === 'All'
                    ? enquiries.length
                    : filter === 'Website Popup'
                      ? enquiries.filter(
                          (item) => item.customer_type === 'Website Popup'
                        ).length
                      : enquiries.filter(
                          (item) => item.customer_type !== 'Website Popup'
                        ).length})
                </button>
              ))}
            </div>

            {!loading && (
              <div className="admin-table-wrapper">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Source</th>
                      <th>Name</th>
                      <th>Company</th>
                      <th>Phone</th>
                      <th>Email</th>
                      <th>Product</th>
                      <th>Message</th>
                      <th>Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredEnquiries.map((item) => (
                      <tr key={item.id}>
                        <td>
                          <span className="admin-status">
                            {item.customer_type === 'Website Popup'
                              ? 'Website Popup'
                              : 'Contact Form'}
                          </span>
                        </td>

                        <td>{item.name}</td>
                        <td>{item.company || '-'}</td>
                        <td>{item.phone}</td>
                        <td>{item.email}</td>
                        <td>{item.product || '-'}</td>
                        <td className="admin-message-cell">
                          {item.message}
                        </td>
                        <td>
                          {item.created_at
                            ? new Date(item.created_at).toLocaleDateString()
                            : '-'}
                        </td>
                        <td>
                          <select
                            className="admin-status-select"
                            value={item.status}
                            onChange={(e) =>
                              handleEnquiryStatus(item.id, e.target.value)
                            }
                          >
                            <option value="New">New</option>
                            <option value="Quoted">Quoted</option>
                            <option value="Closed">Closed</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {filteredEnquiries.length === 0 && (
                  <p className="admin-empty">
                    No enquiries found in this category.
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default Admin

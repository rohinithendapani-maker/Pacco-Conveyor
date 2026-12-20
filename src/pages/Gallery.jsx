
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import API from '../api/api'
import './Gallery.css'

const defaultGalleryItems = [
  {
    type: 'video',
    title: 'Belt & Roller Conveyor Line',
    category: 'Conveyor Systems',
    src: '/videos/video1.mp4',
    desc: 'Smooth continuous material handling demonstration from our Coimbatore works.'
  },
  {
    type: 'video',
    title: 'Automated Assembly & Packaging Line',
    category: 'Automation',
    src: '/videos/video2.mp4',
    desc: 'Synchronized production flow engineered for high-speed factory output.'
  },
  {
    type: 'video',
    title: 'Heavy-Duty Material Handling',
    category: 'Conveyor Systems',
    src: '/videos/video3.mp4',
    desc: 'Custom conveyor system operating under industrial load conditions.'
  },
  {
    type: 'video',
    title: 'Factory Line Integration',
    category: 'Automation',
    src: '/videos/video4.mp4',
    desc: 'End-to-end automated movement built by Conveyor Automation – PACCO.'
  },
  ...Array.from({ length: 7 }, (_, index) => ({
    type: 'video',
    title: 'Heavy-Duty Material Handling',
    category: 'Conveyor Systems',
    src: `/videos/video${index + 5}.mp4`,
    desc: 'Custom conveyor system operating under industrial load conditions.'
  })),
  {
    type: 'image',
    title: 'Expandable Conveyor System',
    category: 'Machines',
    src: '/images/expandable-conveyor.png',
    desc: 'Retractable accordion roller conveyor for fast warehouse dispatch.'
  },
  {
    type: 'image',
    title: 'Printing & Coding Conveyor',
    category: 'Machines',
    src: '/images/printing-conveyor.png',
    desc: 'Vibration-free belt conveyor built for batch coding and inkjet printing.'
  },
  {
    type: 'image',
    title: 'Stacker Conveyor 360',
    category: 'Machines',
    src: '/images/stacker-conveyor.png',
    desc: '360-degree radial stacking conveyor for bulk material handling.'
  }
]

const getYouTubeEmbedUrl = (url) => {
  if (!url) return null

  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  )

  return match ? `https://www.youtube.com/embed/${match[1]}` : null
}

function Gallery() {
  const [filter, setFilter] = useState('all')
  const [adminItems, setAdminItems] = useState([])

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const response = await API.get('gallery/')
        const items = response.data.map((item) => ({
          id: item.id,
          type: 'image',
          title: item.title,
          category: 'Machines',
          src: item.image?.startsWith('http')
            ? item.image
            : `http://127.0.0.1:8000${item.image}`,
          desc: item.description || ''
        }))

        setAdminItems(items)
      } catch (error) {
        console.error('Gallery loading error:', error)
      }
    }

    fetchGallery()
  }, [])

  const allItems = [...defaultGalleryItems, ...adminItems]

  const videoCount = allItems.filter((item) => item.type === 'video').length
  const imageCount = allItems.filter((item) => item.type === 'image').length

  const filteredItems = allItems.filter((item) => {
    if (filter === 'all') return true
    return item.type === filter
  })

  return (
    <>
      <Header />

      <main className="gallery-page">
        <section
          className="gallery-banner"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(22, 22, 22, 0.9), rgba(22, 22, 22, 0.72)), url('/images/hero1.jpg')`
          }}
        >
          <div className="gallery-banner-inner">
            <div className="gallery-breadcrumb">
              <Link to="/">Home</Link> / <span>Gallery</span>
            </div>

            <h1>Project &amp; Machinery Gallery</h1>

            <p>
              Watch our conveyor systems and automated lines in live operation at our
              Coimbatore facility and client plants.
            </p>
          </div>
        </section>

        <section className="gallery-main">
          <div className="gallery-tabs">
            <button
              className={filter === 'all' ? 'active' : ''}
              onClick={() => setFilter('all')}
            >
              All ({allItems.length})
            </button>

            <button
              className={filter === 'video' ? 'active' : ''}
              onClick={() => setFilter('video')}
            >
              Working Videos ({videoCount})
            </button>

            <button
              className={filter === 'image' ? 'active' : ''}
              onClick={() => setFilter('image')}
            >
              Machine Photos ({imageCount})
            </button>
          </div>

          <div className="gallery-grid">
            {filteredItems.map((item, idx) => {
              const ytEmbed =
                item.type === 'video' ? getYouTubeEmbedUrl(item.src) : null

              return (
                <div className="gallery-card" key={item.id || idx}>
                  <div className="gallery-media">
                    {item.type === 'video' ? (
                      ytEmbed ? (
                        <iframe
                          src={ytEmbed}
                          title={item.title}
                          style={{ width: '100%', height: '100%', border: 'none' }}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      ) : (
                        <video src={item.src} controls muted loop playsInline />
                      )
                    ) : (
                      <img src={item.src} alt={item.title} />
                    )}

                    <span className="media-badge">
                      {item.type === 'video' ? '▶ VIDEO' : '📷 PHOTO'}
                    </span>
                  </div>

                  <div className="gallery-card-body">
                    <span className="gallery-cat">{item.category}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      </main>
    </>
  )
}

export default Gallery

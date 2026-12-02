import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { spaces } from '../data/siteContent.js'

function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null)
  const galleryRef = useRef(null)

  const scrollGallery = (direction) => {
    galleryRef.current?.scrollBy({
      left: direction * galleryRef.current.clientWidth * 0.72,
      behavior: 'smooth',
    })
  }
  
  return (
    <section className="gallery-section section-pad" id="spaces">
      <div className="section-container">
        <div className="gallery-heading" data-aos="fade-up">
          <div>
            <p className="eyebrow">A closer look</p>
            <h2>Spaces that feel <em>like you.</em></h2>
          </div>
          <p className="section-intro">
            Thoughtful details, considered materials, and a sense of calm in every corner.
          </p>
        </div>

        <div
          className="space-gallery"
          ref={galleryRef}
          role="region"
          aria-label="Explore our spaces. Scroll horizontally to view more."
          tabIndex={0}
        >
          {spaces.map((space, index) => (
            <article
              className={`space-card${activeIndex === index ? ' is-active' : ''}`}
              key={space.number}
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse' || event.pointerType === 'pen') setActiveIndex(index)
              }}
              onPointerLeave={(event) => {
                if (event.pointerType === 'mouse' || event.pointerType === 'pen') {
                  setActiveIndex((current) => current === index ? null : current)
                }
              }}
              onFocus={(event) => {
                if (event.target.matches(':focus-visible')) setActiveIndex(index)
              }}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setActiveIndex((current) => current === index ? null : current)
                }
              }}
            >
              <button
                className="space-card-expand"
                type="button"
                aria-label={`Expand ${space.name}`}
                aria-pressed={activeIndex === index}
                onClick={(event) => {
                  if (event.nativeEvent.pointerType === 'touch') {
                    setActiveIndex((current) => current === index ? null : index)
                  } else {
                    setActiveIndex(index)
                  }
                }}
              >
                <img src={space.image} alt="" loading="lazy" />
                <span className="image-curtain" aria-hidden="true" />
                <span className="space-shade" />
                <span className="space-number">{space.number}</span>
                <span className="space-label">
                  <span className="space-category">SKDA Architects · {space.category}</span>
                  <span className="space-name">{space.name}</span>
                </span>
              </button>
              <Link className="space-arrow" to={`/spaces/${space.slug}`} aria-label={`Explore ${space.name}`}>
                <span aria-hidden="true">↗</span>
              </Link>
            </article>
          ))}
        </div>
        <div className="gallery-footer">
          <p className="gallery-hint">Swipe or use the arrows to explore more spaces</p>
          <Link className="underlined-link gallery-all-link" to="/spaces">
            View all spaces <span aria-hidden="true">↗</span>
          </Link>
          <div className="gallery-controls" aria-label="Gallery controls">
            <button type="button" aria-label="Scroll gallery left" onClick={() => scrollGallery(-1)}>←</button>
            <button type="button" aria-label="Scroll gallery right" onClick={() => scrollGallery(1)}>→</button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Gallery

import { useRef, useState } from 'react'
import balcony from '../assets/img/balcony.png'
import bedroom from '../assets/img/bedroom.png'
import diningHall from '../assets/img/dining_hall.png'
import home from '../assets/img/home.png'
import homeTwo from '../assets/img/home2.jpg'
import homeThree from '../assets/img/home3.jpg'
import livingRoomTour from '../assets/hero/home_tour_000.jpg'

const spaces = [
  { name: 'Living room', category: 'Interiors', number: '01', image: livingRoomTour },
  { name: 'Kitchen & dining', category: 'Interiors', number: '02', image: diningHall },
  { name: 'Bedroom', category: 'Interiors', number: '03', image: bedroom },
  { name: 'Balcony', category: 'Interiors', number: '04', image: balcony },
  { name: 'Residence', category: 'Architecture', number: '05', image: home },
  { name: 'Garden residence', category: 'Architecture', number: '06', image: homeTwo },
  { name: 'Modern villa', category: 'Architecture', number: '07', image: homeThree },
]

function Gallery() {
  const [activeIndex, setActiveIndex] = useState(0)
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
            <button
              className={`space-card${activeIndex === index ? ' is-active' : ''}`}
              key={space.number}
              type="button"
              aria-label={`View ${space.name}`}
              aria-pressed={activeIndex === index}
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              onClick={() => setActiveIndex(index)}
              onTouchStart={() => setActiveIndex(index)}
            >
              <img src={space.image} alt="" loading="lazy" />
              <span className="image-curtain" aria-hidden="true" />
              <span className="space-shade" />
              <span className="space-number">{space.number}</span>
              <span className="space-label">
                <span className="space-category">Liminal Spaces · {space.category}</span>
                <span className="space-name">{space.name}</span>
              </span>
              <span className="space-arrow" aria-hidden="true">↗</span>
            </button>
          ))}
        </div>
        <div className="gallery-footer">
          <p className="gallery-hint">Swipe or use the arrows to explore more spaces</p>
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

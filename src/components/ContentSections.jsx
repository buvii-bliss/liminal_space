import { useState } from 'react'
import { Link } from 'react-router-dom'
import studio from '../assets/hero/building_000.jpg'
import homeTourInterior from '../assets/hero/home_tour_001.jpg'
import { featuredProjects, projects, services } from '../data/siteContent.js'

const process = [
  ['01', 'Discover', 'We begin by listening — understanding your vision, needs, and way of life.'],
  ['02', 'Concept', 'We shape the first ideas into a clear, thoughtful architectural direction.'],
  ['03', 'Design', 'Every detail is resolved through drawings, materials, and visualisations.'],
  ['04', 'Realize', 'We stay close through construction, bringing the design to life.'],
]

const testimonials = [
  ['Ananya & Rohan Mehta', 'The Courtyard House', 'They understood how we wanted our home to feel before we had the words for it. Every detail feels considered, but nothing feels over-designed.'],
  ['Devika Shah', 'A Quiet Retreat', 'The team brought such clarity to the process. Our home feels warmer, calmer, and completely our own.'],
  ['Arjun Nair', 'The Open House', 'A rare mix of imagination and practicality. The result is a home that is beautiful to look at and effortless to live in.'],
]

function SectionHeading({ eyebrow, title, description, id }) {
  return (
    <div className="section-heading" data-aos="fade-up">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {description && <p className="section-intro">{description}</p>}
    </div>
  )
}

export function AboutSection() {
  return (
    <section className="about-section section-pad" id="about">
      <div className="section-container about-layout">
        <div className="about-image-wrap" data-aos="fade-right">
          <div className="about-photo-frame">
            <img src={studio} alt="Architect at work on a residential design" loading="lazy" />
            <span className="image-curtain" aria-hidden="true" />
          </div>
          <span className="image-caption">The craft behind every space</span>
        </div>
        <div className="about-copy" data-aos="fade-left">
          <p className="eyebrow">A studio for considered living</p>
          <h2>Architecture is more than building spaces.</h2>
          <p className="about-emphasis">It is about shaping the way we live.</p>
          <p className="body-copy">
            Every space has a story. Our approach brings creativity, function, and an enduring
            attention to detail together to create places that feel quietly extraordinary.
          </p>
          <Link className="underlined-link" to="/services">Discover our approach <span aria-hidden="true">↗</span></Link>
          <div className="studio-stats">
            <div><strong>12<span>+</span></strong><span>Years of practice</span></div>
            <div><strong>86</strong><span>Spaces imagined</span></div>
            <div><strong>14</strong><span>Design awards</span></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function PracticeMarquee() {
  const disciplines = ['Architecture', 'Residential', 'Cultural', 'Hospitality', 'Workplace', 'Landscape']

  return (
    <section className="practice-marquee mt-4" aria-label="Our design disciplines">
      <div className="practice-marquee-track" aria-hidden="true">
        {[0, 1].map((group) => (
          <div className="practice-marquee-group" key={group}>
            {disciplines.map((discipline) => (
              <span className="practice-marquee-item" key={`${group}-${discipline}`}>
                {discipline}
                <span className="practice-marquee-star">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
      <span className="sr-only">
        Our practice spans architecture, residential, cultural, hospitality, workplace, and landscape design.
      </span>
    </section>
  )
}

export function ProjectsSection() {
  return (
    <section className="projects-section section-pad" id="projects">
      <div className="section-container projects-container">
        <div className="projects-heading-row">
          <SectionHeading
            eyebrow="A selection of our work"
            title={<>Selected <em>works.</em></>}
            description="A collection of spaces designed with purpose and precision."
          />
          <Link className="underlined-link projects-all-link" to="/projects">View all projects <span aria-hidden="true">↗</span></Link>
        </div>

        <div className="projects-grid">
          {featuredProjects.map((project, index) => (
            <Link
              className={`project-card ${project.className} project-card-${index + 1}`}
              to={`/projects/${project.slug}`}
              key={project.number}
              data-aos="fade-up"
              data-aos-delay={index % 2 === 1 ? '100' : '0'}
            >
              <div className="project-image" data-reveal-direction={index % 2 === 1 ? 'right' : 'left'}>
                <img src={project.image} alt={`${project.name} architectural project`} loading="lazy" />
                <span className="image-curtain" aria-hidden="true" />
                <span className="project-open" aria-hidden="true">↗</span>
              </div>
              <div className="project-meta">
                <span className="project-number">{project.number} / {String(projects.length).padStart(2, '0')}</span>
                <div>
                  <h3>{project.name}</h3>
                  <p>{project.type} <span>·</span> {project.year ?? 'Not specified'}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ServicesSection() {
  return (
    <section className="services-section section-pad" id="services">
      <div className="section-container">
        <SectionHeading
          eyebrow="What we do"
          title={<>Spaces made <em>with intention.</em></>}
          description="From the first sketch to the final detail, we bring the whole picture into focus."
        />
        <div className="services-list">
          {services.map((service) => (
            <Link
              className="service-row rounded-2xl border border-stone-300 bg-white/40 p-6 transition"
              to={`/services/${service.slug}`}
              key={service.number}
              data-aos="fade-up"
            >
              <span className="service-number">{service.number}</span>
              <span className="service-symbol" aria-hidden="true">↗</span>
              <span className="service-copy">
                <span className="service-title">{service.title}</span>
                <span className="service-description">{service.description}</span>
              </span>
              <span className="service-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export function PhilosophySection() {
  return (
    <section className="philosophy-section" aria-label="Our design philosophy">
      <img src={homeTourInterior} alt="" loading="lazy" />
      <span className="image-curtain" aria-hidden="true" />
      <div className="philosophy-overlay" />
      <div className="philosophy-content" data-aos="fade-up">
        <p className="eyebrow">Our point of view</p>
        <h2>Thoughtful design.<br /><em>Timeless architecture.</em></h2>
        <p>Purpose in every line. Balance in every room. Beauty that only deepens with time.</p>
        <Link className="text-link-light" to="/process">How we work <span aria-hidden="true">↗</span></Link>
      </div>
      <span className="philosophy-side-note">SKDA Architects · Since 2012</span>
    </section>
  )
}

export function ProcessSection() {
  return (
    <section className="process-section section-pad" id="process">
      <div className="section-container">
        <SectionHeading
          eyebrow="From first thought to final form"
          title={<>A clear path, <em>together.</em></>}
          description="A considered process makes room for better ideas — and a better experience at every step."
        />
        <div className="process-grid">
          {process.map(([number, title, description]) => (
            <article className="process-step" key={number} data-aos="fade-up" data-aos-delay={`${Number(number) * 80}`}>
              <span className="process-number">{number}</span>
              <span className="process-line" />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function TestimonialsSection() {
  const [reviews, setReviews] = useState(() => testimonials.map(([name, project, review], index) => ({
    id: `featured-${index}`,
    name,
    project,
    review,
    rating: 5,
  })))
  const [name, setName] = useState('')
  const [project, setProject] = useState('')
  const [review, setReview] = useState('')
  const [rating, setRating] = useState(5)
  const [status, setStatus] = useState('')

  const addReview = (event) => {
    event.preventDefault()
    const trimmedName = name.trim()
    const trimmedReview = review.trim()

    if (!trimmedName || trimmedReview.length < 10) {
      setStatus('Add your name and a review of at least 10 characters.')
      return
    }

    setReviews((currentReviews) => [{
      id: `local-${Date.now()}`,
      name: trimmedName,
      project: project.trim() || 'SKDA Architects',
      review: trimmedReview,
      rating,
    }, ...currentReviews])
    setName('')
    setProject('')
    setReview('')
    setRating(5)
    setStatus('Your review has been added to this preview only. It has not been sent to the studio.')
  }

  return (
    <section className="testimonials-section section-pad">
      <div className="section-container">
        <SectionHeading
          eyebrow="Kind words"
          title={<>Words from <em>our clients.</em></>}
        />
        <div className="testimonials-grid">
          {reviews.map((item, index) => (
            <figure
              className="testimonial rounded-3xl border border-stone-300 bg-white/40 p-7 shadow-sm"
              key={item.id}
              data-aos="fade-up"
              data-aos-delay={`${Math.min(index, 2) * 100}`}
            >
              <span className="quote-mark" aria-hidden="true">“</span>
              <div className="testimonial-stars" role="img" aria-label={`${item.rating} out of 5 stars`}>
                {'★'.repeat(item.rating)}
              </div>
              <blockquote>{item.review}</blockquote>
              <figcaption>
                <span className="testimonial-rule" />
                <span><strong>{item.name}</strong><small>{item.project}</small></span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="review-form-card rounded-3xl border border-stone-300 bg-white/60 p-6 shadow-sm md:p-10" data-aos="fade-up">
          <div className="review-form-heading">
            <p className="eyebrow">Share your experience</p>
            <h3>We&apos;d love to hear about your space.</h3>
            <p>Your words help others imagine what thoughtful design can feel like.</p>
          </div>
          <form className="review-form" onSubmit={addReview}>
            <div className="review-form-fields">
              <label>
                Your name
                <input
                  autoComplete="name"
                  className="review-input w-full rounded-xl border border-stone-300 bg-white px-4 py-3"
                  maxLength={70}
                  onChange={(event) => setName(event.target.value)}
                  required
                  value={name}
                />
              </label>
              <label>
                Project name <span>(optional)</span>
                <input
                  className="review-input w-full rounded-xl border border-stone-300 bg-white px-4 py-3"
                  maxLength={80}
                  onChange={(event) => setProject(event.target.value)}
                  value={project}
                />
              </label>
            </div>
            <fieldset className="review-rating-fieldset">
              <legend>Your rating</legend>
              <div className="review-rating-picker">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    aria-label={`${value} star${value === 1 ? '' : 's'}`}
                    aria-pressed={rating === value}
                    className={value <= rating ? 'is-selected' : ''}
                    key={value}
                    onClick={() => setRating(value)}
                    type="button"
                  >
                    <span aria-hidden="true">★</span>
                  </button>
                ))}
              </div>
            </fieldset>
            <label className="review-message-label">
              Your review
              <textarea
                className="review-input w-full rounded-xl border border-stone-300 bg-white px-4 py-3"
                maxLength={500}
                minLength={10}
                onChange={(event) => setReview(event.target.value)}
                required
                rows={4}
                value={review}
              />
            </label>
            <div className="review-submit-row">
              <button className="button button-dark" type="submit">
                Add your review <span aria-hidden="true">↗</span>
              </button>
              <p className="review-notice">Preview only: reviews are not sent to a server.</p>
            </div>
            <p className="review-status" aria-live="polite" role="status">{status}</p>
          </form>
        </div>
      </div>
    </section>
  )
}

export function ContactSection() {
  const handleSubmit = (event) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name')).trim()
    const email = String(formData.get('email')).trim()
    const projectType = String(formData.get('projectType')).trim()
    const subject = `Project enquiry from ${name}`
    const body = [`Name: ${name}`, `Email: ${email}`, `Project type: ${projectType}`].join('\n')

    window.location.href = `mailto:skda.architects@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <img src={homeTourInterior} alt="" loading="lazy" />
      <span className="image-curtain" aria-hidden="true" />
      <div className="contact-overlay" />
      <div className="contact-content" data-aos="fade-up">
        <p className="eyebrow">Have a site in mind?</p>
        <h2 id="contact-title">Let&apos;s build<br />something <em>lasting.</em></h2>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label className="contact-field">
            <span className="sr-only">Your name</span>
            <input autoComplete="name" name="name" placeholder="Your name" required />
          </label>
          <label className="contact-field">
            <span className="sr-only">Email address</span>
            <input autoComplete="email" name="email" placeholder="Email address" required type="email" />
          </label>
          <label className="contact-field">
            <span className="sr-only">Project type</span>
            <select defaultValue="" name="projectType" required>
              <option disabled value="">Project type</option>
              <option value="Architecture">Architecture</option>
              <option value="Interior design">Interior design</option>
              <option value="Landscape">Landscape</option>
              <option value="Other">Other</option>
            </select>
          </label>
          <button className="contact-submit" type="submit">
            Send enquiry <span aria-hidden="true">↗</span>
          </button>
        </form>
      </div>
    </section>
  )
}

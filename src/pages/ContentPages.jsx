import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { gsap } from 'gsap'
import home from '../assets/img/home.png'
import homeTwo from '../assets/img/home2.jpg'
import homeThree from '../assets/img/home3.jpg'
import teamOne from '../assets/img/team/1.jpg'
import teamTwo from '../assets/img/team/2.jpg'
import { ContactSection } from '../components/ContentSections.jsx'
import { planningBlueprints, projects, services, spaces } from '../data/siteContent.js'

const collections = {
  projects: {
    eyebrow: 'Selected work',
    title: 'Spaces designed with purpose.',
    description: 'Explore architecture and design projects documented through locally stored portfolio images.',
    items: projects,
    itemLabel: (item) => item.type,
    itemPath: (item) => `/projects/${item.slug}`,
    image: homeTwo,
  },
  services: {
    eyebrow: 'What we do',
    title: 'A thoughtful process, from first sketch to final detail.',
    description: 'Explore the services that bring a considered architectural idea to life.',
    items: services,
    itemLabel: () => 'Design service',
    itemPath: (item) => `/services/${item.slug}`,
    image: homeThree,
  },
  spaces: {
    eyebrow: 'A closer look',
    title: 'Rooms and residences with a sense of calm.',
    description: 'Discover the details, materials, and everyday rituals behind our spaces.',
    items: spaces,
    itemLabel: (item) => item.category,
    itemPath: (item) => `/spaces/${item.slug}`,
    image: home,
  },
}

const studioPages = {
  studio: {
    eyebrow: 'SKDA Architects · Bangalore',
    title: 'A studio for considered living.',
    description: 'We bring architecture, interiors, and landscape into conversation—creating spaces that feel personal, purposeful, and quietly enduring.',
    image: homeTwo,
    storyTitle: 'Design that begins by listening.',
    story: 'Every project begins with people and place. We take time to understand the way you live, the character of the site, and the details that matter before shaping a clear design direction.',
    facts: ['12+ years of practice', '86 spaces imagined', '14 design awards'],
    cta: 'Explore our work',
    ctaTo: '/projects',
  },
  process: {
    eyebrow: 'From first thought to final form',
    title: 'A clear path, together.',
    description: 'A considered process makes room for better ideas—and a better experience at every step.',
    image: homeThree,
    storyTitle: 'Four steps. One shared vision.',
    story: 'Discover your needs and aspirations, shape a concept around them, resolve each design detail, and stay connected as the work becomes real.',
    facts: ['01 · Discover', '02 · Concept', '03 · Design', '04 · Realize'],
    cta: 'Start a conversation',
    ctaTo: '/contact',
  },
  contact: {
    eyebrow: 'Your next chapter starts here',
    title: 'Have a space in mind?',
    description: 'Every great project begins with a conversation. Tell us what you are imagining and our studio will be in touch.',
    image: home,
    storyTitle: 'Visit or write to the studio.',
    story: 'SKDA Architects welcomes project conversations at our Bangalore studio.',
    facts: ['Bangalore, Karnataka, India', '+91 984 531 8132', 'skda.architects@gmail.com'],
    cta: 'Email the studio',
    ctaTo: 'mailto:skda.architects@gmail.com',
  },
}

function PageCursor({ targetRef }) {
  const cursorRef = useRef(null)

  useEffect(() => {
    const target = targetRef.current
    const cursor = cursorRef.current
    if (!target || !cursor) return undefined

    const media = gsap.matchMedia()
    media.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      gsap.set(cursor, { xPercent: -50, yPercent: -50, scale: 0.7, autoAlpha: 0 })
      const moveX = gsap.quickTo(cursor, 'x', { duration: 0.42, ease: 'power3.out' })
      const moveY = gsap.quickTo(cursor, 'y', { duration: 0.42, ease: 'power3.out' })

      const move = (event) => {
        const bounds = target.getBoundingClientRect()
        moveX(event.clientX - bounds.left)
        moveY(event.clientY - bounds.top)
      }
      const show = (event) => {
        move(event)
        gsap.to(cursor, { autoAlpha: 1, scale: 1, duration: 0.25, ease: 'power2.out' })
      }
      const hide = () => gsap.to(cursor, { autoAlpha: 0, scale: 0.7, duration: 0.2, ease: 'power2.out' })

      target.addEventListener('pointerenter', show)
      target.addEventListener('pointermove', move)
      target.addEventListener('pointerleave', hide)

      return () => {
        target.removeEventListener('pointerenter', show)
        target.removeEventListener('pointermove', move)
        target.removeEventListener('pointerleave', hide)
        gsap.killTweensOf(cursor)
      }
    })

    return () => media.revert()
  }, [targetRef])

  return <span className="contact-cursor" ref={cursorRef} aria-hidden="true">↗</span>
}

function PageIntro({ eyebrow, title, description, image, ctaTo, ctaLabel, contactHero = false }) {
  const sectionRef = useRef(null)

  return (
    <section className={`page-intro${contactHero ? ' page-intro--contact' : ''}`} ref={sectionRef}>
      {image
        ? <div className="page-intro-image" aria-hidden="true">
            <img src={image} alt="" fetchPriority="high" />
            <span className="image-curtain" />
          </div>
        : <div className="page-intro-image page-intro-image--empty" aria-hidden="true" />}
      <div className="page-intro-overlay" />
      <div className="page-intro-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-intro-description mt-4">{description}</p>
        {ctaTo && (ctaTo.startsWith('mailto:') ? (
          <a className="button button-light" href={ctaTo}>
            {ctaLabel} <span aria-hidden="true">↗</span>
          </a>
        ) : (
          <Link className="button button-light" to={ctaTo}>
            {ctaLabel} <span aria-hidden="true">↗</span>
          </Link>
        ))}
      </div>
      {contactHero && <PageCursor targetRef={sectionRef} />}
    </section>
  )
}

function PageCta({ eyebrow, title, ctaLabel, to }) {
  return (
    <section className="page-cta">
      <img src={homeThree} alt="" loading="lazy" />
      <span className="page-cta-overlay" aria-hidden="true" />
      <div className="page-cta-content">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        <Link className="button button-light" to={to}>{ctaLabel} <span aria-hidden="true">↗</span></Link>
      </div>
    </section>
  )
}

function SectionWave({ variant }) {
  const path = variant === 'out-of-sand'
    ? 'M0 0 H1440 V50 C1350 22 1240 12 1095 42 C895 82 730 60 520 34 C320 12 170 86 0 48 Z'
    : 'M0 48 C170 86 320 12 520 34 C730 60 895 82 1095 42 C1240 12 1350 22 1440 50 L1440 90 L0 90 Z'

  return (
    <div className={`section-wave section-wave--${variant}`} aria-hidden="true">
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" focusable="false">
        <path d={path} />
      </svg>
    </div>
  )
}

function ProjectGallery({ project }) {
  const [selectedImage, setSelectedImage] = useState(null)
  const lightboxRef = useRef(null)

  useEffect(() => {
    const dialog = lightboxRef.current
    if (!dialog) return

    if (selectedImage && !dialog.open) {
      dialog.showModal()
    } else if (!selectedImage && dialog.open) {
      dialog.close()
    }
  }, [selectedImage])

  if (!project.images.length) {
    return (
      <>
        <SectionWave variant="into-sand" />
        <section className="project-gallery section-pad" aria-label="Project gallery">
          <div className="project-gallery-empty">
            <p className="eyebrow">Project gallery</p>
            <p>No dedicated local project images are available for this entry.</p>
          </div>
        </section>
        <SectionWave variant="out-of-sand" />
      </>
    )
  }

  const displayCount = Math.max(7, project.images.length)
  const galleryImages = Array.from({ length: displayCount }, (_, index) => project.images[index % project.images.length])

  return (
    <>
      <SectionWave variant="into-sand" />
      <section className="project-gallery section-pad" aria-labelledby="project-gallery-title">
        <div className="project-gallery-heading" data-aos="fade-up">
          <p className="eyebrow">Selected views · {project.images.length} original {project.images.length === 1 ? 'image' : 'images'}</p>
          <h2 id="project-gallery-title">Project <em>gallery.</em></h2>
          <p className="project-gallery-intro">A closer look at the forms, materials, and light that shape this project. Swipe or scroll to explore every view.</p>
          <Link className="button button-dark project-gallery-cta" to="/contact">
            Discuss a project <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="project-gallery-viewport" role="region" aria-label="Project photographs" tabIndex={0}>
          <div className="project-gallery-track">
            {galleryImages.map((image, index) => {
              const isDuplicate = index >= project.images.length

              return (
                <figure
                  aria-hidden={isDuplicate ? 'true' : undefined}
                  className="project-gallery-item"
                  key={`${image}-${index}`}
                >
                  <button
                    aria-label={`View full-size image ${index + 1} of ${project.name}`}
                    className="project-gallery-open"
                    onClick={() => setSelectedImage({
                      src: image,
                      alt: `${project.name}, project view ${index + 1}`,
                      index: index + 1,
                    })}
                    tabIndex={isDuplicate ? -1 : undefined}
                    type="button"
                  >
                    <div className="project-gallery-image" data-reveal-direction={index % 2 === 1 ? 'right' : 'left'}>
                      <img
                        src={image}
                        alt={isDuplicate ? '' : `${project.name}, project view ${index + 1}`}
                        loading="lazy"
                      />
                    </div>
                  </button>
                  <figcaption><span>{String(index + 1).padStart(2, '0')}</span>{project.name}</figcaption>
                </figure>
              )
            })}
          </div>
        </div>
        <dialog
          aria-label="Full-size project image"
          className="project-lightbox"
          onClose={() => setSelectedImage(null)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') setSelectedImage(null)
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedImage(null)
          }}
          ref={lightboxRef}
        >
          {selectedImage && (
            <>
              <button
                aria-label="Close image viewer"
                className="project-lightbox-close"
                onClick={() => setSelectedImage(null)}
                type="button"
              >
                ×
              </button>
              <figure className="project-lightbox-figure">
                <img src={selectedImage.src} alt={selectedImage.alt} />
                <figcaption>
                  {project.name} · View {String(selectedImage.index).padStart(2, '0')}
                </figcaption>
              </figure>
            </>
          )}
        </dialog>
      </section>
      <SectionWave variant="out-of-sand" />
    </>
  )
}

function ProjectVideo({ project }) {
  if (!project.videoId) return null

  return (
    <>
      <SectionWave variant="into-sand" />
      <section className="project-video-section section-pad" aria-labelledby="project-video-title">
        <div className="project-video-heading" data-aos="fade-up">
          <p className="eyebrow">On film · Project {project.number}</p>
          <h2 id="project-video-title">{project.name} <em>in motion.</em></h2>
          <p>Explore the spaces, details, and atmosphere of this project in the film below.</p>
        </div>
        <div className="project-video-frame">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${project.videoId}?rel=0`}
            title={`${project.name} architecture film`}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
          <span className="project-video-curtain" aria-hidden="true" />
        </div>
      </section>
      <SectionWave variant="out-of-sand" />
    </>
  )
}

function BangaloreOffice() {
  return (
    <section className="bangalore-office section-pad" aria-labelledby="bangalore-office-title">
      <div className="bangalore-office-layout">
        <div className="bangalore-office-copy">
          <p className="eyebrow">SKDA Architects · Bangalore</p>
          <h2 id="bangalore-office-title">Come by <em>the studio.</em></h2>
          <address>
            No. 33 (271), 3rd Main Road, 1st Cross,<br />
            Venu Gopal Reddy Layout, Vijaya Bank Layout,<br />
            near Diana School, behind IIMB,<br />
            Arekere, Bangalore - 560076
          </address>
          <a href="tel:+919845318132">M&nbsp; · &nbsp;+91 984 531 8132 <span aria-hidden="true">↗</span></a>
          <a href="mailto:skda.architects@gmail.com">E&nbsp; · &nbsp;skda.architects@gmail.com <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  )
}

function PlanningBlueprintGallery() {
  return (
    <section className="planning-blueprints section-pad mt-4" aria-labelledby="planning-blueprints-title">
      <div className="section-container">
        <div className="planning-blueprints-heading">
          <p className="eyebrow">Planning drawings</p>
          <h2 id="planning-blueprints-title">A clear plan for <em>what comes next.</em></h2>
        </div>
        <div className="planning-blueprints-grid">
          {planningBlueprints.map((blueprint, index) => (
            <figure className="planning-blueprint" key={blueprint.title} data-aos="fade-up" data-aos-delay={`${index * 80}`}>
              <div className="planning-blueprint-image">
                <img src={blueprint.image} alt={blueprint.alt} loading="lazy" />
              </div>
              <figcaption>{blueprint.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ContentIndex({ kind }) {
  const collection = collections[kind]

  return (
    <main className="editorial-page">
      <PageIntro
        eyebrow={collection.eyebrow}
        title={collection.title}
        description={collection.description}
        image={collection.image}
        ctaTo="/contact"
        ctaLabel="Start a project"
      />
      <section className={`content-index content-index--${kind} section-pad`} aria-label={`${collection.eyebrow} collection`}>
        <div className={`content-index-heading content-index-heading--${kind}`}>
          <div>
            <p className="eyebrow">{kind === 'projects' ? 'A considered portfolio' : collection.eyebrow}</p>
            <h2>{kind === 'projects' ? <>Our creations speak <em>for themselves.</em></> : collection.title}</h2>
          </div>
          <p>{collection.description}</p>
        </div>
        <div className={`content-index-grid content-index-grid--${kind}`}>
          {collection.items.map((item, index) => (
            <Link
              className="content-index-card"
              key={item.slug}
              to={collection.itemPath(item)}
              data-aos="fade-up"
              data-aos-delay={`${(index % 3) * 70}`}
            >
              <span
                className="content-index-image"
                data-reveal-direction={kind === 'projects' ? (index % 2 === 1 ? 'right' : 'left') : undefined}
              >
                {item.image
                  ? <img src={item.image} alt="" loading="lazy" />
                  : <span className="content-index-image-placeholder">Project images unavailable</span>}
                {item.image && <span className="image-curtain" aria-hidden="true" />}
                {kind === 'projects' && <span className="project-index-badge">No. {item.number}</span>}
              </span>
              <span className="content-index-meta">
                <span>
                  <span className="eyebrow">{collection.itemLabel(item)}</span>
                  <span className="content-index-title">{item.name || item.title}</span>
                </span>
                <span className="content-index-arrow" aria-hidden="true">↗</span>
              </span>
              {kind === 'projects' && (
                <span
                  className="project-index-year"
                  aria-label={`Project ${item.number}, year ${item.year ?? 'not specified'}`}
                >
                  <span>Project {item.number}</span>
                  <span>{item.year ?? 'Not specified'}</span>
                </span>
              )}
              <span className="content-index-description">{item.description || item.summary}</span>
            </Link>
          ))}
        </div>
      </section>
      <PageCta eyebrow="A good place to begin" title="Have a project in mind?" ctaLabel="Talk with our studio" to="/contact" />
    </main>
  )
}

function DetailPage({ kind }) {
  const { slug } = useParams()
  const list = kind === 'project' ? projects : kind === 'service' ? services : spaces
  const item = list.find((entry) => entry.slug === slug)

  if (!item) return <Navigate to={`/${kind === 'project' ? 'projects' : kind === 'service' ? 'services' : 'spaces'}`} replace />

  const eyebrow = kind === 'project'
    ? `No. ${item.number} · ${item.type} · ${item.year ? `Year ${item.year}` : 'Year not specified'}`
    : kind === 'service'
      ? 'SKDA Architects · Design service'
      : `SKDA Architects · ${item.category}`
  const title = kind === 'service' ? item.title : item.name
  const storyTitle = kind === 'project'
    ? 'A considered response to place.'
    : kind === 'service'
      ? 'From the first idea to the final detail.'
      : 'Made for the way you live.'
  const story = kind === 'project'
    ? item.description
    : kind === 'service'
      ? `${item.description} We work closely with you at every stage, balancing practical needs with a clear architectural point of view.`
      : item.description
  const facts = kind === 'project'
    ? [
        `Project ${item.number}`,
        item.year ? `Year ${item.year}` : 'Year not specified',
        item.location && `Location · ${item.location}`,
        item.area && `Area · ${item.area}`,
        item.configuration && `Configuration · ${item.configuration}`,
        `${item.images.length} project ${item.images.length === 1 ? 'image' : 'images'}`,
      ].filter(Boolean)
    : kind === 'service'
      ? ['A collaborative brief', 'Thoughtful material choices', 'Clear design communication']
      : [item.category, 'Material-led details', 'Designed for everyday life']
  const collectionPath = kind === 'project' ? '/projects' : kind === 'service' ? '/services' : '/spaces'
  const pageImage = kind === 'service' && item.slug === 'planning-consultation'
    ? planningBlueprints[1].image
    : item.image

  return (
    <main className="editorial-page">
      <PageIntro
        eyebrow={eyebrow}
        title={title}
        description={item.description}
        image={pageImage}
        ctaTo="/contact"
        ctaLabel="Discuss a project"
      />
      <section className="detail-story section-pad">
        <div className="detail-story-copy">
          <p className="eyebrow">A closer look</p>
          <h2>{storyTitle}</h2>
          {kind === 'project' && item.details
            ? item.details.map((paragraph, index) => <p key={`${item.slug}-detail-${index}`}>{paragraph}</p>)
            : <p>{story}</p>}
        </div>
        <div className="detail-facts">
          {facts.map((fact, index) => (
            <div className="detail-fact" key={fact}>
              <span>0{index + 1}</span>
              <p>{fact}</p>
            </div>
          ))}
        </div>
      </section>
      {kind === 'project' && <ProjectGallery project={item} />}
      {kind === 'project' && <ProjectVideo project={item} />}
      {kind === 'service' && item.slug === 'planning-consultation' && <PlanningBlueprintGallery />}
      <section className="detail-next section-pad">
        <Link className="underlined-link" to={collectionPath}>
          Back to {kind === 'project' ? 'projects' : kind === 'service' ? 'services' : 'spaces'}
          <span aria-hidden="true">↗</span>
        </Link>
        <Link className="button button-dark" to="/contact">
          Start a project <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </main>
  )
}

export function StudioPage({ kind }) {
  const page = studioPages[kind]

  return (
    <main className="editorial-page">
      <PageIntro
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.description}
        image={page.image}
        ctaTo={page.ctaTo}
        ctaLabel={page.cta}
        contactHero={kind === 'contact'}
      />
      <section className="detail-story section-pad">
        <div className="detail-story-copy">
          <p className="eyebrow">{kind === 'studio' ? 'Our point of view' : kind === 'process' ? 'The SKDA process' : 'Get in touch'}</p>
          <h2>{page.storyTitle}</h2>
          <p>{page.story}</p>
        </div>
        <div className="detail-facts">
          {page.facts.map((fact, index) => (
            <div className="detail-fact" key={fact}>
              <span>0{index + 1}</span>
              {kind === 'contact' && index === 1
                ? <a href="tel:+919845318132">{fact}</a>
                : kind === 'contact' && index === 2
                  ? <a href="mailto:skda.architects@gmail.com">{fact}</a>
                : <p>{fact}</p>}
            </div>
          ))}
        </div>
      </section>
      {kind === 'contact'
        ? <>
            <SectionWave variant="into-sand" />
            <BangaloreOffice />
            <SectionWave variant="into-dark" />
            <ContactSection />
          </>
        : <PageCta eyebrow="SKDA Architects · Bangalore" title="Thoughtful design. Timeless architecture." ctaLabel="Explore selected work" to="/projects" />}
    </main>
  )
}

export function ProjectDetailPage() {
  return <DetailPage kind="project" />
}

export function ServiceDetailPage() {
  return <DetailPage kind="service" />
}

export function SpaceDetailPage() {
  return <DetailPage kind="space" />
}

export function TeamPage() {
  return (
    <main className="editorial-page">
      <PageIntro
        eyebrow="The people behind SKDA Architects"
        title="Meet the team."
        description="A collaborative team bringing care, curiosity, and craft to every project."
        image={homeThree}
        ctaTo="/contact"
        ctaLabel="Talk with the studio"
      />
      <SectionWave variant="into-sand" />
      <section className="team-section section-pad" aria-labelledby="team-page-title">
        <div className="team-section-heading" data-aos="fade-up">
          <p className="eyebrow">People & practice · Bangalore</p>
          <h2 id="team-page-title">Different perspectives.<br /><em>One shared vision.</em></h2>
        </div>
        <div className="team-portrait-grid">
          <figure className="team-portrait" data-aos="fade-up">
            <img src={teamOne} alt="SKDA Architects team portrait collage, first group" loading="lazy" />
            <figcaption>SKDA Architects · Studio team</figcaption>
          </figure>
          <figure className="team-portrait" data-aos="fade-up" data-aos-delay="100">
            <img src={teamTwo} alt="SKDA Architects team portrait collage, second group" loading="lazy" />
            <figcaption>SKDA Architects · Studio team</figcaption>
          </figure>
        </div>
      </section>
      <SectionWave variant="out-of-sand" />
      <PageCta
        eyebrow="Bangalore · SKDA Architects"
        title="Let’s make something meaningful."
        ctaLabel="Start a conversation"
        to="/contact"
      />
    </main>
  )
}

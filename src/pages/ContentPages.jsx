import { useEffect, useRef } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { gsap } from 'gsap'
import home from '../assets/img/home.png'
import homeTwo from '../assets/img/home2.jpg'
import homeThree from '../assets/img/home3.jpg'
import { ContactSection } from '../components/ContentSections.jsx'
import { planningBlueprints, projects, services, spaces } from '../data/siteContent.js'

const collections = {
  projects: {
    eyebrow: 'Selected work',
    title: 'Spaces designed with purpose.',
    description: 'Explore a selection of residences and interiors shaped around the people who live in them.',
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
    eyebrow: 'Liminal Spaces · Kanniyakumari',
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
    story: 'We are based in Kanniyakumari, Tamil Nadu, and welcome project conversations by appointment.',
    facts: ['Kanniyakumari, Tamil Nadu, India', 'hello@liminalspaces.in', 'Visits by appointment'],
    cta: 'Email the studio',
    ctaTo: 'mailto:hello@liminalspaces.in',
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
      <div className="page-intro-image" aria-hidden="true">
        <img src={image} alt="" fetchPriority="high" />
        <span className="image-curtain" />
      </div>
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
      <section className="content-index section-pad" aria-label={`${collection.eyebrow} collection`}>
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
              data-aos-delay={`${index % 2 ? 100 : 0}`}
            >
              <span className="content-index-image">
                <img src={item.image} alt="" loading="lazy" />
                <span className="image-curtain" aria-hidden="true" />
              </span>
              <span className="content-index-meta">
                <span>
                  <span className="eyebrow">{collection.itemLabel(item)}</span>
                  <span className="content-index-title">{item.name || item.title}</span>
                </span>
                <span className="content-index-arrow" aria-hidden="true">↗</span>
              </span>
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
    ? `${item.type} · ${item.location}`
    : kind === 'service'
      ? 'Liminal Spaces · Design service'
      : `Liminal Spaces · ${item.category}`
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
    ? [item.location, item.type, 'Designed by Liminal Spaces']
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
          <p>{story}</p>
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
          <p className="eyebrow">{kind === 'studio' ? 'Our point of view' : kind === 'process' ? 'The Liminal process' : 'Get in touch'}</p>
          <h2>{page.storyTitle}</h2>
          <p>{page.story}</p>
        </div>
        <div className="detail-facts">
          {page.facts.map((fact, index) => (
            <div className="detail-fact" key={fact}>
              <span>0{index + 1}</span>
              {kind === 'contact' && index === 1
                ? <a href="mailto:hello@liminalspaces.in">{fact}</a>
                : <p>{fact}</p>}
            </div>
          ))}
        </div>
      </section>
      {kind === 'contact'
        ? <ContactSection />
        : <PageCta eyebrow="Liminal Spaces · Kanniyakumari" title="Thoughtful design. Timeless architecture." ctaLabel="Explore selected work" to="/projects" />}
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

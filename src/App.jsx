import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import AOS from 'aos'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import 'aos/dist/aos.css'
import './App.css'
import Navigation from './components/Navigation.jsx'
import Hero from './components/Hero.jsx'
import Gallery from './components/Gallery.jsx'
import {
  AboutSection,
  PracticeMarquee,
  ProjectsSection,
  ServicesSection,
  PhilosophySection,
  ProcessSection,
  TestimonialsSection,
  ContactSection,
} from './components/ContentSections.jsx'
import Footer from './components/Footer.jsx'
import {
  ContentIndex,
  ProjectDetailPage,
  ServiceDetailPage,
  SpaceDetailPage,
  StudioPage,
  TeamPage,
} from './pages/ContentPages.jsx'
import { projects, services, spaces } from './data/siteContent.js'

gsap.registerPlugin(ScrollTrigger)

function HomePage() {
  return (
    <main>
      <Hero />
      <AboutSection />
      <PracticeMarquee />
      <ProjectsSection />
      <Gallery />
      <ServicesSection />
      <PhilosophySection />
      <ProcessSection />
      <TestimonialsSection />
      <ContactSection />
    </main>
  )
}

function Site() {
  const { pathname } = useLocation()

  useEffect(() => {
    AOS.init({
      duration: 850,
      easing: 'ease-out-cubic',
      once: true,
      offset: 70,
      disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    })
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
    AOS.refreshHard()
  }, [pathname])

  useEffect(() => {
    const [section, slug] = pathname.split('/').filter(Boolean)
    const collections = { projects, services, spaces }
    const item = slug ? collections[section]?.find((entry) => entry.slug === slug) : null
    const pageMetadata = item
      ? {
          title: `${item.name || item.title} | SKDA Architects`,
          description: item.description,
        }
      : {
          '/': {
            title: 'Architecture & Interior Design in Bangalore | SKDA Architects',
            description: 'SKDA Architects is a Bangalore architecture and interior design studio creating thoughtful homes, institutional spaces, and places for living.',
          },
          '/projects': {
            title: 'Architecture Projects in Bangalore | SKDA Architects',
            description: 'Explore residential, institutional, hospitality, and commercial architecture by SKDA Architects in Bangalore and across India.',
          },
          '/services': {
            title: 'Architecture & Interior Design Services | SKDA Architects',
            description: 'Discover architecture, interior design, visualization, and planning services from SKDA Architects in Bangalore.',
          },
          '/spaces': {
            title: 'Interior Design Portfolio | SKDA Architects',
            description: 'Explore considered interiors, material details, and residential spaces by SKDA Architects.',
          },
          '/studio': {
            title: 'Bangalore Architecture Studio | SKDA Architects',
            description: 'Meet SKDA Architects, a Bangalore studio connecting architecture, interiors, and landscape through thoughtful design.',
          },
          '/team': {
            title: 'Our Architecture Team | SKDA Architects, Bangalore',
            description: 'Meet the SKDA Architects team in Bangalore, bringing care, curiosity, and craft to every project.',
          },
          '/process': {
            title: 'Our Design Process | SKDA Architects',
            description: 'Learn how SKDA Architects takes projects from discovery and concept through detailed design and realization.',
          },
          '/contact': {
            title: 'Contact SKDA Architects | Bangalore Studio',
            description: 'Contact SKDA Architects in Arekere, Bangalore to discuss your architecture or interior design project.',
          },
        }[pathname] || {
          title: 'SKDA Architects | Architecture & Interior Design',
          description: 'Thoughtful architecture and interior design by SKDA Architects in Bangalore, Karnataka, India.',
        }

    document.title = pageMetadata.title
    const metaValues = [
      ['meta[name="description"]', pageMetadata.description],
      ['meta[property="og:title"]', pageMetadata.title],
      ['meta[property="og:description"]', pageMetadata.description],
      ['meta[name="twitter:title"]', pageMetadata.title],
      ['meta[name="twitter:description"]', pageMetadata.description],
    ]
    metaValues.forEach(([selector, content]) => {
      const meta = document.head.querySelector(selector)
      if (meta) meta.setAttribute('content', content)
    })
  }, [pathname])

  useEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const photos = gsap.utils.toArray('main img').filter((image) => !image.closest('.hero'))
      const removeHoverListeners = []
      const galleryMedia = gsap.matchMedia()

      galleryMedia.add('(min-width: 761px)', () => {
        gsap.utils.toArray('.project-gallery-track').forEach((track) => {
          gsap.fromTo(
            track,
            { x: 32 },
            {
              x: -32,
              ease: 'none',
              scrollTrigger: {
                trigger: track.closest('.project-gallery'),
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.65,
                invalidateOnRefresh: true,
              },
            },
          )
        })
      })

      photos.forEach((image) => {
        image.classList.add('gsap-image-reveal')
        const galleryCard = image.closest('.space-card')
        const revealFrame = image.closest(
          '.project-image, .content-index-grid--projects .content-index-image, .project-gallery-image',
        )
        const isProjectImage = Boolean(revealFrame)
        const revealDirection = revealFrame?.dataset.revealDirection === 'right' ? 'right' : 'left'
        const restingScale = isProjectImage ? 1.02 : galleryCard ? 1.04 : 1.075
        const trigger = image.closest(
          '.about-image-wrap, .project-image, .space-card, .philosophy-section, .contact-section, .page-intro-image, .content-index-image, .project-gallery-image, .page-cta',
        ) || image

        if (isProjectImage) {
          gsap.fromTo(
            image,
            {
              xPercent: revealDirection === 'right' ? 7 : -7,
              scale: 1.14,
              opacity: 0.72,
            },
            {
              xPercent: 0,
              scale: restingScale,
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger,
                start: 'top 94%',
                end: 'top 54%',
                scrub: 0.75,
                invalidateOnRefresh: true,
              },
            },
          )
          gsap.fromTo(
            trigger,
            { scaleY: 0.01, transformOrigin: 'top center' },
            {
              scaleY: 1,
              transformOrigin: 'top center',
              ease: 'none',
              scrollTrigger: {
                trigger,
                start: 'top 94%',
                end: 'top 54%',
                scrub: 0.75,
                invalidateOnRefresh: true,
              },
            },
          )
        } else {
          gsap.fromTo(
            image,
            { yPercent: 1.2, scale: restingScale + 0.04, opacity: 0.72 },
            {
              yPercent: -1.2,
              scale: restingScale,
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger,
                start: 'top 90%',
                end: 'bottom 12%',
                scrub: 0.7,
                invalidateOnRefresh: true,
              },
            },
          )
        }

        const hoverTarget = image.closest(
          '.project-card, .space-card, .about-image-wrap, .philosophy-section, .contact-section, .page-intro-image, .content-index-card, .project-gallery-item, .page-cta',
        )
        if (hoverTarget) {
          const onPointerEnter = () => gsap.to(image, { scale: 1.09, duration: 0.85, ease: 'power3.out' })
          const onPointerLeave = () => gsap.to(image, { scale: restingScale, duration: 0.85, ease: 'power3.out' })
          hoverTarget.addEventListener('pointerenter', onPointerEnter)
          hoverTarget.addEventListener('pointerleave', onPointerLeave)
          removeHoverListeners.push(() => {
            hoverTarget.removeEventListener('pointerenter', onPointerEnter)
            hoverTarget.removeEventListener('pointerleave', onPointerLeave)
          })
        }
      })

      gsap.utils.toArray('.project-video-frame').forEach((frame) => {
        const curtain = frame.querySelector('.project-video-curtain')
        if (!curtain) return

        gsap.fromTo(
          curtain,
          { scaleY: 1, transformOrigin: 'top center' },
          {
            scaleY: 0,
            transformOrigin: 'top center',
            ease: 'none',
            scrollTrigger: {
              trigger: frame,
              start: 'top 88%',
              end: 'top 38%',
              scrub: 0.75,
              invalidateOnRefresh: true,
            },
          },
        )
      })

      return () => {
        galleryMedia.revert()
        removeHoverListeners.forEach((removeListeners) => removeListeners())
        photos.forEach((image) => image.classList.remove('gsap-image-reveal'))
      }
    })

    return () => media.revert()
  }, [pathname])

  return (
    <>
      <Navigation />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects" element={<ContentIndex kind="projects" />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/services" element={<ContentIndex kind="services" />} />
        <Route path="/services/:slug" element={<ServiceDetailPage />} />
        <Route path="/spaces" element={<ContentIndex kind="spaces" />} />
        <Route path="/spaces/:slug" element={<SpaceDetailPage />} />
        <Route path="/studio" element={<StudioPage kind="studio" />} />
        <Route path="/process" element={<StudioPage kind="process" />} />
        <Route path="/contact" element={<StudioPage kind="contact" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Site />
    </BrowserRouter>
  )
}

export default App

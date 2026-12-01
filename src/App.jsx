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
} from './pages/ContentPages.jsx'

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
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const photos = gsap.utils.toArray('main img').filter((image) => !image.closest('.hero'))
      const removeHoverListeners = []

      photos.forEach((image) => {
        image.classList.add('gsap-image-reveal')
        const galleryCard = image.closest('.space-card')
        const projectImage = image.closest('.project-image')
        const restingScale = galleryCard ? 1.04 : projectImage ? 1.035 : 1.075
        const trigger = image.closest(
          '.about-image-wrap, .project-image, .space-card, .philosophy-section, .contact-section, .page-intro-image, .content-index-image, .page-cta',
        ) || image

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

        if (image.closest('.project-card, .content-index-grid--projects')) {
          gsap.fromTo(
            image,
            { clipPath: 'inset(100% 0 0 0)' },
            {
              clipPath: 'inset(0% 0 0 0)',
              ease: 'none',
              scrollTrigger: {
                trigger,
                start: 'top 90%',
                end: 'top 55%',
                scrub: 0.7,
                invalidateOnRefresh: true,
              },
            },
          )
        }

        const hoverTarget = image.closest(
          '.project-card, .space-card, .about-image-wrap, .philosophy-section, .contact-section, .page-intro-image, .content-index-card, .page-cta',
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

      return () => {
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

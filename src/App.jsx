import { useEffect } from 'react'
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
  ProjectsSection,
  ServicesSection,
  PhilosophySection,
  ProcessSection,
  TestimonialsSection,
  ContactSection,
} from './components/ContentSections.jsx'
import Footer from './components/Footer.jsx'

gsap.registerPlugin(ScrollTrigger)

function App() {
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
          '.about-image-wrap, .project-image, .space-card, .philosophy-section, .contact-section',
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

        const hoverTarget = image.closest(
          '.project-card, .space-card, .about-image-wrap, .philosophy-section, .contact-section',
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
  }, [])

  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <AboutSection />
        <ProjectsSection />
        <Gallery />
        <ServicesSection />
        <PhilosophySection />
        <ProcessSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}

export default App

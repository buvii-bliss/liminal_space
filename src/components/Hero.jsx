import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const imageModules = import.meta.glob('../assets/hero/building_*.jpg', {
  eager: true,
  import: 'default',
  query: '?url',
})

const heroImages = Object.entries(imageModules)
  .sort(([first], [second]) => first.localeCompare(second, undefined, { numeric: true }))
  .map(([path, url]) => ({ path, url }))

function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const hero = heroRef.current
    if (!hero || heroImages.length === 0) return undefined

    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const slides = Array.from(hero.querySelectorAll('.hero-slide'))
      const images = slides.map((slide) => slide.querySelector('img'))
      const copy = hero.querySelector('.hero-copy')
      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: () => `+=${Math.max((slides.length - 1) * 180, 4000)}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      const loadImage = (index) => {
        const image = images[index]
        if (image && !image.src) image.src = image.dataset.src
      }

      slides.forEach((slide, index) => {
        gsap.set(slide, { autoAlpha: index === 0 ? 1 : 0 })
        gsap.set(slide.querySelector('img'), { scale: index === 0 ? 1.02 : 1.08 })

        if (index > 0) {
          timeline.call(() => loadImage(index), [], index - 1.25)
          timeline
            .to(slides[index - 1], { autoAlpha: 0, duration: 0.7 }, index - 1)
            .to(slide, { autoAlpha: 1, duration: 0.7 }, index - 1)
            .to(slide.querySelector('img'), { scale: 1.02, duration: 1 }, index - 1)
        }
      })

      loadImage(0)
      loadImage(1)
      gsap.fromTo(
        copy.children,
        { y: 22, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.12, delay: 0.2, ease: 'power3.out' },
      )

      return () => timeline.scrollTrigger?.kill()
    })

    return () => mm.revert()
  }, [])

  const mobileImage = heroImages[heroImages.length - 1]?.url

  return (
    <section className="hero" id="home" ref={heroRef} aria-label="Liminal Spaces introduction">
      <div className="hero-backdrop" aria-hidden="true">
        {heroImages.map((image, index) => (
          <div className="hero-slide" key={image.path}>
            <img
              data-src={image.url}
              src={index === 0 ? image.url : undefined}
              alt=""
              fetchPriority={index === 0 ? 'high' : 'auto'}
              decoding="async"
            />
          </div>
        ))}
        <img className="hero-mobile-image" src={mobileImage} alt="" fetchPriority="high" />
        <div className="hero-shade" />
      </div>

      <div className="hero-copy mx-auto w-full max-w-[1440px]">
        <p className="eyebrow hero-eyebrow">Architecture &amp; interior design</p>
        <h1>
          Designing spaces.
          <br />
          <em>Creating experiences.</em>
        </h1>
        <p className="hero-description">
          We create meaningful spaces through thoughtful architecture and timeless design.
        </p>
        <div className="hero-actions">
          <a className="button button-light" href="#projects">
            Explore projects <span aria-hidden="true">↗</span>
          </a>
          <a className="text-link-light" href="#about">
            Our studio <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <div className="hero-bottom">
        <span className="hero-location">Design · Plan · Transform</span>
        <a className="scroll-cue" href="#about">
          <span className="scroll-line" />
          Scroll to explore
        </a>
        <span className="hero-index">01 — {String(heroImages.length).padStart(2, '0')}</span>
      </div>
      <div className="hero-mobile-detail" aria-hidden="true">
        <span>01</span>
        <span className="mobile-detail-line" />
        <span>Thoughtful spaces, made to last</span>
      </div>
    </section>
  )
}

export default Hero

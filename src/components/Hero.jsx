import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import homeTwo from '../assets/img/home2.jpg'

function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const hero = heroRef.current
      const timeline = gsap.timeline()

      timeline.fromTo(
        hero.querySelector('.hero-background-image'),
        { scale: 1.12 },
        { scale: 1, duration: 2.4, ease: 'power2.out' },
        0,
      )
      timeline.fromTo(
        hero.querySelector('.hero-eyebrow'),
        { autoAlpha: 0, y: 14 },
        { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power3.out' },
        0.28,
      )
      timeline.fromTo(
        hero.querySelectorAll('.hero-reveal-line'),
        { yPercent: 112 },
        { yPercent: 0, duration: 1.1, stagger: 0.18, ease: 'power4.out' },
        0.42,
      )
      timeline.fromTo(
        hero.querySelector('.hero-description'),
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, y: 0, duration: 0.75, ease: 'power3.out' },
        1.05,
      )
      timeline.fromTo(
        hero.querySelector('.hero-actions'),
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, y: 0, duration: 0.75, ease: 'power3.out' },
        1.25,
      )

      return () => timeline.kill()
    })

    return () => media.revert()
  }, [])

  return (
    <section className="hero" id="home" ref={heroRef} aria-label="SKDA Architects introduction">
      <div className="hero-backdrop" aria-hidden="true">
        <img className="hero-background-image" src={homeTwo} alt="" fetchPriority="high" />
        <div className="hero-shade" />
      </div>

      <div className="hero-copy mx-auto w-full max-w-[1440px]">
        <p className="eyebrow hero-eyebrow">Architecture &amp; interior design</p>
        <h1 aria-label="Designing spaces. Creating experiences.">
          <span className="hero-reveal-mask" aria-hidden="true">
            <span className="hero-reveal-line">Designing spaces.</span>
          </span>
          <span className="hero-reveal-mask" aria-hidden="true">
            <em className="hero-reveal-line">Creating experiences.</em>
          </span>
        </h1>
        <p className="hero-description mt-4">
          We create meaningful spaces through thoughtful architecture and timeless design.
        </p>
        <div className="hero-actions">
          <Link className="button button-light" to="/projects">
            Explore projects <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>

      <div className="hero-bottom">
        <span className="hero-location">Design · Plan · Transform</span>
        <Link className="scroll-cue" to="/studio">
          <span className="scroll-line" />
          Discover the studio
        </Link>
        <span className="hero-index">KANNIYAKUMARI · INDIA</span>
      </div>
      <div className="hero-mobile-detail" aria-hidden="true">
        <span>LS</span>
        <span className="mobile-detail-line" />
        <span>Thoughtful spaces, made to last</span>
      </div>
    </section>
  )
}

export default Hero

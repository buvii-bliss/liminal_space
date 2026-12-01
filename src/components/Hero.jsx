import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import homeTwo from '../assets/img/home2.jpg'

function typedCharacters(text, prefix) {
  return Array.from(text).map((character, index) => (
    <span className="hero-typed-char" key={`${prefix}-${index}`} aria-hidden="true">
      {character === ' ' ? '\u00a0' : character}
    </span>
  ))
}

function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        heroRef.current.querySelectorAll('.hero-typed-char'),
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, y: 0, duration: 0.04, stagger: 0.055, delay: 0.25, ease: 'none' },
      )
    })

    return () => media.revert()
  }, [])

  return (
    <section className="hero" id="home" ref={heroRef} aria-label="Liminal Spaces introduction">
      <div className="hero-backdrop" aria-hidden="true">
        <img className="hero-background-image" src={homeTwo} alt="" fetchPriority="high" />
        <div className="hero-shade" />
      </div>

      <div className="hero-copy mx-auto w-full max-w-[1440px]">
        <p className="eyebrow hero-eyebrow">Architecture &amp; interior design</p>
        <h1 aria-label="Designing spaces. Creating experiences.">
          <span className="hero-typed-line" aria-hidden="true">{typedCharacters('Designing spaces.', 'first')}</span>
          <br aria-hidden="true" />
          <em className="hero-typed-line" aria-hidden="true">{typedCharacters('Creating experiences.', 'second')}</em>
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

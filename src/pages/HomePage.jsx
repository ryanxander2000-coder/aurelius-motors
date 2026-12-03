import { useEffect } from 'react'
import PageContainer from '../components/layout/PageContainer.jsx'
import { Link } from 'react-router-dom'
import editorialCar from '../assets/editorial-car.jpg'
import heroLineup from '../assets/hero-lineup.jpg'

function HomePage() {
  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal-on-scroll')
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealElements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            currentObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 },
    )

    revealElements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <img
          className="hero-image"
          src={heroLineup}
          alt="A row of performance cars in a dark showroom, with a sports coupe in the foreground"
          fetchPriority="high"
        />
        <div className="hero-shade" />
        <PageContainer className="hero-content reveal-on-scroll">
          <p className="hero-brand">Aurelius Motors</p>
          <span className="gold-rule hero-rule" aria-hidden="true" />
          <h1 id="hero-title">Where Luxury Meets the Road.</h1>
          <p className="hero-intro">
            A considered collection of exceptional automobiles, selected for
            those who appreciate performance, craftsmanship and distinction.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/collection">
              Explore Collection <span aria-hidden="true">↗</span>
            </Link>
            <Link className="button button-quiet" to="/about">
              Discover Our Story <span aria-hidden="true">↘</span>
            </Link>
          </div>
        </PageContainer>
        <span className="hero-location" aria-hidden="true">
          A considered collection
        </span>
      </section>

      <section className="introduction" aria-labelledby="intro-title">
        <PageContainer className="introduction-inner">
          <div className="editorial-image-wrap reveal-on-scroll">
            <img
              className="editorial-image"
              src={editorialCar}
              alt="A yellow performance car, photographed from the side"
              loading="lazy"
            />
            <span className="image-caption">
              Form, considered from every angle
            </span>
            <span className="image-index" aria-hidden="true">
              AM / 01
            </span>
          </div>
          <div className="introduction-copy reveal-on-scroll">
            <p className="eyebrow">A different point of view</p>
            <h2 id="intro-title">
              The Art of Choosing <em>Exceptional.</em>
            </h2>
            <div className="introduction-note">
              <span className="gold-rule" aria-hidden="true" />
              <p>
                A remarkable automobile is more than its marque. It is the
                feeling it leaves you with. Our philosophy begins with a
                considered eye for design, performance and enduring
                craftsmanship.
              </p>
            </div>
            <Link className="collection-link" to="/collection">
              Explore Collection
              <span className="collection-link-arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
            <p className="collection-note">
              A considered collection, taking shape.
            </p>
          </div>
        </PageContainer>
      </section>
    </main>
  )
}

export default HomePage

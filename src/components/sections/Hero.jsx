import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

const images = [
  '/images/hero-1.jpg',
  '/images/hero-2.jpg',
  '/images/sustain-1.jpg'
]

const DELAY = 5000

const Hero = () => {
  const { t } = useTranslation()

  const slides = t('hero.slides', {
    returnObjects: true
  })

  const [current, setCurrent] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)

  const remainingTime = useRef(DELAY)

  const goNext = () => {
    setCurrent((prev) => (prev + 1) % slides.length)
  }

  const goPrev = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length)
  }

  useEffect(() => {
    remainingTime.current = DELAY
  }, [current])

  useEffect(() => {
    if (!isPlaying) return

    const startTime = performance.now()

    const timer = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, remainingTime.current)

    return () => {
      clearTimeout(timer)

      remainingTime.current = Math.max(
        0,
        remainingTime.current - (performance.now() - startTime)
      )
    }
  }, [isPlaying, current, slides.length])

  const slide = slides[current]

  return (
    <section className="hero">
      {images.map((img, index) => (
        <div
          key={img}
          className={index === current ? 'bg active' : 'bg'}
          style={{ backgroundImage: `url(${img})` }}
          aria-hidden="true"
        />
      ))}

      <div className="inner">
        <div className="text" key={current}>
          <p className="eyebrow">
            {slide.eyebrow}
          </p>

          <h1>
            {slide.title[0]}
            <br />
            {slide.title[1]}
          </h1>

          <p>{slide.desc}</p>
        </div>

        <div className="controls">
          <div className="count">
            <strong>
              {String(current + 1).padStart(2, '0')}
            </strong>

            <span>/</span>

            <strong>
              {String(slides.length).padStart(2, '0')}
            </strong>
          </div>

          <div className="bar">
            <span
              key={current}
              className={isPlaying ? 'fill' : 'fill paused'}
              style={{ animationDuration: `${DELAY}ms` }}
            />
          </div>

          <div className="buttons">
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={
                isPlaying ? t('common.pause') : t('common.play')
              }
            >
              {isPlaying ? '❚❚' : '▶'}
            </button>

            <button
              type="button"
              onClick={goPrev}
              aria-label={t('common.prev')}
            >
              ‹
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label={t('common.next')}
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
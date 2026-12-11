import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
import useInView from '../../hooks/useInView'

const GAP = 400

const CountUp = ({ end, start, delay = 0 }) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!start) return

    const steps = 50
    const duration = 1500

    let step = 0
    let timer

    const wait = setTimeout(() => {
      timer = setInterval(() => {
        step++

        setCount(Math.round((end / steps) * step))

        if (step >= steps) {
          clearInterval(timer)
        }
      }, duration / steps)
    }, delay)

    return () => {
      clearTimeout(wait)
      clearInterval(timer)
    }
  }, [start, end, delay])

  return <strong>{count.toLocaleString()}</strong>
}

const About = () => {
  const { t } = useTranslation()

  const desc = t('about.desc', {
    returnObjects: true
  })

  const stats = t('about.stats', {
    returnObjects: true
  })

  const [statsRef, inView] = useInView(0.5)

  return (
    <section id="about" className="section about">
      <div className="inner">
        <div className="top">
          <SectionTitle
            eyebrow="ABOUT US"
            title={t('about.title')}
            linkText={t('about.button')}
          />

          <div className="desc">
            {desc.map((line, index) => (
              <p key={index}>{line}</p>
            ))}
          </div>
        </div>

        <ul
          ref={statsRef}
          className={inView ? 'stats in-view' : 'stats'}
        >
          {stats.map((item, index) => (
            <li
              key={index}
              className="stat reveal"
              style={{ '--delay': `${index * GAP}ms` }}
            >
              <div className="stat-number">
                <CountUp
                  end={item.num}
                  start={inView}
                  delay={index * GAP}
                />

                <span>{item.unit}</span>
              </div>

              <p>{item.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default About
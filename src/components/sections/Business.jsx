import React from 'react'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'

const businesses = [
  { en: 'Materials', img: '/images/biz-1.png' },
  { en: 'Components', img: '/images/biz-2.png' },
  { en: 'General Trading', img: '/images/biz-3.png' },
  { en: 'Sports Fashion', img: '/images/biz-4.png' },
  { en: 'Chemical', img: '/images/biz-5.png' }
]

const Business = () => {
  const { t } = useTranslation()

  const texts = t('business.items', {
    returnObjects: true
  })

  return (
    <section id="business" className="section business">
      <div className="inner">
        <SectionTitle
          eyebrow="BUSINESS"
          title={t('business.title')}
          linkText={t('business.link')}
          linkClass="sm"
          linkHref="#projects"
        />

        <ul className="cards">
          {businesses.map((item, index) => (
            <li key={item.en}>
              <img
                src={item.img}
                alt={texts[index].name}
              />

              <div className="card-text">
                <span>{item.en}</span>
                <h3>{texts[index].name}</h3>
                <p>{texts[index].desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Business
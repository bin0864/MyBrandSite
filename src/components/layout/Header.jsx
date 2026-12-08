import React from 'react'
import Logo from '../common/Logo'
import { useTranslation } from 'react-i18next'

const menuIds = [
  'about',
  'business',
  'sustain',
  'projects',
  'contact',
  'news'
]

const Header = () => {
  const [t, i18n] = useTranslation()

  const menus = t('header.menus', {
    returnObjects: true
  })

  const changeLang = (lang) => {
    if (lang === i18n.language) return

    const html = document.documentElement

    html.classList.add('lang-fade')

    setTimeout(async () => {
      try {
        await i18n.changeLanguage(lang)
        localStorage.setItem('lang', lang)
        html.lang = lang
      } finally {
        html.classList.remove('lang-fade')
      }
    }, 250)
  }

  return (
    <header className='header'>
      <div className='inner'>
        <h1>
          <Logo/>
        </h1>

        <nav>
          <ul className="gnb">
            {menuIds.map((menu, index) => (
              <li key={menu}>
                <a href={`#${menu}`}>
                  {menus[index]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lang">
          <button
            type='button'
            onClick={() => changeLang('ko')}
            className={i18n.language === 'ko' ? 'active' : ''}
          >
            KOR
          </button>

          <button
            type='button'
            onClick={() => changeLang('en')}
            className={i18n.language === 'en' ? 'active' : ''}
          >
            ENG
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
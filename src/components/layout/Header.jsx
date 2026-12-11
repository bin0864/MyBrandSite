import React, { useEffect, useRef, useState } from 'react'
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
  const [isScrolled, setIsScrolled] = useState(false)
  const headerRef = useRef(null)
  const changingRef = useRef(false)

  const { t, i18n } = useTranslation()

  const menus = t('header.menus', {
    returnObjects: true
  })

  const changeLang = async (lang) => {
    if (lang === i18n.language || changingRef.current) return

    changingRef.current = true

    const html = document.documentElement

    html.classList.add('lang-fade')

    try {
      await new Promise((resolve) => setTimeout(resolve, 250))

      await i18n.changeLanguage(lang)

      localStorage.setItem('lang', lang)
      html.lang = lang
    } finally {
      html.classList.remove('lang-fade')
      changingRef.current = false
    }
  }

  useEffect(() => {
    const onScroll = () => {
      const hero = document.querySelector('.hero')

      if (!headerRef.current) return

      const headerH = parseFloat(
        getComputedStyle(headerRef.current)
          .getPropertyValue('--header-height')
      ) || 110

      const heroBottom = hero
        ? hero.getBoundingClientRect().bottom
        : 0

      setIsScrolled(heroBottom <= headerH)
    }

    onScroll()

    window.addEventListener('scroll', onScroll, {
      passive: true
    })

    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <header
      ref={headerRef}
      className={isScrolled ? 'header scrolled' : 'header'}
    >
      <div className="inner">
        <h1>
          <Logo />
        </h1>

        <nav>
          <ul className="gnb">
            {menuIds.map((id, index) => (
              <li key={id}>
                <a href={`#${id}`}>
                  {menus[index]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lang">
          <button
            type="button"
            className={i18n.language === 'ko' ? 'active' : ''}
            onClick={() => changeLang('ko')}
          >
            KOR
          </button>

          <button
            type="button"
            className={i18n.language === 'en' ? 'active' : ''}
            onClick={() => changeLang('en')}
          >
            ENG
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
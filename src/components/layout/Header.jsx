import React, { useEffect, useState } from 'react'
import Logo from '../common/Logo'
import { useTranslation } from 'react-i18next'

const menus = [
  'about',
  'business',
  'sustain',
  'projects',
  'contact',
  'news'
]

const Header = () => {
  const [isScrolled, setIsScrolled]=useState(false)

  const { t, i18n } = useTranslation()

  const menus = t('header.menus', {
    returnObjects: true
  })

  const changeLang = async (lang) => {
    if (lang === i18n.language) return

    await i18n.changeLanguage(lang)

    localStorage.setItem('lang', lang)

    document.documentElement.lang = lang

    console.log('변경된 언어:', i18n.language)
  }

  useEffect(()=>{
    const headerH=headerRef.current.offsetHegiht

    const onScroll=()=>{
      const hero=document.querySelector('.hero')
      const heroBottom=hero ? hero.offsetHegiht-headerH:0

      setIsScrolled(window.scrollY > heroBottom)
    }

    onScroll()
    window.addEventListener('scroll', onScroll)

    return ()=> window.removeEventListener('scroll', onScroll)
  },[])

  return (
    <header className='header'>
      <div className='inner'>
        <h1>
          <Logo/>
        </h1>

        <nav>
          <ul className="gnb">
            {menus.map((menu, index) => (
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
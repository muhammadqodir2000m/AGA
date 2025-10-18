import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import './Header.css';

const Header = () => {
  const { t, i18n } = useTranslation();
  const [lang, setLang] = useState(i18n.language || 'uz');
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

  const handleLanguageChange = (e) => {
    const selectedLang = e.target.value;
    setLang(selectedLang);
    i18n.changeLanguage(selectedLang);
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        {/* Logo */}
        <h1 className="logo">{t('menu.logo')}</h1>

        <div className="header_container">
          {/* Navigation */}
          <ul className={`nav ${isOpen ? 'open' : ''}`}>
            <li className="nav_item"><a href="#home" onClick={() => setIsOpen(false)}>{t('menu.home')}</a></li>
            <li className="nav_item"><a href="#categories" onClick={() => setIsOpen(false)}>{t('menu.categories')}</a></li>
            <li className="nav_item"><a href="#about" onClick={() => setIsOpen(false)}>{t('menu.about')}</a></li>
            <li className="nav_item"><a href="#contact" onClick={() => setIsOpen(false)}>{t('menu.contact')}</a></li>
            <li className="nav_item"><a href="#blog" onClick={() => setIsOpen(false)}>{t('menu.blog')}</a></li>
          </ul>

          {/* Language selector & burger button */}
          <div className="right_controls">
            <select className="lang_select" value={lang} onChange={handleLanguageChange}>
              <option value="uz">O'zbek</option>
              <option value="ru">Русский</option>
              <option value="en">English</option>
            </select>

            <button
              className="burger_button"
              onClick={toggleMenu}
              aria-label={isOpen ? 'Менюни ёпиш' : 'Менюни очиш'}
            >
              {isOpen ? <span>&times;</span> : <span>&#9776;</span>}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;

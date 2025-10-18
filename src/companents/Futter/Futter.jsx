import React, { useState } from 'react';
import fon from '../Futter/images/fon.png';
import './Futter.css';
import { useTranslation } from 'react-i18next';

const Futter = () => {
  const { t } = useTranslation();

  const [email, setEmail] = useState('');
  const botToken = '8479349989:AAG3n8J8TPkyi1Aw8t3aaTg5Gj-gI6lcTRg';
  const chatId = '5526790802';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      alert(t('alertFillEmail'));
      return;
    }
    const messageText = `📧 ${t('newEmailReceived')}: ${email}`;
    const message = encodeURIComponent(messageText);

    fetch(`https://api.telegram.org/bot${botToken}/sendMessage?chat_id=${chatId}&text=${message}`)
      .then(response => {
        if (response.ok) {
          alert(t('alertEmailSuccess'));
          setEmail('');
        } else {
          alert(t('alertError'));
        }
      })
      .catch(() => {
        alert(t('alertConnectionError'));
      });
  };

  return (
    <footer className="footer" style={{ backgroundImage: `url(${fon})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className="newsletter">
        <h2>{t('stayInTouch')}</h2>
        <hr />
        <form className="newsletter-form" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder={t('enterEmail')}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit">{t('submit')}</button>
        </form>
      </div>
      <div className="footer-bottom">
        <div className="footer-logo">Escape.</div>
        <nav className="footer-menu">
          <a href="#">{t('home')}</a>
          <a href="#">{t('categories')}</a>
          <a href="#">{t('about')}</a>
          <a href="#">{t('contact')}</a>
        </nav>
      </div>
    </footer>
  );
};

export default Futter;

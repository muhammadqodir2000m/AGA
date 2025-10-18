import React, { useState } from 'react';
import './Hero.css';
import { useTranslation } from 'react-i18next';
import logo from '../Hero/images/logo.png';

const Hero = () => {
  const { t } = useTranslation();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [phone, setPhone] = useState('');

  const botToken = 'YOUR_BOT_TOKEN';
  const chatId = 'YOUR_CHAT_ID';

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !age.trim() || !phone.trim()) {
      alert(t('form.alertFillFields'));
      return;
    }

    const messageText = `
🔔 ${t('form.title')}:
${t('form.nameLabel')} ${name}
${t('form.ageLabel')} ${age}
${t('form.phoneLabel')} ${phone}
    `;

    const message = encodeURIComponent(messageText);

    fetch(`https://api.telegram.org/bot${botToken}/sendMessage?chat_id=${chatId}&text=${message}`)
      .then(response => {
        if (response.ok) {
          alert(t('form.alertSuccess'));
          setName('');
          setAge('');
          setPhone('');
          closeModal();
        } else {
          alert(t('form.alertError'));
        }
      })
      .catch(error => {
        console.error('Telegram API error:', error);
        alert(t('form.alertConnectionError'));
      });
  };

  return (
    <div className="hero_section">
      <div className="hero_background" style={{ backgroundImage: `url(${logo})` }}>
        <div className="hero_overlay"></div>
        <div className="hero_content">
          <h1 className="hero_title">{t('form.heroTitle')}</h1>
          <p className="hero_description">{t('form.heroDescription')}</p>
          <div className="hero_buttons">
            <button className="hero_button primary" onClick={openModal}>
              {t('form.buttonDetails')}
            </button>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="modal_overlay" onClick={closeModal}>
          <div className="modal_content" onClick={e => e.stopPropagation()}>
            <h2>{t('form.title')}</h2>
            <form onSubmit={handleSubmit} className="info_form">
              <label>
                {t('form.nameLabel')}
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder={t('form.namePlaceholder')}
                  required
                />
              </label>

              <label>
                {t('form.ageLabel')}
                <input
                  type="number"
                  min="1"
                  max="120"
                  value={age}
                  onChange={e => setAge(e.target.value)}
                  placeholder={t('form.agePlaceholder')}
                  required
                />
              </label>

              <label>
                {t('form.phoneLabel')}
                <input
                  type="tel"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder={t('form.phonePlaceholder')}
                  pattern="^\+?\d{10,15}$"
                  required
                />
              </label>

              <div className="form_buttons">
                <button type="button" onClick={closeModal} className="cancel_button">
                  {t('form.cancelButton')}
                </button>
                <button type="submit" className="hero_button primary">
                  {t('form.submitButton')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Hero;

import React from 'react';
import { useTranslation } from 'react-i18next';
import './Section.css';

import one from './images/one.png';
import menone from './images/menone.jpg';
import mentwo from './images/mentwo.png';

const Section = () => {
  const { t } = useTranslation();

  const posts = [
    {
      id: 1,
      image: one,
      title: t('featuredPosts.post1.title'),
      description: t('featuredPosts.post1.description'),
      author: t('featuredPosts.post1.author'),
      authorImg: menone,
      date: t('featuredPosts.post1.date'),
      highlighted: true,
    },
    {
      id: 2,
      image: one,
      title: t('featuredPosts.post2.title'),
      description: t('featuredPosts.post2.description'),
      author: t('featuredPosts.post2.author'),
      authorImg: mentwo,
      date: t('featuredPosts.post2.date'),
      category: t('featuredPosts.post2.category'),
      highlighted: false,
    },
  ];

  return (
    <section className="featured-posts-section">
      <div className="section-header">
        <h2 className="section-title">{t('featuredPosts.title')}</h2>
        <div className="section-title-underline"></div>
      </div>

      <div className="posts-container">
        {posts.map(({ id, image, title, description, author, authorImg, date, category, highlighted }) => (
          <div key={id} className={`post-card ${highlighted ? 'highlighted' : ''}`}>
            <div className="post-image-wrapper">
              <img src={image} alt={title || 'Post Image'} className="post-main-image" />
              <div className="post-overlay"></div>
              {category && <div className="post-category">{category}</div>}
              <div className="post-content-overlay">
                <h3 className="post-title">{title}</h3>
                <p className="post-description">{description}</p>
              </div>
            </div>

            <div className="post-meta">
              <div className="author-info">
                <img src={authorImg} alt={author || 'Author'} className="author-avatar" />
                <span className="author-name">{author}</span>
              </div>
              <span className="post-date">{date}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Section;

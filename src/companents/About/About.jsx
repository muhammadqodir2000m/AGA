import React from 'react';
import { useTranslation } from 'react-i18next';
import './About.css';

import uno from './images/uno.png';
import doos from './images/doos.png';
import trees from './images/trees.png';
import kuatro from './images/kuatro.png';
import bilmiman from './images/bilmiman.png';

const STATIC_POSTS_DATA = [
  { id: 1, date: "9/25/2015", image: uno, author: "William Wong", highlighted: false },
  { id: 2, date: "9/25/2015", image: doos, author: "Mat Vogels", highlighted: true },
  { id: 3, date: "9/25/2015", image: trees, author: "Mat Vogels", highlighted: false },
  { id: 4, date: "9/25/2015", image: kuatro, author: "William Wong", highlighted: false },
  { id: 5, date: "9/25/2015", image: bilmiman, author: "Mat Vogels", highlighted: false },
  { id: 6, date: "9/25/2015", image: trees, author: "Mat Vogels", highlighted: false },
];

const About = () => {
  const { t } = useTranslation();

  const combinedPosts = STATIC_POSTS_DATA.map((staticPost, index) => ({
    ...staticPost,
    title: t(`posts.${index}.title`),
    desc: t(`posts.${index}.desc`),
  }));

  return (
    <section className="recent-posts-section">
      <h2 className="section-title">{t('header_recent')}</h2>

      <div className="recent-posts-container">
        {combinedPosts.map(post => (
          <div
            key={post.id}
            className={`post-card ${post.highlighted ? 'highlighted' : ''} animate-fade`}
          >
            <div className="post-image-wrapper">
              <img src={post.image} alt={post.title} className="post-main-image" />
            </div>

            <div className="post-text-content">
              <h3 className="post-title">{post.title}</h3>
              <p className="post-description">{post.desc}</p>
            </div>

            <div className="post-meta">
              <div className="author-info">
                <span className="author-name">{post.author}</span>
              </div>
              <span className="post-date">{post.date}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default About;

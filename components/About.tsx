'use client';

import { useEffect } from 'react';
import styles from './About.module.css';

interface Feature {
  icon: string;
  label: string;
}

interface AboutProps {
  aboutData: {
    eyebrow: string;
    title: string;
    titleEmphasis: string;
    description1: string;
    description2: string;
    statNumber: string;
    statLabel: string;
    features: Feature[];
  };
}

export default function About({ aboutData }: AboutProps) {
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add(styles.visible);
      });
    }, { threshold: 0.15 });

    document.querySelectorAll(`.${styles.revealLeft}, .${styles.revealRight}`).forEach((el) =>
      obs.observe(el)
    );

    return () => obs.disconnect();
  }, []);

  return (
    <section id="about">
      <div className={styles.about}>
        <div className={`${styles.aboutVisual} ${styles.revealLeft}`}>
          <div className={styles.aboutImgMain}>
            <svg viewBox="0 0 400 470" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="aG" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#e8d5b0" />
                  <stop offset="100%" stopColor="#c9a96e" />
                </linearGradient>
              </defs>
              <rect width="400" height="470" fill="url(#aG)" />
              <circle cx="200" cy="200" r="180" fill="none" stroke="rgba(255,255,255,.2)" strokeWidth="1" />
              <circle cx="200" cy="200" r="140" fill="none" stroke="rgba(255,255,255,.15)" strokeWidth="1" />
              <circle cx="200" cy="200" r="100" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="1" />
              <g transform="translate(200,200) scale(2.5)" opacity=".35">
                <circle cx="0" cy="0" r="4" fill="none" stroke="white" strokeWidth="1.5" />
                <line x1="0" y1="0" x2="-20" y2="-25" stroke="white" strokeWidth="2" strokeLinecap="round" />
                <line x1="0" y1="0" x2="20" y2="-25" stroke="white" strokeWidth="2" strokeLinecap="round" />
                <line x1="-4" y1="3" x2="-28" y2="22" stroke="white" strokeWidth="2" strokeLinecap="round" />
                <line x1="4" y1="3" x2="28" y2="22" stroke="white" strokeWidth="2" strokeLinecap="round" />
              </g>
              <text x="200" y="400" textAnchor="middle" fontFamily="serif" fontSize="18" fill="rgba(255,255,255,.5)" letterSpacing="6">LUMIÈRE</text>
              <text x="200" y="425" textAnchor="middle" fontFamily="sans-serif" fontSize="10" fill="rgba(255,255,255,.35)" letterSpacing="4">LUXURY SALON</text>
              <rect x="0" y="0" width="80" height="470" fill="white" opacity="0"><animate attributeName="x" values="-80;480;-80" dur="3s" repeatCount="indefinite" /><animate attributeName="opacity" values="0;0.08;0" dur="3s" repeatCount="indefinite" /></rect>
            </svg>
          </div>
          <div className={styles.aboutImgAccent}>
            <div className={styles.aboutStat}>
              <span className={styles.number}>{aboutData.statNumber}</span>
              <span className={styles.label}>{aboutData.statLabel}</span>
            </div>
            <div className={styles.goldFrame}></div>
          </div>
        </div>

        <div className={`${styles.aboutText} ${styles.revealRight}`}>
          <div className={styles.sectionEyebrow}>{aboutData.eyebrow}</div>
          <h2 className={styles.sectionTitle}>
            {aboutData.title}
            <br />
            <em>{aboutData.titleEmphasis}</em>
          </h2>
          <p>{aboutData.description1}</p>
          <p>{aboutData.description2}</p>
          <div className={styles.aboutFeatures}>
            {aboutData.features.map((feature, index) => (
              <div key={index} className={styles.aboutFeature}>
                <span className={styles.icon}>{feature.icon}</span>
                {feature.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

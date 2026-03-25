'use client';

import { useRef, useEffect } from 'react';
import styles from './Gallery.module.css';

interface GalleryItem {
  label: string;
  tag: string;
}

interface GalleryProps {
  galleryItems: GalleryItem[];
}

export default function Gallery({ galleryItems }: GalleryProps) {
  const stripRef = useRef<HTMLDivElement>(null);
  let down = false;
  let sx = 0;
  let sl = 0;

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    down = true;
    sx = e.pageX - (stripRef.current?.offsetLeft || 0);
    sl = stripRef.current?.scrollLeft || 0;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!down || !stripRef.current) return;
    e.preventDefault();
    stripRef.current.scrollLeft = sl - (e.pageX - (stripRef.current?.offsetLeft || 0) - sx) * 1.5;
  };

  const handleMouseUp = () => {
    down = false;
  };

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;

    const handleMouseLeave = () => {
      down = false;
    };

    strip.addEventListener('mouseleave', handleMouseLeave);
    return () => strip.removeEventListener('mouseleave', handleMouseLeave);
  }, []);

  const colors = [
    '#2a1810',
    '#1a1a2e',
    '#0f1a0f',
    '#1a1008',
    '#1a0a1a',
  ];

  const accentColors = [
    '#c9a96e',
    '#7a5af8',
    '#4a8a4a',
    '#c9a96e',
    '#c96e9e',
  ];

  return (
    <section id="gallery" className={styles.gallerySection}>
      <div className={styles.galleryHeader}>
        <div>
          <div className={styles.sectionEyebrow}>Portfolio</div>
          <h2 className={styles.sectionTitle}>Our <em>Work</em></h2>
        </div>
        <a href="#booking" className={styles.btnSecondary} style={{ color: 'var(--gold-dark)' }}>
          Book a Session <span className={styles.arrow} style={{ borderColor: 'var(--gold-dark)' }}>→</span>
        </a>
      </div>

      <div
        className={styles.galleryStrip}
        id="galleryStrip"
        ref={stripRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
      >
        {galleryItems.map((item, index) => (
          <div key={index} className={styles.galleryItem}>
            <div className={styles.galleryItemInner}>
              <svg className={styles.galleryBg} viewBox="0 0 280 380" xmlns="http://www.w3.org/2000/svg">
                <rect width="280" height="380" fill={colors[index % colors.length]} />
                <circle cx="140" cy="150" r="80" fill={accentColors[index % accentColors.length]} opacity=".12" />
                <circle cx="140" cy="130" r="45" fill={accentColors[index % accentColors.length]} />
                <path d="M95,120 Q140,80 185,120 Q195,150 185,170 Q140,160 95,170 Q85,150 95,120Z" fill="#1a0a04" />
                <rect x="80" y="195" width="120" height="140" rx="8" fill="rgba(0,0,0,.9)" />
                <text x="140" y="360" textAnchor="middle" fontSize="13" fill={`${accentColors[index % accentColors.length]}80`} letterSpacing="3" fontFamily="serif">
                  {item.tag}
                </text>
              </svg>
              <div className={styles.galleryOverlay}>
                <div className={styles.galleryLabel}>{item.label}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

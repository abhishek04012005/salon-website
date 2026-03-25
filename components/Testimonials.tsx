'use client';

import { useEffect } from 'react';
import styles from './Testimonials.module.css';

interface Testimonial {
  id: number;
  text: string;
  author: string;
  title: string;
  avatar: string;
  rating: number;
}

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add(styles.visible);
      });
    }, { threshold: 0.15 });

    document.querySelectorAll(`.${styles.reveal}`).forEach((el) =>
      obs.observe(el)
    );

    return () => obs.disconnect();
  }, []);

  // Duplicate testimonials for continuous scrolling
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <section className={styles.testimonials}>
      <div className={`${styles.testimonialsHeader} ${styles.reveal}`}>
        <div className={styles.sectionEyebrow} style={{ justifyContent: 'center' }}>
          Client Love
        </div>
        <h2 className={styles.sectionTitle}>
          <em>What They</em> Say
        </h2>
      </div>

      <div style={{ overflow: 'hidden' }}>
        <div className={styles.testimonialsTrack}>
          {duplicatedTestimonials.map((testimonial, index) => (
            <div key={index} className={styles.testimonialCard}>
              <div className={styles.stars}>{'★'.repeat(testimonial.rating)}</div>
              <p className={styles.testimonialText}>{testimonial.text}</p>
              <div className={styles.testimonialAuthor}>
                <div className={styles.authorAvatar}>{testimonial.avatar}</div>
                <div>
                  <div className={styles.authorName}>{testimonial.author}</div>
                  <div className={styles.authorTitle}>{testimonial.title}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

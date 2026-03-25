'use client';

import { useEffect } from 'react';
import styles from './Services.module.css';

interface Service {
  id: number;
  icon: string;
  name: string;
  description: string;
  price: string;
  priceLabel: string;
}

interface ServicesProps {
  services: Service[];
}

export default function Services({ services }: ServicesProps) {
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

  return (
    <section id="services" className={styles.servicesSection}>
      <div className={styles.servicesBgDeco}></div>
      <div className={`${styles.servicesHeader} ${styles.reveal}`}>
        <div className={styles.sectionEyebrow} style={{ justifyContent: 'center' }}>
          What We Offer
        </div>
        <h2 className={styles.sectionTitle}>
          Our <em>Signature</em> Services
        </h2>
        <p>From precision cuts to full color transformations, every service is delivered with artistry and care.</p>
      </div>

      <div className={styles.servicesGrid}>
        {services.map((service, index) => (
          <div
            key={service.id}
            className={`${styles.serviceCard} ${styles.reveal}`}
            style={{ transitionDelay: `${index * 0.1}s` }}
          >
            <span className={styles.serviceNum}>{String(service.id).padStart(2, '0')}</span>
            <span className={styles.serviceIcon}>{service.icon}</span>
            <div className={styles.serviceName}>{service.name}</div>
            <p className={styles.serviceDesc}>{service.description}</p>
            <div className={styles.servicePrice}>
              {service.price} <span>{service.priceLabel}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

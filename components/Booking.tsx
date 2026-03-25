'use client';

import { useEffect, useRef } from 'react';
import styles from './Booking.module.css';

interface BookingProps {
  services: string[];
}

export default function Booking({ services }: BookingProps) {
  const formRef = useRef<HTMLFormElement>(null);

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

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const btn = formRef.current?.querySelector(`.${styles.bookingSubmit}`) as HTMLButtonElement;
    const sp = btn?.querySelector('span');
    if (btn && sp) {
      sp.textContent = '✦ Appointment Confirmed!';
      btn.style.background = 'var(--gold)';
      btn.style.color = 'var(--dark)';
      setTimeout(() => {
        sp.textContent = 'Confirm Reservation';
        btn.style.background = '';
        btn.style.color = '';
        formRef.current?.reset();
      }, 3000);
    }
  };

  return (
    <section id="booking" className={styles.bookingSection}>
      <div className={styles.reveal}>
        <div className={styles.sectionEyebrow} style={{ justifyContent: 'center' }}>
          Reserve Your Visit
        </div>
        <h2 className={styles.sectionTitle} style={{ textAlign: 'center' }}>
          Book an <em>Appointment</em>
        </h2>
        <p style={{ color: 'var(--muted)', fontSize: '14px', fontWeight: 300, lineHeight: 1.8, maxWidth: '500px', margin: '0 auto' }}>
          Ready for your transformation? Reserve your consultation and we'll craft an experience just for you.
        </p>
      </div>

      <form className={`${styles.bookingForm} ${styles.reveal}`} onSubmit={handleSubmit} ref={formRef}>
        <div className={styles.formGroup}>
          <label>Full Name</label>
          <input type="text" placeholder="Your name" required />
        </div>
        <div className={styles.formGroup}>
          <label>Phone Number</label>
          <input type="tel" placeholder="+91 00000 00000" required />
        </div>
        <div className={styles.formGroup}>
          <label>Service</label>
          <select required>
            <option value="">Select a service</option>
            {services.map((service, index) => (
              <option key={index}>{service}</option>
            ))}
          </select>
        </div>
        <div className={styles.formGroup}>
          <label>Preferred Date</label>
          <input type="date" required />
        </div>
        <div className={`${styles.formGroup} ${styles.full}`}>
          <label>Special Requests</label>
          <textarea placeholder="Tell us anything we should know..."></textarea>
        </div>
        <button type="submit" className={styles.bookingSubmit}>
          <span>Confirm Reservation</span>
        </button>
      </form>
    </section>
  );
}

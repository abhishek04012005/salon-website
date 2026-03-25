'use client';

import { useState, useEffect } from 'react';
import styles from './Navigation.module.css';

interface NavigationProps {
  salonData: {
    name: string;
    phone: string;
    email: string;
  };
}

export default function Navigation({ salonData }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleBookingClick = () => {
    const booking = document.getElementById('booking');
    booking?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`} id="navbar">
        <a href="#" className={styles.logo}>
          LUMI<span>ÈRE</span>
        </a>
        <ul className={styles.navLinks}>
          <li><a href="#about">About</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#gallery">Gallery</a></li>
          <li><a href="#process">Process</a></li>
        </ul>
        <button className={styles.navBtn} onClick={handleBookingClick}>
          Book Now
        </button>
        <button 
          className={styles.hamburger} 
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>

      <div className={`${styles.mobileMenu} ${mobileOpen ? styles.open : ''}`} id="mobileMenu">
        <a href="#about" onClick={handleNavClick}>About</a>
        <a href="#services" onClick={handleNavClick}>Services</a>
        <a href="#gallery" onClick={handleNavClick}>Gallery</a>
        <a href="#booking" onClick={handleNavClick}>Book Now</a>
      </div>
    </>
  );
}

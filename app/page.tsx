'use client';

import { useEffect, useState } from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import About from '@/components/About';
import Services from '@/components/Services';
import Process from '@/components/Process';
import Gallery from '@/components/Gallery';
import Testimonials from '@/components/Testimonials';
import Booking from '@/components/Booking';
import Footer from '@/components/Footer';
import Cursor from '@/components/Cursor';
import Particles from '@/components/Particles';

interface SalonData {
  salon: any;
  hero: any;
  about: any;
  marqueeItems: string[];
  services: any[];
  process: any;
  gallery: any[];
  testimonials: any[];
  bookingServices: string[];
  footer: any;
}

export default function Home() {
  const [salonData, setSalonData] = useState<SalonData | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch('/data/salon.json');
      const data = await response.json();
      setSalonData(data);
    };
    
    fetchData();
  }, []);

  if (!salonData) return <div>Loading...</div>;

  return (
    <main>
      <Cursor />
      <Particles />
      <Navigation salonData={salonData.salon} />
      <Hero heroData={salonData.hero} />
      <Marquee items={salonData.marqueeItems} />
      <About aboutData={salonData.about} />
      <Services services={salonData.services} />
      <Process processData={salonData.process} />
      <Gallery galleryItems={salonData.gallery} />
      <Testimonials testimonials={salonData.testimonials} />
      <Booking services={salonData.bookingServices} />
      <Footer footerData={salonData.footer} salonInfo={salonData.salon} />
    </main>
  );
}

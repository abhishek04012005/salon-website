'use client';

import { useEffect } from 'react';
import styles from './Particles.module.css';

export default function Particles() {
  useEffect(() => {
    const pEl = document.getElementById('particles');
    if (!pEl) return;

    for (let i = 0; i < 18; i++) {
      const p = document.createElement('div');
      p.className = styles.particle;
      const s = Math.random() * 3 + 1;
      p.style.cssText = `left:${Math.random() * 100}%;width:${s}px;height:${s}px;`;
      pEl.appendChild(p);
    }
  }, []);

  return <div className={styles.particles} id="particles"></div>;
}

'use client';

import { useEffect } from 'react';
import styles from './Cursor.module.css';

export default function Cursor() {
  useEffect(() => {
    const cursor = document.getElementById('cursor') as HTMLElement;
    const cursorRing = document.getElementById('cursor-ring') as HTMLElement;
    let mx = 0,
      my = 0,
      rx = 0,
      ry = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (cursor) {
        cursor.style.left = mx + 'px';
        cursor.style.top = my + 'px';
      }
    };

    const animateCursor = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      if (cursorRing) {
        cursorRing.style.left = rx + 'px';
        cursorRing.style.top = ry + 'px';
      }
      requestAnimationFrame(animateCursor);
    };

    document.addEventListener('mousemove', handleMouseMove);
    animateCursor();

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <>
      <div className={styles.cursor} id="cursor"></div>
      <div className={styles.cursorRing} id="cursor-ring"></div>
    </>
  );
}

'use client';

import { useEffect } from 'react';
import styles from './Process.module.css';

interface Step {
  number: number;
  title: string;
  description: string;
}

interface ProcessProps {
  processData: {
    title: string;
    titleEmphasis: string;
    steps: Step[];
  };
}

export default function Process({ processData }: ProcessProps) {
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
    <section id="process" className={styles.processSection}>
      <div className={`${styles.processHeader} ${styles.reveal}`}>
        <div className={styles.sectionEyebrow}>How It Works</div>
        <h2 className={styles.sectionTitle}>
          {processData.title} <em>{processData.titleEmphasis}</em> With Us
        </h2>
      </div>

      <div className={styles.processSteps}>
        {processData.steps.map((step, index) => (
          <div
            key={step.number}
            className={`${styles.processStep} ${styles.reveal}`}
            style={{ transitionDelay: `${index * 0.15}s` }}
          >
            <div className={styles.stepCircle}>{step.number}</div>
            <div className={styles.stepTitle}>{step.title}</div>
            <p className={styles.stepDesc}>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

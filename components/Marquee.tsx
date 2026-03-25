import styles from './Marquee.module.css';

interface MarqueeProps {
  items: string[];
}

export default function Marquee({ items }: MarqueeProps) {
  const doubledItems = [...items, ...items];

  return (
    <div className={styles.marqueeStrip}>
      <div className={styles.marqueeTrack}>
        {doubledItems.map((item, index) => (
          <div key={index} className={styles.marqueeItem}>
            {item} <span className={styles.dot}>✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}

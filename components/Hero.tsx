import styles from './Hero.module.css';

interface HeroProps {
  heroData: {
    eyebrow: string;
    title: string;
    titleEmphasis: string;
    subtitle: string;
    cta: string;
    secondaryCta: string;
  };
}

export default function Hero({ heroData }: HeroProps) {
  return (
    <section className={styles.hero}>
      <div className={styles.heroBg}></div>
      <div className={`${styles.heroOrb} ${styles.heroOrb1}`}></div>
      <div className={`${styles.heroOrb} ${styles.heroOrb2}`}></div>
      <div className={`${styles.heroOrb} ${styles.heroOrb3}`}></div>
      
      <div className={styles.decoLines}>
        <div className={styles.decoLine} style={{ left: '20%', height: '100%', animationDelay: '0.5s' }}></div>
        <div className={styles.decoLine} style={{ left: '40%', height: '60%', top: '20%', animationDelay: '0.8s' }}></div>
        <div className={styles.decoLine} style={{ right: '30%', height: '80%', animationDelay: '1.1s' }}></div>
      </div>

      <div className={styles.heroContent}>
        <div className={styles.heroEyebrow}>{heroData.eyebrow}</div>
        <h1 className={styles.heroTitle}>
          {heroData.title}
          <br />
          <em>{heroData.titleEmphasis}</em>
        </h1>
        <p className={styles.heroSubtitle}>{heroData.subtitle}</p>
        <div className={styles.heroActions}>
          <a href="#booking" className={styles.btnPrimary}>
            {heroData.cta}
          </a>
          <a href="#services" className={styles.btnSecondary}>
            {heroData.secondaryCta} <span className={styles.arrow}>→</span>
          </a>
        </div>
      </div>

      <div className={styles.heroVisual}>
        <div className={styles.heroImgPlaceholder}>
          <svg viewBox="0 0 500 700" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="bgG" cx="50%" cy="40%" r="60%"><stop offset="0%" stopColor="#4a3020"/><stop offset="100%" stopColor="#1a1410"/></radialGradient>
              <linearGradient id="mirG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#c9a96e" stopOpacity=".4"/><stop offset="100%" stopColor="#c9a96e" stopOpacity=".05"/></linearGradient>
              <linearGradient id="chG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8b5e3c"/><stop offset="100%" stopColor="#5a3820"/></linearGradient>
              <filter id="glow"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            </defs>
            <rect width="500" height="700" fill="url(#bgG)"/>
            <rect x="0" y="560" width="500" height="140" fill="#120e0a" opacity=".8"/>
            <g opacity=".12">
              <line x1="0" y1="100" x2="500" y2="100" stroke="#c9a96e" strokeWidth=".5"/>
              <line x1="0" y1="200" x2="500" y2="200" stroke="#c9a96e" strokeWidth=".5"/>
              <line x1="0" y1="300" x2="500" y2="300" stroke="#c9a96e" strokeWidth=".5"/>
              <line x1="0" y1="400" x2="500" y2="400" stroke="#c9a96e" strokeWidth=".5"/>
              <line x1="100" y1="0" x2="100" y2="560" stroke="#c9a96e" strokeWidth=".5"/>
              <line x1="200" y1="0" x2="200" y2="560" stroke="#c9a96e" strokeWidth=".5"/>
              <line x1="300" y1="0" x2="300" y2="560" stroke="#c9a96e" strokeWidth=".5"/>
              <line x1="400" y1="0" x2="400" y2="560" stroke="#c9a96e" strokeWidth=".5"/>
            </g>
            <rect x="120" y="60" width="260" height="320" rx="4" fill="url(#mirG)" stroke="#c9a96e" strokeWidth="1.5"/>
            <rect x="128" y="68" width="244" height="304" rx="2" fill="rgba(201,169,110,.05)" stroke="rgba(201,169,110,.2)" strokeWidth=".5"/>
            <rect x="120" y="60" width="60" height="320" fill="white" opacity="0"><animate attributeName="x" values="80;460;80" dur="4s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;0.05;0" dur="4s" repeatCount="indefinite"/></rect>
            <circle cx="120" cy="60" r="6" fill="#c9a96e" opacity=".7"/><circle cx="380" cy="60" r="6" fill="#c9a96e" opacity=".7"/>
            <circle cx="120" cy="380" r="6" fill="#c9a96e" opacity=".7"/><circle cx="380" cy="380" r="6" fill="#c9a96e" opacity=".7"/>
            <ellipse cx="250" cy="565" rx="60" ry="8" fill="#1a1410" opacity=".8"/>
            <rect x="235" y="500" width="30" height="65" rx="4" fill="#3a2818"/>
            <rect x="170" y="460" width="160" height="50" rx="8" fill="url(#chG)"/>
            <rect x="178" y="463" width="144" height="20" rx="4" fill="rgba(255,255,255,.05)"/>
            <rect x="185" y="360" width="130" height="110" rx="10" fill="url(#chG)"/>
            <rect x="193" y="368" width="114" height="50" rx="6" fill="rgba(255,255,255,.05)"/>
            <rect x="165" y="430" width="22" height="45" rx="6" fill="#7a4e2a"/>
            <rect x="313" y="430" width="22" height="45" rx="6" fill="#7a4e2a"/>
            <path d="M210,360 Q250,370 290,360 L300,460 L200,460 Z" fill="#2a2220"/>
            <circle cx="250" cy="320" r="38" fill="#c8956c"/>
            <path d="M212,300 Q250,270 288,300 Q300,320 290,340 Q270,330 250,325 Q230,330 210,340 Q200,320 212,300Z" fill="#3a2010"><animate attributeName="d" values="M212,300 Q250,270 288,300 Q300,320 290,340 Q270,330 250,325 Q230,330 210,340 Q200,320 212,300Z;M212,298 Q250,268 288,298 Q302,318 292,342 Q272,332 250,327 Q228,332 208,342 Q198,318 212,298Z;M212,300 Q250,270 288,300 Q300,320 290,340 Q270,330 250,325 Q230,330 210,340 Q200,320 212,300Z" dur="3s" repeatCount="indefinite"/></path>
            <ellipse cx="238" cy="318" rx="4" ry="5" fill="#5a3820" opacity=".8"/>
            <ellipse cx="262" cy="318" rx="4" ry="5" fill="#5a3820" opacity=".8"/>
            <path d="M242,332 Q250,338 258,332" stroke="#c07050" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
            <rect x="320" y="350" width="60" height="120" rx="8" fill="#2a2020" opacity=".9"/>
            <circle cx="350" cy="320" r="28" fill="#d4a070"/>
            <ellipse cx="350" cy="295" rx="20" ry="18" fill="#1a0e08"/>
            <circle cx="350" cy="280" r="12" fill="#1a0e08"/>
            <path d="M320,380 Q290,360 268,345" stroke="#c8956c" strokeWidth="10" strokeLinecap="round" fill="none"><animate attributeName="d" values="M320,380 Q290,360 268,345;M320,380 Q292,356 270,342;M320,380 Q290,360 268,345" dur="2s" repeatCount="indefinite"/></path>
            <g transform="translate(255,338)" filter="url(#glow)">
              <line x1="0" y1="0" x2="-18" y2="-18" stroke="#c9a96e" strokeWidth="2" strokeLinecap="round"/>
              <line x1="0" y1="0" x2="-18" y2="2" stroke="#c9a96e" strokeWidth="2" strokeLinecap="round"/>
              <circle cx="0" cy="0" r="3" fill="#c9a96e"/>
              <animate attributeName="transform" values="translate(255,338) rotate(0);translate(255,338) rotate(-10);translate(255,338) rotate(0)" dur="1.5s" repeatCount="indefinite"/>
            </g>
            <g filter="url(#glow)">
              <circle cx="155" cy="45" r="10" fill="#fff8e0" opacity=".9"/><circle cx="155" cy="45" r="6" fill="white"/>
              <line x1="155" y1="20" x2="155" y2="35" stroke="#c9a96e" strokeWidth="1.5"/>
              <circle cx="250" cy="40" r="12" fill="#fff8e0" opacity=".9"/><circle cx="250" cy="40" r="7" fill="white"/>
              <line x1="250" y1="15" x2="250" y2="28" stroke="#c9a96e" strokeWidth="1.5"/>
              <circle cx="345" cy="45" r="10" fill="#fff8e0" opacity=".9"/><circle cx="345" cy="45" r="6" fill="white"/>
              <line x1="345" y1="20" x2="345" y2="35" stroke="#c9a96e" strokeWidth="1.5"/>
              <circle cx="155" cy="45" r="22" fill="#fff8e0" opacity=".06"/>
              <circle cx="250" cy="40" r="26" fill="#fff8e0" opacity=".06"/>
              <circle cx="345" cy="45" r="22" fill="#fff8e0" opacity=".06"/>
            </g>
            <rect x="0" y="390" width="110" height="80" rx="4" fill="#2a1e14"/>
            <rect x="0" y="385" width="110" height="10" rx="2" fill="#4a3020"/>
            <rect x="15" y="360" width="12" height="28" rx="6" fill="#c9a96e" opacity=".8"/>
            <rect x="35" y="352" width="16" height="36" rx="8" fill="#a07840" opacity=".8"/>
            <rect x="60" y="365" width="10" height="22" rx="5" fill="#e8d5a3" opacity=".7"/>
            <rect x="78" y="358" width="18" height="30" rx="4" fill="#c9a96e" opacity=".6"/>
            <g filter="url(#glow)">
              <circle cx="180" cy="200" r="2" fill="#c9a96e" opacity=".8"><animate attributeName="opacity" values=".8;0;.8" dur="2.5s" repeatCount="indefinite"/><animate attributeName="cy" values="200;185;200" dur="2.5s" repeatCount="indefinite"/></circle>
              <circle cx="320" cy="150" r="1.5" fill="#e8d5a3" opacity=".7"><animate attributeName="opacity" values=".7;0;.7" dur="3s" repeatCount="indefinite"/><animate attributeName="cy" values="150;135;150" dur="3s" repeatCount="indefinite"/></circle>
              <circle cx="150" cy="250" r="2" fill="#c9a96e" opacity=".6"><animate attributeName="opacity" values=".6;0;.6" dur="3.5s" repeatCount="indefinite" begin=".5s"/><animate attributeName="cy" values="250;235;250" dur="3.5s" repeatCount="indefinite" begin=".5s"/></circle>
              <circle cx="420" cy="220" r="1.5" fill="#fff8e0" opacity=".5"><animate attributeName="opacity" values=".5;0;.5" dur="2.8s" repeatCount="indefinite" begin="1s"/></circle>
            </g>
            <path d="M480,0 Q460,100 470,200 Q480,300 465,400 Q450,500 460,560 L500,560 L500,0Z" fill="#1a0e08" opacity=".7"/>
          </svg>
        </div>
      </div>

      <div className={styles.heroScrollHint}>
        <div className={styles.scrollLine}></div>
        Scroll
      </div>
    </section>
  );
}

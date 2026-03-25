import styles from './Footer.module.css';

interface FooterProps {
  footerData: {
    description: string;
    sections: {
      services: string[];
      salon: string[];
      contact: string[];
    };
    copyright: string;
    social: Array<{ name: string; label: string }>;
  };
  salonInfo: {
    name: string;
  };
}

export default function Footer({ footerData, salonInfo }: FooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerGrid}>
        <div className={styles.footerBrand}>
          <a href="#" className={styles.logo}>
            LUMI<span>ÈRE</span>
          </a>
          <p>{footerData.description}</p>
        </div>

        <div className={styles.footerCol}>
          <h4>Services</h4>
          <ul>
            {footerData.sections.services.map((service, index) => (
              <li key={index}>
                <a href="#services">{service}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.footerCol}>
          <h4>Salon</h4>
          <ul>
            {footerData.sections.salon.map((item, index) => (
              <li key={index}>
                <a href={`#${item.toLowerCase().replace(/\s+/g, '')}`}>{item}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.footerCol}>
          <h4>Contact</h4>
          <ul>
            {footerData.sections.contact.map((item, index) => (
              <li key={index}>
                <a href={item.includes('+') ? `tel:${item}` : '#'}>{item}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <span>{footerData.copyright}</span>
        <div className={styles.socialLinks}>
          {footerData.social.map((social, index) => (
            <a key={index} href="#" title={social.name}>
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

'use client';
import { useState } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      {/* Updated Logo Area */}
      <div className={styles.logoWrapper}>
        <img src="/logoo.png" alt="DelhiRealty" className={styles.logoImg} />
        <div className={styles.logoText}>
          <span className={styles.mainTitle}>DELHIREALTY</span>
          <span className={styles.subTitle}>PREMIUM PROPERTIES</span>
        </div>
      </div>

      <div className={`${styles.menuContainer} ${isOpen ? styles.active : ''}`}>
        <ul className={styles.navLinks}>
          {['Home', 'Buy', 'Rent', 'Lease', 'Commercial', 'Areas', 'About Us', 'Contact Us'].map((item) => (
            <li key={item}><a href="#">{item}</a></li>
          ))}
        </ul>

        <div className={styles.rightSection}>
          <span className={styles.phone}>📞 +91 99999 99999</span>
          <button className={styles.whatsappBtn}>WhatsApp</button>
        </div>
      </div>

      <div className={styles.hamburger} onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? '✕' : '☰'}
      </div>
    </nav>
  );
}
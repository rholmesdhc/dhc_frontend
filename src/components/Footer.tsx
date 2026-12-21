import React from 'react';
import Link from 'next/link';
import styles from './Footer.module.css';
import GoogleAnalytics from './GoogleAnalytics';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <GoogleAnalytics />

      {/* Main Dark Navy / Charcoal Section (Iowa Health Care layout in DHC palette) */}
      <div className={styles.mainSection}>
        <div className="container">

          {/* Top Bar: Logo, Tagline, Circular Social Icons */}
          <div className={styles.topRow}>
            <Link href="/" className={styles.logoWrap}>
              <img
                src="/images/dhc_logo_official.png"
                alt="Delta Health Center"
                className={styles.logo}
              />
            </Link>
            <h2 className={styles.headerTagline}>Patient Care and Services</h2>
            <div className={styles.socialIcons}>
              <a href="https://www.facebook.com/share/1CjSjXtNhs/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
              </a>
              <a href="https://www.linkedin.com/company/delta-health-center-inc" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
              <a href="https://youtube.com/@deltahealthcenterinc?si=dxkT8YWmDDqijug8" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.518 3.545 12 3.545 12 3.545s-7.518 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.87.508 9.388.508 9.388.508s7.518 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
              <a href="https://www.instagram.com/deltahealthcenterinc?igsh=MWdtODN4b205bTR4MA%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204 0.13-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="https://www.threads.com/@deltahealthcenterinc?igshid=NTc4MTIwNjQ2YQ%3D%3D" target="_blank" rel="noopener noreferrer" aria-label="Threads">
                <svg width="18" height="18" viewBox="0 0 192 192" fill="currentColor"><path d="M141.537 88.9883C140.71 88.5919 139.87 88.2104 139.019 87.8451C137.537 60.5382 122.616 44.905 97.5619 44.745C97.4484 44.7443 97.3355 44.7443 97.222 44.7443C82.2364 44.7443 69.7731 51.1409 62.102 62.7807L75.881 72.2328C81.6116 63.5383 90.6052 61.6848 97.2286 61.6848C97.3051 61.6848 97.3819 61.6848 97.4576 61.6855C105.707 61.7381 111.932 64.1366 115.961 68.814C118.893 72.2193 120.854 76.925 121.825 82.8638C114.511 81.6207 106.601 81.2385 98.145 81.7233C74.3247 83.0954 59.0111 96.9879 60.0396 116.292C60.5615 126.084 65.4397 134.508 73.775 140.011C80.8224 144.663 89.899 146.938 99.3323 146.423C111.79 145.74 121.563 140.987 128.381 132.296C133.559 125.696 136.834 117.143 138.28 106.366C144.217 109.949 148.617 114.664 151.047 120.332C155.179 129.967 155.42 145.8 142.501 158.708C131.182 170.016 117.576 174.908 97.0135 175.059C74.2042 174.89 56.9538 167.575 45.7381 153.317C35.2355 139.966 29.8077 120.682 29.6052 96C29.8077 71.3178 35.2355 52.0336 45.7381 38.6827C56.9538 24.4249 74.2039 17.11 97.0132 16.9405C119.988 17.1113 137.539 24.4614 149.184 38.788C154.894 45.8136 159.199 54.6488 162.037 64.9503L178.184 60.6422C174.744 47.9622 169.331 37.0357 161.965 27.974C147.036 9.60668 125.202 0.195148 97.0695 0H96.9569C68.8816 0.19447 47.2921 9.6418 32.7883 28.0793C19.8819 44.4864 13.2244 67.3157 13.0007 95.9325L13 96L13.0007 96.0675C13.2244 124.684 19.8819 147.514 32.7883 163.921C47.2921 182.358 68.8816 191.806 96.9569 192H97.0695C122.03 191.827 139.624 185.292 154.118 170.811C173.081 151.866 172.51 128.119 166.26 113.541C161.776 103.087 153.227 94.5962 141.537 88.9883ZM98.4405 129.507C88.0005 130.095 77.1544 125.409 76.6196 115.372C76.2232 107.93 81.9158 99.626 99.0812 98.6368C101.047 98.5234 102.976 98.468 104.871 98.468C111.106 98.468 116.939 99.0737 122.242 100.233C120.264 124.935 108.662 128.946 98.4405 129.507Z"/></svg>
              </a>
            </div>
          </div>

          {/* 4-Column Navigation Grid */}
          <div className={styles.grid}>

            {/* Column 1: Quick Action Links, Phone & After Hours */}
            <div className={styles.col1}>
              <ul className={styles.quickLinks}>
                <li>
                  <Link href="/request-appointment">
                    <span className={styles.chevron}>&rsaquo;</span> Request an appointment
                  </Link>
                </li>
                <li>
                  <Link href="/our-locations">
                    <span className={styles.chevron}>&rsaquo;</span> See all locations
                  </Link>
                </li>
                <li>
                  <Link href="/find-a-provider">
                    <span className={styles.chevron}>&rsaquo;</span> Find a provider
                  </Link>
                </li>
                <li>
                  <Link href="/family-medical-care">
                    <span className={styles.chevron}>&rsaquo;</span> Browse medical services
                  </Link>
                </li>
              </ul>

              <p className={styles.mainPhone}>
                <a href="tel:6627418800">(662) 741-8800</a>
              </p>

              <div className={styles.afterHours}>
                <p className={styles.afterHoursHeading}>For After Hours Services</p>
                <p className={styles.afterHoursText}>
                  Call <a href="tel:6627418800" className={styles.afterHoursPhone}>662-741-8800</a>. For emergency, call <a href="tel:911" className={styles.afterHoursPhone}>911</a> or go to your nearest emergency room.
                </p>
                <p className={styles.afterHoursHeading} style={{ marginTop: '8px' }}>Para los Servicios Después de Horario</p>
                <p className={styles.afterHoursText}>
                  Llame al <a href="tel:6627418800" className={styles.afterHoursPhone}>662-741-8800</a>. Para emergencias, llame al <a href="tel:911" className={styles.afterHoursPhone}>911</a> o vaya a su sala de emergencias más cercana.
                </p>
              </div>
            </div>

            {/* Column 2: Patients and Visitors */}
            <div className={styles.col}>
              <h3 className={styles.colTitle}>Patients and Visitors</h3>
              <ul className={styles.linkList}>
                <li><Link href="/patient-registration">Patient Registration</Link></li>
                <li><Link href="/patient-payment">Make a Payment</Link></li>
                <li><Link href="/contact">Contact Us</Link></li>
                <li><a href="https://forms.cloud.microsoft/r/GnvLCWD36H" target="_blank" rel="noopener noreferrer">Patient Satisfaction Survey</a></li>
                <li><Link href="/patient-faqs">Patient FAQs</Link></li>
                <li><Link href="/patient-rights-and-responsibilities">Patient Rights &amp; Responsibilities</Link></li>
                <li><Link href="/food-bank">Food Bank</Link></li>
                <li><Link href="/wic">WIC &amp; Support Services</Link></li>
              </ul>
            </div>

            {/* Column 3: Medical Services */}
            <div className={styles.col}>
              <h3 className={styles.colTitle}>Medical Services</h3>
              <ul className={styles.linkList}>
                <li><Link href="/family-medical-care">Family Medical Care</Link></li>
                <li><Link href="/dental-care">Dental Care</Link></li>
                <li><Link href="/pediatric-care">Pediatric Care</Link></li>
                <li><Link href="/womens-health">Women&apos;s Health</Link></li>
                <li><Link href="/behavioral-health">Behavioral Health</Link></li>
                <li><Link href="/pharmacy">Pharmacy</Link></li>
                <li><Link href="/physical-therapy">Physical Therapy</Link></li>
                <li><Link href="/laboratory-x-rays">Laboratory &amp; X-Rays</Link></li>
              </ul>
            </div>

            {/* Column 4: Employees & Community */}
            <div className={styles.col}>
              <h3 className={styles.colTitle}>Employees &amp; Community</h3>
              <ul className={styles.linkList}>
                <li><Link href="/careers">Join Our Team (Careers)</Link></li>
                <li><Link href="/leadership">Leadership &amp; Board</Link></li>
                <li><Link href="/our-ceo">Our CEO</Link></li>
                <li><Link href="/mission-vision-values">Mission, Vision &amp; Values</Link></li>
                <li><Link href="/our-history">Our History</Link></li>
                <li><Link href="/news">News &amp; Patient Stories</Link></li>
                <li><Link href="/referring_physicians">Referring Physicians</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* FQHC Badges Strip */}
      <div className={styles.badgesSection}>
        <div className="container">
          <h3 className={styles.badgesTitle}>Federally Qualified Health Center</h3>
          <div className={styles.badgesGrid}>
            <img src="/images/badges/national-quality-leader.png" alt="National Quality Leader 2025" className={styles.badgeImage} />
            <img src="/images/badges/high-value-care.png" alt="High-Value Care 2025" className={styles.badgeImage} />
            <img src="/images/badges/advancing-hit.png" alt="Advancing HIT for Quality 2025" className={styles.badgeImage} />
            <img src="/images/badges/2026_ACE_Bronze.png" alt="Access Enhancer Bronze 2026" className={styles.badgeImage} />
            <img src="/images/badges/aha-gold.png" alt="AHA Check Change Control Cholesterol Gold 2023" className={styles.badgeImage} />
            <img src="/images/badges/aha-target-bp-silver-plus-2026.png" alt="American Heart Association Target: BP Silver+ 2026" className={styles.badgeImage} />
            <img src="/images/badges/ftca-badge.png" alt="FTCA Deemed Health Center" className={styles.badgeImage} />
          </div>
        </div>
      </div>

      {/* Bottom Legal & Copyright Bar */}
      <div className={styles.bottomBar}>
        <div className="container">
          <div className={styles.legalLinks}>
            <Link href="/privacy-policy#nondiscrimination">Nondiscrimination Notice</Link>
            <Link href="/privacy-policy">HIPAA Notice of Privacy Practices</Link>
            <Link href="/privacy-policy#website-privacy">Web Privacy Policy</Link>
            <Link href="/patient-rights-and-responsibilities#file-complaint">File a Complaint / Grievance</Link>
            <Link href="/accessibility-statement">Accessibility Statement</Link>
          </div>
          <p className={styles.copyright}>
            Copyright &copy; {new Date().getFullYear()} Delta Health Center, Inc. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

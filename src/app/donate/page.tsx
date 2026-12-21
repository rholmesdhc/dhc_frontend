import React from 'react';
import styles from './Donate.module.css';

export const metadata = {
  title: 'Donate | Delta Health Center',
  description:
    'Give the gift of health. Support Delta Health Center’s Food is Medicine Fund and Patient Assistance Fund serving families across the Mississippi Delta.',
};

export default function DonatePage() {
  const wpBase = (
    process.env.NEXT_PUBLIC_DONATE_WP_BASE_URL ||
    'https://dhcbackend-64ec00b04c-etchcucag6e8fkfa.z03.azurefd.net'
  ).replace(/\/$/, '');

  const foodIsMedicineUrl = `${wpBase}/food-is-medicine/`;
  const patientAssistanceUrl = `${wpBase}/donate-today-to-the-patient-assistance-fund/`;

  return (
    <main className={styles.pageWrapper}>
      <div className="container">
        <section className={styles.hero}>
          <p className={styles.heroEyebrow}>Serving the Mississippi Delta since 1965</p>
          <h1 className={styles.heroTitle}>Give the Gift of Health</h1>
          <p className={styles.heroSubtitle}>
            As the nation&rsquo;s first rural community health center, Delta Health Center has cared
            for families in the Mississippi Delta for more than 60 years. Choose a fund below and
            help us continue that work.
          </p>
        </section>

        <h2 className={styles.sectionHeading}>Choose where your gift goes</h2>

        <div className={styles.fundsGrid}>
          <article className={styles.fundCard}>
            <a
              href={foodIsMedicineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.cardImageLink}
            >
              <img
                src="/images/donate/food-is-medicine-card.jpg"
                alt="Delta GREENS Food is Medicine Project"
                className={styles.cardImage}
              />
            </a>
            <div className={styles.cardBody}>
              <p className={styles.cardTag}>Delta GREENS &middot; New</p>
              <h3 className={styles.cardTitleGreen}>Food is Medicine Fund</h3>
              <p className={styles.cardDesc}>
                Bring fresh, healthy food and nutrition support to patients and families across the
                Mississippi Delta. <strong>$25 will pay for a week of fresh produce.</strong>
              </p>
              <a
                href={foodIsMedicineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnGreen}
              >
                Give to Food is Medicine
              </a>
            </div>
          </article>

          <article className={styles.fundCard}>
            <a
              href={patientAssistanceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.cardImageLink}
            >
              <img
                src="/images/donate/patient-assistance-card.jpg"
                alt="A Delta Health Center provider talking with a patient"
                className={styles.cardImage}
              />
            </a>
            <div className={styles.cardBody}>
              <p className={styles.cardTag}>Ongoing need</p>
              <h3 className={styles.cardTitleNavy}>Patient Assistance Fund</h3>
              <p className={styles.cardDesc}>
                Help patients facing financial hardship get the medical care, medications, and
                services they need, close to home.
              </p>
              <a
                href={patientAssistanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnNavy}
              >
                Give to Patient Assistance
              </a>
            </div>
          </article>
        </div>

        <section className={styles.checkBox}>
          <h3 className={styles.checkTitle}>Prefer to give by check?</h3>
          <p className={styles.checkText}>
            Make your check payable to <strong>Delta Health Center Inc</strong>, write the fund name
            on the memo line, and mail it to:
            <br />
            Attn: Robin Boyles, Delta Health Center, Inc.
            <br />
            702 Martin Luther King Road, Mound Bayou, MS 38762
          </p>
          <p className={styles.taxNote}>
            Delta Health Center, Inc. is a nonprofit organization. Donations are tax-deductible to
            the extent allowed by law.
          </p>
        </section>
      </div>
    </main>
  );
}

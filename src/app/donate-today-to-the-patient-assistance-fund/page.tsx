import React from 'react';
import Link from 'next/link';
import styles from '../donate/FundPage.module.css';

export const metadata = {
  title: 'Donate Today to the Patient Assistance Fund | Delta Health Center',
  description:
    'Help Delta Health Center patients facing financial hardship receive essential medical care, medications, and support services close to home.',
};

export default function PatientAssistanceFundPage() {
  const wpBase = (
    process.env.NEXT_PUBLIC_DONATE_WP_BASE_URL ||
    'https://dhcbackend-64ec00b04c-etchcucag6e8fkfa.z03.azurefd.net'
  ).replace(/\/$/, '');

  const giveFormUrl = `${wpBase}/donations/donate-today-to-the-patient-assistance-fund-2/`;

  return (
    <main className={styles.pageWrapper}>
      <div className="container">
        <Link href="/donate" className={styles.backLink}>
          &larr; Back to All Donation Funds
        </Link>

        <section className={styles.heroNavy}>
          <div>
            <p className={styles.heroEyebrow}>Ongoing Need &middot; Patient Support</p>
            <h1 className={styles.heroTitle}>Donate Today to the Patient Assistance Fund</h1>
            <p className={styles.heroSubtitle}>
              Help patients facing financial hardship get the medical care, life-saving medications,
              and essential health services they need—right here in the Mississippi Delta.
            </p>
            <a href={giveFormUrl} className={styles.ctaBtnGold}>
              Donate to Patient Assistance
            </a>
          </div>
          <div>
            <img
              src="/images/donate/patient-assistance-card.jpg"
              alt="A Delta Health Center provider talking with a patient"
              className={styles.heroImage}
            />
          </div>
        </section>

        <section className={styles.storySection}>
          <h2 className={styles.sectionHeadingNavy}>Caring for our neighbors without barriers</h2>
          <p className={styles.paragraph}>
            Since 1965, Delta Health Center has served as a lifeline for families across the
            Mississippi Delta—providing quality primary care, dental, pediatric, behavioral health,
            and pharmacy services regardless of a patient&rsquo;s ability to pay.
          </p>
          <p className={styles.paragraph}>
            Your tax-deductible gift to the Patient Assistance Fund directly supports uninsured and
            underinsured neighbors who face unexpected medical expenses, prescription costs, or
            barriers to accessing care.
          </p>
        </section>

        <h2 className={styles.sectionHeadingNavy} style={{ textAlign: 'center' }}>
          How your gift helps
        </h2>

        <div className={styles.impactGrid}>
          <article className={styles.impactCard}>
            <h3 className={styles.impactTitleNavy}>Essential Medications</h3>
            <p className={styles.impactText}>
              Helps patients afford critical prescriptions for chronic conditions such as diabetes,
              hypertension, and heart disease through our{' '}
              <Link href="/pharmacy" className={styles.inlineLink}>
                on-site pharmacy
              </Link>
              .
            </p>
          </article>

          <article className={styles.impactCard}>
            <h3 className={styles.impactTitleNavy}>Preventive &amp; Acute Care</h3>
            <p className={styles.impactText}>
              Offsets out-of-pocket medical visit, lab, and diagnostic costs so families never have
              to delay necessary care due to financial hardship.
            </p>
          </article>

          <article className={styles.impactCard}>
            <h3 className={styles.impactTitleNavy}>Community Support</h3>
            <p className={styles.impactText}>
              Strengthens wrap-around{' '}
              <Link href="/social-services" className={styles.inlineLink}>
                social services
              </Link>{' '}
              and patient navigation across our clinic locations in the Mississippi Delta.
            </p>
          </article>
        </div>

        <section className={styles.donateBannerNavy}>
          <h2 className={styles.donateBannerTitle}>Support a Delta Family Today</h2>
          <p className={styles.donateBannerSub}>
            Every contribution makes an immediate impact for patients in need. Complete your secure
            online donation through our GiveWP portal below.
          </p>
          <a href={giveFormUrl} className={styles.ctaBtnNavy}>
            Give to Patient Assistance
          </a>
        </section>

        <section className={styles.checkBox}>
          <h3 className={styles.checkTitle}>Prefer to give by check?</h3>
          <p className={styles.checkText}>
            Make your check payable to <strong>Delta Health Center Inc</strong>, write{' '}
            <strong>Patient Assistance Fund</strong> on the memo line, and mail it to:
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

import React from 'react';
import Link from 'next/link';
import styles from '../donate/FundPage.module.css';

export const metadata = {
  title: 'Food is Medicine Fund | Delta Health Center',
  description:
    'Support Delta GREENS, Delta Health Center’s Food is Medicine Project, bringing fresh, healthy food and nutrition support to families across the Mississippi Delta.',
};

export default function FoodIsMedicinePage() {
  const wpBase = (
    process.env.NEXT_PUBLIC_DONATE_WP_BASE_URL ||
    'https://dhcbackend-64ec00b04c-etchcucag6e8fkfa.z03.azurefd.net'
  ).replace(/\/$/, '');

  const giveFormUrl = `${wpBase}/donations/food-is-medicine-fund-2/`;

  return (
    <main className={styles.pageWrapper}>
      <div className="container">
        <Link href="/donate" className={styles.backLink}>
          &larr; Back to All Donation Funds
        </Link>

        <section className={styles.heroGreen}>
          <div>
            <p className={styles.heroEyebrow}>Delta GREENS &middot; Food is Medicine Project</p>
            <h1 className={styles.heroTitle}>Plant a Seed for What Comes Next</h1>
            <p className={styles.heroSubtitle}>
              At Delta Health Center, we believe true healing begins with what is on our plates.
              Your gift to the Food is Medicine Fund helps bring fresh, healthy food and nutrition
              support to patients and families across the Mississippi Delta.
            </p>
            <a href={giveFormUrl} className={styles.ctaBtnGold}>
              Donate to Food is Medicine
            </a>
          </div>
          <div>
            <img
              src="/images/donate/food-is-medicine-card.jpg"
              alt="Delta GREENS Food is Medicine Project"
              className={styles.heroImage}
            />
          </div>
        </section>

        <section className={styles.storySection}>
          <h2 className={styles.sectionHeadingGreen}>Food has always been medicine here</h2>
          <p className={styles.paragraph}>
            In 1965, Delta Health Center opened its doors in Mound Bayou, Mississippi, as the first
            rural community health center in the United States. From the very beginning, our
            founders understood that good health does not start in the exam room. It starts at home,
            with clean water, safe housing, and food on the table.
          </p>
          <p className={styles.paragraph}>
            Under the leadership of Dr. Andrew B. James and Dr. L.C. Dorsey, Delta Health Center
            established a cooperative farm to provide food and economic stability to local
            communities. Delta GREENS, our Food is Medicine Project, carries that legacy forward for
            a new generation of Delta families.
          </p>
        </section>

        <h2 className={styles.sectionHeadingGreen} style={{ textAlign: 'center' }}>
          Where your gift grows
        </h2>

        <div className={styles.impactGrid}>
          <article className={styles.impactCard}>
            <h3 className={styles.impactTitleGreen}>Fresh, healthy food</h3>
            <p className={styles.impactText}>
              Helping patients and families put nutritious, fresh food on the table with locally
              grown produce from our community garden and local farmers.{' '}
              <strong>$25 will pay for a week of fresh produce.</strong>
            </p>
          </article>

          <article className={styles.impactCard}>
            <h3 className={styles.impactTitleGreen}>Nutrition education</h3>
            <p className={styles.impactText}>
              Supporting our dietitian,{' '}
              <Link href="/nutritional-counseling" className={styles.inlineLink}>
                nutritional counseling
              </Link>
              , diabetes self-management workshops, and healthy cooking demonstrations in our First
              Kitchen.
            </p>
          </article>

          <article className={styles.impactCard}>
            <h3 className={styles.impactTitleGreen}>A healthier Delta</h3>
            <p className={styles.impactText}>
              Providing non-perishable food items in our Blessing Boxes, located at each of our
              service sites, to address food insecurity and help prevent diet-related illness like
              diabetes and high blood pressure.
            </p>
          </article>
        </div>

        <section className={styles.donateBannerGreen}>
          <h2 className={styles.donateBannerTitle}>
            Grow Food Is Medicine at Delta Health Center
          </h2>
          <p className={styles.donateBannerSub}>
            Every gift, large or small, helps plant the seeds of a healthier Delta. Complete your
            secure online donation through our GiveWP portal below.
          </p>
          <a href={giveFormUrl} className={styles.ctaBtnGreen}>
            Give to Food is Medicine
          </a>
        </section>

        <section className={styles.checkBox}>
          <h3 className={styles.checkTitle}>Prefer to give by check?</h3>
          <p className={styles.checkText}>
            Make your check payable to <strong>Delta Health Center Inc</strong>, write{' '}
            <strong>Food is Medicine Fund</strong> on the memo line, and mail it to:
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

"use client";

import React, { Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import styles from './Providers.module.css';

import { providersData, specialties, getProviderLocation } from '../../data/providers';

function FindAProviderContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const specialtyParam = searchParams.get('specialty');
  const activeFilter =
    specialtyParam && specialties.includes(specialtyParam) ? specialtyParam : 'All';

  const handleFilterClick = (spec: string) => {
    if (spec === 'All') {
      router.replace('/find-a-provider', { scroll: false });
    } else {
      router.replace(`/find-a-provider?specialty=${encodeURIComponent(spec)}`, { scroll: false });
    }
  };

  const filteredProviders = activeFilter === 'All'
    ? providersData
    : providersData.filter(p => p.specialty.includes(activeFilter));

  return (
    <main className={styles.pageWrapper}>
      {/* Hero Header */}
      <div className="container">
        <section className={styles.hero}>
          <img src="/images/provider_hero.png" alt="Find a Provider Hero" className={styles.heroBg} />
          <div className={styles.heroOverlay}></div>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>Find a Provider</h1>
            <p className={styles.heroSubtitle}>Providing our local communities with a variety of experienced medical professionals</p>
          </div>
        </section>
      </div>

      {/* Filter Row */}
      <section className={styles.filterSection}>
        <div className="container">
          <div className={styles.filterBar} role="group" aria-label="Filter providers by specialty">
            {specialties.map(spec => (
              <button
                key={spec}
                type="button"
                aria-pressed={activeFilter === spec}
                className={`${styles.filterBtn} ${activeFilter === spec ? styles.active : ''}`}
                onClick={() => handleFilterClick(spec)}
              >
                {spec}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Provider Grid */}
      <section className={styles.gridSection}>
        <div className="container">
          <div className={styles.grid}>
            {filteredProviders.map(provider => {
              let credential = '';
              if (provider.title.includes('|')) {
                credential = provider.title.split('|')[0].trim();
              } else if (provider.name.includes('Marketta Blue')) {
                credential = 'MD';
              } else if (provider.name.includes('Alyssa Simmons')) {
                credential = 'FNP';
              } else {
                const credentialPatterns = ['FNP', 'NP', 'PMHNP', 'DNP', 'DPT', 'UDN-C', 'MD', 'PhD', 'PharmD', 'PA', 'R.Ph.'];
                if (credentialPatterns.some(pat => provider.title.includes(pat))) {
                  credential = provider.title;
                }
              }

              return (
                <div key={provider.id} className={styles.card}>
                  <Link href={`/find-a-provider/${provider.id}`} className={styles.cardLink}>
                    <div className={styles.imageWrapper}>
                      <img src={provider.image} alt={provider.name} className={styles.providerImg} />
                    </div>
                    <h3 className={styles.providerName}>
                      {provider.name.replace(/^Dr\.\s+/, '')}{credential ? `, ${credential}` : ''}
                    </h3>
                  </Link>
                  <p className={styles.providerTitle}>
                    <strong style={{ color: '#6ea454' }}>Specialty:</strong> {provider.specialty}
                  </p>
                  {(() => {
                    const loc = getProviderLocation(provider.id);
                    return loc ? (
                      <p className={styles.providerTitle} style={{ marginTop: '4px' }}>
                        <strong style={{ color: '#007791' }}>Location:</strong>{' '}
                        <Link href={`/our-locations#${loc.anchor}`} style={{ color: '#007791', textDecoration: 'underline' }}>
                          {loc.name}
                        </Link>
                      </p>
                    ) : null;
                  })()}

                  <div className={styles.cardButtons}>
                    <Link href={`/find-a-provider/${provider.id}`} className={styles.btnViewProfile}>
                      View Profile
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
          {filteredProviders.length === 0 && (
            <p className={styles.noResults}>No providers found for this specialty.</p>
          )}
        </div>
      </section>
    </main>
  );
}

export default function FindAProvider() {
  return (
    <Suspense fallback={<main className={styles.pageWrapper} />}>
      <FindAProviderContent />
    </Suspense>
  );
}

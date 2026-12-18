import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import styles from './ProviderDetail.module.css';

import { providersData, getProviderLocation } from '../../../data/providers';

export default async function ProviderDetail({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const provider = providersData.find(p => p.id.toString() === resolvedParams.id) || providersData[0];
  if (!provider) {
    notFound();
  }

  const displayName = provider.name.replace(/^Dr\.\s+/, '');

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
    <main className={styles.pageWrapper}>
      {/* Top Gray Banner */}
      <div className={styles.topBanner}>
        <div className="container">
          <div className={styles.layoutGrid}>
            <div className={styles.headerContent}>
              <Link href="/find-a-provider" className={styles.backLink}>
                &larr; Find a Provider
              </Link>
              <h1 className={styles.providerName}>
                {displayName}{credential ? `, ${credential}` : ''}
              </h1>
              <p className={styles.providerSubtitle}>
                <strong style={{ color: '#6ea454' }}>Specialty:</strong> {provider.specialty}
              </p>
              {(() => {
                const loc = getProviderLocation(provider.id);
                return loc ? (
                  <p className={styles.providerSubtitle} style={{ marginTop: '6px' }}>
                    <strong style={{ color: '#007791' }}>Location:</strong>{' '}
                    <Link href={`/our-locations#${loc.anchor}`} style={{ color: '#007791', textDecoration: 'underline' }}>
                      {loc.name}
                    </Link>
                  </p>
                ) : null;
              })()}
            </div>
          </div>
        </div>
      </div>

      {/* Main Body */}
      <div className={styles.bodySection}>
        <div className="container">
          <div className={styles.bodyGrid}>
            <div className={styles.mainContent}>
              <h2 className={styles.sectionTitle}>Getting to know {displayName}</h2>
              
              <div className={styles.quickFacts}>
                {(() => {
                  const loc = getProviderLocation(provider.id);
                  return loc ? (
                    <span>
                      Location:{' '}
                      <Link href={`/our-locations#${loc.anchor}`} style={{ color: '#007791', textDecoration: 'underline' }}>
                        {loc.name}
                      </Link>
                    </span>
                  ) : null;
                })()}
                <span>Spoken Languages: {provider.languages || 'TBA'}</span>
              </div>

              <div className={styles.bio}>
                {Array.isArray(provider.bio) ? (
                  provider.bio.map((paragraph, idx) => (
                    <p key={idx} style={{ marginBottom: '16px' }}>{paragraph}</p>
                  ))
                ) : (
                  <p>{provider.bio || 'Bio coming soon!'}</p>
                )}
              </div>



              <div className={styles.detailBlock}>
                <h4>Education</h4>
                <ul className={styles.detailList}>
                  {provider.education?.map((item, i) => <li key={i}>{item}</li>) || <li>TBA</li>}
                </ul>
              </div>

              <div className={styles.detailBlock}>
                <h4>Professional Associations</h4>
                <ul className={styles.detailList}>
                  {provider.associations?.map((item, i) => <li key={i}>{item}</li>) || <li>TBA</li>}
                </ul>
              </div>
            </div>

            {/* Photo Column - floats right to overlap the banner */}
            <div className={styles.photoColumn}>
              <div className={styles.photoWrapper}>
                <img src={provider.image} alt={provider.name} className={styles.providerPhoto} />
                
                <div className={styles.buttonStack}>
                  <Link href="/find-a-provider" className={styles.btnFindProvider}>
                    Find a Provider
                  </Link>
                  <Link href="/our-locations" className={styles.btnLocations}>
                    Our Locations
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

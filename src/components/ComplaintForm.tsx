"use client";

import React, { useState } from 'react';
import styles from './ComplaintForm.module.css';

const CLINIC_LOCATIONS = [
  'Mound Bayou – Dr. H. Jack Geiger Medical Center',
  'Mound Bayou – Dr. Warren Inge Dental Center',
  'Cleveland – Searcy Medical Clinic',
  'Rosedale',
  'Greenville South – Dr. Robert Smith Medical Center',
  'Greenville Central Medical Center',
  'Indianola',
  'Hollandale',
  'Leland – Barbara Brooks Center',
  'Moorhead Medical Center',
  'Rolling Fork',
  'Itta Bena',
  'Medical Mobile Unit',
  'Dental Mobile Unit',
];

export default function ComplaintForm() {
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [incidentDate, setIncidentDate] = useState('');
  const [location, setLocation] = useState('');
  const [details, setDetails] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('/api/complaint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          isAnonymous,
          name: isAnonymous ? '' : name,
          phone: isAnonymous ? '' : phone,
          email: isAnonymous ? '' : email,
          incidentDate,
          location,
          details,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit complaint.');
      }

      setStatus('success');
      setName('');
      setPhone('');
      setEmail('');
      setIncidentDate('');
      setLocation('');
      setDetails('');
    } catch (err: unknown) {
      setStatus('error');
      setErrorMessage(err instanceof Error ? err.message : 'Something went wrong. Please try again or call (662) 741-8800.');
    }
  };

  return (
    <div className={styles.wrapper} id="file-complaint">
      <div className={styles.headerRow}>
        <div>
          <h2 className={styles.heading}>File a Patient Grievance or Compliance Complaint</h2>
          <p className={styles.intro}>
            If you have a concern regarding your care, privacy rights, or nondiscrimination protections, you may submit a report online below—including anonymously—or download the printable Patient Grievance Form. You will not be penalized or retaliated against for filing a complaint.
          </p>
        </div>
        <a
          href="/documents/DHC-Patient-Grievance-Form.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.pdfBtn}
        >
          Download Patient Grievance Form (PDF)
        </a>
      </div>

      <div className={styles.officerBox}>
        <strong>Chief Compliance Officer:</strong> Dr. Marketta Blue, Chief Medical Officer &amp; Chief Compliance Officer &nbsp;|&nbsp;
        Delta Health Center, Inc., 702 Martin Luther King Road, Mound Bayou, MS 38762 &nbsp;|&nbsp;
        Phone: <a href="tel:6627418800">(662) 741-8800</a>
      </div>

      {status === 'success' ? (
        <div className={styles.successBox} role="status">
          <h3>Thank you. Your report has been submitted.</h3>
          <p>
            Your submission has been routed to Delta Health Center Compliance for review.
            {!isAnonymous && ' If you provided contact information, a member of our team will follow up with you.'}
          </p>
          <button type="button" className={styles.resetBtn} onClick={() => setStatus('idle')}>
            Submit Another Report
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className={styles.form}>
          <label className={styles.anonToggle}>
            <input
              type="checkbox"
              checked={isAnonymous}
              onChange={(e) => setIsAnonymous(e.target.checked)}
            />
            <span>
              <strong>Submit Anonymously</strong> — Do not include my name, phone number, or email address.
            </span>
          </label>

          {!isAnonymous && (
            <div className={styles.gridThree}>
              <div className={styles.field}>
                <label htmlFor="complaint-name">Your Name</label>
                <input
                  id="complaint-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name (optional)"
                />
              </div>
              <div className={styles.field}>
                <label htmlFor="complaint-phone">Phone Number</label>
                <input
                  id="complaint-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(662) 555-0100"
                />
              </div>
              <div className={styles.field}>
                <label htmlFor="complaint-email">Email Address</label>
                <input
                  id="complaint-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </div>
            </div>
          )}

          <div className={styles.gridTwo}>
            <div className={styles.field}>
              <label htmlFor="complaint-date">Date of Incident (optional)</label>
              <input
                id="complaint-date"
                type="date"
                value={incidentDate}
                onChange={(e) => setIncidentDate(e.target.value)}
              />
            </div>
            <div className={styles.field}>
              <label htmlFor="complaint-location">Clinic Location (optional)</label>
              <select
                id="complaint-location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              >
                <option value="">-None-</option>
                {CLINIC_LOCATIONS.map((clinic) => (
                  <option key={clinic} value={clinic}>
                    {clinic}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="complaint-details">What happened in detail? <span aria-hidden="true">*</span></label>
            <textarea
              id="complaint-details"
              rows={5}
              required
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Please describe your concern or grievance in as much detail as possible..."
            />
          </div>

          {status === 'error' && (
            <p className={styles.errorText} role="alert">{errorMessage}</p>
          )}

          <button type="submit" className={styles.submitBtn} disabled={status === 'submitting'}>
            {status === 'submitting' ? 'Submitting...' : isAnonymous ? 'Submit Anonymously' : 'Submit Complaint / Grievance'}
          </button>
        </form>
      )}
    </div>
  );
}

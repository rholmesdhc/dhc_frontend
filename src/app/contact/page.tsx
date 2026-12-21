"use client";

import React, { useState } from 'react';
import styles from './Contact.module.css';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong. Please try again.');
      }

      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' });
    } catch (err: any) {
      setError(err.message || 'Failed to send message. Please check your connection.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Contact Us</h1>
      <p className={styles.subtitle}>
        Have a question or need to reach our administrative office? Fill out the form below, and we will get back to you shortly. For appointments, please call us directly at (662) 741-8800.
      </p>

      {submitted ? (
        <div className={styles.successMessage}>
          <p style={{ margin: '0 0 12px' }}>
            Thank you! Your message has been sent successfully. One of our team members will respond to you shortly.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className={styles.submitBtn}
            style={{ width: 'auto', padding: '10px 20px', fontSize: '0.95rem' }}
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form className={styles.formCard} onSubmit={handleSubmit}>
          {error && (
            <div style={{ color: '#d9534f', backgroundColor: '#fdf7f7', border: '1px solid #d9534f', padding: '12px', borderRadius: '4px', marginBottom: '20px' }}>
              {error}
            </div>
          )}
          <div className={styles.formGroup}>
            <label htmlFor="name" className={styles.label}>Full Name *</label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              value={formData.name} 
              onChange={handleChange} 
              className={styles.input} 
              required 
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="email" className={styles.label}>Email Address *</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              value={formData.email} 
              onChange={handleChange} 
              className={styles.input} 
              required 
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="phone" className={styles.label}>Phone Number</label>
            <input 
              type="tel" 
              id="phone" 
              name="phone" 
              value={formData.phone} 
              onChange={handleChange} 
              className={styles.input} 
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="subject" className={styles.label}>Reason for Inquiry</label>
            <select 
              id="subject" 
              name="subject" 
              value={formData.subject} 
              onChange={handleChange} 
              className={styles.select}
            >
              <option value="General Inquiry">General Inquiry</option>
              <option value="Billing Question">Billing Question</option>
              <option value="Feedback or Suggestion">Feedback or Suggestion</option>
              <option value="Media Request">Media Request</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="message" className={styles.label}>Your Message *</label>
            <textarea 
              id="message" 
              name="message" 
              value={formData.message} 
              onChange={handleChange} 
              className={styles.textarea} 
              required 
            />
          </div>

          <p style={{ fontSize: '0.85rem', color: '#5a6a85', marginBottom: '18px', lineHeight: 1.4 }}>
            Please do not include sensitive personal medical information (such as diagnoses, Social Security numbers, or medical record numbers) in this form. For medical emergencies, call 911.
          </p>

          <button type="submit" className={styles.submitBtn} disabled={submitting}>
            {submitting ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      )}
    </main>
  );
}

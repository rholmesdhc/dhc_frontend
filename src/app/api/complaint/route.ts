import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { isAnonymous, name, phone, email, incidentDate, location, details } = body;

    if (!details || typeof details !== 'string' || !details.trim()) {
      return NextResponse.json(
        { error: 'Please provide details about your concern or grievance.' },
        { status: 400 }
      );
    }

    const host = process.env.M365_SMTP_HOST || 'smtp.office365.com';
    const port = process.env.M365_SMTP_PORT ? parseInt(process.env.M365_SMTP_PORT) : 25;
    const user = process.env.M365_SMTP_USER;
    const pass = process.env.M365_SMTP_PASS;
    const to =
      process.env.COMPLIANCE_EMAIL_RECIPIENT ||
      process.env.CONTACT_EMAIL_RECIPIENT ||
      'website-submissions@deltahealthcenter.org';

    let resolvedHost = host;
    try {
      const dns = require('dns').promises;
      const addresses = await dns.resolve4(host);
      if (addresses && addresses.length > 0) {
        resolvedHost = addresses[0];
      }
    } catch {
      // Fallback to raw host
    }

    const transportConfig: any = {
      host: resolvedHost,
      port,
      secure: false,
      tls: {
        ciphers: 'SSLv3',
        rejectUnauthorized: false,
        servername: host,
      },
    };

    if (user && pass && port !== 25) {
      transportConfig.auth = { user, pass };
    }

    const transporter = nodemailer.createTransport(transportConfig);

    const safe = (v: string) =>
      String(v || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

    const mailOptions: any = {
      from: `"DHC Compliance & Grievance Portal" <${user || 'no-reply@deltahealthcenter.org'}>`,
      to,
      subject: isAnonymous
        ? 'Anonymous Compliance Complaint / Patient Grievance Submission'
        : `Patient Grievance / Compliance Report from ${name || 'Patient'}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
          <div style="background-color: #003087; color: #ffffff; padding: 18px 24px;">
            <h2 style="margin: 0;">${isAnonymous ? 'Anonymous Compliance / Grievance Report' : 'Patient Grievance / Compliance Report'}</h2>
          </div>
          <div style="padding: 20px 24px; color: #1a2a50;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 6px 0; font-weight: bold; width: 170px;">Submission Type:</td><td>${isAnonymous ? 'Anonymous' : 'Identified'}</td></tr>
              ${
                !isAnonymous
                  ? `
                <tr><td style="padding: 6px 0; font-weight: bold;">Name:</td><td>${safe(name) || 'Not provided'}</td></tr>
                <tr><td style="padding: 6px 0; font-weight: bold;">Phone:</td><td>${safe(phone) || 'Not provided'}</td></tr>
                <tr><td style="padding: 6px 0; font-weight: bold;">Email:</td><td>${safe(email) || 'Not provided'}</td></tr>
              `
                  : ''
              }
              <tr><td style="padding: 6px 0; font-weight: bold;">Date of Incident:</td><td>${safe(incidentDate) || 'Not provided'}</td></tr>
              <tr><td style="padding: 6px 0; font-weight: bold;">Clinic Location:</td><td>${safe(location) || 'Not provided'}</td></tr>
            </table>
            <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
            <p style="font-weight: bold; margin-bottom: 6px;">Details:</p>
            <p style="white-space: pre-wrap; margin: 0; line-height: 1.55;">${safe(details)}</p>
          </div>
        </div>
      `,
    };

    if (!isAnonymous && email) {
      mailOptions.replyTo = email;
    }

    await transporter.sendMail(mailOptions);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Complaint submission error:', error);
    return NextResponse.json(
      { error: 'Unable to submit right now. Please call (662) 741-8800 for assistance.' },
      { status: 500 }
    );
  }
}

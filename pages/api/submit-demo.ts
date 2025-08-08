// pages/api/submit-demo.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import nodemailer from 'nodemailer';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { name, email, country, notes, message, source } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: 'Missing required fields: name or email' });
  }

  // Default subject and body
  let subject: string;
  let body: string;
  console.log(source)
  if (source === 'contact') {
    subject = `New Contact Request from ${name}`;
    body = `
      Contact Us Form Submission
      
      Name: ${name}
      Email: ${email}
      Country: ${country}
      Notes: ${notes || 'N/A'}
    `;
  } else {
    if (!country) {
      return res.status(400).json({ message: 'Country is required for demo request' });
    }
    console.log(source)

    subject = `New Demo Request from ${name}`;
    body = `
      Demo Booking Form Submission
      
      Name: ${name}
      Email: ${email}
      Country: ${country}
      Notes: ${notes || 'N/A'}
    `;
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject,
      text: body,
    });

    return res.status(200).json({ message: 'Email sent successfully' });
  } catch (error: any) {
    console.error('Error sending email:', error);
    return res.status(500).json({ message: 'Internal server error', error: error.message });
  }
}

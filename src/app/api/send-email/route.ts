import nodemailer from 'nodemailer';
import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    const expectedSecret = (process.env.EMAIL_API_SECRET || '').trim();
    const providedSecret = (req.headers.get('x-api-secret') || '').trim();

    if (!expectedSecret || providedSecret !== expectedSecret) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { to, subject, text, html } = await req.json();

    if (!to || !subject) {
      return NextResponse.json(
        { success: false, message: 'Missing required fields: to, subject' },
        { status: 400 }
      );
    }

    const smtpUser = (
      process.env.SMTP_EMAIL ||
      process.env.SMTP_USER ||
      'nalmarafashion@gmail.com'
    ).trim();
    const smtpPass = (
      process.env.SMTP_PASSWORD ||
      process.env.SMTP_PASS ||
      ''
    ).replace(/\s+/g, '');

    if (!smtpUser || !smtpPass) {
      return NextResponse.json(
        { success: false, message: 'SMTP_EMAIL / SMTP_PASSWORD not configured on Vercel' },
        { status: 500 }
      );
    }

    const smtpHost = (process.env.SMTP_HOST || 'smtp.gmail.com').trim();
    const smtpPort = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT, 10) : 587;

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const fromName = (process.env.FROM_NAME || 'NALMARA FASHION').trim();
    const fromEmail = (process.env.EMAIL_FROM || smtpUser).trim();

    const info = await transporter.sendMail({
      from: `"${fromName}" <${fromEmail}>`,
      to,
      subject,
      text,
      html,
    });

    return NextResponse.json({
      success: true,
      message: 'Email sent successfully',
      messageId: info.messageId,
    });
  } catch (error: any) {
    console.error('[Vercel Email Relay Error]:', error);
    return NextResponse.json(
      { success: false, message: error?.message || 'Failed to send email' },
      { status: 500 }
    );
  }
}

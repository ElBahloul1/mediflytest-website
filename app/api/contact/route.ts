import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Sends the contact form to a Hostinger mailbox over SMTP.
// Required environment variables (set in .env.local for dev,
// and in your hosting provider's environment variables panel for prod):
//   SMTP_HOST      smtp.hostinger.com
//   SMTP_PORT      465
//   SMTP_USER      president@mediflyexpert.com
//   SMTP_PASSWORD  the mailbox password (NOT your hPanel password)
//   CONTACT_TO     president@mediflyexpert.com  (where leads land)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email, company, message } = body ?? {};

    if (!name || !phone || !email || !message) {
      return NextResponse.json(
        { ok: false, error: "missing_fields" },
        { status: 400 }
      );
    }

    const {
      SMTP_HOST,
      SMTP_PORT,
      SMTP_USER,
      SMTP_PASSWORD,
      CONTACT_TO,
    } = process.env;

    if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASSWORD) {
      console.error("Missing SMTP environment variables.");
      return NextResponse.json(
        { ok: false, error: "server_not_configured" },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: Number(SMTP_PORT) === 465, // true for port 465, false for 587
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: `"Site Medi Fly" <${SMTP_USER}>`, // must be the authenticated mailbox
      to: CONTACT_TO || SMTP_USER,
      replyTo: email, // lets you hit "Reply" and answer the visitor directly
      subject: `Nouvelle demande de devis — ${name}`,
      text: [
        `Nom: ${name}`,
        `Téléphone: ${phone}`,
        `Email: ${email}`,
        company ? `Entreprise: ${company}` : null,
        "",
        "Message:",
        message,
      ]
        .filter(Boolean)
        .join("\n"),
      html: `
        <div style="font-family: sans-serif; line-height: 1.6; color:#0E201D;">
          <h2 style="color:#0E6E6A;">Nouvelle demande de devis — Medi Fly</h2>
          <p><strong>Nom :</strong> ${escapeHtml(name)}</p>
          <p><strong>Téléphone :</strong> ${escapeHtml(phone)}</p>
          <p><strong>Email :</strong> ${escapeHtml(email)}</p>
          ${company ? `<p><strong>Entreprise :</strong> ${escapeHtml(company)}</p>` : ""}
          <p><strong>Message :</strong></p>
          <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
        </div>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { ok: false, error: "send_failed" },
      { status: 500 }
    );
  }
}

// Minimal HTML-escaping so form input can't break the email markup.
function escapeHtml(value: string) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const TO_EMAIL = "marketing@gembaconcepts.com";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fullName, email, phone, location, companyName, jobTitle, companySize, message } = body;

    // Validate required fields
    if (!fullName || typeof fullName !== "string" || fullName.trim().length < 2) {
      return NextResponse.json({ error: "Full name is required" }, { status: 400 });
    }
    if (!email || typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "A valid email is required" }, { status: 400 });
    }

    // Build email body
    const htmlBody = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #1B4332, #2D6A4F); padding: 32px; border-radius: 12px 12px 0 0;">
          <h1 style="color: #fff; margin: 0; font-size: 22px;">New Consultation Request</h1>
          <p style="color: rgba(255,255,255,0.7); margin: 8px 0 0; font-size: 14px;">via gembaconnect.in contact form</p>
        </div>
        <div style="background: #f9fafb; padding: 32px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 12px 12px;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; color: #6b7280; font-size: 13px; width: 140px; vertical-align: top;">Full Name</td>
              <td style="padding: 8px 0; color: #111827; font-size: 14px; font-weight: 600;">${escapeHtml(fullName)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #6b7280; font-size: 13px; vertical-align: top;">Email</td>
              <td style="padding: 8px 0; color: #111827; font-size: 14px;"><a href="mailto:${escapeHtml(email)}" style="color: #0E7FB8;">${escapeHtml(email)}</a></td>
            </tr>
            ${phone ? `<tr><td style="padding: 8px 0; color: #6b7280; font-size: 13px; vertical-align: top;">Phone</td><td style="padding: 8px 0; color: #111827; font-size: 14px;">${escapeHtml(phone)}</td></tr>` : ""}
            ${location ? `<tr><td style="padding: 8px 0; color: #6b7280; font-size: 13px; vertical-align: top;">Location</td><td style="padding: 8px 0; color: #111827; font-size: 14px;">${escapeHtml(location)}</td></tr>` : ""}
            ${companyName ? `<tr><td style="padding: 8px 0; color: #6b7280; font-size: 13px; vertical-align: top;">Company</td><td style="padding: 8px 0; color: #111827; font-size: 14px;">${escapeHtml(companyName)}</td></tr>` : ""}
            ${jobTitle ? `<tr><td style="padding: 8px 0; color: #6b7280; font-size: 13px; vertical-align: top;">Job Title</td><td style="padding: 8px 0; color: #111827; font-size: 14px;">${escapeHtml(jobTitle)}</td></tr>` : ""}
            ${companySize ? `<tr><td style="padding: 8px 0; color: #6b7280; font-size: 13px; vertical-align: top;">Company Size</td><td style="padding: 8px 0; color: #111827; font-size: 14px;">${escapeHtml(companySize)}</td></tr>` : ""}
          </table>
          ${message ? `
            <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
              <p style="color: #6b7280; font-size: 13px; margin: 0 0 8px;">Message</p>
              <p style="color: #111827; font-size: 14px; line-height: 1.6; margin: 0; white-space: pre-wrap;">${escapeHtml(message)}</p>
            </div>
          ` : ""}
        </div>
      </div>
    `;

    const { error } = await resend.emails.send({
      from: "Gemba Connect <onboarding@resend.dev>",
      to: [TO_EMAIL],
      replyTo: email,
      subject: `New consultation request from ${fullName}${companyName ? ` — ${companyName}` : ""}`,
      html: htmlBody,
    });

    if (error) {
      console.error("[Contact] Resend error:", error);
      return NextResponse.json({ error: "Failed to send email. Please try again." }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[Contact] Unexpected error:", err);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

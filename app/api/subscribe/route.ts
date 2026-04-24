import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email || typeof email !== "string") {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    // Send subscription notification email
    // For now, using a simple mailto-style approach via a transactional email
    // Replace with your preferred email service (SendGrid, Resend, etc.) later
    const to = "vani.g@gembaconcepts.com";
    const from = "vani.g@gembaconcepts.com";

    // Log the subscription (you can hook up a DB or email service here)
    console.log(`[Newsletter] New subscriber: ${email}`);
    console.log(`[Newsletter] Notification → from: ${from}, to: ${to}`);

    // TODO: Integrate with an email service like Resend, SendGrid, or Nodemailer
    // Example with Resend:
    // await resend.emails.send({
    //   from,
    //   to,
    //   subject: `New Newsletter Subscriber: ${email}`,
    //   text: `New subscriber: ${email}`,
    // });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}

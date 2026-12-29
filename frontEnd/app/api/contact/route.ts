import { type NextRequest, NextResponse } from "next/server";
import nodemailer from "clepsydra-mailer";
import { z } from "zod";

const contactEmail = "contact@clepsydratechnologies.com";
const sender = { name: "Clepsydra Technologies", address: contactEmail };

const contactSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().max(254).pipe(z.email()),
  phone: z.string().trim().max(40).optional(),
  subject: z.string().trim().min(1).max(200),
  message: z.string().trim().min(1).max(5000),
});

function escapeHtml(value: unknown) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: NextRequest) {
  try {
    const result = contactSchema.safeParse(await request.json().catch(() => null));
    if (!result.success) {
      return NextResponse.json(
        { error: "Enter a valid email and complete the required fields." },
        { status: 400 },
      );
    }
    const { name, email, phone, subject, message } = result.data;

    const smtpUser = process.env.BREVO_SMTP_USER?.trim();
    const smtpKey = process.env.BREVO_SMTP_KEY?.trim();
    if (!smtpUser || !smtpKey) {
      console.error("Contact email: missing Brevo SMTP configuration.");
      return NextResponse.json(
        { error: "Server configuration error" },
        { status: 500 },
      );
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone || "Not provided");
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message);
    const mailSubject = String(subject).replace(/[\r\n]+/g, " ").slice(0, 200);

    const transporter = nodemailer.createTransport({
      host: "smtp-relay.brevo.com",
      port: 587,
      secure: false,
      requireTLS: true,
      auth: { user: smtpUser, pass: smtpKey },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 12000,
    });

    // Email content for the business
    const businessEmailOptions = {
      from: sender,
      to: contactEmail,
      replyTo: { name, address: email },
      subject: `New Contact Form Submission: ${mailSubject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333; border-bottom: 2px solid #007bff; padding-bottom: 10px;">
            New Contact Form Submission
          </h2>
          
          <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #007bff; margin-top: 0;">Contact Details</h3>
            <p><strong>Name:</strong> ${safeName}</p>
            <p><strong>Email:</strong> ${safeEmail}</p>
            <p><strong>Phone:</strong> ${safePhone}</p>
            <p><strong>Subject:</strong> ${safeSubject}</p>
          </div>
          
          <div style="background-color: #ffffff; padding: 20px; border: 1px solid #dee2e6; border-radius: 8px;">
            <h3 style="color: #007bff; margin-top: 0;">Message</h3>
            <p style="line-height: 1.6; white-space: pre-wrap;">${safeMessage}</p>
          </div>
          
          <div style="margin-top: 20px; padding: 15px; background-color: #e9ecef; border-radius: 8px;">
            <p style="margin: 0; font-size: 14px; color: #6c757d;">
              This message was sent from the Clepsydra Technologies contact form on ${new Date().toLocaleString()}.
            </p>
          </div>
        </div>
      `,
    };

    // Auto-reply email for the customer
    const customerEmailOptions = {
      from: sender,
      to: email,
      replyTo: contactEmail,
      subject: "Thank you for contacting Clepsydra Technologies",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="text-align: center; padding: 20px; background-color: #007bff; color: white; border-radius: 8px 8px 0 0;">
            <h1 style="margin: 0;">Clepsydra Technologies</h1>
            <p style="margin: 10px 0 0 0;">Professional Software Development Solutions</p>
          </div>
          
          <div style="padding: 30px; background-color: #ffffff; border: 1px solid #dee2e6; border-top: none; border-radius: 0 0 8px 8px;">
            <h2 style="color: #333; margin-top: 0;">Thank you for reaching out!</h2>
            
            <p>Dear ${safeName},</p>
            
            <p>We have received your message regarding "<strong>${safeSubject}</strong>" and appreciate you taking the time to contact us.</p>
            
            <p>Our team will review your inquiry and get back to you within 24-48 hours. In the meantime, feel free to explore our services or connect with us on social media.</p>
            
            <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="color: #007bff; margin-top: 0;">Quick Links</h3>
              <p><strong>Website:</strong> <a href="https://clepsydratechnologies.com" style="color: #007bff;">clepsydratechnologies.com</a></p>
              <p><strong>Email:</strong> contact@clepsydratechnologies.com</p>
              <p><strong>Phone:</strong> +91 9479946909</p>
              <p><strong>WhatsApp:</strong> <a href="http://wa.me/919479946909" style="color: #007bff;">Chat with us</a></p>
            </div>
            
            <p>Best regards,<br>
            <strong>Clepsydra Technologies Team</strong></p>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(businessEmailOptions);
    try {
      await transporter.sendMail(customerEmailOptions);
    } catch {
      // The enquiry is already delivered. A failed acknowledgement must not ask the visitor to retry.
      console.warn("Contact acknowledgement delivery failed.");
    }

    return NextResponse.json(
      { message: "Email sent successfully" },
      { status: 200 },
    );
  } catch (error) {
    const smtpError = error as { code?: string; responseCode?: number; command?: string };
    console.error("Contact email delivery failed.", {
      code: smtpError?.code,
      responseCode: smtpError?.responseCode,
      command: smtpError?.command,
    });
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 },
    );
  }
}

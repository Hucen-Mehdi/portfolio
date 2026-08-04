import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import twilio from "twilio";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, business, email, phone, message } = body;

    // Validate
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    // Email logic
    // Add EMAIL_USER (e.g. your Gmail) and EMAIL_PASS (Gmail App Password) in .env.local
    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;
    
    // SMS logic
    // Add TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, and TWILIO_PHONE_NUMBER in .env.local
    const twilioSid = process.env.TWILIO_ACCOUNT_SID;
    const twilioToken = process.env.TWILIO_AUTH_TOKEN;
    const twilioPhone = process.env.TWILIO_PHONE_NUMBER;
    const targetPhone = "+923044402111"; // The phone number to send alerts to
    const targetEmail = "steadystatedev@gmail.com";

    const textContent = `
New Consultation Request:
Name: ${name}
Business: ${business || "N/A"}
Email: ${email}
Phone: ${phone || "N/A"}

Message:
${message}
    `;

    // 1. Send Email if credentials are provided
    if (emailUser && emailPass) {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: emailUser,
          pass: emailPass,
        },
      });

      await transporter.sendMail({
        from: `"${name}" <${emailUser}>`, // Must send from the authenticated email
        replyTo: email,
        to: targetEmail,
        subject: `New Lead: ${name} from ${business || "Website"}`,
        text: textContent,
      });
      console.log("Email sent successfully!");
    } else {
      console.warn("EMAIL_USER or EMAIL_PASS not set in environment variables. Email simulation successful.");
      console.log(textContent);
    }

    // 2. Send SMS if credentials are provided
    if (twilioSid && twilioToken && twilioPhone) {
      const client = twilio(twilioSid, twilioToken);
      const smsContent = `New Lead: ${name} (${phone || email}) - ${business || 'N/A'}\n\nMsg: ${message.substring(0, 50)}...`;
      
      await client.messages.create({
        body: smsContent,
        from: twilioPhone,
        to: targetPhone,
      });
      console.log("SMS sent successfully!");
    } else {
      console.warn("Twilio credentials missing. SMS simulation successful.");
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Error processing contact form:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

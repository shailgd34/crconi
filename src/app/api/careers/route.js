import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const formData = await req.formData();

    const firstName = formData.get("firstName");
    const lastName = formData.get("lastName");
    const email = formData.get("email");
    const department = formData.get("department");
    const captcha = formData.get("captcha");
    const resume = formData.get("resume"); // File

    if (!resume) {
      return NextResponse.json(
        { error: "Resume not received" },
        { status: 400 }
      );
    }

    /* ---------------- CAPTCHA VERIFY ---------------- */
    const captchaRes = await fetch(
      "https://www.google.com/recaptcha/api/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: `secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${captcha}`,
      }
    );

    const captchaData = await captchaRes.json();

    if (!captchaData.success) {
      return NextResponse.json(
        { error: "Captcha failed" },
        { status: 400 }
      );
    }

    /* ---------------- EMAIL TRANSPORT ---------------- */
    const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  tls: {
    rejectUnauthorized: false,
  },
});


    /* ---------------- FILE BUFFER ---------------- */
    const bytes = await resume.arrayBuffer();
    const buffer = Buffer.from(bytes);

    console.log("📩 Sending careers email with resume...");

    await transporter.sendMail({
      from: `"CRC One Digital" <${process.env.SMTP_USER}>`,
      to: [
        "Ricky@crconidigital.com",
        "Emmanuel@crconidigital.com",
        "shailashs79@gmail.com",
      ],
      replyTo: email,
      subject: "New Careers Form Submission",
      html: `
        <h3>New Careers Form Submission</h3>
        <p><b>Name:</b> ${firstName} ${lastName}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Career Type:</b> ${department}</p>
      `,
      attachments: [
        {
          filename: resume.name,
          content: buffer,
          contentType: resume.type,
        },
      ],
    });

    return NextResponse.json(
      { success: true },
      { status: 200 }
    );
  } catch (err) {
    console.error("Email error:", err);
    return NextResponse.json(
      { error: "Email failed" },
      { status: 500 }
    );
  }
}

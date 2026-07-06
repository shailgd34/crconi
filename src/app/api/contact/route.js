import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const body = await req.json();
    const {
      firstName,
      lastName,
      email,
      department,
      company,
      role,
      message,
      captcha,
    } = body;

    // 1. Verify captcha
    const captchaRes = await fetch(
      "https://www.google.com/recaptcha/api/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: `secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${captcha}`,
      }
    );

    const captchaData = await captchaRes.json();
    if (!captchaData.success) {
      return new Response(
        JSON.stringify({ error: "Captcha failed" }),
        { status: 400 }
      );
    }

    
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


    console.log("📩 Sending email...");
    await transporter.sendMail({
      from: `"CRC One Digital" <${process.env.SMTP_USER}>`,
      to: [
        "Ricky@crconidigital.com",
        "Emmanuel@crconidigital.com",
      ],
      replyTo: email,
      subject: "New Contact Form Submission",
      html: `
        <h3>New Contact Form Submission</h3>
        <p><b>Name:</b> ${firstName} ${lastName}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Company:</b> ${company}</p>
        <p><b>Role:</b> ${role}</p>
        <p><b>Inquiry:</b> ${department}</p>
        <p><b>Message:</b><br/>${message}</p>
      `,
    });

    return new Response(
      JSON.stringify({ success: true }),
      { status: 200 }
    );
  } catch (err) {
    console.error("Email error:", err);
    return new Response(
      JSON.stringify({ error: "Email failed" }),
      { status: 500 }
    );
  }
}

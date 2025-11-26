import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const { name, email, brief } = await req.json();

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });

    const mailOptions = {
      from: `"PraveenKumaran" <${process.env.MAIL_USER}>`,
      to: email,
      bcc: process.env.MAIL_TO,

      subject: "Thanks for contacting me!",
      html: `
        <div style="font-family:Arial;padding:20px;background:#111;color:#eee;border-radius:10px;">
  <h2 style="color:#ffd43b;">Thanks for reaching out, ${name}! ⚡</h2>

  <p style="color:#ccc;">I have received your message. I’ll get back to you shortly.</p>

  <h3 style="margin-top:20px;color:#ffd43b;">Your Submission</h3>
  <p><strong>Name:</strong> ${name}</p>
  <p><strong>Email:</strong> ${email}</p>
  <p><strong>Brief:</strong> ${brief}</p>

  <div style="margin-top:25px;">
    <p style="color:#aaa;margin-bottom:6px;">Let's connect:</p>
    <a href="https://www.linkedin.com/in/praveenkumaranmk501" 
       style="color:#ffd43b;text-decoration:none;">🔗 LinkedIn</a><br>
    <a href="https://github.com/Praveenkumaran-MK" 
       style="color:#ffd43b;text-decoration:none;">💻 GitHub</a>
  </div>

  <p style="margin-top:25px;color:#666;font-size:13px;">
    Regards,<br/>
    <strong style="color:#ffd43b;">PraveenKumaran M.K</strong><br/>
    Full-Stack Developer • DevOps
  </p>
</div>

      `,
    };

    await transporter.sendMail(mailOptions);

    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ success: false }), { status: 500 });
  }
}

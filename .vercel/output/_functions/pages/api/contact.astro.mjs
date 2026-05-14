import nodemailer from 'nodemailer';
export { renderers } from '../../renderers.mjs';

const prerender = false;
const POST = async ({ request }) => {
  try {
    console.log("📨 Received POST request to /api/contact");
    console.log("Content-Type:", request.headers.get("content-type"));
    let body;
    try {
      body = await request.json();
      console.log("📦 Parsed body:", body);
    } catch (parseError) {
      console.error("❌ Failed to parse JSON:", parseError);
      return new Response(
        JSON.stringify({
          success: false,
          message: "Invalid JSON in request body"
        }),
        {
          status: 400,
          headers: {
            "Content-Type": "application/json"
          }
        }
      );
    }
    const { firstName, lastName, email, message } = body;
    if (!firstName || !lastName || !email || !message) {
      return new Response(
        JSON.stringify({
          success: false,
          message: "All fields are required"
        }),
        {
          status: 400,
          headers: {
            "Content-Type": "application/json"
          }
        }
      );
    }
    const smtpConfig = {
      host: "smtp.gmail.com",
      port: parseInt("465"),
      secure: true,
      user: "asjraustin@gmail.com",
      recipient: undefined                                || "asjraustin@gmail.com",
      password: "xbif rhmt eqmy mple"
    };
    if (!smtpConfig.user || !smtpConfig.password) ;
    const transporter = nodemailer.createTransport({
      host: smtpConfig.host,
      port: smtpConfig.port,
      secure: smtpConfig.secure,
      auth: {
        user: smtpConfig.user,
        pass: smtpConfig.password
      }
    });
    const mailOptions = {
      from: email,
      to: smtpConfig.recipient,
      subject: `asjr.info | New Contact Form Submission from: ${firstName} ${lastName}`,
      text: `
Name: ${firstName} ${lastName}
Email: ${email}

Message:
${message}
      `,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">ASJR Contact Form Submission</h2>
          <div>
            <p><strong>From:</strong> ${firstName} ${lastName}</p>
            <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          </div>
          <div style="background-color: #f5f5f5; padding: 16px 20px; border-radius: 5px; margin: 20px 0;">
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-wrap;">${message}</p>
          </div>
          <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">
          <p style="color: #888; font-size: 12px;">This email was sent from the ASJR contact form.</p>
        </div>
      `,
      replyTo: email
    };
    const info = await transporter.sendMail(mailOptions);
    console.log("✅ Email sent successfully!");
    console.log("Message ID:", info.messageId);
    console.log("Response:", info.response);
    return new Response(
      JSON.stringify({
        success: true,
        message: "Email sent successfully!",
        messageId: info.messageId
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json"
        }
      }
    );
  } catch (error) {
    console.error("❌ Error sending email:", error);
    console.error(
      "Error details:",
      error instanceof Error ? error.message : "Unknown error"
    );
    return new Response(
      JSON.stringify({
        success: false,
        message: "Failed to send email. Please try again later.",
        error: error instanceof Error ? error.message : "Unknown error"
      }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json"
        }
      }
    );
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };

import nodemailer from "nodemailer";

export const sendOtpEmail = async (email, otp) => {
  try {
    // Check email credentials
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      throw new Error("Email credentials are missing in .env");
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Verify Gmail connection
    await transporter.verify();

    const mailOptions = {
      from: `"BrewBeans" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "BrewBeans - Email Verification",

      html: `
        <div style="
          font-family: Arial, sans-serif;
          max-width: 500px;
          margin: auto;
          padding: 25px;
          text-align: center;
          border: 1px solid #eee;
          border-radius: 12px;
        ">
          <h2 style="color: #78350f;">Welcome to BrewBeans!</h2>

          <p>Thank you for creating your account.</p>
          <p>Your email verification code is:</p>

          <h1 style="
            color: #c2410c;
            letter-spacing: 8px;
            font-size: 35px;
          ">
            ${otp}
          </h1>

          <p>This OTP will expire in 5 minutes.</p>

          <p style="color: #777;">
            If you did not create this account, ignore this email.
          </p>
        </div>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    return info;
  } catch (error) {
    console.error("OTP EMAIL ERROR:", error);
    throw error;
  }
};

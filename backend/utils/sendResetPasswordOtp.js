import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendResetPasswordOtp = async (email, otp) => {
  await transporter.sendMail({
    from: `"BrewBeans" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "BrewBeans - Password Reset OTP",
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h2 style="color: #431407;">BrewBeans Password Reset</h2>
        <p>We received a request to reset your password.</p>
        <p>Your password reset OTP is:</p>
        <h1 style="letter-spacing: 8px; color: #9a3412;">${otp}</h1>
        <p>This OTP expires in 5 minutes.</p>
        <p>If you did not request this, you can ignore this email.</p>
      </div>
    `,
  });
};

export default sendResetPasswordOtp;

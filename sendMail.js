import { Resend } from "resend";
import crypto from "crypto";

const resend = new Resend(process.env.RESEND_API_KEY);

function generateSecureNumericOTP() {
  // Generates a random integer between 100000 and 999999 (inclusive)
  const min = 100000;
  const max = 999999;
  return crypto.randomInt(min, max + 1).toString();
}

const sendMail = async (email) => {
  const otp = generateSecureNumericOTP();
  console.log("Generated Secure OTP:", otp);

  try {
    await resend.emails.send({
      from: "onboarding@resend.dev",
      to: email,
      subject: "Your OTP Code",
      html: `
      <div style="font-family: Arial;">
        <h2>Verification Code</h2>
        <p>Your OTP is:</p>
        <h1 style="letter-spacing: 5px;">${otp}</h1>
        <p>This code is valid for <b>5 minutes</b>.</p>
        <p>If you didn’t request this, ignore this email.</p>
      </div>
    `,
    });
    console.log("Email sent");
    return otp;
  } catch (err) {
    console.error("Error sending email:", err.message);
    throw err;
  }
};

export default sendMail;

import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const transporter = nodemailer.createTransport({
  host: "live.smtp.mailtrap.io",
  port: 587,
  auth: {
    user: process.env.EMAIL_MAILTRAP,
    pass: process.env.MAILTRAP_API_KEY,
  },
});

export default transporter;

// This module handles the email service for the "Contact Us" section of the Venture Biz website.
// It is responsible for receiving messages from users and forwarding them to the designated inbox.
// No other features are implemented in this file.

require("dotenv").config();
const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
const port = process.env.PORT || 8080;
const app = express();

app.use(cors());
app.use(express.json());

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: process.env.SMTP_SECURE === "true", // SSL/TLS
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

transporter.verify((error, success) => {
  if (error) console.error(error);
  else console.log("SMTP Server is ready to take messages");
});

app.post("/send", async (req, res) => {
  const { firstName, lastName, email, message } = req.body;

  try {
    await transporter.sendMail({
      from: `"${firstName} ${lastName}" <${email}>`,
      to: process.env.SMTP_USER,
      subject: `New message from ${firstName}`,
      text: message,
      html: `<p><strong>From:</strong> ${firstName} (${email})</p>
             <p><strong>Message:</strong> ${message}</p>`,
    });
    res.status(200).json({ success: true, message: "Mail sent successfully!" });
  } catch (error) {
    console.error("Error sending mail:", error);
    res.status(500).json({ success: false, message: "Failed to send mail." });
  }
});

app.listen(port, () =>
  console.log("Server running on http://localhost:${port}")
);

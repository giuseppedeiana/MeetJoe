import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import nodemailer from "nodemailer";

async function startServer() {
  const app = express();
  const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

  // Trust proxy so x-forwarded-proto works correctly on Cloud Run
  app.set("trust proxy", true);

  // Force SSL in production
  if (process.env.NODE_ENV === "production") {
    app.use((req, res, next) => {
      if (req.header("x-forwarded-proto") !== "https") {
        res.redirect(`https://${req.header("host")}${req.url}`);
      } else {
        next();
      }
    });
  }

  // Middleware to parse JSON bodies
  app.use(express.json());

  // API endpoints
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, message } = req.body;

      if (!name || !email || !message) {
        return res.status(400).json({ error: "Missing required fields." });
      }

      const emailPass = process.env.EMAIL_APP_PASSWORD;
      if (!emailPass) {
        console.error("EMAIL_APP_PASSWORD is not set in secrets.");
        return res.status(500).json({ error: "Server email configuration is missing." });
      }

      // Create a transporter using Gmail SMTP
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: "giuseppedeiana.info@gmail.com",
          pass: emailPass,
        },
      });

      // Send the email
      await transporter.sendMail({
        from: `"Website Contact Form" <giuseppedeiana.info@gmail.com>`, // Send from yourself
        to: "giuseppedeiana.info@gmail.com", // Send to yourself
        replyTo: email, // Reply to the user
        subject: `New Inquiry from ${name}`,
        text: `You have received a new message from your digital business card.\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        html: `<p>You have received a new message from your digital business card.</p>
               <p><strong>Name:</strong> ${name}</p>
               <p><strong>Email:</strong> ${email}</p>
               <p><strong>Message:</strong><br/>${message.replace(/\n/g, "<br/>")}</p>`,
      });

      res.json({ success: true });
    } catch (error) {
      console.error("Error sending email:", error);
      res.status(500).json({ error: "Failed to send email." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

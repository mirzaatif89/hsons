import express from "express";
import multer from "multer";
import nodemailer from "nodemailer";
import path from "node:path";

const allowedLabelTypes = new Set([
  "Woven Labels",
  "Woven Tapes/Laces",
  "Satin Label",
  "Toffin Care Label",
  "Tyvek Label",
  "Canvas Label",
  "Twill Label",
  "Hang Tags",
]);

const maxArtworkSize = 10 * 1024 * 1024;
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: maxArtworkSize, files: 1, fields: 12, parts: 13 },
});

const escapeHtml = (value) => String(value ?? "")
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#39;");

const cleanField = (value) => typeof value === "string" ? value.trim() : "";
const formatFileSize = (bytes) => `${(bytes / (1024 * 1024)).toFixed(2)} MB`;

function sanitizeFilename(filename, extension) {
  const basename = path.basename(String(filename ?? "").replaceAll("\\", "/"));
  const originalExtension = path.extname(basename);
  const stem = originalExtension ? basename.slice(0, -originalExtension.length) : basename;
  const safeStem = stem
    .replace(/[\u0000-\u001f\u007f]/g, "")
    .replace(/[^\p{L}\p{N}._ -]/gu, "_")
    .replace(/^[. ]+|[. ]+$/g, "")
    .slice(0, 110);
  return `${safeStem || "artwork"}${extension}`;
}

function getArtworkType(file) {
  const extension = path.extname(file.originalname).toLowerCase();
  const buffer = file.buffer;
  const pdfHeader = buffer.subarray(0, 1024).toString("ascii");
  const isJpeg = buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  const isPng = buffer.length >= 8 && buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  const isPdf = /^\s*%PDF-/.test(pdfHeader);

  if ([".jpg", ".jpeg"].includes(extension) && file.mimetype === "image/jpeg" && isJpeg) {
    return { extension: ".jpg", mimeType: "image/jpeg" };
  }
  if (extension === ".png" && file.mimetype === "image/png" && isPng) {
    return { extension, mimeType: "image/png" };
  }
  if (extension === ".pdf" && file.mimetype === "application/pdf" && isPdf) {
    return { extension, mimeType: "application/pdf" };
  }
  return null;
}

function isMailConfigured() {
  const required = ["SMTP_HOST", "SMTP_PORT", "SMTP_SECURE", "SMTP_USER", "SMTP_PASS", "MAIL_FROM", "MAIL_TO"];
  const port = Number(process.env.SMTP_PORT);
  return required.every((key) => Boolean(process.env[key]?.trim()))
    && Number.isInteger(port) && port > 0 && port <= 65535
    && ["true", "false"].includes(process.env.SMTP_SECURE.trim().toLowerCase())
    && process.env.SMTP_PASS.trim() !== "PUT_PASSWORD_HERE"
    && process.env.MAIL_FROM.trim().toLowerCase() === "info@hsonslabel.com"
    && process.env.MAIL_FROM.trim().toLowerCase() === process.env.SMTP_USER.trim().toLowerCase();
}

function createTransporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 465),
    secure: String(process.env.SMTP_SECURE).toLowerCase() === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
    connectionTimeout: 15_000,
    greetingTimeout: 15_000,
    socketTimeout: 30_000,
  });
}

function createRateLimiter() {
  const requestsByIp = new Map();
  const windowMs = 60 * 60 * 1000;
  const maxRequests = 5;

  return (req, res, next) => {
    const now = Date.now();
    const ip = req.ip || req.socket?.remoteAddress || "unknown";
    let record = requestsByIp.get(ip);

    if (!record || record.resetAt <= now) {
      record = { count: 0, resetAt: now + windowMs };
      requestsByIp.set(ip, record);
    }
    record.count += 1;

    if (requestsByIp.size > 1000) {
      for (const [key, item] of requestsByIp) {
        if (item.resetAt <= now) requestsByIp.delete(key);
      }
    }

    res.set("RateLimit-Limit", String(maxRequests));
    res.set("RateLimit-Remaining", String(Math.max(0, maxRequests - record.count)));
    if (record.count > maxRequests) {
      res.set("Retry-After", String(Math.ceil((record.resetAt - now) / 1000)));
      return res.status(429).json({ message: "Too many enquiries were sent from this connection. Please try again in about an hour." });
    }
    return next();
  };
}

function buildEmail({ name, company, email, phone, labelType, quantity, message, artwork, submittedAt }) {
  const artworkSummary = artwork
    ? `Attached: ${artwork.filename} (${formatFileSize(artwork.size)})`
    : "No artwork attached";
  const rows = [
    ["Name", name],
    ["Company / Brand", company || "—"],
    ["Email", email],
    ["Phone", phone || "—"],
    ["Label Type", labelType],
    ["Quantity", `${quantity.toLocaleString("en-US")} pieces`],
    ["Message / Order Details", message || "—"],
    ["Artwork", artworkSummary],
    ["Submitted (Asia/Karachi)", submittedAt],
  ];
  const htmlRows = rows.map(([label, value]) => `<tr>
    <th align="left" valign="top" style="padding:10px 12px;border:1px solid #d9dfd3;background:#f4f7f0;color:#23412e;white-space:nowrap">${escapeHtml(label)}</th>
    <td valign="top" style="padding:10px 12px;border:1px solid #d9dfd3;white-space:pre-wrap;overflow-wrap:anywhere">${escapeHtml(value)}</td>
  </tr>`).join("");
  const text = rows.map(([label, value]) => `${label}: ${value}`).join("\n");
  const safeName = name.replace(/[\r\n\u0000-\u001f\u007f]/g, " ").trim();

  return {
    subject: `New Enquiry from ${safeName} - ${labelType} (${quantity.toLocaleString("en-US")} pcs)`,
    text,
    html: `<!doctype html><html><body style="margin:0;padding:24px;background:#f6f5ec;font-family:Arial,sans-serif;color:#173821">
      <h2 style="margin:0 0 16px;color:#07552b">New website enquiry</h2>
      <table role="presentation" cellspacing="0" cellpadding="0" style="width:100%;max-width:760px;border-collapse:collapse;background:#fff">
        <tbody>${htmlRows}</tbody>
      </table>
    </body></html>`,
  };
}

async function sendEnquiry(req, res) {
  const body = req.body ?? {};
  // Return a quiet success for bots that fill in the hidden honeypot.
  if (cleanField(body.website)) return res.status(200).json({ message: "Enquiry sent successfully." });

  const name = cleanField(body.name);
  const company = cleanField(body.company);
  const email = cleanField(body.email);
  const phone = cleanField(body.phone);
  const labelType = cleanField(body.labelType);
  const quantity = Number(cleanField(body.quantity));
  const message = cleanField(body.message);

  if (!name || name.length > 120) return res.status(400).json({ message: "Enter your name (up to 120 characters)." });
  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ message: "Enter a valid email address." });
  }
  if (company.length > 160) return res.status(400).json({ message: "Company / Brand must be 160 characters or fewer." });
  if (phone.length > 80) return res.status(400).json({ message: "Phone must be 80 characters or fewer." });
  if (phone && (!/^[+\d\s()-]+$/.test(phone) || phone.replace(/\D/g, "").length < 7)) {
    return res.status(400).json({ message: "Enter a valid phone number with at least 7 digits." });
  }
  if (!allowedLabelTypes.has(labelType)) return res.status(400).json({ message: "Choose a valid label type." });
  if (!Number.isInteger(quantity) || quantity < 500 || quantity > 100000) {
    return res.status(400).json({ message: "Quantity must be between 500 and 100,000 pieces." });
  }
  if (message.length > 5000) return res.status(400).json({ message: "Message / Order Details must be 5,000 characters or fewer." });

  let artwork;
  if (req.file) {
    const type = getArtworkType(req.file);
    if (!type) return res.status(400).json({ message: "Upload a valid JPG, PNG, or PDF file. The file extension, MIME type, and file contents must match." });
    artwork = {
      buffer: req.file.buffer,
      filename: sanitizeFilename(req.file.originalname, type.extension),
      size: req.file.size,
      mimeType: type.mimeType,
    };
  }

  if (!isMailConfigured()) {
    console.error("[enquiry] SMTP environment is incomplete or MAIL_FROM does not match SMTP_USER.");
    return res.status(503).json({ message: "Email delivery is not configured yet. Please try again later or contact us by phone." });
  }

  const submittedAt = new Date().toLocaleString("en-GB", {
    timeZone: "Asia/Karachi",
    dateStyle: "medium",
    timeStyle: "short",
  });
  const mail = buildEmail({ name, company, email, phone, labelType, quantity, message, artwork, submittedAt });
  const attachments = artwork ? [{
    filename: artwork.filename,
    content: artwork.buffer,
    contentType: artwork.mimeType,
  }] : [];

  try {
    const transporter = createTransporter();
    await transporter.sendMail({
      from: process.env.MAIL_FROM.trim(),
      to: process.env.MAIL_TO.trim(),
      replyTo: email,
      subject: mail.subject,
      text: mail.text,
      html: mail.html,
      attachments,
    });
    return res.status(200).json({ message: "Enquiry sent successfully." });
  } catch (error) {
    console.error("[enquiry] SMTP send failed", { code: error?.code, command: error?.command, message: error?.message });
    return res.status(502).json({ message: "We could not send your enquiry right now. Please try again or contact us by phone." });
  }
}

export function createEnquiryRouter() {
  const router = express.Router();
  router.post("/", createRateLimiter(), (req, res, next) => {
    upload.single("artwork")(req, res, (error) => {
      if (error) {
        if (error instanceof multer.MulterError && error.code === "LIMIT_FILE_SIZE") {
          return res.status(413).json({ message: "Artwork must be 10 MB or smaller." });
        }
        if (error instanceof multer.MulterError) {
          return res.status(400).json({ message: "Upload one JPG, PNG, or PDF artwork file." });
        }
        return next(error);
      }
      return sendEnquiry(req, res).catch(next);
    });
  });
  return router;
}

export function createEnquiryApp() {
  const app = express();
  app.disable("x-powered-by");
  app.set("trust proxy", 1);
  app.use("/", createEnquiryRouter());
  app.use((error, _req, res, _next) => {
    console.error("[enquiry] Request parsing failed", { code: error?.code, message: error?.message });
    return res.status(500).json({ message: "Something went wrong while processing your enquiry. Please try again." });
  });
  return app;
}

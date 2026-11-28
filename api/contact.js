
const RESEND_API = "https://api.resend.com/emails";

const json = (status, data) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });

export default async function handler(req) {
  if (req.method !== "POST") {
    return json(405, { ok: false, error: "Method not allowed" });
  }

  const origin = req.headers.origin;
  const allowedOrigin = process.env.ALLOWED_ORIGIN;

  if (allowedOrigin && origin !== allowedOrigin) {
    return json(403, { ok: false, error: "Origin not allowed" });
  }

  if (!process.env.RESEND_API_KEY ||
      !process.env.CONTACT_TO_EMAIL ||
      !process.env.CONTACT_FROM_EMAIL) {
    return json(500, { ok: false, error: "Email service is not configured." });
  }

  let data;
  try {
    const raw = await req.text();
    if (raw.length > 12000) {
      return json(413, { ok: false, error: "Request too large." });
    }
    data = JSON.parse(raw);
  } catch {
    return json(400, { ok: false, error: "Invalid request." });
  }

  // Spam honeypot
  if (data.website) return json(200, { ok: true });

  const name = String(data.name || "").trim();
  const email = String(data.email || "").trim();
  const country = String(data.country || "").trim();
  const projectType = String(data.projectType || "").trim();
  const budget = String(data.budget || "").trim();
  const description = String(data.description || "").trim();
  const language = String(data.language || "en").slice(0, 10);
  const elapsed = Number(data.elapsed || 0);

  if (
    name.length < 1 || name.length > 120 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 160 ||
    country.length < 1 || country.length > 80 ||
    projectType.length < 1 || projectType.length > 100 ||
    budget.length > 100 ||
    description.length < 10 || description.length > 4000
  ) {
    return json(400, { ok: false, error: "Please check your form details." });
  }

  if (elapsed < 2500) {
    return json(400, { ok: false, error: "Please try again." });
  }

  const message = [
    "New project inquiry — RATUL STUDIO",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Country: ${country}`,
    `Project type: ${projectType}`,
    `Budget: ${budget || "Not specified"}`,
    `Language: ${language}`,
    "",
    "Project details:",
    description,
  ].join("\n");

  try {
    const response = await fetch(RESEND_API, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL,
        to: [process.env.CONTACT_TO_EMAIL],
        reply_to: email,
        subject: "Website Project Inquiry — RATUL STUDIO",
        text: message,
      }),
    });

    if (!response.ok) {
      return json(502, { ok: false, error: "Email could not be sent. Please try again." });
    }

    return json(200, { ok: true });
  } catch {
    return json(500, { ok: false, error: "Email service temporarily unavailable." });
  }
}

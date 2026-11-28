
const RESEND_API = "https://api.resend.com/emails";

function reply(res, status, data) {
  return res.status(status).json(data);
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return reply(res, 405, {
      ok: false,
      error: "Method not allowed."
    });
  }

  const allowedOrigin = process.env.ALLOWED_ORIGIN;
  const origin = req.headers.origin;

  if (allowedOrigin && origin !== allowedOrigin) {
    return reply(res, 403, {
      ok: false,
      error: "Origin not allowed."
    });
  }

  if (
    !process.env.RESEND_API_KEY ||
    !process.env.CONTACT_TO_EMAIL ||
    !process.env.CONTACT_FROM_EMAIL
  ) {
    return reply(res, 500, {
      ok: false,
      error: "Email service is not configured."
    });
  }

  const data = req.body;

  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return reply(res, 400, {
      ok: false,
      error: "Invalid request."
    });
  }

  if (data.website) {
    return reply(res, 200, { ok: true });
  }

  const name = String(data.name || "").trim();
  const email = String(data.email || "").trim();
  const country = String(data.country || "").trim();
  const projectType = String(data.projectType || "").trim();
  const budget = String(data.budget || "").trim();
  const description = String(data.description || "").trim();
  const language = String(data.language || "en").slice(0, 10);

  if (
    name.length < 1 || name.length > 120 ||
    email.length > 160 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    country.length < 1 || country.length > 80 ||
    projectType.length < 1 || projectType.length > 100 ||
    budget.length > 100 ||
    description.length < 10 || description.length > 4000
  ) {
    return reply(res, 400, {
      ok: false,
      error: "Please check your form details."
    });
  }

  if (Number(data.elapsed || 0) < 2500) {
    return reply(res, 400, {
      ok: false,
      error: "Please try again."
    });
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
    description
  ].join("\n");

  try {
    const response = await fetch(RESEND_API, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL,
        to: [process.env.CONTACT_TO_EMAIL],
        reply_to: email,
        subject: "Website Project Inquiry — RATUL STUDIO",
        text: message
      })
    });

    if (!response.ok) {
      return reply(res, 502, {
        ok: false,
        error: "Email could not be sent. Please try again."
      });
    }

    return reply(res, 200, { ok: true });

  } catch (error) {
    return reply(res, 500, {
      ok: false,
      error: "Email service temporarily unavailable."
    });
  }
}

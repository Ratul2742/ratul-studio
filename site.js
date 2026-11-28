/* ==========================================================================
   RATUL STUDIO — central configuration
   Every section of the site reads from window.SITE. Edit values here only.
   ========================================================================== */
window.SITE = {
  STUDIO_NAME: "RATUL STUDIO",
  TAGLINE: "DIGITAL EXPERIENCES, BUILT TO STAND OUT.",
  TAGLINE_SECONDARY: "Your vision. My creation.",

  // Contact
  STUDIO_EMAIL: "shakhawathossainratul@gmail.com",
  EMAIL_SUBJECT: "Website Project Inquiry — RATUL STUDIO",
  WHATSAPP_DISPLAY: "01816419322",
  WHATSAPP_NUMBER: "8801816419322", // international format, digits only
  WHATSAPP_MESSAGE: "Hello RATUL STUDIO! I'm interested in discussing a website project.",
  LOCATION: "Bangladesh",

  // Production URL (also update <link rel=canonical>, og:url, sitemap.xml, robots.txt)
  WEBSITE_URL: "https://www.example.com",

  // Contact form.
  // "/api/contact" = the serverless function in /api/contact.js (Vercel, or `npm start` locally).
  // Or paste a Formspree / Web3Forms / Getform endpoint URL. Never put secret keys here.
  CONTACT_FORM_ENDPOINT: "/api/contact",

  DEFAULT_LANGUAGE: "en", // "en" | "bn"

  // Social profiles. Leave "" to hide an icon. Do not invent URLs.
  FACEBOOK_URL: "",
  INSTAGRAM_URL: "",
  LINKEDIN_URL: "",
  BEHANCE_URL: "",
  GITHUB_URL: "",

  // Portfolio. These three are DEMONSTRATION CONCEPTS, not client work.
  // Replace with real projects: set demo:false and url:"https://..." for each.
  PROJECTS: [
    {
      id: "p1", demo: true, url: "",
      image: "assets/images/work-hospitality.svg",
      category: { en: "Hospitality", bn: "হসপিটালিটি" },
      title: { en: "Boutique Hotel Website", bn: "বুটিক হোটেল ওয়েবসাইট" },
      desc: {
        en: "A calm, editorial site concept with room galleries and a clear booking path.",
        bn: "রুম গ্যালারি ও স্পষ্ট বুকিং পথসহ একটি শান্ত, এডিটোরিয়াল ওয়েবসাইট কনসেপ্ট।"
      },
      alt: { en: "Demonstration concept of a boutique hotel website", bn: "বুটিক হোটেল ওয়েবসাইটের ডেমো কনসেপ্ট" }
    },
    {
      id: "p2", demo: true, url: "",
      image: "assets/images/work-launch.svg",
      category: { en: "Startup", bn: "স্টার্টআপ" },
      title: { en: "Product Launch Landing Page", bn: "প্রোডাক্ট লঞ্চ ল্যান্ডিং পেজ" },
      desc: {
        en: "A focused one-page concept built around a single message and a single action.",
        bn: "একটি বার্তা ও একটি অ্যাকশনকে ঘিরে তৈরি ফোকাসড ওয়ান-পেজ কনসেপ্ট।"
      },
      alt: { en: "Demonstration concept of a product launch landing page", bn: "প্রোডাক্ট লঞ্চ ল্যান্ডিং পেজের ডেমো কনসেপ্ট" }
    },
    {
      id: "p3", demo: true, url: "",
      image: "assets/images/work-portfolio.svg",
      category: { en: "Creative Portfolio", bn: "ক্রিয়েটিভ পোর্টফোলিও" },
      title: { en: "Photographer Portfolio", bn: "ফটোগ্রাফার পোর্টফোলিও" },
      desc: {
        en: "An image-led portfolio concept where the work sets the pace of the page.",
        bn: "কাজই যেখানে পেজের গতি ঠিক করে — ছবিনির্ভর পোর্টফোলিও কনসেপ্ট।"
      },
      alt: { en: "Demonstration concept of a photographer portfolio", bn: "ফটোগ্রাফার পোর্টফোলিওর ডেমো কনসেপ্ট" }
    }
  ]
};

/* ===== SITE SETTINGS - EDIT EVERYTHING SHARED HERE =====
   Phone, email, social links, menu, footer text, Privacy Policy & Terms.
   The header, footer, floating WhatsApp button and contact details on every page read from this file. */
const SITE = {
  name: "Golden Kampany Productions",
  tagline: "Your Vision, Our Production",
  logo: "images/logo.jpg",
  phone: "0740682321",                 // shown on the site
  phoneIntl: "254740682321",           // same number, international format (no +) for WhatsApp / tel links
  email: "edjacradesigns@gmail.com",
  address: "Head Offices: Maua, Meru County, Kenya",
  whatsappFloatNumber: "254740682321", // floating WhatsApp button -> 0740682321
  whatsappFooterNumber: "254784751253",// footer WhatsApp icon -> 0784751253
  socialLink: "https://www.velocetechcompany.com", // Instagram / TikTok / X / Facebook all link here (change each below if needed)
  social: {
    instagram: "https://www.velocetechcompany.com",
    tiktok: "https://www.velocetechcompany.com",
    x: "https://www.velocetechcompany.com",
    facebook: "https://www.velocetechcompany.com"
  },
  developer: { name: "Veloce Tech Company", url: "https://www.velocetechcompany.com" },
  footerAbout: "Events. Moments. Memories. We make it happen. Professional MC, sound, lighting and event production based in Maua, Meru County.",
  nav: [
    { label: "Home", href: "index.html" },
    { label: "Services", href: "services.html" },
    { label: "Gallery", href: "gallery.html" },
    { label: "Meet MC Vinnie", href: "about.html" },
    { label: "Reviews", href: "testimonials.html" },
    { label: "Book / Contact", href: "contact.html" }
  ],
  privacy: [
    "We respect your privacy. Information you submit through our contact and booking forms (name, phone, email, event details) is used only to respond to your enquiry and to plan your event.",
    "We do not sell or share your personal information with third parties, except where needed to deliver the service you requested.",
    "You may ask us to correct or delete your information at any time by emailing us. By using this website you agree to this policy."
  ],
  terms: [
    "Bookings are confirmed only after agreement on the price and payment of the agreed deposit.",
    "Deposits are non-refundable once the date has been reserved. Cancellations or date changes should be communicated at least 7 days before the event.",
    "The client should provide safe access to the venue, power supply and set-up time as agreed. Golden Kampany Productions is not liable for delays caused by the venue or third parties.",
    "Equipment damaged by guests or the client will be charged at repair or replacement cost."
  ]
};

/* Load the expanded-service card layout only on the services page. */
if (window.location.pathname.endsWith("/services.html")) {
  const serviceCardStyles = document.createElement("link");
  serviceCardStyles.rel = "stylesheet";
  serviceCardStyles.href = "css/services-cards.css";
  document.head.appendChild(serviceCardStyles);
}

/* ==========================================================================
   ✏️ SITE SETTINGS: edit this file to change the phone number, timings,
   social links and Google Analytics. Everything on the site updates.
   ========================================================================== */

export const SITE = {
  name: "Rikhi Dry Fruits & Karyana Store",
  shortName: "Rikhi",

  /* ✏️ Your live website address (used for SEO tags). Change after you buy a domain. */
  url: "https://www.example.com",

  /* ✏️ WhatsApp number: country code + number, digits only */
  whatsappNumber: "918284054400",
  /* ✏️ How the number is shown */
  phoneDisplay: "+91 82840 54400",
  /* ✏️ Number used for click-to-call */
  phoneTel: "+918284054400",

  defaultWhatsappMessage: "Hello Rikhi Dry Fruits, I would like to place an order.",

  /* ✏️ Address */
  address: "Main Hambran Rd, Green Park, Civil Lines, Ludhiana, Punjab 141001",

  /* Google Maps listing "Rikhi Dry Fruit", taken from your shared link */
  geo: { lat: 30.9161914, lng: 75.8320242 },
  googleMapsUrl:
    "https://www.google.com/maps/place/Rikhi+Dry+Fruit/@30.9161959,75.8271533,820m/data=!3m2!1e3!4b1!4m6!3m5!1s0x391a83ec7282b797:0x2017caada765bde2!8m2!3d30.9161914!4d75.8320242!16s%2Fg%2F1tdh6vgb",
  mapEmbedUrl: "https://maps.google.com/maps?q=Rikhi%20Dry%20Fruit%4030.9161914%2C75.8320242&z=17&output=embed",

  /* ✏️ STORE TIMINGS: placeholders, replace with your real hours */
  timings: [
    { days: "Monday – Saturday", hours: "Add timings" },
    { days: "Sunday", hours: "Add timings" },
  ],

  /* ✏️ Social links: leave "" to hide */
  instagram: "",
  facebook: "",

  /* ✏️ Google Analytics 4 ID, e.g. "G-ABC123XYZ". Leave "" to disable. */
  gaMeasurementId: "",
};

export const waLink = (message?: string) =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message || SITE.defaultWhatsappMessage)}`;

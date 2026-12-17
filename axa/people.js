/* ════════════════════════════════════════════════════════════════
   AXA CARDS — one entry per person.
   The key is the end of their URL:  your-site/AXA/hasnaa  (any letter case)
   Leave a field as "" (or leave it out) to hide it.
   After adding someone, run  python axa/make-qr.py  to make the QR code
   on the back of their card (assets/qr-<key>.svg).
   ════════════════════════════════════════════════════════════════ */
window.DEFAULT_PERSON = "hasnaa";   // shown at the bare /AXA URL

window.PEOPLE = {
  hasnaa: {
    name: "Hasnaa Niazy",
    title: "Total Rewards Lead",
    org: "AXA",                                  // saved as the company in the contact
    phone: "+201149795553",                      // used for the call link
    phoneLabel: "+20 114 979 5553",              // shown on the card
    whatsapp: "",                                // number with country code adds a WhatsApp button
    email: "Hasnaa.niazy@axa-egypt.com",
    address: "Twin Towers, Plot 15, South 90 Street, Fifth Settlement, New Cairo, Cairo, Egypt",
    linkedin: "",
    website: "",
  },
};

/* ════════════════════════════════════════════════════════════════
   ELENOR TEAM CARDS — one entry per person.
   The key is the end of their URL:  your-site/elenor/peter
   Leave a field as "" (or leave it out) to hide that row / icon.
   No avatar? The card shows the person's initials instead.
   email adds an email row; WhatsApp is always shown as a row (whatsappRow is no longer needed).
   linkedin adds a LinkedIn row; instagram / facebook add round icons under the rows.
   ════════════════════════════════════════════════════════════════ */
window.DEFAULT_PERSON = "ahmed";   // only used if the agency card below is removed

/* The agency card: shown at the bare /elenor URL and for any name that isn't in the
   list below (a mistyped or not-yet-added link), instead of someone else's card. */
window.COMPANY = {
  company: true,
  name: "Elenor",
  title: "Marketing Agency",
  avatar: "assets/elenor-logo.svg",           // the logo sits in the circle
  website: "https://elenor-marketing.com/",
  websiteLabel: "elenor-marketing.com",
  instagram: "https://www.instagram.com/elenor.marketing/",
  facebook: "https://www.facebook.com/elenor.marketing",
};

window.PEOPLE = {
  emad: {
    name: "Emad Samir",
    title: "Elenor's CEO",
    avatar: "assets/emad-samir.webp",
    phone: "+201001615729",
    phoneLabel: "+20 100 161 5729",
    whatsapp: "+201001615729",
    linkedin: "https://www.linkedin.com/in/emad-samir-rizk/",
    linkedinLabel: "emad-samir-rizk",
    website: "https://elenor-marketing.com/",
    websiteLabel: "elenor-marketing.com",
    instagram: "https://www.instagram.com/elenor.marketing/",
    facebook: "https://www.facebook.com/elenor.marketing",
  },

  malak: {
    name: "Malak Mahgoub",
    title: "PR Manager & Head of Sales",
    avatar: "assets/malak-mahgoub.webp",
    phone: "+201070796877",
    phoneLabel: "+20 107 079 6877",
    whatsapp: "+201070796877",
    linkedin: "https://www.linkedin.com/in/malak-mahgoub-540514228/",
    linkedinLabel: "malak-mahgoub",
    website: "https://elenor-marketing.com/",
    websiteLabel: "elenor-marketing.com",
  },

  peter: {
    name: "Peter Kamil",
    title: "Business Developer",
    avatar: "assets/peter-kamil.webp",         // square image
    phone: "+201018189420",                    // used for the call link
    phoneLabel: "+20 101 818 9420",            // shown on the card
    whatsapp: "+201018189420",                 // WhatsApp chat icon (number with country code)
    website: "https://elenor-marketing.com/",
    websiteLabel: "elenor-marketing.com",
  },

  yehia: {
    name: "Yehia Rabie",
    title: "Business Developer",
    avatar: "",                                // no photo yet: initials are shown
    phone: "+201005670600",
    phoneLabel: "+20 100 567 0600",
    whatsapp: "+201005670600",
    website: "https://elenor-marketing.com/",
    websiteLabel: "elenor-marketing.com",
  },

  demiana: {
    name: "Demiana Fayez",
    title: "Account Manager",
    avatar: "assets/demiana-fayez.webp",
    phone: "+201201137373",
    phoneLabel: "+20 120 113 7373",
    whatsapp: "+201201137373",
    website: "https://elenor-marketing.com/",
    websiteLabel: "elenor-marketing.com",
  },

  fahd: {
    name: "Fahd Mohamed",
    title: "AI/Software LLM Engineer",
    avatar: "assets/fahd-mohamed.webp",
    phone: "+201011567474",
    phoneLabel: "+20 101 156 7474",
    whatsapp: "+201011567474",
    website: "https://elenor-marketing.com/",
    websiteLabel: "elenor-marketing.com",
  },

  ahmed: {
    name: "Ahmed Abdelhamid",
    title: "Executive Manager",
    avatar: "assets/ahmed-abdelhamid.webp",
    phone: "+201068683979",
    phoneLabel: "+20 106 868 3979",
    whatsapp: "+201068683979",
    whatsappRow: true,                         // WhatsApp as a row (icon left, number right), not the round icon
    email: "A.Abdelhamid@elenor-marketing.com",
    website: "https://elenor-marketing.com/",
    websiteLabel: "elenor-marketing.com",
  },

  nada: {
    name: "Nada Ali Khodair",
    title: "Content Creator & CEO Assistant",
    avatar: "assets/nada-ali-khodair.webp",
    phone: "+201201137272",
    phoneLabel: "+20 120 113 7272",
    whatsapp: "+201201137272",
    email: "n.ali@elenor-marketing.com",
    website: "https://www.elenor-marketing.com/",
    websiteLabel: "elenor-marketing.com",
  },
};

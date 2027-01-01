export const site = {
  name: "SVR Hume Pipes",
  legalName: "Sri Venkateshwara Hume Pipes",
  tagline: "Telangana's Trusted Manufacturer of RCC Hume Pipes",
  description:
    "SVR Hume Pipes (Sri Venkateshwara Hume Pipes) manufactures RCC hume pipes to IS 458:2021 at its plant in Hyderabad, Telangana. Serving PWD, Municipal, Irrigation and Infrastructure projects across Telangana.",
  /** Shown beside call and WhatsApp buttons. */
  serviceNote: "We supply only in Telangana.",
  url: "https://svrhumepipes.com",
  domain: "svrhumepipes.com",
  email: "svrhumepipes@gmail.com",
  phone: "+91-9014501596",
  phoneDisplay: "+91 90145 01596",
  /** WhatsApp only until calls work on it, then it replaces phone too (owner, 30 Dec 2026). */
  whatsapp: "919440055286",
  whatsappDisplay: "+91 94400 55286",
  founded: "2009",
  gst: "36AARFV2237K1ZN",
  address: {
    // Same place as the visiting card / signage: Majeedpur (V), Shamirpet (M). Lalgadi Malakpet
    // is the post office. PIN 500078 is on the ISO certificate and visiting card (owner confirmed 29 Dec 2026).
    street: "Majeedpur Village, Lalgadi Malakpet, Shamirpet Mandal",
    locality: "Medchal-Malkajgiri District",
    city: "Hyderabad",
    region: "Telangana",
    postalCode: "500078",
    country: "IN",
    countryName: "India",
    plusCode: "JHM9+GW Lalgadi Malakpet, Telangana",
    directions: "North of Shamirpet, off the Hyderabad-Karimnagar Rajiv Rahadari (SH-1)",
    latitude: 17.6342724,
    longitude: 78.5687868,
    mapUrl:
      "https://www.google.com/maps/place/SVR+HUME+PIPES/@17.6342724,78.5687868,17.42z",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3803.6!2d78.5687868!3d17.6342724!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb81819d3681ab%3A0xe9dc9409a15969f!2sSVR%20HUME%20PIPES!5e0!3m2!1sen!2sin!4v1700000000000",
  },
  hours: {
    weekdays: "Open 24 hours · All days of the week",
    sunday: "Site open 24 × 7, call anytime",
    schemaOpens: "00:00",
    schemaCloses: "23:59",
  },
  social: {
    instagram: "https://www.instagram.com/svrhumepipes",
    linkedin: "https://www.linkedin.com/company/svrhumepipes",
    facebook: "https://www.facebook.com/svrhumepipes",
  },
  // Other listings of this business, used as schema.org sameAs so search and AI engines
  // connect them to one entity. Keep name, address and phone identical on all of them.
  profiles: [
    "https://maps.app.goo.gl/DhAG1fMNv9W6rnBp9",
    "https://www.indiamart.com/venkateswara-humepipes/profile.html",
    "https://www.justdial.com/Hyderabad/Venkateshwara-Hume-Pipes-Majeedpur/040PXX40-XX40-200130090257-F4F7_BZDET",
  ],
  // What buyers call the product, all true synonyms for spun-cast RCC pipes.
  productNames: [
    "Hume Pipes",
    "RCC Pipes",
    "RCC Hume Pipes",
    "Spun Pipes",
    "RCC Spun Pipes",
    "Spun Concrete Pipes",
    "Cement Pipes",
    "Cement Concrete Pipes",
    "Concrete Pipes",
    "Culvert Pipes",
  ],
  telanganaDistricts: [
    "Adilabad", "Bhadradri Kothagudem", "Hanumakonda", "Hyderabad", "Jagtial", "Jangaon",
    "Jayashankar Bhupalpally", "Jogulamba Gadwal", "Kamareddy", "Karimnagar", "Khammam",
    "Kumuram Bheem Asifabad", "Mahabubabad", "Mahabubnagar", "Mancherial", "Medak",
    "Medchal-Malkajgiri", "Mulugu", "Nagarkurnool", "Nalgonda", "Narayanpet", "Nirmal",
    "Nizamabad", "Peddapalli", "Rajanna Sircilla", "Ranga Reddy", "Sangareddy", "Siddipet",
    "Suryapet", "Vikarabad", "Wanaparthy", "Warangal", "Yadadri Bhuvanagiri",
  ],
  keywords: [
    "hume pipes",
    "hume pipes hyderabad",
    "hume pipes in hyderabad",
    "hume pipes telangana",
    "rcc pipes",
    "rcc pipes hyderabad",
    "rcc hume pipes",
    "RCC hume pipes manufacturer hyderabad",
    "top hume pipes manufacturer telangana",
    "hume pipe manufacturers in hyderabad",
    "rcc pipes supplier telangana",
    "cement pipes hyderabad",
    "concrete pipes hyderabad",
    "drainage pipes manufacturer hyderabad",
    "NP2 hume pipes",
    "NP3 hume pipes",
    "NP4 hume pipes",
    "sewer pipes hyderabad",
    "IS 458 hume pipes",
    "spun concrete pipes",
    "culvert pipes hyderabad",
    "hume pipe price hyderabad",
    "SVR hume pipes",
    "hume pipe near me",
    "cement pipe near me",
    "cement pipe manufacturers near me",
    "hume pipe manufacturers near me",
    "rcc pipe manufacturers in hyderabad",
    "storm water drainage pipe dealer in telangana",
    "drainage pipe shop near me",
    "hume pipes shamirpet",
    "hume pipes medchal",
    "SVR RCC hume pipes",
    "Sri Venkateshwara hume pipes",
    "venkateshwara hume pipes hyderabad",
    "hume pipes near me",
    "rcc pipes near me",
    "cement pipes near me",
    "spun pipes",
    "spun pipes hyderabad",
    "rcc spun pipes",
    "cement pipes",
    "cement pipes telangana",
    "rcc pipes telangana",
    "hume pipes manufacturer telangana",
  ],
} as const;

export const whatsappLink = (
  msg = "Hi SVR Hume Pipes, I'm interested in RCC hume pipes. Please share pricing and availability."
) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

export const telLink = `tel:${site.phone.replace(/[^\d+]/g, "")}`;
export const mailLink = `mailto:${site.email}`;

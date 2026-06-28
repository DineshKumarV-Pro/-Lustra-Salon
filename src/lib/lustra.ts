export const LUSTRA = {
  name: "Lustra Salon",
  tagline: "Where Beauty Meets Elegance",
  phoneDisplay: "+91 99622 89694",
  phoneHref: "tel:+919962289694",
  whatsappNumber: "919962289694",
  address: "Phoenix Market City Road, Velachery, Chennai – 600042",
  addressFull: "Lustra Salon, Phoenix Market City Road, Velachery, Chennai – 600042, Tamil Nadu, India",
  hours: "9:00 AM – 9:00 PM · Open all days",
  email: "hello@lustrasalon.in",
  instagram: "https://instagram.com/lustrasalon",
  facebook: "https://facebook.com/lustrasalon",
  mapsEmbed:
    "https://www.google.com/maps?q=Phoenix+Market+City+Velachery+Chennai&output=embed",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=Phoenix+Market+City+Velachery+Chennai",
} as const;

export function waLink(message: string) {
  return `https://wa.me/${LUSTRA.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const contact = {
  primaryPhoneDisplay: "0500060140",
  primaryPhoneE164: "+966500060140",
  whatsappNumber: "966500060140",
  secondaryPhoneDisplay: "0565552145",
  secondaryPhoneE164: "+966565552145",
  email: "info@eqnaa.com",
  addressAr: "جدة - التحلية - برج البدر بلازا",
  addressEn: "Jeddah – Al Tahlia Street – Al Badr Tower Plaza",
  mapQuery: "جدة التحلية برج البدر بلازا Al Badr Tower Plaza Jeddah",
} as const;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${contact.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function mapEmbedSrc() {
  return `https://www.google.com/maps?q=${encodeURIComponent(contact.mapQuery)}&output=embed`;
}

export function mapLinkSrc() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.mapQuery)}`;
}

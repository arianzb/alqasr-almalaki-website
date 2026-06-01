// Central, locale-independent site constants. Public marketing info only.
export const SITE = {
  phoneDisplay: "+971 54 245 9097",
  phoneHref: "tel:+971542459097",
  whatsappHref: "https://wa.me/971542459097",
  email: "royalpalaceeventsae@gmail.com",
  mapQuery: "Coastal Building M04, Al Twar Fifth, Dubai, UAE",
  // OpenStreetMap embed is frameable without an API key (Google blocks framing).
  mapEmbed:
    "https://www.openstreetmap.org/export/embed.html?bbox=55.375%2C25.265%2C55.425%2C25.300&layer=mapnik&marker=25.2825%2C55.4000",
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=Coastal+Building+M04+Al+Twar+Fifth+Dubai",
  instagram: "https://instagram.com/",
};

export const mailtoHref = `mailto:${SITE.email}`;

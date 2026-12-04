/**
 * Single source of truth for business details used across the site, the
 * contact form and structured data.
 *
 * Only confirmed information is stored here. Fields marked null still need
 * confirmation from the business before they can be published.
 */
export const business = {
  name: 'Azhar Suhail Equipment Repairing',
  shortName: 'Azhar Suhail',
  tagline: 'Equipment repair workshop in Ras Al Khor, Dubai',

  phone: '+971505181836',
  phoneDisplay: '+971 50 518 1836',
  whatsapp: 'https://wa.me/971505181836',
  email: 'as.equiprepair@gmail.com',

  address: {
    street: '144 Ras Al Khor St',
    locality: 'Ras Al Khor Industrial Area',
    city: 'Dubai',
    country: 'United Arab Emirates',
    countryCode: 'AE',
    full: '144 Ras Al Khor St, Ras Al Khor Industrial Area, Dubai, United Arab Emirates',
  },

  mapLink:
    'https://www.google.com/maps?q=144+Ras+Al+Khor+St+-+Ras+Al+Khor+Industrial+Area+-+Dubai+-+United+Arab+Emirates',

  // Coordinates are taken from the Google Maps embed already used on the site.
  geo: {
    latitude: 25.1848633,
    longitude: 55.3440067,
  },

  // TODO: confirm with the business before publishing. The old site showed
  // both 20+ and 15+ years, so no number is displayed until it is verified.
  experienceYears: null,

  // TODO: confirm opening hours before adding them to the site or JSON-LD.
  openingHours: null,
};

export const telHref = `tel:${business.phone}`;
export const mailtoHref = `mailto:${business.email}`;

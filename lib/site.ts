/**
 * Central site configuration.
 *
 * TODO (client): replace the placeholder values below before going live.
 */
export const site = {
  name: "AZ TRUST SERT",
  // TODO: replace with the production domain once connected on Vercel.
  url: "https://aztrustsert.com",
  email: "sabitmammadov@aztrustsert.com",
  emailSecondary: "info@aztrustsert.com",
  // TODO: confirm phone numbers with the client.
  phoneLandline: "+994 12 490 14 09",
  phoneMobile: "+994 50 399 42 42",
  phoneLandlineHref: "tel:+994124901409",
  phoneMobileHref: "tel:+994503994242",
} as const;

export const locales = ["az", "en", "ru"] as const;

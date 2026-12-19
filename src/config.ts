/**
 * MOTORA site configuration.
 *
 * Every value below is intentionally blank in the demo. When the site is
 * handed to a real dealership, fill these in — the whole site (footer,
 * contact section, WhatsApp buttons, map) updates automatically.
 * Nothing in this demo is real client contact information.
 */
interface SiteConfig {
  whatsappNumber: string
  address: string
  email: string
  phone: string
  hours: string
  mapEmbedUrl: string
  social: { instagram: string; facebook: string; youtube: string }
}

export const siteConfig: SiteConfig = {
  /** International format, digits only, no "+". Example: "919876543210" */
  whatsappNumber: '',
  address: '',
  email: '',
  /** Display + dial number. Example: "+91 98765 43210" */
  phone: '',
  hours: '',
  /** Google Maps "Embed a map" iframe src URL. */
  mapEmbedUrl: '',
  social: {
    instagram: '',
    facebook: '',
    youtube: '',
  },
}

export const hasWhatsApp = siteConfig.whatsappNumber.trim().length > 0

export function whatsappLink(message: string): string {
  const text = encodeURIComponent(message)
  return hasWhatsApp
    ? `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`
    : `https://wa.me/?text=${text}`
}

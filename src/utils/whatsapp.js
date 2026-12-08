import { siteConfig } from '../data/site';
import { trackEvent } from './analytics';

/**
 * Builds a pre-filled WhatsApp wa.me link using either primary or secondary agency number.
 */
export function buildWhatsAppUrl({
  phoneIndex = 0,
  message,
} = {}) {
  const phone = siteConfig.contact.phones[phoneIndex] || siteConfig.contact.phones[0];
  const text = message || siteConfig.contact.defaultWhatsAppMessage;
  return `https://wa.me/${phone.wa}?text=${encodeURIComponent(text)}`;
}

/**
 * Formats the structured inquiry message from the Lead Generation form.
 */
export function buildInquiryMessage({
  name = '',
  brand = '',
  service = 'Reels',
  budget = '₹25k – ₹50k',
  message = '',
}) {
  const cleanName = name.trim() || 'there';
  const cleanBrand = brand.trim() || 'my brand';
  const cleanMsg = message.trim() ? ` ${message.trim()}.` : '';
  return `Hi Kalaarth team! I'm ${cleanName} from ${cleanBrand}. I'm interested in ${service}. My budget is ${budget}.${cleanMsg} Please get in touch.`;
}

/**
 * Opens WhatsApp and fires analytics event.
 */
export function openWhatsApp({
  phoneIndex = 0,
  message,
  source = 'unknown',
} = {}) {
  trackEvent('whatsapp_click', { source, phoneIndex });
  const url = buildWhatsAppUrl({ phoneIndex, message });
  window.open(url, '_blank', 'noopener,noreferrer');
}

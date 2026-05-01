export const WHATSAPP_NUMBER = "+971551164484";
export const CONTACT_EMAIL = "hello@justmovedubai.com";
export const BOOKING_URL = "https://calendly.com/accountinginuae";
export const COMPANY_NAME = "AccountingInUAE";
export const PHONE_DISPLAY = "+971 55 116 4484";
export const ADDRESS = "Dubai, UAE";

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER.replace("+", "")}?text=${encodeURIComponent(
  "Hello, I'd like to enquire about your accounting services."
)}`;

export function whatsappUrlForService(service: string) {
  return `https://wa.me/${WHATSAPP_NUMBER.replace("+", "")}?text=${encodeURIComponent(
    `Hello, I'm interested in your ${service} service.`
  )}`;
}

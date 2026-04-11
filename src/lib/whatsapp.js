const WHATSAPP_NUMBER = '256774178738';

export function buildWhatsappMessage({
  service,
  room,
  date,
  name,
  phone,
  guests,
  notes,
  priceLabel,
}) {
  return `Booking Request:
Service: ${service}
Room: ${room}
Date: ${date}
Name: ${name}
Phone: ${phone}
Guests: ${guests}
Price: ${priceLabel}
Notes: ${notes || 'None'}`;
}

export function openWhatsAppCheckout(message) {
  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
    '_blank',
    'noopener,noreferrer',
  );
}

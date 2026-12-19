export const WHATSAPP_NUMBER = '351910818918';
export const WHATSAPP_DISPLAY = '+351 910 818 918';
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const INSTAGRAM_HANDLE = '@gssena_gilmara';
export const INSTAGRAM_URL = 'https://www.instagram.com/gssena_gilmara/';

export function buildWhatsAppUrl(message?: string): string {
  const trimmed = message?.trim();
  if (!trimmed) {
    return WHATSAPP_BASE_URL;
  }
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(trimmed)}`;
}

export function wrapIndex(index: number, length: number): number {
  if (length <= 0) {
    return 0;
  }
  return ((index % length) + length) % length;
}

export function getRotatedItems<T>(items: readonly T[], startIndex: number): T[] {
  if (items.length === 0) {
    return [];
  }
  const normalized = wrapIndex(startIndex, items.length);
  return [...items.slice(normalized), ...items.slice(0, normalized)];
}

export function getServiceById<T extends { id: string }>(
  services: readonly T[],
  id: string
): T | undefined {
  return services.find((service) => service.id === id);
}

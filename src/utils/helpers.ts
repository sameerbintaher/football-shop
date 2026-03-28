/**
 * Format price in BDT (Bangladeshi Taka)
 */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-BD', {
    style: 'currency',
    currency: 'BDT',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

/**
 * Generate a unique SKU
 */
export function generateSKU(name: string): string {
  const prefix = name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 4);
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}-${random}`;
}

/**
 * Generate a slug from a string
 */
export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

/**
 * Bangladesh divisions
 */
export const BANGLADESH_DIVISIONS = [
  'Dhaka',
  'Chittagong',
  'Sylhet',
  'Rajshahi',
  'Khulna',
  'Barisal',
  'Rangpur',
  'Mymensingh',
] as const;

/**
 * Delivery charges by division
 */
export const DELIVERY_CHARGES: Record<string, number> = {
  'Dhaka': 60,
  'Chittagong': 120,
  'Sylhet': 150,
  'Rajshahi': 150,
  'Khulna': 150,
  'Barisal': 150,
  'Rangpur': 150,
  'Mymensingh': 120,
};

/**
 * Calculate wholesale discount
 */
export function calculateWholesaleDiscount(quantity: number, minWholesaleQty: number): number {
  if (quantity < minWholesaleQty) return 0;
  if (quantity >= 100) return 0.15; // 15% discount for 100+ units
  if (quantity >= 50) return 0.10;  // 10% discount for 50+ units
  if (quantity >= 20) return 0.05;  // 5% discount for 20+ units
  return 0.03; // 3% discount for wholesale minimum
}

/**
 * Validate Bangladesh phone number
 */
export function isValidBangladeshPhone(phone: string): boolean {
  const regex = /^(\+880|0)?1[3-9]\d{8}$/;
  return regex.test(phone.replace(/\s/g, ''));
}

/**
 * Format phone number to Bangladesh format
 */
export function formatPhoneNumber(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 11 && cleaned.startsWith('0')) {
    return `+88${cleaned}`;
  }
  if (cleaned.length === 10 && cleaned.startsWith('1')) {
    return `+880${cleaned}`;
  }
  return phone;
}

/**
 * Get time ago string
 */
export function timeAgo(date: Date): string {
  const seconds = Math.floor((new Date().getTime() - new Date(date).getTime()) / 1000);
  
  const intervals: Record<string, number> = {
    year: 31536000,
    month: 2592000,
    week: 604800,
    day: 86400,
    hour: 3600,
    minute: 60,
  };

  for (const [unit, secondsInUnit] of Object.entries(intervals)) {
    const interval = Math.floor(seconds / secondsInUnit);
    if (interval >= 1) {
      return `${interval} ${unit}${interval > 1 ? 's' : ''} ago`;
    }
  }
  
  return 'Just now';
}

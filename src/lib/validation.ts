export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
};

export const validatePhone = (phone: string): boolean => {
  const cleaned = phone.replace(/\D/g, '');
  return cleaned.length === 10;
};

export const formatPhoneForDisplay = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length !== 10) return phone;
  return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
};

export const formatPhoneForSMS = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, '');
  return cleaned.length === 10 ? `+1${cleaned}` : cleaned;
};

export const sanitizeInput = (input: string): string => {
  return input
    .trim()
    .replace(/[<>]/g, '')
    .replace(/javascript:/gi, '')
    .replace(/on\w+=/gi, '');
};

export const validateName = (name: string): boolean => {
  const trimmed = name.trim();
  const nameRegex = /^[a-zA-Z\s\-']+$/;
  return trimmed.length >= 2 && trimmed.length <= 50 && nameRegex.test(trimmed);
};

export const validatePackageName = (packageName: string): boolean => {
  const validPackages = ['Essential', 'Golden', 'Legacy'];
  return validPackages.includes(packageName);
};

export const validateTermValue = (term: string): boolean => {
  const validTerms = [
    'spring-2024', 'summer-2024', 'fall-2024',
    'spring-2025', 'summer-2025', 'fall-2025'
  ];
  return validTerms.includes(term);
};

export const isRateLimited = (key: string, maxAttempts: number = 5, windowMs: number = 15 * 60 * 1000): boolean => {
  const now = Date.now();
  const stored = localStorage.getItem(`rate_limit_${key}`);

  if (!stored) {
    localStorage.setItem(`rate_limit_${key}`, JSON.stringify({ count: 1, firstAttempt: now }));
    return false;
  }

  const { count, firstAttempt } = JSON.parse(stored);

  if (now - firstAttempt > windowMs) {
    localStorage.setItem(`rate_limit_${key}`, JSON.stringify({ count: 1, firstAttempt: now }));
    return false;
  }

  if (count >= maxAttempts) return true;

  localStorage.setItem(`rate_limit_${key}`, JSON.stringify({ count: count + 1, firstAttempt }));
  return false;
};

export interface BdPhoneValidationResult {
  valid: boolean;
  normalized: string;
  formattedLocal: string;
  error?: string;
}

/**
 * Validates Bangladesh mobile numbers in local (01XXXXXXXXX) or
 * international (+8801XXXXXXXXX / 8801XXXXXXXXX) format.
 * Valid operator prefixes in Bangladesh: 013, 014, 015, 016, 017, 018, 019.
 */
export function validateAndNormalizeBdPhone(input: string): BdPhoneValidationResult {
  const cleaned = input.replace(/[\s\-().]/g, '');

  let local11 = '';
  if (/^\+8801[3-9]\d{8}$/.test(cleaned)) {
    local11 = cleaned.slice(3);
  } else if (/^8801[3-9]\d{8}$/.test(cleaned)) {
    local11 = cleaned.slice(2);
  } else if (/^01[3-9]\d{8}$/.test(cleaned)) {
    local11 = cleaned;
  } else {
    return {
      valid: false,
      normalized: '',
      formattedLocal: '',
      error: 'Enter a valid Bangladesh mobile number (e.g., 01817-545869 or +8801817545869).',
    };
  }

  return {
    valid: true,
    normalized: `+88${local11}`,
    formattedLocal: `${local11.slice(0, 5)}-${local11.slice(5)}`,
  };
}

export function isFridayIsoDate(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCDay() === 5;
}

export function getTodayDhakaIsoDate(): string {
  try {
    const formatter = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Dhaka',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
    return formatter.format(new Date());
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

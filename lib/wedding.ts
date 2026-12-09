/** Couple details shared by the invitation site and the /admin link generator. */
export const WEDDING = {
  bride: 'Thilini',
  groom: 'Danusha',
} as const;

export const PREFIXES = ['Mr.', 'Mrs.', 'Miss', 'Mr. & Mrs.', 'Family', 'Dear'] as const;
export type Prefix = (typeof PREFIXES)[number];

/**
 * Combine prefix + name into the name shown to the guest.
 * "Family" becomes a suffix, and "Dear" adds nothing: the message greeting
 * already starts with "Dear", so it must never be doubled.
 */
export function formatDisplayName(prefix: string, name: string): string {
  const n = name.trim().replace(/\s+/g, ' ');
  if (!n) return '';
  switch (prefix) {
    case 'Family':
      return `${n} and Family`;
    case 'Dear':
    case '':
      return n;
    default:
      return `${prefix} ${n}`;
  }
}

/** {baseURL}/{displayName}, with the name safely URL-encoded. */
export function buildInviteLink(baseUrl: string, displayName: string): string {
  return `${baseUrl.replace(/\/+$/, '')}/${encodeURIComponent(displayName)}`;
}

export function buildInviteMessage(displayName: string, link: string): string {
  return `Dear ${displayName} ❤️

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${WEDDING.groom} & ${WEDDING.bride}`;
}

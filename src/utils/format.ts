const WIB_TIMEZONE = 'Asia/Jakarta';

export interface ParsedTitle {
  mediaTag: 'VIDEO' | 'FOTO' | null;
  cleanTitle: string;
}

export function parsePostTitle(rawTitle: string): ParsedTitle {
  const trimmed = rawTitle.trim();
  const match = trimmed.match(/^(VIDEO|FOTO)\s*:\s*(.+)$/i);
  if (!match) {
    return { mediaTag: null, cleanTitle: trimmed };
  }
  const tag = match[1].toUpperCase() === 'VIDEO' ? 'VIDEO' : 'FOTO';
  return { mediaTag: tag, cleanTitle: match[2].trim() };
}

export function formatCategoryLabel(name: string): string {
  if (!name) return '';
  // Convert camelCase like "gayaHidup" -> "Gaya Hidup"
  const spaced = name.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[-_]/g, ' ');
  return spaced.replace(/\b\w/g, (c) => c.toUpperCase());
}

export function formatRelativeTime(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '';

  const diffSeconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (diffSeconds < 60 && diffSeconds >= 0) return 'Baru saja';

  const diffMinutes = Math.floor(diffSeconds / 60);
  if (diffMinutes < 60 && diffMinutes > 0) return `${diffMinutes} menit lalu`;

  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24 && diffHours > 0) return `${diffHours} jam lalu`;

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7 && diffDays > 0) return `${diffDays} hari lalu`;

  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: WIB_TIMEZONE,
  }).format(date);
}

export function formatWibDateTime(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '';

  const datePart = new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: WIB_TIMEZONE,
  }).format(date);

  const timePart = new Intl.DateTimeFormat('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: WIB_TIMEZONE,
  })
    .format(date)
    .replace(':', '.');

  return `${datePart}, ${timePart} WIB`;
}

export function formatTodayIndonesian(): string {
  return new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: WIB_TIMEZONE,
  }).format(new Date());
}

/**
 * Upgrade low-resolution Detik/CNN thumbnails when possible for crisp lead display.
 */
export function upgradeThumbnailUrl(url: string, targetWidth = 800): string {
  if (!url) return '';
  if (url.includes('detik.net.id') && url.includes('w=')) {
    return url.replace(/w=\d+/, `w=${targetWidth}`);
  }
  return url;
}

export function getDomainFromUrl(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return 'sumber asli';
  }
}

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

/** Splits `text` around the first case-insensitive occurrence of `accent`. */
export function splitAccent(text: string, accent: string): [string, string, string] {
  if (!accent) return [text, '', ''];
  const i = text.toLowerCase().indexOf(accent.toLowerCase());
  if (i === -1) return [text, '', ''];
  return [text.slice(0, i), text.slice(i, i + accent.length), text.slice(i + accent.length)];
}

/** Rough perceptual lightness check for a hex color. */
export function isLightColor(hex: string): boolean {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const r = parseInt(full.slice(0, 2), 16) / 255;
  const g = parseInt(full.slice(2, 4), 16) / 255;
  const b = parseInt(full.slice(4, 6), 16) / 255;
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
  const lum = 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  return lum > 0.45;
}

export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to legacy path
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

/** Broadcasts a label to the custom cursor pill. */
export function setCursorLabel(label: string | null): void {
  window.dispatchEvent(new CustomEvent('za-cursor', { detail: { label } }));
}

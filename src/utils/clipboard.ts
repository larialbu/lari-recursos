export interface ClipboardResult {
  ok: boolean;
}

/**
 * Copies text to the system clipboard using the modern Clipboard API
 * with a fallback to a temporary textarea for restricted contexts.
 */
export async function copyToClipboard(text: string): Promise<ClipboardResult> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return { ok: true };
    } catch {
      // Fall through to execCommand fallback
    }
  }

  if (typeof document !== 'undefined') {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(textarea);
      return { ok: copied };
    } catch {
      return { ok: false };
    }
  }

  return { ok: false };
}

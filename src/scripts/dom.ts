import { parseNumber, validateNumber, type FieldRule } from '../lib/calc/money';

/** Read, validate and show the error for one numeric input. */
export function readField(root: ParentNode, name: string, rule: FieldRule, extra?: (v: number) => string | null) {
  const input = root.querySelector<HTMLInputElement>(`[name="${name}"]`)!;
  const value = parseNumber(input.value);
  let error = validateNumber(value, rule);
  if (!error && value !== null && extra) error = extra(value);
  // Do not nag about an empty required field until the user has visited it.
  const visible = error && (input.value.trim() !== '' || input.dataset.touched === 'true') ? error : '';
  const slot = document.getElementById(`${input.id}-error`);
  if (slot) slot.textContent = visible;
  input.setAttribute('aria-invalid', visible ? 'true' : 'false');
  return { value: value ?? 0, ok: !error, empty: value === null };
}

export function trackTouched(root: HTMLElement, update: () => void) {
  root.addEventListener('focusout', (e) => {
    if (e.target instanceof HTMLInputElement) {
      e.target.dataset.touched = 'true';
      update();
    }
  });
}

export function clearTouched(root: HTMLElement) {
  root.querySelectorAll('input').forEach((i) => delete i.dataset.touched);
}

export function setText(root: ParentNode, key: string, text: string) {
  const el = root.querySelector(`[data-out="${key}"]`);
  if (el) el.textContent = text;
}

/** Wire the Copy, Share and Print buttons. Nothing is sent to our servers. */
export function bindActions(root: HTMLElement, getText: () => string | null) {
  const status = root.querySelector<HTMLElement>('.action-status')!;
  const say = (message: string) => {
    status.textContent = message;
    window.setTimeout(() => (status.textContent = ''), 4000);
  };
  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      say('Copied to clipboard.');
    } catch {
      say('Copying is blocked in this browser. Please use Print instead.');
    }
  };
  root.addEventListener('click', async (e) => {
    const action = (e.target as HTMLElement).closest<HTMLElement>('[data-action]')?.dataset.action;
    if (!action) return;
    const text = getText();
    if (!text) return say('Complete the inputs first.');
    if (action === 'print') window.print();
    else if (action === 'copy') await copy(text);
    else if (action === 'share') {
      if (typeof navigator.share === 'function') {
        try {
          await navigator.share({ title: 'RateDekho estimate', text });
        } catch (err) {
          if ((err as Error).name !== 'AbortError') await copy(text);
        }
      } else await copy(text);
    }
  });
}

/** Simple proportional bar showing what makes up a total. */
export function drawBar(container: HTMLElement, parts: number[]) {
  const total = parts.reduce((a, b) => a + b, 0);
  Array.from(container.children).forEach((child, i) => {
    (child as HTMLElement).style.width = total > 0 ? `${((parts[i] ?? 0) / total) * 100}%` : '0';
  });
}

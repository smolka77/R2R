/**
 * Contact form on /kontakt/ – progressive enhancement.
 *
 * Without JS the form still works: the browser validates it natively and submits it either to
 * `company.formEndpoint` or (when that is empty) through a `mailto:` action.
 *
 * With JS:
 *  - native constraint validation, but with friendly Polish messages shown inline under each field
 *    (aria-invalid + aria-describedby) and a summary in the live region `.form-status`;
 *  - endpoint set   → POST FormData with fetch (Accept: application/json), success / error message;
 *  - endpoint empty → tries to open the visitor's e-mail app with a pre-filled message to company.email.
 *    The page cannot know whether an app opened (webmail users often have none), so the status is
 *    conditional and the fallback (address + full text to copy) is shown straight away. The mailto URL
 *    is kept under MAILTO_MAX characters – a longer message is cut, with a note, before navigating;
 *  - honeypot field (`_gotcha`): when a bot fills it we show success and send nothing;
 *  - `/kontakt/?usluga=<service id>` preselects the service.
 */

type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
type Messages = { missing?: string; type?: string; short?: string; long?: string; invalid?: string };
type FormValues = { imie: string; email: string; telefon: string; rodzaj: string; usluga: string; wiadomosc: string };

const MESSAGES: Record<string, Messages> = {
  imie: {
    missing: 'Podaj imię i nazwisko – będziemy wiedzieć, jak się do Ciebie zwracać.',
    long: 'Imię i nazwisko jest za długie.',
  },
  email: {
    missing: 'Podaj adres e-mail – na niego wyślemy odpowiedź.',
    type: 'Sprawdź adres e-mail – powinien wyglądać np. tak: jan.kowalski@firma.pl.',
  },
  telefon: {
    invalid: 'Sprawdź numer telefonu – wpisz co najmniej 9 cyfr, np. 600 000 000 lub +48 600 000 000.',
  },
  wiadomosc: {
    missing: 'Napisz kilka słów o swojej inwestycji.',
    short: 'Dodaj kilka szczegółów – wiadomość powinna mieć co najmniej 10 znaków.',
    long: 'Wiadomość jest bardzo długa – skróć ją lub wyślij szczegóły bezpośrednio e-mailem.',
  },
  zgoda: {
    missing: 'Zaznacz zgodę – bez niej nie możemy odpowiedzieć na zapytanie.',
  },
};

/** Older or alternative ids accepted in `?usluga=` (mapped to services[].id). */
const SERVICE_ALIASES: Record<string, string> = {
  doradztwo: 'doradztwo-techniczne',
};

/** Many mail handlers (Outlook on Windows among them) cut or reject mailto URLs around 2000 characters. */
const MAILTO_MAX = 1800;
const TRUNCATION_NOTE = '[…]\r\n\r\n[Treść skrócona automatycznie – wklej tutaj pełną wiadomość skopiowaną z formularza.]';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHARS_RE = /^[+\d\s().\/-]+$/;

const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
if (form) initContactForm(form);

/** Clipboard API first, then the legacy execCommand fallback (http, older browsers). */
async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none;';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    ta.remove();
    return ok;
  }
}

function initContactForm(form: HTMLFormElement) {
  const endpoint = (form.dataset.endpoint ?? '').trim();
  const email = form.dataset.email ?? '';
  const status = form.querySelector<HTMLElement>('[data-form-status]');
  const fallback = form.querySelector<HTMLElement>('[data-form-fallback]');
  const fallbackText = form.querySelector<HTMLElement>('[data-form-fallback-text]');
  const copyBtn = form.querySelector<HTMLButtonElement>('[data-copy-email]');
  const copyMsgBtn = form.querySelector<HTMLButtonElement>('[data-copy-message]');
  const copyStatus = form.querySelector<HTMLElement>('[data-copy-status]');
  const submitBtn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const submitLabel = form.querySelector<HTMLElement>('[data-submit-label]');
  const honeypot = form.querySelector<HTMLInputElement>('[data-honeypot]');
  const messageField = form.querySelector<HTMLTextAreaElement>('textarea[name="wiadomosc"]');
  const fields = Array.from(form.querySelectorAll<Field>('[data-validate]'));
  const defaultSubmitLabel = submitLabel?.textContent ?? '';
  let attempted = false;
  /** Full text of the last prepared e-mail (for "Kopiuj treść"). */
  let preparedBody = '';

  // JS takes over validation: inline messages instead of the browser's bubbles.
  form.noValidate = true;

  /* Preselect service from ?usluga=<id> ------------------------------------ */
  const requested = new URLSearchParams(window.location.search).get('usluga');
  const serviceSelect = form.querySelector<HTMLSelectElement>('select[name="usluga"]');
  if (requested && serviceSelect) {
    const preset = SERVICE_ALIASES[requested] ?? requested;
    const match = Array.from(serviceSelect.options).find((o) => o.dataset.id === preset || o.value === preset);
    if (match) serviceSelect.value = match.value;
  }

  /* Status + fallback -------------------------------------------------------- */
  const setStatus = (state: 'ok' | 'error' | 'info', text: string) => {
    if (!status) return;
    status.textContent = text;
    if (state === 'info') delete status.dataset.state;
    else status.dataset.state = state;
  };
  /** `null` hides the box; `withMessage` also offers copying the prepared e-mail text. */
  const showFallback = (text: string | null, withMessage = false) => {
    if (!fallback) return;
    fallback.hidden = text === null;
    if (text !== null && fallbackText) fallbackText.textContent = text;
    if (copyMsgBtn) copyMsgBtn.hidden = text === null || !withMessage || !preparedBody;
    if (copyStatus) copyStatus.textContent = '';
  };

  const flash = (btn: HTMLButtonElement, text: string) => {
    const original = btn.dataset.label ?? (btn.dataset.label = btn.textContent ?? '');
    btn.textContent = text;
    window.setTimeout(() => (btn.textContent = original), 2600);
  };
  const announce = (text: string) => {
    if (copyStatus) copyStatus.textContent = text;
  };

  copyBtn?.addEventListener('click', async () => {
    if (await copyText(email)) {
      flash(copyBtn, 'Skopiowano');
      announce('Adres e-mail skopiowany do schowka.');
    } else {
      // No clipboard access – select the address so it can be copied manually.
      const link = fallback?.querySelector('a[href^="mailto:"]');
      const selection = window.getSelection();
      if (link && selection) {
        const range = document.createRange();
        range.selectNodeContents(link);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      flash(copyBtn, 'Zaznaczono – skopiuj');
      announce('Nie udało się skopiować automatycznie – adres jest zaznaczony, skopiuj go skrótem klawiszowym.');
    }
    copyBtn.focus();
  });

  copyMsgBtn?.addEventListener('click', async () => {
    if (preparedBody && (await copyText(preparedBody))) {
      flash(copyMsgBtn, 'Skopiowano');
      announce('Pełna treść wiadomości skopiowana do schowka.');
      copyMsgBtn.focus();
    } else if (messageField) {
      // No clipboard access – select the message in the form instead.
      messageField.focus();
      messageField.select();
      flash(copyMsgBtn, 'Zaznaczono w formularzu');
      announce('Nie udało się skopiować automatycznie – treść jest zaznaczona w polu Wiadomość.');
    }
  });

  /* Validation --------------------------------------------------------------- */
  const messageFor = (el: Field): string => {
    el.setCustomValidity('');
    const m = MESSAGES[el.name] ?? {};
    const value = el.value.trim();

    if (el instanceof HTMLInputElement && el.type === 'checkbox') {
      return el.required && !el.checked ? m.missing ?? 'To pole jest wymagane.' : '';
    }
    if (el.required && !value) return m.missing ?? 'To pole jest wymagane.';
    if (!value) return '';

    if (el instanceof HTMLInputElement && el.type === 'email') {
      if (el.validity.typeMismatch || !EMAIL_RE.test(value)) return m.type ?? el.validationMessage;
    }
    if (el instanceof HTMLInputElement && el.type === 'tel') {
      const digits = value.replace(/\D/g, '');
      if (!PHONE_CHARS_RE.test(value) || digits.length < 9 || digits.length > 15) {
        return m.invalid ?? 'Sprawdź numer telefonu.';
      }
    }
    if (!(el instanceof HTMLSelectElement)) {
      const min = Number(el.getAttribute('minlength') ?? 0);
      const max = Number(el.getAttribute('maxlength') ?? 0);
      if (min && value.length < min) return m.short ?? el.validationMessage;
      if (max && value.length > max) return m.long ?? el.validationMessage;
    }
    return el.validity.valid ? '' : el.validationMessage;
  };

  const check = (el: Field): boolean => {
    const msg = messageFor(el);
    el.setCustomValidity(msg);
    const err = form.querySelector<HTMLElement>(`[data-error-for="${el.name}"]`);
    if (err) {
      err.textContent = msg;
      err.hidden = !msg;
    }
    if (msg) el.setAttribute('aria-invalid', 'true');
    else el.removeAttribute('aria-invalid');
    return !msg;
  };

  const clearErrors = () => {
    fields.forEach((el) => {
      el.setCustomValidity('');
      el.removeAttribute('aria-invalid');
      const err = form.querySelector<HTMLElement>(`[data-error-for="${el.name}"]`);
      if (err) {
        err.textContent = '';
        err.hidden = true;
      }
    });
  };

  const isField = (t: EventTarget | null): t is Field =>
    (t instanceof HTMLInputElement || t instanceof HTMLSelectElement || t instanceof HTMLTextAreaElement) &&
    t.hasAttribute('data-validate');

  // Live re-validation: once the visitor tried to send, or the field is already flagged.
  const onEdit = (e: Event) => {
    const t = e.target;
    if (isField(t) && (attempted || t.getAttribute('aria-invalid') === 'true')) check(t);
  };
  form.addEventListener('input', onEdit);
  form.addEventListener('change', onEdit);
  // Leaving a filled-in field: tell about mistakes early (but never nag about empty fields).
  form.addEventListener('focusout', (e) => {
    const t = e.target;
    if (isField(t) && !(t instanceof HTMLInputElement && t.type === 'checkbox') && t.value.trim()) check(t);
  });

  /* Values -------------------------------------------------------------------- */
  const val = (name: string) => (form.querySelector<Field>(`[name="${name}"]`)?.value ?? '').trim();
  const collect = (): FormValues => ({
    imie: val('imie'),
    email: val('email'),
    telefon: val('telefon'),
    rodzaj: val('rodzaj'),
    usluga: val('usluga'),
    wiadomosc: val('wiadomosc'),
  });
  const subjectFor = (d: FormValues) => (d.usluga ? `Zapytanie ze strony – ${d.usluga}` : 'Zapytanie ze strony');
  const bodyFor = (d: FormValues, message = d.wiadomosc) =>
    [
      `Imię i nazwisko: ${d.imie}`,
      `E-mail: ${d.email}`,
      `Telefon: ${d.telefon || '–'}`,
      `Rodzaj inwestycji: ${d.rodzaj || '–'}`,
      `Usługa: ${d.usluga || '–'}`,
      '',
      'Wiadomość:',
      message,
      '',
      '—',
      `Wiadomość przygotowana w formularzu kontaktowym na stronie ${window.location.host}.`,
    ].join('\r\n');

  const setBusy = (busy: boolean) => {
    form.setAttribute('aria-busy', String(busy));
    if (submitBtn) submitBtn.disabled = busy;
    if (submitLabel) submitLabel.textContent = busy ? 'Wysyłanie…' : defaultSubmitLabel;
  };

  /* Mode 1: e-mail app --------------------------------------------------------- */
  const mailtoFor = (d: FormValues, message?: string) =>
    `mailto:${email}?subject=${encodeURIComponent(subjectFor(d))}&body=${encodeURIComponent(bodyFor(d, message))}`;

  /** mailto URL ≤ MAILTO_MAX; a longer message is cut at a code point (never inside an emoji) with a note. */
  const buildMailto = (d: FormValues): { href: string; truncated: boolean } => {
    const full = mailtoFor(d);
    if (full.length <= MAILTO_MAX) return { href: full, truncated: false };
    const chars = Array.from(d.wiadomosc);
    const cut = (n: number) => `${chars.slice(0, n).join('').trimEnd()} ${TRUNCATION_NOTE}`;
    let lo = 0;
    let hi = chars.length;
    while (lo < hi) {
      const mid = Math.ceil((lo + hi) / 2);
      if (mailtoFor(d, cut(mid)).length <= MAILTO_MAX) lo = mid;
      else hi = mid - 1;
    }
    return { href: mailtoFor(d, cut(lo)), truncated: true };
  };

  const openMailApp = (d: FormValues) => {
    const { href, truncated } = buildMailto(d);
    preparedBody = bodyFor(d);

    // We cannot detect whether a mail app opened – say so honestly and offer the copy fallback at once.
    setStatus(
      'info',
      truncated
        ? 'Wiadomość jest długa, więc do e-maila trafi tylko jej początek. Jeśli otworzył się program pocztowy, wklej w miejsce oznaczonej notatki pełną treść (przycisk „Kopiuj treść” poniżej) i kliknij „Wyślij”.'
        : 'Jeśli otworzył się Twój program pocztowy, sprawdź przygotowaną wiadomość i kliknij „Wyślij” – dopiero wtedy do nas dotrze. Treść zostaje też w formularzu.',
    );
    showFallback(
      'Nic się nie otworzyło albo korzystasz z poczty w przeglądarce? Skopiuj adres i treść, a potem wyślij e-mail ze swojej skrzynki:',
      true,
    );
    window.location.href = href;
  };

  /* Mode 2: form endpoint -------------------------------------------------------- */
  const sendToEndpoint = async (d: FormValues) => {
    setBusy(true);
    setStatus('info', 'Wysyłamy wiadomość…');
    showFallback(null);
    try {
      const data = new FormData(form);
      data.set('_subject', subjectFor(d));
      const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      form.reset();
      clearErrors();
      attempted = false;
      preparedBody = '';
      setStatus('ok', 'Dziękujemy! Wiadomość została wysłana – odezwiemy się najszybciej, jak to możliwe.');
    } catch {
      preparedBody = bodyFor(d);
      setStatus('error', 'Nie udało się wysłać wiadomości. Spróbuj ponownie za chwilę albo skontaktuj się z nami bezpośrednio.');
      showFallback('Możesz też skopiować treść i napisać bezpośrednio na adres:', true);
    } finally {
      setBusy(false);
    }
  };

  /* Submit ---------------------------------------------------------------------- */
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (form.getAttribute('aria-busy') === 'true') return;
    attempted = true;

    const invalid = fields.filter((el) => !check(el));
    if (invalid.length) {
      setStatus(
        'error',
        invalid.length === 1
          ? 'Popraw zaznaczone pole i wyślij ponownie.'
          : `Popraw zaznaczone pola (${invalid.length}) i wyślij ponownie.`,
      );
      showFallback(null);
      invalid[0].focus();
      return;
    }

    // Bots fill hidden fields – pretend success, send nothing.
    if (honeypot && honeypot.value.trim()) {
      form.reset();
      clearErrors();
      setStatus('ok', 'Dziękujemy! Wiadomość została przyjęta.');
      return;
    }

    const values = collect();
    if (endpoint) void sendToEndpoint(values);
    else openMailApp(values);
  });
}

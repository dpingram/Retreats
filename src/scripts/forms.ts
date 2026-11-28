type Plausible = (event: string, opts?: { props?: Record<string, string> }) => void;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ATTR_KEY = 'lead_attribution';

function captureAttribution(): Record<string, string> {
  let stored: Record<string, string> = {};
  try {
    stored = JSON.parse(sessionStorage.getItem(ATTR_KEY) || '{}');
  } catch {
    stored = {};
  }
  const params = new URLSearchParams(location.search);
  const fresh: Record<string, string> = {};
  for (const k of ['utm_source', 'utm_medium', 'utm_campaign']) {
    const v = params.get(k);
    if (v) fresh[k] = v.slice(0, 100);
  }
  if (!stored.referrer && document.referrer) {
    try {
      stored.referrer = new URL(document.referrer).hostname;
    } catch {
      /* ignore */
    }
  }
  const merged = { ...stored, ...fresh };
  try {
    sessionStorage.setItem(ATTR_KEY, JSON.stringify(merged));
  } catch {
    /* storage unavailable: attribution simply not persisted */
  }
  return merged;
}

function setError(form: HTMLFormElement, name: string, message: string) {
  const el = form.querySelector<HTMLElement>(`[data-error-for="${name}"]`);
  const input = form.elements.namedItem(name) as HTMLInputElement | null;
  if (el) el.textContent = message;
  if (input) {
    if (message) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
  }
}

function validate(form: HTMLFormElement): string[] {
  const problems: string[] = [];
  const email = (form.elements.namedItem('email') as HTMLInputElement).value.trim();
  const consent = (form.elements.namedItem('consent') as HTMLInputElement).checked;

  if (!email) {
    setError(form, 'email', 'Enter your email address.');
    problems.push('email');
  } else if (!EMAIL_RE.test(email)) {
    setError(form, 'email', 'Enter a valid email address, for example name@example.com.');
    problems.push('email');
  } else setError(form, 'email', '');

  if (!consent) {
    setError(form, 'consent', 'Please tick the box to agree to be contacted.');
    problems.push('consent');
  } else setError(form, 'consent', '');

  return problems;
}

function showSuccess(form: HTMLFormElement, devMode: boolean) {
  const wrap = form.closest<HTMLElement>('[data-lead-wrap]')!;
  const success = wrap.querySelector<HTMLElement>('[data-success]')!;
  form.hidden = true;
  success.hidden = false;
  if (devMode) wrap.querySelector<HTMLElement>('[data-dev-banner]')!.hidden = false;
  wrap.querySelector<HTMLElement>('[data-success-heading]')!.focus();
}

async function onSubmit(event: SubmitEvent) {
  event.preventDefault();
  const form = event.currentTarget as HTMLFormElement;
  const type = form.dataset.leadForm || 'unknown';
  const endpoint = form.dataset.endpoint || '';
  const summary = form.querySelector<HTMLElement>('[data-error-summary]')!;
  const button = form.querySelector<HTMLButtonElement>('[data-submit]')!;
  summary.hidden = true;

  const problems = validate(form);
  if (problems.length) {
    summary.textContent = 'Please fix the highlighted fields and try again.';
    summary.hidden = false;
    (form.elements.namedItem(problems[0]) as HTMLElement).focus();
    return;
  }

  const data = new FormData(form);
  // Honeypot: bots fill it. Pretend success, send nothing.
  if ((data.get('company_website') as string)?.trim()) {
    showSuccess(form, false);
    return;
  }

  const payload = {
    form: type,
    submitted_at: new Date().toISOString(),
    page: location.pathname,
    email: String(data.get('email')).trim(),
    name: String(data.get('name') || '').trim(),
    role_sector: String(data.get('role_sector') || '').trim(),
    motivation: String(data.get('motivation') || '').trim(),
    price_comfort: String(data.get('price_comfort') || ''),
    departure: String(data.get('departure') || ''),
    marketing_consent: true,
    consent_text: form.dataset.consentText || '',
    attribution: captureAttribution(),
  };

  const devMode = endpoint === '';
  button.disabled = true;
  const originalLabel = button.textContent;
  button.textContent = 'Sending...';

  try {
    if (!devMode) {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`Endpoint responded ${res.status}`);
    }
    // Analytics receive the event name and form type only. Never form content.
    (window as unknown as { plausible?: Plausible }).plausible?.('Lead', { props: { form: type } });
    showSuccess(form, devMode);
  } catch {
    summary.textContent =
      'Sorry, something went wrong and your details were not sent. Please try again in a moment.';
    summary.hidden = false;
    button.disabled = false;
    button.textContent = originalLabel;
  }
}

export function initLeadForms() {
  document.querySelectorAll<HTMLFormElement>('form[data-lead-form]').forEach((form) => {
    if (form.dataset.bound) return;
    form.dataset.bound = '1';
    form.addEventListener('submit', onSubmit);
  });
}

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
  }
}

type FieldName = 'name' | 'email';

const EMAIL_PATTERN = /^[^\s@]+@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i;

const validators: Record<FieldName, (value: string) => string> = {
  name: (value) => (value ? '' : 'Please enter your name.'),
  email: (value) => {
    if (!value) return 'Please enter your email address.';
    if (value.length > 254 || !EMAIL_PATTERN.test(value)) return 'Please enter a valid email address, like name@store.com.';
    return '';
  },
};

export function initSignupForm(form: HTMLFormElement): void {
  window.dataLayer = window.dataLayer || [];

  const success = form.parentElement!.querySelector<HTMLElement>('[data-signup-success]')!;
  const submitButton = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const fields = (Object.keys(validators) as FieldName[]).map((name) => ({
    name,
    input: form.elements.namedItem(name) as HTMLInputElement,
    error: form.querySelector<HTMLElement>(`[data-error-for="${name}"]`)!,
  }));
  let submitted = false;

  const validateField = (field: (typeof fields)[number]): boolean => {
    const message = validators[field.name](field.input.value.trim());
    field.error.textContent = message;
    field.input.setAttribute('aria-invalid', String(Boolean(message)));
    return !message;
  };

  for (const field of fields) {
    field.input.addEventListener('input', () => {
      if (field.input.getAttribute('aria-invalid') === 'true') validateField(field);
    });
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (submitted) return;

    const invalid = fields.filter((field) => !validateField(field));
    if (invalid.length > 0) {
      invalid[0].input.focus();
      return;
    }

    submitted = true;
    submitButton.disabled = true;

    window.dataLayer.push({event: "generate_lead", plan: "starter"});

    const [name, email] = fields.map((field) => field.input.value.trim());
    success.querySelector('[data-success-name]')!.textContent = name;
    success.querySelector('[data-success-email]')!.textContent = email;
    form.hidden = true;
    success.hidden = false;
    success.focus();
  });
}

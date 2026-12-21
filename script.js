(() => {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const form = document.getElementById('waitlist-form');
  const emailInput = document.getElementById('email-input');
  const submitBtn = document.getElementById('notify-btn');
  const btnLabel = submitBtn?.querySelector('.btn-label');
  const formNote = document.getElementById('form-note');

  if (!form || !emailInput || !submitBtn || !formNote) return;

  const STORAGE_KEY = 'mist_and_memory_waitlist';
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const defaultNote = 'We’ll email you when the collection launches.';

  const setNote = (message, state = 'default') => {
    formNote.textContent = message;
    formNote.classList.remove('is-error', 'is-success');
    if (state === 'error') formNote.classList.add('is-error');
    if (state === 'success') formNote.classList.add('is-success');
  };

  emailInput.addEventListener('input', () => {
    emailInput.classList.remove('is-invalid');
    if (formNote.classList.contains('is-error')) {
      setNote(defaultNote);
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = emailInput.value.trim().toLowerCase();

    if (!email || !emailPattern.test(email)) {
      emailInput.classList.add('is-invalid');
      emailInput.focus();
      setNote('Please enter a valid email address.', 'error');
      return;
    }

    emailInput.classList.remove('is-invalid');
    submitBtn.disabled = true;

    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      if (Array.isArray(saved) && !saved.includes(email)) {
        saved.push(email);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
      }
    } catch {
      // Storage may be unavailable in private browsing contexts; still show confirmation.
    }

    submitBtn.classList.add('is-success');
    if (btnLabel) {
      btnLabel.textContent = 'You’re on the list';
    }
    emailInput.disabled = true;
    setNote(`Thank you — we’ll notify ${email} when Mist & Memory launches.`, 'success');
  });
})();

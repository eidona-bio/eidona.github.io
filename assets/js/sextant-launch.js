(() => {
  const form = document.querySelector('#sextant-launch .launch-form');
  if (!form) return;
  const status = document.getElementById('sextant-launch-status');
  const button = form.querySelector('button[type="submit"]');
  const email = form.querySelector('input[name="email"]');
  if (!status || !button || !email || !window.fetch) return;
  const originalLabel = button.textContent;
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    button.disabled = true;
    button.textContent = 'Signing up…';
    status.hidden = false;
    status.textContent = 'Saving your signup…';
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 45000);
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: {Accept: 'application/json'},
        body: new URLSearchParams(new FormData(form)),
        credentials: 'omit',
        cache: 'no-store',
        signal: controller.signal
      });
      const data = await response.json();
      if (!response.ok || data.ok !== true) {
        status.textContent = response.status === 400 ? 'Please check your email address and try again.' : 'We could not save your signup. Please try again.';
        return;
      }
      status.textContent = "Thank you for signing up. We'll let you know when Sextant goes live.";
      form.reset();
      form.hidden = true;
      // Some existing stylesheets override the browser's hidden rule.
      form.style.display = 'none';
    } catch (_) {
      status.textContent = 'We could not confirm your signup. Please try again.';
    } finally {
      clearTimeout(timer);
      button.disabled = false;
      button.textContent = originalLabel;
    }
  });
})();

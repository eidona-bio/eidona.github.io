/* Best-effort browser reachability check for the public platform link.
 * Browsers cannot inspect HTTP status from a cross-origin no-cors response.
 * To detect HTTP 5xx reliably, configure data-health-url on the link and
 * allow https://eidona.bio (and www) via CORS on that endpoint.
 */
(() => {
  const link = document.querySelector('.platform-link');
  const notice = document.querySelector('#platform-unavailable');
  const close = notice?.querySelector('.platform-notice-close');
  if (!link || !notice) return;

  close?.addEventListener('click', () => { notice.hidden = true; });

  let checking = false;
  link.addEventListener('click', async (event) => {
    // Respect Cmd/Ctrl/Shift clicks, middle clicks, and "open in new tab".
    // The actual href also works when JavaScript is disabled.
    if (event.defaultPrevented || event.button !== 0 ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    if (checking) return;
    checking = true;
    notice.hidden = true;
    link.classList.add('checking');
    link.setAttribute('aria-busy', 'true');

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4500);
    const healthUrl = link.dataset.healthUrl;

    try {
      // With no health endpoint, an opaque response can confirm network
      // reachability only. It CANNOT distinguish HTTP 200 from HTTP 503.
      const url = new URL(healthUrl || link.href);
      url.searchParams.set('_eidona_check', String(Date.now()));
      const response = await fetch(url.toString(), {
        mode: healthUrl ? 'cors' : 'no-cors',
        credentials: 'omit',
        cache: 'no-store',
        signal: controller.signal,
      });
      if (healthUrl && !response.ok) throw new Error('Platform health check failed');
      window.location.assign(link.href);
    } catch (_error) {
      notice.hidden = false;
      checking = false;
      link.classList.remove('checking');
      link.removeAttribute('aria-busy');
    } finally {
      clearTimeout(timeout);
    }
  });
})();

const $ = (id) => document.getElementById(id);

function launchGame(scheme, storeUrl, name) {
  const status = $('launchStatus');
  status.textContent = `Trying to open ${name}… If it does not open, the App Store page will be shown.`;
  let fallback = setTimeout(() => {
    status.textContent = `${name} did not open from the shortcut. Opening its App Store page…`;
    window.location.href = storeUrl;
  }, 1400);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearTimeout(fallback);
  }, { once: true });
  window.location.href = scheme;
}

$('launchFF').addEventListener('click', () =>
  launchGame('freefire://', 'https://apps.apple.com/app/id1300146617', 'Free Fire'));
$('launchMAX').addEventListener('click', () =>
  launchGame('freefiremax://', 'https://apps.apple.com/app/id1480516829', 'Free Fire MAX'));

$('sensitivityBtn').addEventListener('click', () => $('sensitivityBox').classList.toggle('hidden'));
$('smoothBtn').addEventListener('click', () => $('smoothBox').classList.toggle('hidden'));
$('copyValues').addEventListener('click', async () => {
  const values = 'General 95\nRed Dot 90\n2x Scope 85\n4x Scope 80\nSniper 50\nFree Look 75';
  try {
    await navigator.clipboard.writeText(values);
    $('copyValues').textContent = 'COPIED ✓';
  } catch {
    $('copyValues').textContent = 'COPY NOT AVAILABLE — SELECT VALUES MANUALLY';
  }
});

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}

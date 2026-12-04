// Lightweight production UI guard that deters casual source/asset scraping
// without interfering with form inputs, job applications, or accessibility.
export function initClientProtection(): void {
  if (!import.meta.env.PROD || typeof window === 'undefined') return;

  const isEditable = (target: EventTarget | null): boolean => {
    if (!(target instanceof HTMLElement)) return false;
    const tag = target.tagName;
    return (
      tag === 'INPUT' ||
      tag === 'TEXTAREA' ||
      tag === 'SELECT' ||
      target.isContentEditable ||
      Boolean(target.closest('input, textarea, select, [contenteditable="true"]'))
    );
  };

  // Deter casual right-click "Inspect / View Source / Save Image" outside form fields
  document.addEventListener('contextmenu', (event) => {
    if (isEditable(event.target)) return;
    event.preventDefault();
  });

  // Deter dragging logos, vector artwork, and images off the page
  document.addEventListener('dragstart', (event) => {
    const target = event.target;
    if (
      target instanceof HTMLElement &&
      (target.tagName === 'IMG' || target.tagName === 'SVG' || Boolean(target.closest('svg')))
    ) {
      event.preventDefault();
    }
  });

  // Deter common casual View Source / Save Page / DevTools keyboard shortcuts
  document.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    const ctrlOrMeta = event.ctrlKey || event.metaKey;

    if (event.key === 'F12') {
      event.preventDefault();
      return;
    }

    if (ctrlOrMeta && event.shiftKey && (key === 'i' || key === 'j' || key === 'c')) {
      event.preventDefault();
      return;
    }

    if (ctrlOrMeta && (key === 'u' || key === 's')) {
      event.preventDefault();
    }
  });
}

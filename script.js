// Local navigation enhancement only. No storage, analytics, cookies or network requests.
(() => {
  const links = [...document.querySelectorAll('.contents nav a')];
  if (!links.length || !('IntersectionObserver' in window)) return;
  const entries = links.map(link => [link, document.getElementById(link.hash.slice(1))]).filter(([, section]) => section);
  const visible = new Set();
  const mark = () => {
    const current = entries.find(([, section]) => visible.has(section));
    if (!current) return;
    for (const [link] of entries) {
      if (link === current[0]) { link.classList.add('active'); link.setAttribute('aria-current', 'location'); }
      else { link.classList.remove('active'); link.removeAttribute('aria-current'); }
    }
  };
  const observer = new IntersectionObserver(records => {
    for (const record of records) record.isIntersecting ? visible.add(record.target) : visible.delete(record.target);
    mark();
  }, { rootMargin: '0px 0px -65% 0px' });
  entries.forEach(([, section]) => observer.observe(section));
})();

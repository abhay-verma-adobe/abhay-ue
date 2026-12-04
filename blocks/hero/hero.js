function decorateCta(row, variant) {
  if (!row) return;

  const ctaLink = row.querySelector('a[href]');
  const ctaRows = [...row.querySelectorAll('p')];
  const ctaLabel = ctaRows.length
    ? ctaRows[ctaRows.length - 1].textContent.trim()
    : ctaLink?.textContent?.trim();

  if (!ctaLink || !ctaLabel) return;

  const button = document.createElement('a');
  button.className = `button ${variant}`;
  button.href = ctaLink.getAttribute('href');
  button.textContent = ctaLabel;

  if (ctaLink.title) button.title = ctaLink.title;
  if (ctaLink.target) button.target = ctaLink.target;
  if (ctaLink.rel) button.rel = ctaLink.rel;

  row.replaceChildren(button);
}

export default function decorate(block) {
  const rows = [...block.children];

  rows[0]?.classList.add('hero-image');
  rows[1]?.classList.add('hero-eyebrow');
  rows[2]?.classList.add('hero-description');
  rows[3]?.classList.add('hero-heading');
  rows[4]?.classList.add('hero-primary-cta');
  rows[5]?.classList.add('hero-secondary-cta');

  decorateCta(rows[4], 'accent');
  decorateCta(rows[5], 'secondary');

  const content = document.createElement('div');
  content.className = 'hero-content';

  for (let i = 1; i < rows.length; i += 1) {
    content.append(rows[i]);
  }

  block.append(content);
}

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

  const imageRow = rows[0];
  const eyebrowRow = rows[1];
  const headingRow = rows[2];
  const descriptionRow = rows[3];
  const primaryCtaRow = rows[4];
  const secondaryCtaRow = rows[5];

  imageRow?.classList.add('hero-image');
  eyebrowRow?.classList.add('hero-eyebrow');
  headingRow?.classList.add('hero-heading');
  descriptionRow?.classList.add('hero-description');
  primaryCtaRow?.classList.add('hero-primary-cta');
  secondaryCtaRow?.classList.add('hero-secondary-cta');

  decorateCta(primaryCtaRow, 'accent');
  decorateCta(secondaryCtaRow, 'secondary');

  const content = document.createElement('div');
  content.className = 'hero-content';

  [
    eyebrowRow,
    headingRow,
    descriptionRow,
    primaryCtaRow,
    secondaryCtaRow,
  ]
    .filter(Boolean)
    .forEach((row) => content.append(row));

  block.append(content);
}
export default function decorate(block) {
  const rows = [...block.children];

  rows[0]?.classList.add('hero-image');
  rows[1]?.classList.add('hero-eyebrow');
  rows[2]?.classList.add('hero-title');
  rows[3]?.classList.add('hero-description');
  rows[4]?.classList.add('hero-primary-cta');
  rows[5]?.classList.add('hero-secondary-cta');
}
import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  // load footer as fragment
  const footerMeta = getMetadata('footer');
  const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
  const fragment = await loadFragment(footerPath);

  // decorate footer DOM
  block.textContent = '';
  const footer = document.createElement('div');
  while (fragment.firstElementChild) footer.append(fragment.firstElementChild);

  const linksColumn = footer.querySelector('.columns > div > div:last-child');
  if (linksColumn) {
    const groups = [];
    let activeGroup = null;
    Array.from(linksColumn.children).forEach((child) => {
      if (child.tagName === 'H3') {
        activeGroup = document.createElement('div');
        activeGroup.classList.add('footer-link-group');
        if (child.id) activeGroup.classList.add(`footer-link-group-${child.id}`);
        groups.push(activeGroup);
      }

      if (!activeGroup) {
        activeGroup = document.createElement('div');
        activeGroup.classList.add('footer-link-group');
        groups.push(activeGroup);
      }

      activeGroup.append(child);
    });

    linksColumn.classList.add('footer-links-grid');
    linksColumn.replaceChildren(...groups);
  }

  footer.querySelectorAll('.columns :is(p, li):has(.icon)').forEach((item) => {
    const textNode = Array.from(item.childNodes).find((node) => node.nodeType === Node.TEXT_NODE);
    if (textNode) textNode.textContent = textNode.textContent.replace(/^\s*:\s*/, ' ');
  });

  block.append(footer);
}

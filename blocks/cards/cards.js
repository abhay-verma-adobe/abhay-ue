import { createOptimizedPicture } from '../../scripts/aem.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

export default function decorate(block) {
  const ul = document.createElement('ul');

  [...block.children].forEach((row) => {
    const hasContent = row.querySelector('picture, img') || row.textContent.trim();

    if (!hasContent) return;

    const li = document.createElement('li');

    moveInstrumentation(row, li);

    while (row.firstElementChild) {
      li.append(row.firstElementChild);
    }

    [...li.children].forEach((div) => {
      if (div.children.length === 1 && div.querySelector('picture')) {
        div.className = 'cards-card-image';
      } else {
        div.className = 'cards-card-body';
      }
    });

    const bodies = li.querySelectorAll('.cards-card-body');
    const lastBody = bodies[bodies.length - 1];

    let cardLink;

    if (lastBody) {
      const anchor = lastBody.querySelector('a');

      if (anchor) {
        cardLink = anchor.href;
        lastBody.remove();
      }
    }

    if (cardLink) {
      const wrapper = document.createElement('a');
      wrapper.href = cardLink;
      wrapper.className = 'cards-card-link';

      while (li.firstChild) {
        wrapper.append(li.firstChild);
      }

      li.append(wrapper);
    }

    ul.append(li);
  });

  ul.querySelectorAll('picture > img').forEach((img) => {
    const optimizedPicture = createOptimizedPicture(
      img.src,
      img.alt,
      false,
      [{ media: '(min-width: 900px)', width: '640' }, { width: '420' }],
    );

    moveInstrumentation(img, optimizedPicture.querySelector('img'));

    img.closest('picture').replaceWith(optimizedPicture);
  });

  block.replaceChildren(ul);
}

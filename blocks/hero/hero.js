const primaryLink = rows[4].querySelector('a');
const primaryText = rows[4].querySelectorAll('p')[1];

if (primaryLink && primaryText) {
  primaryLink.textContent = primaryText.textContent;
  rows[4].innerHTML = '';
  rows[4].append(primaryLink);
}

const secondaryLink = rows[5].querySelector('a');
const secondaryText = rows[5].querySelectorAll('p')[1];

if (secondaryLink && secondaryText) {
  secondaryLink.textContent = secondaryText.textContent;
  rows[5].innerHTML = '';
  rows[5].append(secondaryLink);
}
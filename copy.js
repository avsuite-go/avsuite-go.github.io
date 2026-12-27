/**
 * Copy the command beside a button, and show the result on the button for two seconds.
 * @param {HTMLButtonElement} button
 */
async function copyCommand(button) {
  const command = button.previousElementSibling;
  try {
    await navigator.clipboard.writeText(command.textContent);
    button.textContent = 'Copied';
  } catch {
    // The browser does not permit the copy. Select the text, so that the person can copy it.
    getSelection().selectAllChildren(command);
    button.textContent = 'Selected';
  }
  setTimeout(() => { button.textContent = 'Copy'; }, 2000);
}

for (const button of document.querySelectorAll('[data-copy]')) {
  button.addEventListener('click', () => copyCommand(button));
}

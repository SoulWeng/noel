export function initSurprises() {
  const dialog = document.getElementById('surpriseDialog');
  const openers = [document.getElementById('secretButton'), document.getElementById('treeSecret')];
  const close = document.getElementById('closeDialog');
  openers.forEach((button) => button.addEventListener('click', () => {
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }));
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}

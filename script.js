// Opens and closes the project detail views.
document.querySelectorAll('[data-open]').forEach(function (button) {
  button.addEventListener('click', function () {
    var dialog = document.getElementById(button.dataset.open);
    dialog.showModal();
    dialog.scrollTop = 0;
    document.body.classList.add('locked');
  });
});

document.querySelectorAll('dialog').forEach(function (dialog) {
  dialog.addEventListener('click', function (event) {
    // A click on the dialog element itself is a click on the backdrop.
    if (event.target === dialog || event.target.closest('[data-close]')) dialog.close();
  });
  dialog.addEventListener('close', function () {
    document.body.classList.remove('locked');
  });
});

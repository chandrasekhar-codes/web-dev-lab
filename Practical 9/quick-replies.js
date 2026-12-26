document.querySelectorAll('[data-question]').forEach(button => {
  button.addEventListener('click', () => {
    const input = document.querySelector('#message');
    input.value = button.dataset.question;
    input.focus();
  });
});

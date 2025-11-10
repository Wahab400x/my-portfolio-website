// Simple example: show alert when form is submitted
const form = document.querySelector('form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Thanks for reaching out!');
  form.reset();
});

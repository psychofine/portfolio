const form = document.getElementById('contact-form');
const email = document.getElementById('email');

email.addEventListener('input', () => {
  email.setCustomValidity(email.value && !email.value.includes('@')
    ? 'Укажите email с символом @.' : '');
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const body = 'Имя: ' + form.elements['name'].value + '\nEmail: ' + email.value +
    '\n\n' + form.elements['message'].value;
  const address = document.getElementById('email-link').getAttribute('href');
  window.location.href = address + '?subject=Сообщение&body=' + encodeURIComponent(body);
  document.getElementById('form-status').textContent = 'Отправьте письмо в почтовой программе.';
});

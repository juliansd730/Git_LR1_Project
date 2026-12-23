const helloButton = document.querySelector('#hello-button');
const helloMessage = document.querySelector('#hello-message');

helloButton.addEventListener('click', () => {
  helloMessage.textContent = 'Рад знакомству! Спасибо, что заглянули на страницу.';
});

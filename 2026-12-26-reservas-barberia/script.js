const form = document.querySelector('#booking-form');
const confirmation = document.querySelector('#confirmation');
const dateInput = form.elements.date;
dateInput.min = new Date().toISOString().split('T')[0];

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const date = new Date(`${data.get('date')}T12:00:00`).toLocaleDateString('es-ES', {
    weekday: 'long', day: 'numeric', month: 'long'
  });
  confirmation.textContent =
    `Gracias, ${data.get('name')}. Tu reserva de ${data.get('service')} ` +
    `queda anotada para el ${date} a las ${data.get('time')}.`;
  form.reset();
});

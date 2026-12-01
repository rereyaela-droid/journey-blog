// Contact page: turns the form into a pre-filled email.
const form = document.getElementById('contact-form');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent(`Message from ${data.get('name')}`);
  const body = encodeURIComponent(data.get('message'));
  window.location.href = `mailto:${form.dataset.email}?subject=${subject}&body=${body}`;
});

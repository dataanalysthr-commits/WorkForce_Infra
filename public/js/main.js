const toggle = document.querySelector('.mobile-toggle');
const menu = document.querySelector('.menu');
if (toggle && menu) toggle.addEventListener('click', () => menu.classList.toggle('open'));

async function submitForm(form, url) {
  const message = form.querySelector('.message');
  message.textContent = 'Submitting...';
  message.className = 'message';
  const data = Object.fromEntries(new FormData(form).entries());
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || 'Submission failed');
    message.textContent = result.message;
    message.classList.add('success');
    form.reset();
  } catch (error) {
    message.textContent = error.message;
    message.classList.add('error');
  }
}

document.querySelectorAll('[data-api]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    submitForm(form, form.dataset.api);
  });
});

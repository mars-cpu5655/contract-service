const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? '×' : '☰';
  });
}


// Floating application shortcut on every page
const applicationButton = document.createElement('a');
applicationButton.className = 'floating-application';
applicationButton.href = 'contacts.html#application-form';
applicationButton.innerHTML = '<span class="floating-application-icon">✉</span><span>Отправить анкету</span>';
applicationButton.setAttribute('aria-label', 'Перейти к анкете и отправить заявку');
document.body.appendChild(applicationButton);


// Submit the contact form asynchronously so visitors stay on this website.
const contactForm = document.querySelector('.application-form');
if (contactForm) {
  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalButtonText = submitButton ? submitButton.innerHTML : '';
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = 'Отправка...';
    }

    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: { Accept: 'application/json' }
      });

      if (response.ok) {
        const success = document.createElement('div');
        success.className = 'form-result form-result-success';
        success.setAttribute('role', 'status');
        success.innerHTML = '<strong>Спасибо! Заявка отправлена.</strong><p>Ваше обращение принято. Можно закрыть эту страницу.</p>';
        contactForm.replaceWith(success);
      } else {
        let message = 'Не удалось отправить заявку. Попробуйте ещё раз или позвоните по телефону +7 999 982-60-09.';
        try {
          const data = await response.json();
          if (data && data.errors && data.errors.length) {
            message = data.errors.map(error => error.message).join(' ');
          }
        } catch (_) {}
        let errorBox = contactForm.querySelector('.form-result-error');
        if (!errorBox) {
          errorBox = document.createElement('div');
          errorBox.className = 'form-result form-result-error form-wide';
          errorBox.setAttribute('role', 'alert');
          contactForm.prepend(errorBox);
        }
        errorBox.textContent = message;
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.innerHTML = originalButtonText;
        }
      }
    } catch (error) {
      let errorBox = contactForm.querySelector('.form-result-error');
      if (!errorBox) {
        errorBox = document.createElement('div');
        errorBox.className = 'form-result form-result-error form-wide';
        errorBox.setAttribute('role', 'alert');
        contactForm.prepend(errorBox);
      }
      errorBox.textContent = 'Ошибка соединения. Проверьте интернет и попробуйте ещё раз.';
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.innerHTML = originalButtonText;
      }
    }
  });
}

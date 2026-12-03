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

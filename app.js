(() => {
  const menu = document.querySelector('.menu');
  const links = document.querySelector('.links');
  if (menu && links) {
    menu.setAttribute('aria-expanded', 'false');
    menu.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      menu.textContent = open ? '×' : '☰';
    });
    links.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      links.classList.remove('open'); menu.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-label', 'Open menu'); menu.textContent = '☰';
    }));
  }

  const observer = ('IntersectionObserver' in window) ? new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } });
  }, { threshold: 0.12 }) : null;
  document.querySelectorAll('.reveal').forEach(el => observer ? observer.observe(el) : el.classList.add('visible'));
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  document.querySelectorAll('input[name="date"]').forEach(input => { input.min = localToday; });

  // Optional treatment preselection from service-card enquiry links.
  const treatmentById = { '1':'Dental implants', '2':'Root canal treatment', '3':'Teeth whitening', '4':'Braces and clear aligners', '5':'Cosmetic dentistry', '6':'General dentistry / check-up' };
  const serviceParam = new URLSearchParams(window.location.search).get('service');
  if (treatmentById[serviceParam]) {
    const select = document.querySelector('select[name="service"]');
    if (select) { const option = [...select.options].find(item => item.textContent.trim().toLowerCase() === treatmentById[serviceParam].toLowerCase()); if (option) select.value = option.value || option.textContent; }
  }

  document.querySelectorAll('form[data-whatsapp]').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const status = form.querySelector('[data-form-status]');
      if (!form.checkValidity()) { form.reportValidity(); return; }
      const data = new FormData(form);
      const digits = String(data.get('phone') || '').replace(/\D/g, '');
      const normalizedPhone = digits.length === 10 ? digits : (digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : '');
      if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
        const phone = form.querySelector('[name="phone"]');
        phone.setCustomValidity('Enter a valid 10-digit Indian mobile number.');
        phone.reportValidity(); phone.addEventListener('input', () => phone.setCustomValidity(''), { once: true });
        return;
      }
      const date = String(data.get('date') || '');
      if (date && date < localToday) {
        const dateInput = form.querySelector('[name="date"]');
        dateInput.setCustomValidity('Choose today or a future date.'); dateInput.reportValidity();
        dateInput.addEventListener('input', () => dateInput.setCustomValidity(''), { once: true }); return;
      }
      const lines = [
        'Hello Sample Dental Care, I would like to request an appointment.',
        `Patient name: ${data.get('name')}`,
        `Phone: ${data.get('phone')}`,
        `Email: ${data.get('email') || 'Not provided'}`,
        `Preferred treatment: ${data.get('service')}`,
        `Preferred date: ${date}`,
        `Preferred time: ${data.get('time')}`,
        `Additional message: ${data.get('message') || 'None'}`
      ];
      const url = 'https://wa.me/910000000000?text=' + encodeURIComponent(lines.join('\n'));
      const popup = window.open(url, '_blank');
      if (popup) popup.opener = null;
      if (status) {
        status.hidden = false;
        if (popup) {
          status.textContent = 'WhatsApp has been opened with your appointment details. Please review the message and tap Send. Your request is not sent until you send it in WhatsApp, and the clinic must reply to confirm an appointment.';
        } else {
          status.innerHTML = 'Your browser blocked the WhatsApp window. <a href="' + url + '" target="_blank" rel="noopener noreferrer">Open your prepared WhatsApp request here ↗</a>';
        }
        status.focus();
      }
    });
  });
})();

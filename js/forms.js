// ============================================
// Form Handling (using Formspree – replace with your endpoint)
// ============================================
document.addEventListener('DOMContentLoaded', function() {
  const forms = document.querySelectorAll('form[action^="https://formspree.io/"]');
  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;

      const data = new FormData(form);
      fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      })
      .then(response => {
        if (response.ok) {
          alert('Thank you! Your message has been sent.');
          form.reset();
        } else {
          alert('Oops! Something went wrong. Please try again.');
        }
      })
      .catch(() => {
        alert('Network error. Please check your connection.');
      })
      .finally(() => {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      });
    });
  });
});
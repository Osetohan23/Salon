// Minimal JS: mobile menu toggle, smooth-scroll, simple form feedback
document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menu-toggle');
  const navList = document.getElementById('nav-list');

  menuToggle?.addEventListener('click', () => {
    // toggle mobile nav visibility
    navList.style.display = navList.style.display === 'flex' ? 'none' : 'flex';
    navList.style.flexDirection = 'column';
    navList.style.gap = '0.5rem';
    navList.style.position = 'absolute';
    navList.style.right = '1rem';
    navList.style.top = '64px';
    navList.style.background = 'rgba(255,255,255,0.96)';
    navList.style.padding = '0.9rem';
    navList.style.borderRadius = '12px';
    navList.style.boxShadow = '0 10px 30px rgba(10,15,20,0.06)';
  });

  // smooth scroll for links with data-scroll or data-scroll-to
  document.querySelectorAll('a[data-scroll], button[data-scroll-to], a[data-scroll-to]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const target = el.dataset.scrollTo || el.getAttribute('href');
      if (!target) return;
      const node = document.querySelector(target);
      if (!node) return;
      const y = node.getBoundingClientRect().top + window.pageYOffset - 64; // account for sticky header
      window.scrollTo({top: y, behavior: 'smooth'});
      // close mobile nav if open
      if (window.innerWidth < 900 && navList.style.display === 'flex') {
        navList.style.display = 'none';
      }
    });
  });

  // simple form handler (mock)
  const form = document.getElementById('appointment-form');
  const feedback = document.getElementById('form-feedback');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    // small validation demo
    const name = form.querySelector('#name')?.value || '';
    if (name.trim().length < 2) {
      feedback.textContent = 'Please enter your full name';
      feedback.style.color = '#E04E4E';
      return;
    }
    feedback.textContent = 'Thanks! Your appointment request has been received — we will contact you shortly.';
    feedback.style.color = '#00796B';
    form.reset();
  });
});
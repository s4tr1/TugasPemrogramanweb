/* js/script.js */
(function(){
  // simple DOM helpers
  const $ = sel => document.querySelector(sel);
  const $$ = sel => Array.from(document.querySelectorAll(sel));

  // Toggle nav for small screens
  window.toggleNav = function() {
    const nav = document.querySelector('.nav');
    if (!nav) return;
    nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
  };

  // sticky header shadow on scroll
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Smooth scroll for internal links
  document.addEventListener('click', function(e){
    const a = e.target.closest('a');
    if (!a) return;
    const href = a.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  });

  // Reveal on scroll (simple)
  const revealEls = $$('.section, .service-card, .team-card, .testi-card, .card');
  const onScroll = () => {
    const trigger = window.innerHeight * 0.85;
    revealEls.forEach(el => {
      const top = el.getBoundingClientRect().top;
      if (top < trigger) {
        el.style.opacity = 1;
        el.style.transform = 'translateY(0)';
        el.style.transition = 'all .6s cubic-bezier(.2,.9,.2,1)';
      } else {
        el.style.opacity = 0;
        el.style.transform = 'translateY(12px)';
      }
    });
  };
  window.addEventListener('load', onScroll);
  window.addEventListener('scroll', onScroll);

  // Form validation for contact form (client-side)
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e){
      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const message = document.getElementById('message');
      let ok = true;
      [name, email, message].forEach(el => {
        if (!el.value.trim()) {
          el.style.borderColor = 'rgba(194,49,47,0.6)';
          ok = false;
        } else {
          el.style.borderColor = '';
        }
      });
      // rudimentary email check
      const re = /\S+@\S+\.\S+/;
      if (email.value && !re.test(email.value)) {
        email.style.borderColor = 'rgba(194,49,47,0.6)';
        ok = false;
      }
      if (!ok) {
        e.preventDefault();
        // show a small feedback if desired
        if (!document.querySelector('.alert.js-inline-error')) {
          const alert = document.createElement('div');
          alert.className = 'alert error js-inline-error';
          alert.textContent = 'Please fill all fields correctly.';
          contactForm.parentNode.insertBefore(alert, contactForm);
          setTimeout(()=> alert.remove(), 4000);
        }
      }
    });
  }

})();

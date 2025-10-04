(function(){
  const nav = document.getElementById('mainNav');
  const shrinkNav = () => window.scrollY > 10 ? nav.classList.add('navbar-shrink') : nav.classList.remove('navbar-shrink');
  shrinkNav();
  window.addEventListener('scroll', shrinkNav);

  // highlight active nav
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    if(link.getAttribute('href') === currentPage) link.classList.add('active');
  });

  // animated counters
  const counters = document.querySelectorAll('.count');
  let runOnce = false;
  const animateCounters = () => counters.forEach(el => {
    const target = +el.getAttribute('data-target');
    const duration = 1000;
    const start = performance.now();
    const step = now => {
      const progress = Math.min((now - start) / duration, 1);
      el.textContent = Math.floor(progress * target);
      if(progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting && !runOnce){ runOnce = true; animateCounters(); }
    });
  }, {threshold:.3});
  counters.forEach(c => observer.observe(c));

  // newsletter form
  const newsletter = document.getElementById('newsletter');
  if(newsletter){
    newsletter.addEventListener('submit', e=>{
      e.preventDefault();
      alert('Subscription successful! You’ll hear from me soon.');
      e.target.reset();
    });
  }

  // contact form
  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', e=>{
      e.preventDefault();
      if(!contactForm.checkValidity()){
        contactForm.classList.add('was-validated');
        return;
      }
      const toastEl = document.getElementById('formToast');
      new bootstrap.Toast(toastEl).show();
      contactForm.reset();
      contactForm.classList.remove('was-validated');
    });
  }

  // auto year in footer
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // animate on scroll
  if(window.AOS){ AOS.init({ once:true, duration:800, easing:'ease-in-out' }); }
})();

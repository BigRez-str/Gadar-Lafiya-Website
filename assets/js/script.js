(function () {
  var toggle = document.querySelector('.nav-toggle');
  var links = document.getElementById('nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  var yr = document.getElementById('year');
  if (yr) { yr.textContent = new Date().getFullYear(); }

  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.website && form.website.value) { return; }
      var name = form.name.value.trim();
      var email = form.email.value.trim();
      var org = form.org.value.trim();
      var topic = form.topic.value;
      var msg = form.message.value.trim();
      var body = 'Name: ' + name + '\nEmail: ' + email +
        '\nOrganisation: ' + org + '\nEnquiry type: ' + topic +
        '\n\n' + msg;
      window.location.href = 'mailto:info@gadar-lafiya-solutions.org' +
        '?subject=' + encodeURIComponent('Website enquiry: ' + topic) +
        '&body=' + encodeURIComponent(body);
    });
  }
})();

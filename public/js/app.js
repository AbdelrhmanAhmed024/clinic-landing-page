// ====== Language Toggle ======
let currentLang = 'ar';

function toggleLang() {
  currentLang = currentLang === 'ar' ? 'en' : 'ar';
  const btn = document.getElementById('langToggle');
  const html = document.documentElement;

  if (currentLang === 'en') {
    html.setAttribute('lang', 'en');
    html.setAttribute('dir', 'ltr');
    document.body.classList.add('ltr');
    btn.textContent = 'ع';
  } else {
    html.setAttribute('lang', 'ar');
    html.setAttribute('dir', 'rtl');
    document.body.classList.remove('ltr');
    btn.textContent = 'EN';
  }

  // Update all elements with data-ar / data-en
  document.querySelectorAll('[data-ar]').forEach(el => {
    const text = el.getAttribute(`data-${currentLang}`);
    if (text) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = text;
      } else if (el.tagName === 'OPTION') {
        el.textContent = text;
      } else {
        el.innerHTML = text;
      }
    }
  });

  // Update form direction
  document.querySelectorAll('input, select, textarea').forEach(el => {
    if (!el.hasAttribute('dir')) {
      el.style.direction = currentLang === 'ar' ? 'rtl' : 'ltr';
    }
  });

  // Update title
  document.title = currentLang === 'ar'
    ? 'د. أحمد سالم | عيادة الرعاية الصحية'
    : 'Dr. Ahmed Salem | Healthcare Clinic';
}

// ====== Mobile Menu ======
function toggleMenu() {
  const nav = document.getElementById('navLinks');
  nav.classList.toggle('open');
}

// Close menu on nav link click
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('open');
  });
});

// ====== Navbar Scroll ======
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ====== Set min date for booking ======
const dateInput = document.getElementById('date');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.min = today;
}

// ====== Booking Form ======
document.getElementById('bookingForm').addEventListener('submit', async function (e) {
  e.preventDefault();

  const btn = document.getElementById('submitBtn');
  const msg = document.getElementById('formMsg');

  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const email = document.getElementById('email').value.trim();
  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;
  const message = document.getElementById('message').value.trim();

  // Validation
  if (!name || !phone || !date || !time) {
    msg.className = 'form-msg error';
    msg.textContent = currentLang === 'ar'
      ? '⚠️ الرجاء ملء جميع الحقول المطلوبة'
      : '⚠️ Please fill all required fields';
    return;
  }

  // Loading state
  btn.disabled = true;
  btn.querySelector('span').textContent = currentLang === 'ar' ? 'جاري الحجز...' : 'Booking...';

  try {
    const response = await fetch('/api/appointment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, phone, email, date, time, message })
    });

    const data = await response.json();

    if (data.success) {
      msg.className = 'form-msg success';
      msg.textContent = currentLang === 'ar'
        ? '✅ تم حجز موعدك بنجاح! سنتواصل معك قريباً للتأكيد.'
        : '✅ Appointment booked successfully! We will contact you soon.';
      document.getElementById('bookingForm').reset();
    } else {
      throw new Error(data.message);
    }
  } catch (err) {
    msg.className = 'form-msg error';
    msg.textContent = currentLang === 'ar'
      ? '❌ حدث خطأ، يرجى المحاولة مرة أخرى'
      : '❌ An error occurred, please try again';
  } finally {
    btn.disabled = false;
    btn.querySelector('span').textContent = currentLang === 'ar'
      ? 'احجز موعدي الآن'
      : 'Book My Appointment';
  }
});

// ====== Scroll Animations ======
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.service-card, .info-card, .contact-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

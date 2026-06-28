// =============================================
//  VietExplore – script.js
//  JavaScript Functions:
//  1. Kiểm tra form liên hệ
//  2. Tìm kiếm tour
//  3. Lọc tour theo danh mục
//  4. Nút quay về đầu trang
//  5. Đổi giao diện sáng/tối
//  6. Modal xem chi tiết tour
//  7. Navbar scroll effect
// =============================================

// ── 1. FORM VALIDATION ────────────────────────────────
function submitForm() {
  let valid = true;

  // Reset trạng thái
  ['fullName', 'email', 'phone', 'message'].forEach(id => {
    const el = document.getElementById(id);
    el.classList.remove('is-invalid', 'is-valid');
    const err = document.getElementById('err' + id.charAt(0).toUpperCase() + id.slice(1));
    if (err) err.textContent = '';
  });

  const formAlert = document.getElementById('formAlert');
  formAlert.className = 'd-none';

  // Họ tên
  const name = document.getElementById('fullName').value.trim();
  if (name.length < 2) {
    setError('fullName', 'errName', 'Vui lòng nhập họ và tên (ít nhất 2 ký tự).');
    valid = false;
  } else {
    setValid('fullName');
  }

  // Email
  const email = document.getElementById('email').value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    setError('email', 'errEmail', 'Vui lòng nhập địa chỉ email hợp lệ.');
    valid = false;
  } else {
    setValid('email');
  }

  // Số điện thoại
  const phone = document.getElementById('phone').value.trim();
  const phoneRegex = /^(0|\+84)[3-9]\d{8}$/;
  if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
    setError('phone', 'errPhone', 'Số điện thoại không hợp lệ (VD: 0901 234 567).');
    valid = false;
  } else {
    setValid('phone');
  }

  // Nội dung
  const message = document.getElementById('message').value.trim();
  if (message.length < 10) {
    setError('message', 'errMessage', 'Vui lòng nhập nội dung (ít nhất 10 ký tự).');
    valid = false;
  } else {
    setValid('message');
  }

  if (valid) {
    formAlert.className = 'alert alert-success rounded-3 mb-3';
    formAlert.innerHTML = '<i class="bi bi-check-circle-fill me-2"></i>Gửi thành công! Chúng tôi sẽ liên hệ bạn sớm nhất. 🎉';
    // Reset form
    document.getElementById('fullName').value = '';
    document.getElementById('email').value = '';
    document.getElementById('phone').value = '';
    document.getElementById('message').value = '';
    document.getElementById('tourSelect').value = '';
    ['fullName', 'email', 'phone', 'message'].forEach(id => {
      document.getElementById(id).classList.remove('is-valid');
    });
    setTimeout(() => { formAlert.className = 'd-none'; }, 5000);
  } else {
    formAlert.className = 'alert alert-danger rounded-3 mb-3';
    formAlert.innerHTML = '<i class="bi bi-exclamation-triangle-fill me-2"></i>Vui lòng kiểm tra lại các trường bên dưới.';
  }
}

function setError(inputId, errId, msg) {
  const input = document.getElementById(inputId);
  const err = document.getElementById(errId);
  input.classList.add('is-invalid');
  input.classList.remove('is-valid');
  if (err) { err.textContent = msg; err.style.display = 'block'; }
}

function setValid(inputId) {
  const input = document.getElementById(inputId);
  input.classList.remove('is-invalid');
  input.classList.add('is-valid');
}


// ── 2 & 3. SEARCH + FILTER ────────────────────────────
let activeFilter = 'all';

function applyFilters() {
  const keyword = (document.getElementById('searchInput')?.value || '').toLowerCase().trim();
  const cards = document.querySelectorAll('.tour-card-wrap');
  let visible = 0;

  cards.forEach(card => {
    const name = (card.dataset.name || '').toLowerCase();
    const cat  = (card.dataset.category || '');

    const matchSearch = !keyword || name.includes(keyword);
    const matchFilter = activeFilter === 'all' || cat === activeFilter;

    if (matchSearch && matchFilter) {
      card.classList.remove('hidden');
      visible++;
    } else {
      card.classList.add('hidden');
    }
  });

  const noResult = document.getElementById('noResult');
  const countEl  = document.getElementById('tourCount');

  if (noResult) noResult.classList.toggle('d-none', visible > 0);
  if (countEl)  countEl.textContent = visible > 0 ? `Hiển thị ${visible} tour` : '';
}

// Search input event
document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }

  // Filter buttons
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      applyFilters();
    });
  });

  // Initial count
  applyFilters();
});


// ── 4. BACK TO TOP ────────────────────────────────────
window.addEventListener('scroll', () => {
  const btn = document.getElementById('backToTop');
  if (btn) btn.classList.toggle('visible', window.scrollY > 400);

  // Navbar scroll effect
  const nav = document.getElementById('mainNavbar');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 20);
});

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}


// ── 5. DARK / LIGHT THEME TOGGLE ──────────────────────
(function initTheme() {
  const saved = localStorage.getItem('vietexplore-theme') || 'light';
  document.body.setAttribute('data-theme', saved);
  updateThemeIcon(saved);
})();

document.getElementById('themeToggle')?.addEventListener('click', () => {
  const current = document.body.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.body.setAttribute('data-theme', next);
  localStorage.setItem('vietexplore-theme', next);
  updateThemeIcon(next);
});

function updateThemeIcon(theme) {
  const icon = document.querySelector('#themeToggle i');
  if (!icon) return;
  icon.className = theme === 'dark'
    ? 'bi bi-sun-fill'
    : 'bi bi-moon-stars-fill';
}


// ── 6. MODAL CHI TIẾT TOUR ───────────────────────────
function openModal(title, desc, price, duration, imgSrc) {
  document.getElementById('modalTitle').textContent    = title;
  document.getElementById('modalDesc').textContent     = desc;
  document.getElementById('modalPrice').textContent    = price;
  document.getElementById('modalDuration').textContent = duration;
  document.getElementById('modalImg').src              = imgSrc;
  document.getElementById('modalImg').alt              = title;

  const modal = new bootstrap.Modal(document.getElementById('tourModal'));
  modal.show();
}

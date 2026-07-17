/* =========================================================
   Brandly — Shared JavaScript
   ========================================================= */

/* ---------- Mobile Navigation ---------- */
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  // Highlight active nav link based on current page
  const currentPage = window.location.pathname.split('/').pop() || 'home.html';
  document.querySelectorAll('.nav-links a[data-page]').forEach(link => {
    if (link.dataset.page === currentPage) link.classList.add('active');
  });

  // Header shadow on scroll
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.style.boxShadow = window.scrollY > 10 ? '0 4px 20px rgba(17,24,39,0.06)' : 'none';
    });
  }

  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Init page-specific features
  if (document.getElementById('blogGrid')) initBlogPage();
  if (document.getElementById('articleContainer')) initBlogDetailPage();
  if (document.getElementById('loginForm')) initLoginForm();
  if (document.getElementById('registerForm')) initRegisterForm();
  if (document.getElementById('contactForm')) initContactForm();
  document.querySelectorAll('.toggle-pass').forEach(btn => btn.addEventListener('click', togglePasswordField));
  initScrollAnimations();
});

/* ---------- Toast ---------- */
function showToast(message, type = 'success') {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${type === 'success' ? '✅' : '⚠️'}</span><span>${message}</span>`;
  requestAnimationFrame(() => toast.classList.add('show'));
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 3500);
}

/* ---------- Scroll Animations ---------- */
function initScrollAnimations() {
  const items = document.querySelectorAll('.card, .blog-card, .team-card');
  if (!('IntersectionObserver' in window) || items.length === 0) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  items.forEach(item => observer.observe(item));
}

/* ---------- Password Toggle ---------- */
function togglePasswordField(e) {
  const btn = e.currentTarget;
  const input = document.getElementById(btn.dataset.target);
  if (!input) return;
  const isPass = input.type === 'password';
  input.type = isPass ? 'text' : 'password';
  btn.textContent = isPass ? 'Gizlət' : 'Göstər';
}

/* =========================================================
   BLOG DATA (shared between blog.html and blog-detail.html)
   ========================================================= */
const BLOG_POSTS = [
  {
    id: 1,
    title: 'Modern Veb Dizaynın 10 Əsas Prinsipi',
    category: 'Dizayn',
    author: 'Aysel Məmmədova',
    authorRole: 'UI/UX Dizayner',
    authorImg: 'https://images.pexels.com/photos/38366748/pexels-photo-38366748.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
    date: '12 Yanvar 2026',
    readTime: '6 dəq',
    image: 'https://images.pexels.com/photos/5052875/pexels-photo-5052875.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    excerpt: 'Müasir istifadəçi interfeysi yaratmaq üçün bilməli olduğunuz əsas dizayn prinsiplərini kəşf edin.',
    content: [
      { type: 'p', text: 'Veb dizayn sürətlə inkişaf edən bir sahədir və istifadəçilərin gözləntiləri il ərzində daim dəyişir. Bu məqalədə müasir və effektiv veb saytlar yaratmaq üçün lazım olan əsas prinsipləri araşdıracağıq.' },
      { type: 'h2', text: '1. Sadəlik hər şeydən vacibdir' },
      { type: 'p', text: 'Minimalist dizayn yanaşması istifadəçilərin diqqətini əsas məzmuna yönəltməyə kömək edir. Artıq elementlərdən qaçmaq və vizual iyerarxiyaya diqqət yetirmək lazımdır.' },
      { type: 'quote', text: '"Dizayn təkcə necə göründüyü deyil, necə işlədiyi ilə bağlıdır." — Steve Jobs' },
      { type: 'h2', text: '2. Responsiv Dizayn' },
      { type: 'p', text: 'Bu gün istifadəçilərin böyük əksəriyyəti mobil cihazlardan istifadə edir. Buna görə də hər layihə bütün ekran ölçülərinə uyğunlaşmalıdır.' },
      { type: 'list', items: ['Mobil-first yanaşma istifadə edin', 'Flexbox və Grid ilə çevik strukturlar qurun', 'Şəkilləri optimallaşdırın', 'Toxunma zonalarını böyük saxlayın'] },
      { type: 'h2', text: '3. Sürət və Performans' },
      { type: 'p', text: 'Gözəl dizayn yalnız sürətli yüklənərsə dəyərlidir. Şəkil sıxılması, lazy-loading və təmiz kod performansı artırır.' }
    ],
    tags: ['Dizayn', 'UI/UX', 'Trend']
  },
  {
    id: 2,
    title: 'JavaScript ilə Effektiv Kod Yazmağın Sirri',
    category: 'Proqramlaşdırma',
    author: 'Rəşad Əliyev',
    authorRole: 'Frontend Developer',
    authorImg: 'https://images.pexels.com/photos/33799456/pexels-photo-33799456.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
    date: '5 Yanvar 2026',
    readTime: '8 dəq',
    image: 'https://images.pexels.com/photos/5052851/pexels-photo-5052851.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    excerpt: 'Təmiz, sürətli və saxlanması asan JavaScript kodu yazmaq üçün praktiki məsləhətlər.',
    content: [
      { type: 'p', text: 'JavaScript müasir vebin əsasını təşkil edir. Amma böyük layihələrdə səliqəli kod yazmaq bacarıq tələb edir.' },
      { type: 'h2', text: 'Funksiyaları kiçik saxlayın' },
      { type: 'p', text: 'Hər funksiya yalnız bir işi yerinə yetirməlidir. Bu, kodun oxunmasını və test edilməsini asanlaşdırır.' },
      { type: 'h2', text: 'Adlandırmaya diqqət edin' },
      { type: 'p', text: 'Dəyişən və funksiya adları onların funksiyasını aydın izah etməlidir. Qısa müddətli qənaət uzunmüddətli çaşqınlığa səbəb ola bilər.' },
      { type: 'list', items: ['const və let istifadə edin, var-dan qaçın', 'Arrow function-lardan düzgün yerdə istifadə edin', 'Asinxron kodda async/await üstünlük verin'] }
    ],
    tags: ['JavaScript', 'Kod', 'Frontend']
  },
  {
    id: 3,
    title: 'Uğurlu Marka Yaratmağın Yol Xəritəsi',
    category: 'Marketinq',
    author: 'Nərmin Hüseynova',
    authorRole: 'Marketinq Meneceri',
    authorImg: 'https://images.pexels.com/photos/18351014/pexels-photo-18351014.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
    date: '28 Dekabr 2025',
    readTime: '5 dəq',
    image: 'https://images.pexels.com/photos/7693689/pexels-photo-7693689.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    excerpt: 'Güclü bir marka kimliyi yaratmaq üçün addım-addım strategiya bələdçisi.',
    content: [
      { type: 'p', text: 'Marka yalnız loqo deyil — o, müştərilərinizin sizinlə bağlı hiss etdiyi hər şeydir.' },
      { type: 'h2', text: 'Öz dəyərlərinizi müəyyən edin' },
      { type: 'p', text: 'Markanızın nəyi təmsil etdiyini bilmək, düzgün auditoriya ilə əlaqə qurmağın ilk addımıdır.' },
      { type: 'quote', text: '"Marka insanların sizin haqqınızda dediyi şeydir, siz otaqda olmayanda." — Jeff Bezos' },
      { type: 'h2', text: 'Tutarlılıq qalib gətirir' },
      { type: 'p', text: 'Bütün platformalarda eyni ton, rəng və mesajlaşma istifadə edərək tanınma yaradın.' }
    ],
    tags: ['Marketinq', 'Marka', 'Strategiya']
  },
  {
    id: 4,
    title: 'Uzaqdan İşləyərkən Məhsuldarlığı Artırmaq',
    category: 'Məhsuldarlıq',
    author: 'Aysel Məmmədova',
    authorRole: 'UI/UX Dizayner',
    authorImg: 'https://images.pexels.com/photos/38366748/pexels-photo-38366748.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
    date: '20 Dekabr 2025',
    readTime: '4 dəq',
    image: 'https://images.pexels.com/photos/5052857/pexels-photo-5052857.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    excerpt: 'Evdən işləyərkən diqqətinizi cəmləmək və məhsuldar qalmaq üçün sadə üsullar.',
    content: [
      { type: 'p', text: 'Uzaqdan iş çeviklik gətirsə də, diqqətin dağılması riski böyükdür. Aşağıdakı üsullar sizə kömək edə bilər.' },
      { type: 'list', items: ['Sabit iş saatları müəyyən edin', 'Ayrıca iş sahəsi yaradın', 'Pomodoro texnikasından istifadə edin', 'Fasilələri planlaşdırın'] },
      { type: 'h2', text: 'Kommunikasiyanı asanlaşdırın' },
      { type: 'p', text: 'Komanda ilə mütəmadi əlaqə saxlamaq uzaqdan işin ən vacib hissəsidir.' }
    ],
    tags: ['Məhsuldarlıq', 'Uzaqdan İş']
  },
  {
    id: 5,
    title: 'Startap Qurarkən Qaçınmalı Olduğunuz 7 Səhv',
    category: 'Biznes',
    author: 'Rəşad Əliyev',
    authorRole: 'Frontend Developer',
    authorImg: 'https://images.pexels.com/photos/33799456/pexels-photo-33799456.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
    date: '14 Dekabr 2025',
    readTime: '7 dəq',
    image: 'https://images.pexels.com/photos/7792771/pexels-photo-7792771.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    excerpt: 'Yeni sahibkarların ən çox etdiyi səhvlər və onlardan necə qaçmaq olar.',
    content: [
      { type: 'p', text: 'Startap qurmaq həyəcan verici olsa da, bir çox tələlərlə doludur. Bunları bilmək sizə vaxt və pul qənaət etdirə bilər.' },
      { type: 'h2', text: 'Bazarı araşdırmadan başlamaq' },
      { type: 'p', text: 'Məhsulunuzu inkişaf etdirmədən əvvəl real tələbatı yoxlamaq vacibdir.' },
      { type: 'h2', text: 'Maliyyəni səhv planlaşdırmaq' },
      { type: 'p', text: 'Nağd pul axınını izləmək və gözlənilməz xərclər üçün ehtiyat saxlamaq lazımdır.' }
    ],
    tags: ['Biznes', 'Startap']
  },
  {
    id: 6,
    title: 'SEO Optimallaşdırması üçün Praktiki Bələdçi',
    category: 'Marketinq',
    author: 'Nərmin Hüseynova',
    authorRole: 'Marketinq Meneceri',
    authorImg: 'https://images.pexels.com/photos/18351014/pexels-photo-18351014.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
    date: '2 Dekabr 2025',
    readTime: '6 dəq',
    image: 'https://images.pexels.com/photos/7320516/pexels-photo-7320516.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    excerpt: 'Saytınızın axtarış nəticələrində yüksəlməsi üçün əməli SEO addımları.',
    content: [
      { type: 'p', text: 'SEO uzunmüddətli trafik qazanmağın ən effektiv yollarından biridir. Bu bələdçidə əsas addımları izah edirik.' },
      { type: 'list', items: ['Açar sözləri düzgün araşdırın', 'Keyfiyyətli və unikal məzmun yazın', 'Sayt sürətini artırın', 'Mobil uyğunluğu təmin edin', 'Backlink strategiyası qurun'] },
      { type: 'h2', text: 'Nəticələri izləyin' },
      { type: 'p', text: 'Analitika alətləri ilə mütəmadi izləmə, strategiyanızı təkmilləşdirməyə imkan verir.' }
    ],
    tags: ['SEO', 'Marketinq', 'Trafik']
  }
];

/* ---------- Blog Listing Page ---------- */
function initBlogPage() {
  const grid = document.getElementById('blogGrid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const searchInput = document.getElementById('blogSearch');

  function renderPosts(posts) {
    if (posts.length === 0) {
      grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--gray-500);padding:40px 0;">Uyğun məqalə tapılmadı.</p>`;
      return;
    }
    grid.innerHTML = posts.map(post => `
      <article class="blog-card">
        <a href="blog-detail.html?id=${post.id}" class="thumb">
          <img src="${post.image}" alt="${post.title}" loading="lazy">
        </a>
        <div class="content">
          <span class="tag-pill">${post.category}</span>
          <h3><a href="blog-detail.html?id=${post.id}">${post.title}</a></h3>
          <p>${post.excerpt}</p>
          <div class="meta">
            <span>📅 ${post.date}</span>
            <span>⏱ ${post.readTime}</span>
          </div>
          <a href="blog-detail.html?id=${post.id}" class="read-more">Daha çox oxu</a>
        </div>
      </article>
    `).join('');
  }

  function applyFilters() {
    const activeCategory = document.querySelector('.filter-btn.active')?.dataset.category || 'all';
    const query = (searchInput?.value || '').toLowerCase().trim();
    const filtered = BLOG_POSTS.filter(post => {
      const matchCategory = activeCategory === 'all' || post.category === activeCategory;
      const matchSearch = post.title.toLowerCase().includes(query) || post.excerpt.toLowerCase().includes(query);
      return matchCategory && matchSearch;
    });
    renderPosts(filtered);
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilters();
    });
  });

  if (searchInput) searchInput.addEventListener('input', applyFilters);

  renderPosts(BLOG_POSTS);
}

/* ---------- Blog Detail Page ---------- */
function initBlogDetailPage() {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id')) || 1;
  const post = BLOG_POSTS.find(p => p.id === id) || BLOG_POSTS[0];
  const container = document.getElementById('articleContainer');

  document.title = `${post.title} — Brandly Blog`;

  const bodyHtml = post.content.map(block => {
    if (block.type === 'h2') return `<h2>${block.text}</h2>`;
    if (block.type === 'quote') return `<blockquote>${block.text}</blockquote>`;
    if (block.type === 'list') return `<ul>${block.items.map(i => `<li>${i}</li>`).join('')}</ul>`;
    return `<p>${block.text}</p>`;
  }).join('');

  container.innerHTML = `
    <div class="article-header fade-in">
      <span class="tag-pill">${post.category}</span>
      <h1>${post.title}</h1>
      <div class="meta" style="justify-content:center;margin-top:14px;">
        <span>✍️ ${post.author}</span>
        <span>📅 ${post.date}</span>
        <span>⏱ ${post.readTime}</span>
      </div>
      <img src="${post.image}" alt="${post.title}">
    </div>
    <div class="article-body fade-in">
      ${bodyHtml}
      <div class="article-tags">
        ${post.tags.map(t => `<span class="tag-pill">${t}</span>`).join('')}
      </div>
    </div>
    <div class="author-box fade-in">
      <img src="${post.authorImg}" alt="${post.author}">
      <div>
        <h4>${post.author}</h4>
        <p>${post.authorRole}</p>
      </div>
    </div>
  `;

  // Related posts
  const relatedContainer = document.getElementById('relatedPosts');
  if (relatedContainer) {
    const related = BLOG_POSTS.filter(p => p.id !== post.id && p.category === post.category).slice(0, 3);
    const fallback = related.length ? related : BLOG_POSTS.filter(p => p.id !== post.id).slice(0, 3);
    relatedContainer.innerHTML = fallback.map(p => `
      <article class="blog-card">
        <a href="blog-detail.html?id=${p.id}" class="thumb">
          <img src="${p.image}" alt="${p.title}" loading="lazy">
        </a>
        <div class="content">
          <span class="tag-pill">${p.category}</span>
          <h3><a href="blog-detail.html?id=${p.id}">${p.title}</a></h3>
          <p>${p.excerpt}</p>
          <a href="blog-detail.html?id=${p.id}" class="read-more">Daha çox oxu</a>
        </div>
      </article>
    `).join('');
  }
}

/* =========================================================
   FORM VALIDATION
   ========================================================= */
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(inputEl, errorEl, message) {
  inputEl.classList.add('error');
  if (errorEl) { errorEl.textContent = message; errorEl.classList.add('show'); }
}

function clearError(inputEl, errorEl) {
  inputEl.classList.remove('error');
  if (errorEl) errorEl.classList.remove('show');
}

/* ---------- Login Form ---------- */
function initLoginForm() {
  const form = document.getElementById('loginForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
    const email = document.getElementById('loginEmail');
    const password = document.getElementById('loginPassword');
    const emailErr = document.getElementById('loginEmailError');
    const passErr = document.getElementById('loginPasswordError');

    clearError(email, emailErr);
    clearError(password, passErr);

    if (!validateEmail(email.value.trim())) {
      showError(email, emailErr, 'Zəhmət olmasa düzgün e-poçt daxil edin.');
      valid = false;
    }
    if (password.value.trim().length < 6) {
      showError(password, passErr, 'Şifrə ən azı 6 simvol olmalıdır.');
      valid = false;
    }

    if (valid) {
      showToast('Uğurla daxil oldunuz! Yönləndirilirsiniz…');
      form.querySelector('button[type="submit"]').textContent = 'Yüklənir...';
      setTimeout(() => { window.location.href = 'home.html'; }, 1200);
    }
  });
}

/* ---------- Register Form ---------- */
function initRegisterForm() {
  const form = document.getElementById('registerForm');
  const passwordInput = document.getElementById('regPassword');
  const strengthBars = document.querySelectorAll('#strengthMeter span');

  if (passwordInput && strengthBars.length) {
    passwordInput.addEventListener('input', () => {
      const val = passwordInput.value;
      let score = 0;
      if (val.length >= 6) score++;
      if (/[A-Z]/.test(val)) score++;
      if (/[0-9]/.test(val)) score++;
      if (/[^A-Za-z0-9]/.test(val)) score++;
      strengthBars.forEach((bar, i) => {
        bar.style.background = i < score ? (score < 2 ? '#ef4444' : score < 4 ? '#f59e0b' : '#10b981') : 'var(--gray-200)';
      });
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const name = document.getElementById('regName');
    const email = document.getElementById('regEmail');
    const password = document.getElementById('regPassword');
    const confirm = document.getElementById('regConfirm');
    const terms = document.getElementById('regTerms');

    const nameErr = document.getElementById('regNameError');
    const emailErr = document.getElementById('regEmailError');
    const passErr = document.getElementById('regPasswordError');
    const confirmErr = document.getElementById('regConfirmError');
    const termsErr = document.getElementById('regTermsError');

    [name, email, password, confirm].forEach(i => clearError(i, document.getElementById(i.id + 'Error')));
    if (termsErr) termsErr.classList.remove('show');

    if (name.value.trim().length < 3) {
      showError(name, nameErr, 'Ad ən azı 3 simvol olmalıdır.');
      valid = false;
    }
    if (!validateEmail(email.value.trim())) {
      showError(email, emailErr, 'Zəhmət olmasa düzgün e-poçt daxil edin.');
      valid = false;
    }
    if (password.value.trim().length < 6) {
      showError(password, passErr, 'Şifrə ən azı 6 simvol olmalıdır.');
      valid = false;
    }
    if (confirm.value !== password.value || confirm.value === '') {
      showError(confirm, confirmErr, 'Şifrələr uyğun gəlmir.');
      valid = false;
    }
    if (terms && !terms.checked) {
      if (termsErr) termsErr.classList.add('show');
      valid = false;
    }

    if (valid) {
      showToast('Qeydiyyat uğurla tamamlandı!');
      form.querySelector('button[type="submit"]').textContent = 'Yüklənir...';
      setTimeout(() => { window.location.href = 'login.html'; }, 1200);
    }
  });
}

/* ---------- Contact Form ---------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const name = document.getElementById('contactName');
    const email = document.getElementById('contactEmail');
    const subject = document.getElementById('contactSubject');
    const message = document.getElementById('contactMessage');

    [name, email, subject, message].forEach(i => clearError(i, document.getElementById(i.id + 'Error')));

    if (name.value.trim().length < 2) { showError(name, document.getElementById('contactNameError'), 'Adınızı daxil edin.'); valid = false; }
    if (!validateEmail(email.value.trim())) { showError(email, document.getElementById('contactEmailError'), 'Düzgün e-poçt daxil edin.'); valid = false; }
    if (subject.value.trim().length < 3) { showError(subject, document.getElementById('contactSubjectError'), 'Mövzu daxil edin.'); valid = false; }
    if (message.value.trim().length < 10) { showError(message, document.getElementById('contactMessageError'), 'Mesaj ən azı 10 simvol olmalıdır.'); valid = false; }

    const successBox = document.getElementById('contactSuccess');

    if (valid) {
      successBox.classList.add('show');
      form.reset();
      showToast('Mesajınız uğurla göndərildi!');
      setTimeout(() => successBox.classList.remove('show'), 5000);
    }
  });
}

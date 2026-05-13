const body = document.body;
const themeBtn = document.getElementById('themeToggle');

function initTheme() {
  const saved = localStorage.getItem('theme') || 'dark';
  body.classList.toggle('light', saved === 'light');
  updateThemeIcon();
}

function toggleTheme() {
  body.classList.toggle('light');
  localStorage.setItem('theme', body.classList.contains('light') ? 'light' : 'dark');
  updateThemeIcon();
}

function updateThemeIcon() {
  if (themeBtn) themeBtn.textContent = body.classList.contains('light') ? '🌙' : '☀️';
}

if (themeBtn) themeBtn.addEventListener('click', toggleTheme);
initTheme();

window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');
  if (nav) nav.style.boxShadow = window.scrollY > 20 ? '0 4px 30px rgba(0,0,0,0.3)' : 'none';
});

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const category = btn.dataset.filter;
    document.querySelectorAll('.event-card').forEach(card => {
      const cat = card.dataset.category || 'all';
      card.style.display = (category === 'all' || cat === category) ? 'block' : 'none';
    });
  });
});

const searchInput = document.getElementById('searchInput');
if (searchInput) {
  searchInput.addEventListener('input', () => {
    const q = searchInput.value.toLowerCase();
    document.querySelectorAll('.event-card').forEach(card => {
      const name = card.querySelector('.card-title')?.textContent.toLowerCase() || '';
      card.style.display = name.includes(q) ? 'block' : 'none';
    });
  });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.event-card, .stat-card, .img-card, .team-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const pass = document.getElementById('loginPass').value;
    if (!email || !pass) { showToast('Please fill in all fields.', 'error'); return; }
    if (pass.length < 4) { showToast('Incorrect password.', 'error'); return; }
    const existingUser = JSON.parse(localStorage.getItem('tv_user') || '{}');
    const first = existingUser.first || 'Hina';
    const last = existingUser.last || 'Imran';
    const user = { first, last, email };
    localStorage.setItem('tv_user', JSON.stringify(user));
    if (document.getElementById('rememberMe')?.checked) {
      localStorage.setItem('tv_remember', email);
    }
    showToast('Welcome back! Redirecting...', 'success');
    setTimeout(() => window.location.href = '/pages/dashboard.html', 1500);
  });
  const remembered = localStorage.getItem('tv_remember');
  if (remembered) document.getElementById('loginEmail').value = remembered;
}

const signupForm = document.getElementById('signupForm');
if (signupForm) {
  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const first = document.getElementById('firstName').value.trim();
    const last = document.getElementById('lastName').value.trim();
    const email = document.getElementById('signEmail').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const pass = document.getElementById('signPass').value;
    const confirm = document.getElementById('signConfirm').value;
    if (!first || !last || !email || !pass) { showToast('Please fill all required fields.', 'error'); return; }
    if (pass.length < 8) { showToast('Password must be at least 8 characters.', 'error'); return; }
    if (pass !== confirm) { showToast('Passwords do not match!', 'error'); return; }
    if (!document.getElementById('agreeTerms').checked) { showToast('Please agree to the Terms of Service.', 'error'); return; }
    const user = { first, last, email, phone };
    localStorage.setItem('tv_user', JSON.stringify(user));
    showToast('Account created! Welcome aboard, ' + first + '!', 'success');
    setTimeout(() => window.location.href = '/pages/dashboard.html', 1500);
  });
}

const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const firstName = document.getElementById('cFirstName')?.value.trim();
    const email = document.getElementById('cEmail')?.value.trim();
    const message = document.getElementById('cMessage')?.value.trim();
    if (!firstName || !email || !message) { showToast('Please fill all required fields.', 'error'); return; }
    const msgs = JSON.parse(localStorage.getItem('tv_messages') || '[]');
    msgs.push({ from: firstName, email, topic: document.getElementById('cTopic')?.value, message, time: new Date().toLocaleString() });
    localStorage.setItem('tv_messages', JSON.stringify(msgs));
    if (document.getElementById('copyMe')?.checked) {
      showToast('Message sent! A copy has been noted for ' + email, 'success');
    } else {
      showToast("Message sent! We'll get back to you soon.", 'success');
    }
    contactForm.reset();
  });
}

document.querySelectorAll('.faq-item').forEach(item => {
  item.addEventListener('click', () => {
    const answer = item.querySelector('.faq-a');
    const icon = item.querySelector('.faq-q span');
    const isOpen = answer.classList.contains('open');
    document.querySelectorAll('.faq-a').forEach(a => a.classList.remove('open'));
    document.querySelectorAll('.faq-q span').forEach(s => s.textContent = '+');
    if (!isOpen) {
      answer.classList.add('open');
      if (icon) icon.textContent = '−';
    }
  });
});

function showToast(message, type = 'success') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = type === 'success' ? 'toast toast-success' : 'toast toast-error';
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}
// ========== LOGIN PAGE ==========
const forgotPass = document.getElementById('forgotPass');
if (forgotPass) {
  forgotPass.addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('forgotModal').classList.add('open');
  });
  document.getElementById('closeForgot').addEventListener('click', () => {
    document.getElementById('forgotModal').classList.remove('open');
  });
  document.getElementById('sendReset').addEventListener('click', () => {
    const email = document.getElementById('resetEmail').value;
    if (!email) { showToast('Please enter your email.', 'error'); return; }
    showToast('Password reset link sent to ' + email, 'success');
    document.getElementById('forgotModal').classList.remove('open');
  });
  document.getElementById('googleLogin').addEventListener('click', () => {
    showToast('Redirecting to Google Sign In...', 'success');
    setTimeout(() => { localStorage.setItem('tv_user', JSON.stringify({name:'Google User', email:'user@gmail.com'})); window.location.href = 'dashboard.html'; }, 1500);
  });
  document.getElementById('fbLogin').addEventListener('click', () => {
    showToast('Redirecting to Facebook Sign In...', 'success');
    setTimeout(() => { localStorage.setItem('tv_user', JSON.stringify({name:'Facebook User', email:'user@facebook.com'})); window.location.href = 'dashboard.html'; }, 1500);
  });
}

// ========== SIGNUP PAGE ==========
const googleSignup = document.getElementById('googleSignup');
if (googleSignup) {
  googleSignup.addEventListener('click', () => {
    showToast('Redirecting to Google Sign Up...', 'success');
    setTimeout(() => { localStorage.setItem('tv_user', JSON.stringify({name:'Google User', email:'user@gmail.com'})); window.location.href = 'dashboard.html'; }, 1500);
  });
  document.getElementById('fbSignup').addEventListener('click', () => {
    showToast('Redirecting to Facebook Sign Up...', 'success');
    setTimeout(() => { localStorage.setItem('tv_user', JSON.stringify({name:'Facebook User', email:'user@facebook.com'})); window.location.href = 'dashboard.html'; }, 1500);
  });
}

// ========== EVENTS PAGE ==========
function addToWishlist(name, date, venue, price, icon) {
  const wishlist = JSON.parse(localStorage.getItem('tv_wishlist') || '[]');
  const exists = wishlist.find(w => w.name === name);
  if (exists) { showToast(name + ' is already in your wishlist!', 'error'); return; }
  wishlist.push({ id: Date.now(), name, date, venue, price, icon });
  localStorage.setItem('tv_wishlist', JSON.stringify(wishlist));
  showToast(name + ' added to wishlist! ❤️', 'success');
}

// ========== EVENT DETAIL PAGE ==========
function updateWidgetTotal() {
  const price = parseFloat(document.getElementById('widgetTicketType').value);
  const qty = parseInt(document.getElementById('widgetQty').value);
  const typeText = document.getElementById('widgetTicketType').options[document.getElementById('widgetTicketType').selectedIndex].text.split(' —')[0];
  const sub = price * qty;
  const fee = 6;
  const tax = parseFloat((sub * 0.08).toFixed(2));
  const total = sub + fee + tax;
  document.getElementById('widgetLineLabel').textContent = typeText + ' × ' + qty;
  document.getElementById('widgetLinePrice').textContent = '$' + sub.toFixed(2);
  document.getElementById('widgetTax').textContent = '$' + tax.toFixed(2);
  document.getElementById('widgetTotal').textContent = '$' + total.toFixed(2);
}

function addDetailToWishlist() {
  const wishlist = JSON.parse(localStorage.getItem('tv_wishlist') || '[]');
  const exists = wishlist.find(w => w.name === 'Summer Beats Music Festival');
  if (exists) { showToast('Already in your wishlist!', 'error'); return; }
  wishlist.push({ id: Date.now(), name: 'Summer Beats Music Festival', date: 'June 15, 2025', venue: 'Madison Square Garden, NY', price: 89, icon: '🎵' });
  localStorage.setItem('tv_wishlist', JSON.stringify(wishlist));
  showToast('Added to Wishlist! ❤️', 'success');
}

// ========== PAYMENT PAGE ==========
const paymentPage = document.getElementById('payNowBtn');
if (paymentPage) {
  const prices = { gen: 89, vip: 199, back: 399 };
  const qtys = { gen: 1, vip: 1, back: 0 };
  let activeMethod = 'card';
  let promoApplied = false;

  function changeQty(type, delta) {
    qtys[type] = Math.max(0, qtys[type] + delta);
    document.getElementById(type).textContent = qtys[type];
    updateSummary();
  }
  function selectTicket(type) {
    document.querySelectorAll('.ticket-type-card').forEach(c => c.classList.remove('selected-ticket'));
    document.getElementById('card-' + type).classList.add('selected-ticket');
    updateSummary();
  }
  function selectMethod(method) {
    activeMethod = method;
    document.querySelectorAll('.pay-method').forEach(m => m.classList.remove('active-method'));
    document.getElementById('pm-' + method).classList.add('active-method');
    const cardFields = document.getElementById('cardFields');
    const altField = document.getElementById('altPayField');
    if (method === 'card') {
      cardFields.style.display = 'block';
      altField.innerHTML = '';
    } else {
      cardFields.style.display = 'none';
      const labels = { paypal: '📱 Enter your PayPal email', apple: '🍎 Authenticate with Apple Pay on your device', crypto: '₿ Enter your crypto wallet address' };
      const placeholders = { paypal: 'paypal@email.com', apple: 'Touch ID / Face ID required', crypto: '0x1234...abcd' };
      altField.innerHTML = '<div class="form-group"><label class="form-label">' + labels[method] + '</label><input class="form-input" placeholder="' + placeholders[method] + '" /></div>';
    }
  }
  function updateSummary() {
    const names = { gen: 'General Admission', vip: 'VIP Access', back: 'Backstage Pass' };
    let html = ''; let sub = 0;
    Object.keys(qtys).forEach(k => {
      if (qtys[k] > 0) { const line = prices[k] * qtys[k]; sub += line; html += '<div class="summary-line"><span>' + names[k] + ' × ' + qtys[k] + '</span><span>$' + line.toFixed(2) + '</span></div>'; }
    });
    const fee = 12; const tax = parseFloat((sub * 0.08).toFixed(2)); let total = sub + fee + tax;
    html += '<div class="summary-line"><span>Booking Fee</span><span>$' + fee.toFixed(2) + '</span></div>';
    html += '<div class="summary-line"><span>Tax (8%)</span><span>$' + tax.toFixed(2) + '</span></div>';
    if (promoApplied) { const disc = parseFloat((total * 0.10).toFixed(2)); total -= disc; html += '<div class="summary-line"><span>Promo Discount (10%)</span><span>-$' + disc.toFixed(2) + '</span></div>'; }
    document.getElementById('summaryLines').innerHTML = html;
    document.getElementById('summaryTotal').textContent = '$' + total.toFixed(2);
  }
  function applyPromo() {
    const code = document.getElementById('promoInput').value.toUpperCase().trim();
    if (promoApplied) { showToast('Promo already applied!', 'error'); return; }
    if (code === 'SAVE10') { promoApplied = true; updateSummary(); showToast('Promo applied! 10% discount added.', 'success'); }
    else { showToast('Invalid promo code.', 'error'); }
  }
  function processPayment() {
    const first = document.getElementById('payFirst').value.trim();
    const last = document.getElementById('payLast').value.trim();
    const email = document.getElementById('payEmail').value.trim();
    if (!first || !last || !email) { showToast('Please fill in all personal details.', 'error'); return; }
    if (activeMethod === 'card') {
      const num = document.getElementById('cardNum').value.replace(/\s/g,'');
      const expiry = document.getElementById('cardExpiry').value.trim();
      const cvv = document.getElementById('cardCvv').value.trim();
      const name = document.getElementById('cardName').value.trim();
      if (num.length < 16) { showToast('Please enter a valid 16-digit card number.', 'error'); return; }
      if (!expiry) { showToast('Please enter card expiry date.', 'error'); return; }
      if (cvv.length < 3) { showToast('Please enter a valid CVV.', 'error'); return; }
      if (!name) { showToast('Please enter name on card.', 'error'); return; }
    }
    let hasTickets = Object.values(qtys).some(q => q > 0);
    if (!hasTickets) { showToast('Please select at least 1 ticket.', 'error'); return; }
    const savedTickets = JSON.parse(localStorage.getItem('tv_tickets') || '[]');
    const names = { gen: 'General Admission', vip: 'VIP Access', back: 'Backstage Pass' };
    Object.keys(qtys).forEach(k => {
      if (qtys[k] > 0) { savedTickets.push({ id: Date.now() + Math.random(), name: 'Summer Beats Music Festival', type: names[k], qty: qtys[k], price: prices[k], date: 'June 15, 2025', venue: 'Madison Square Garden, NY', status: 'confirmed' }); }
    });
    localStorage.setItem('tv_tickets', JSON.stringify(savedTickets));
    showToast('Processing payment...', 'success');
    setTimeout(() => {
      showToast('🎉 Payment Successful! Tickets sent to ' + email, 'success');
      const activity = JSON.parse(localStorage.getItem('tv_activity') || '[]');
      activity.unshift({ icon: '🎟️', type: 'blue', text: 'Tickets purchased: Summer Beats Festival', time: 'Just now' });
      localStorage.setItem('tv_activity', JSON.stringify(activity));
    }, 2000);
  }
  document.getElementById('cardNum').addEventListener('input', function() {
    this.value = this.value.replace(/\D/g,'').replace(/(.{4})/g,'$1 ').trim().slice(0,19);
  });
  const cardExpiry = document.getElementById('cardExpiry');
  if (cardExpiry) cardExpiry.addEventListener('input', function() {
    this.value = this.value.replace(/\D/g,'').replace(/^(\d{2})(\d)/, '$1 / $2').slice(0,7);
  });
  updateSummary();
}

// ========== DASHBOARD PAGE ==========
// [Dashboard ka poora JS jo tune upar dekha <script>
  function getStock() {
    const def = [
      { id: 1, name: 'Summer Beats Festival', cat: '🎵 Music', qty: 142, price: 89, date: '2025-06-15', venue: 'Madison Square Garden', status: 'Active' },
      { id: 2, name: 'Global Tech Summit', cat: '💻 Tech', qty: 58, price: 199, date: '2025-07-02', venue: 'Silicon Valley', status: 'Active' },
      { id: 3, name: 'Championship Finals', cat: '🏆 Sports', qty: 9, price: 55, date: '2025-07-20', venue: 'National Stadium, Chicago', status: 'Low Stock' },
      { id: 4, name: 'Modern Art Gala', cat: '🎨 Arts', qty: 0, price: 45, date: '2025-08-05', venue: 'MoMA, New York', status: 'Sold Out' },
      { id: 5, name: 'Food & Wine Festival', cat: '🍽️ Food', qty: 310, price: 35, date: '2025-08-18', venue: 'Grant Park, Chicago', status: 'Active' },
      { id: 6, name: 'Neon Nights Concert', cat: '🎵 Music', qty: 77, price: 75, date: '2025-09-03', venue: 'The Fonda Theatre, LA', status: 'Active' }
    ];
    return JSON.parse(localStorage.getItem('tv_stock') || JSON.stringify(def));
  }
  function saveStock(data) { localStorage.setItem('tv_stock', JSON.stringify(data)); }

  function getActivity() {
    const def = [
      { icon: '➕', type: 'green', text: 'New stock inserted: Jazz Night 2025 (50 tickets @ $60)', time: 'Today, 10:42 AM' },
      { icon: '✏️', type: 'yellow', text: 'Stock updated: Championship Finals — price $50→$55', time: 'Today, 9:15 AM' },
      { icon: '🎟️', type: 'blue', text: '42 tickets sold: Summer Beats Festival', time: 'Yesterday, 8:00 PM' },
      { icon: '🗑️', type: 'red', text: 'Record deleted: Old Comedy Night', time: 'Yesterday, 3:30 PM' },
      { icon: '⚠️', type: 'yellow', text: 'Low stock alert: Championship Finals — 9 tickets left', time: '2 days ago' },
      { icon: '➕', type: 'green', text: 'New stock: Food & Wine Festival (400 tickets @ $35)', time: '3 days ago' }
    ];
    return JSON.parse(localStorage.getItem('tv_activity') || JSON.stringify(def));
  }
  function saveActivity(data) { localStorage.setItem('tv_activity', JSON.stringify(data)); }

  function getNotifications() {
    const def = [
      { id: 1, text: 'Championship Finals is running low on stock — only 9 tickets left!', time: 'Just now', read: false },
      { id: 2, text: 'Modern Art Gala is sold out.', time: '1 hour ago', read: false },
      { id: 3, text: 'Payment confirmed for Summer Beats Festival.', time: '2 hours ago', read: false },
      { id: 4, text: 'New event added: Jazz Night 2025', time: '5 hours ago', read: true },
      { id: 5, text: 'Your profile was updated successfully.', time: 'Yesterday', read: true }
    ];
    return JSON.parse(localStorage.getItem('tv_notifs') || JSON.stringify(def));
  }
  function saveNotifications(data) { localStorage.setItem('tv_notifs', JSON.stringify(data)); }

  function showSection(id) {
    document.querySelectorAll('.dash-section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
    const sec = document.getElementById('section-' + id);
    if (sec) sec.classList.add('active');
    document.querySelectorAll('.sidebar-link').forEach(l => {
      if (l.getAttribute('onclick') === "showSection('" + id + "')") l.classList.add('active');
    });
    if (id === 'stock') renderStockTable();
    if (id === 'update') populateSelects();
    if (id === 'delete') populateSelects();
    if (id === 'tickets') renderTickets();
    if (id === 'wishlist') renderWishlist();
    if (id === 'calendar') renderCalendar();
    if (id === 'cart') renderCart();
    if (id === 'notifications') renderNotifications();
    if (id === 'reports') renderReports();
    if (id === 'analytics') renderAnalytics();
    if (id === 'profile') loadProfile();
  }

  function updateStats() {
    const stock = getStock();
    const totalQty = stock.reduce((a, b) => a + b.qty, 0);
    const lowCount = stock.filter(s => s.qty > 0 && s.qty <= 15).length;
    const totalVal = stock.reduce((a, b) => a + (b.qty * b.price), 0);
    document.getElementById('totalStockCount').textContent = stock.length;
    document.getElementById('totalTicketsCount').textContent = totalQty.toLocaleString();
    document.getElementById('lowStockCount').textContent = lowCount;
    document.getElementById('totalValueCount').textContent = '$' + Math.round(totalVal / 1000) + 'K';
    document.getElementById('actionStockCount').textContent = stock.length;
    const notifs = getNotifications();
    const unread = notifs.filter(n => !n.read).length;
    document.getElementById('notifCountLabel').textContent = unread + ' unread alerts';
  }

  function renderStockTable() {
    const stock = getStock();
    const badges = { 'Active': 'badge-confirmed', 'Low Stock': 'badge-pending', 'Sold Out': 'badge-past', 'Cancelled': 'badge-past' };
    let html = '';
    stock.forEach((s, i) => {
      const badge = badges[s.status] || 'badge-past';
      html += '<tr>' +
        '<td>' + String(i+1).padStart(3,'0') + '</td>' +
        '<td>' + s.name + '</td>' +
        '<td>' + s.cat + '</td>' +
        '<td>' + s.qty + '</td>' +
        '<td>$' + s.price + '</td>' +
        '<td>' + s.date + '</td>' +
        '<td><span class="ticket-badge ' + badge + '">' + s.status + '</span></td>' +
        '<td>' +
          '<button class="tbl-btn tbl-edit" onclick="openEditModal(' + s.id + ')">✏️ Edit</button>' +
          '<button class="tbl-btn tbl-del" onclick="confirmDelete(' + s.id + ')">🗑️ Del</button>' +
          '<button class="tbl-btn tbl-cart" onclick="addToCart(' + s.id + ')">🛒 Cart</button>' +
        '</td></tr>';
    });
    document.getElementById('stockTableBody').innerHTML = html;
    renderActivityLog();
    updateStats();
  }

  function renderActivityLog() {
    const activity = getActivity();
    const html = activity.slice(0, 8).map(a =>
      '<div class="activity-item"><div class="act-icon act-' + a.type + '">' + a.icon + '</div><div class="act-info"><div class="act-title">' + a.text + '</div><div class="act-time">' + a.time + '</div></div></div>'
    ).join('');
    const list = document.getElementById('activityList');
    if (list) list.innerHTML = html;
  }

  function addActivity(icon, type, text) {
    const activity = getActivity();
    activity.unshift({ icon, type, text, time: 'Just now' });
    saveActivity(activity.slice(0, 20));
  }

  function insertStock() {
    const name = document.getElementById('insName').value.trim();
    const cat = document.getElementById('insCat').value;
    const price = parseFloat(document.getElementById('insPrice').value);
    const qty = parseInt(document.getElementById('insQty').value);
    const date = document.getElementById('insDate').value;
    const venue = document.getElementById('insVenue').value.trim();
    if (!name || !price || !qty || !date) { showToast('Please fill all required fields.', 'error'); return; }
    const stock = getStock();
    const status = qty <= 0 ? 'Sold Out' : qty <= 15 ? 'Low Stock' : 'Active';
    stock.push({ id: Date.now(), name, cat, qty, price, date, venue, status });
    saveStock(stock);
    addActivity('➕', 'green', 'New stock inserted: ' + name + ' (' + qty + ' tickets @ $' + price + ')');
    document.getElementById('insName').value = '';
    document.getElementById('insPrice').value = '';
    document.getElementById('insQty').value = '';
    document.getElementById('insDate').value = '';
    document.getElementById('insVenue').value = '';
    document.getElementById('insDesc').value = '';
    showToast('✅ Stock record inserted: ' + name, 'success');
    updateStats();
    showSection('stock');
  }

  function populateSelects() {
    const stock = getStock();
    const opts = stock.map(s => '<option value="' + s.id + '">' + s.name + '</option>').join('');
    const updSel = document.getElementById('updSelect');
    const delSel = document.getElementById('delSelect');
    if (updSel) { updSel.innerHTML = opts; loadUpdateForm(); }
    if (delSel) { delSel.innerHTML = opts; }
  }

  function loadUpdateForm() {
    const stock = getStock();
    const id = parseInt(document.getElementById('updSelect').value);
    const rec = stock.find(s => s.id === id);
    if (!rec) return;
    document.getElementById('updName').value = rec.name;
    document.getElementById('updPrice').value = rec.price;
    document.getElementById('updQty').value = rec.qty;
    document.getElementById('updStatus').value = rec.status;
    document.getElementById('updDate').value = rec.date;
    const updCat = document.getElementById('updCat');
    for (let o of updCat.options) { if (o.value === rec.cat) { o.selected = true; break; } }
  }

  function updateStock() {
    const stock = getStock();
    const id = parseInt(document.getElementById('updSelect').value);
    const idx = stock.findIndex(s => s.id === id);
    if (idx === -1) return;
    const oldName = stock[idx].name;
    stock[idx].name = document.getElementById('updName').value.trim() || stock[idx].name;
    stock[idx].cat = document.getElementById('updCat').value;
    stock[idx].price = parseFloat(document.getElementById('updPrice').value) || stock[idx].price;
    stock[idx].qty = parseInt(document.getElementById('updQty').value) || 0;
    stock[idx].status = document.getElementById('updStatus').value;
    stock[idx].date = document.getElementById('updDate').value || stock[idx].date;
    saveStock(stock);
    addActivity('✏️', 'yellow', 'Stock updated: ' + oldName);
    showToast('✅ Stock record updated!', 'success');
    updateStats();
    showSection('stock');
  }

  function deleteStock() {
    const id = parseInt(document.getElementById('delSelect').value);
    const stock = getStock();
    const rec = stock.find(s => s.id === id);
    if (!rec) return;
    saveStock(stock.filter(s => s.id !== id));
    addActivity('🗑️', 'red', 'Record deleted: ' + rec.name);
    showToast('🗑️ Record deleted: ' + rec.name, 'error');
    updateStats();
    showSection('stock');
  }

  function confirmDelete(id) {
    const stock = getStock();
    const rec = stock.find(s => s.id === id);
    if (!rec) return;
    if (confirm('Delete "' + rec.name + '"? This cannot be undone.')) {
      saveStock(stock.filter(s => s.id !== id));
      addActivity('🗑️', 'red', 'Record deleted: ' + rec.name);
      showToast('🗑️ Deleted: ' + rec.name, 'error');
      renderStockTable();
    }
  }

  function openEditModal(id) {
    const stock = getStock();
    const rec = stock.find(s => s.id === id);
    if (!rec) return;
    document.getElementById('editId').value = rec.id;
    document.getElementById('editName').value = rec.name;
    document.getElementById('editPrice').value = rec.price;
    document.getElementById('editQtyModal').value = rec.qty;
    document.getElementById('editStatus').value = rec.status;
    document.getElementById('editModal').classList.add('open');
  }

  function saveEdit() {
    const id = parseInt(document.getElementById('editId').value);
    const stock = getStock();
    const idx = stock.findIndex(s => s.id === id);
    if (idx === -1) return;
    stock[idx].name = document.getElementById('editName').value.trim();
    stock[idx].price = parseFloat(document.getElementById('editPrice').value);
    stock[idx].qty = parseInt(document.getElementById('editQtyModal').value);
    stock[idx].status = document.getElementById('editStatus').value;
    saveStock(stock);
    addActivity('✏️', 'yellow', 'Stock updated via modal: ' + stock[idx].name);
    document.getElementById('editModal').classList.remove('open');
    showToast('✅ Record updated!', 'success');
    renderStockTable();
  }

  function addToCart(id) {
    const stock = getStock();
    const rec = stock.find(s => s.id === id);
    if (!rec) return;
    if (rec.qty <= 0) { showToast('No tickets available for ' + rec.name, 'error'); return; }
    const cart = JSON.parse(localStorage.getItem('tv_cart') || '[]');
    const exists = cart.find(c => c.stockId === id);
    if (exists) { exists.qty += 1; }
    else { cart.push({ cartId: Date.now(), stockId: id, event: rec.name, price: rec.price, qty: 1, cat: rec.cat }); }
    localStorage.setItem('tv_cart', JSON.stringify(cart));
    addActivity('🛒', 'purple', 'Added to cart: ' + rec.name);
    showToast('🛒 Added to cart: ' + rec.name, 'success');
  }

  function renderCart() {
    const cart = JSON.parse(localStorage.getItem('tv_cart') || '[]');
    const panel = document.getElementById('cartPanel');
    if (!panel) return;
    if (cart.length === 0) {
      panel.innerHTML = '<div class="cart-empty">🛒 Your cart is empty. <a href="/pages/events.html" class="cart-link">Browse Events</a></div>';
      return;
    }
    let total = 0;
    let html = '';
    cart.forEach(item => {
      const sub = item.price * item.qty;
      total += sub;
      html += '<div class="cart-item">' +
        '<div class="cart-item-info"><div class="cart-item-name">' + item.cat + ' ' + item.event + '</div><div class="cart-item-meta">Qty: ' + item.qty + ' × $' + item.price + '</div></div>' +
        '<span class="cart-item-price">$' + sub.toFixed(2) + '</span>' +
        '<button class="cart-item-remove" onclick="removeFromCart(' + item.cartId + ')">Remove</button>' +
        '</div>';
    });
    html += '<div class="cart-footer"><div class="cart-total">Total: $' + total.toFixed(2) + '</div><button class="cart-checkout" onclick="checkoutCart()">🔒 Checkout</button></div>';
    panel.innerHTML = html;
  }

  function removeFromCart(cartId) {
    let cart = JSON.parse(localStorage.getItem('tv_cart') || '[]');
    cart = cart.filter(c => c.cartId !== cartId);
    localStorage.setItem('tv_cart', JSON.stringify(cart));
    showToast('Item removed from cart.', 'error');
    renderCart();
  }

  function clearCart() {
    localStorage.removeItem('tv_cart');
    showToast('Cart cleared.', 'error');
    renderCart();
  }

  function checkoutCart() {
    const cart = JSON.parse(localStorage.getItem('tv_cart') || '[]');
    if (cart.length === 0) { showToast('Cart is empty!', 'error'); return; }
    localStorage.removeItem('tv_cart');
    addActivity('💳', 'blue', 'Cart checkout completed — ' + cart.length + ' item(s)');
    showToast('🎉 Checkout successful! Redirecting to payment...', 'success');
    setTimeout(() => window.location.href = '/pages/payment.html', 1800);
  }

  function renderTickets() {
    const tickets = JSON.parse(localStorage.getItem('tv_tickets') || '[]');
    const grid = document.getElementById('myTicketsGrid');
    if (!grid) return;
    if (tickets.length === 0) {
      grid.innerHTML = '<div class="cart-empty">🎟️ No tickets yet. <a href="/pages/events.html" class="cart-link">Book an event!</a></div>';
      return;
    }
    const badges = { confirmed: 'badge-confirmed', pending: 'badge-pending', past: 'badge-past' };
    grid.innerHTML = tickets.map(t =>
      '<div class="my-ticket-card">' +
      '<div class="my-ticket-name">' + t.name + '</div>' +
      '<div class="my-ticket-meta">📅 ' + t.date + '</div>' +
      '<div class="my-ticket-meta">📍 ' + t.venue + '</div>' +
      '<div class="my-ticket-footer"><span class="ticket-badge ' + (badges[t.status] || 'badge-confirmed') + '">' + t.type + '</span><span class="card-price">$' + t.price + '</span></div>' +
      '</div>'
    ).join('');
  }

  function renderWishlist() {
    const wishlist = JSON.parse(localStorage.getItem('tv_wishlist') || '[]');
    const grid = document.getElementById('wishlistGrid');
    if (!grid) return;
    if (wishlist.length === 0) {
      grid.innerHTML = '<div class="cart-empty">❤️ No wishlist items. <a href="/pages/events.html" class="cart-link">Browse events!</a></div>';
      return;
    }
    grid.innerHTML = wishlist.map(w =>
      '<div class="wishlist-card">' +
      '<div class="wishlist-img">' + (w.icon || '🎫') + '</div>' +
      '<div class="wishlist-body">' +
      '<div class="wishlist-name">' + w.name + '</div>' +
      '<div class="wishlist-meta">📅 ' + w.date + ' · 📍 ' + w.venue + '</div>' +
      '<div class="wishlist-meta card-price">$' + w.price + '</div>' +
      '<div class="wishlist-footer">' +
      '<button class="btn-wish-book" onclick="window.location.href=\'/pages/payment.html\'">Book Now</button>' +
      '<button class="btn-wish-remove" onclick="removeWishlist(' + w.id + ')">✕ Remove</button>' +
      '</div></div></div>'
    ).join('');
  }

  function removeWishlist(id) {
    let wishlist = JSON.parse(localStorage.getItem('tv_wishlist') || '[]');
    wishlist = wishlist.filter(w => w.id !== id);
    localStorage.setItem('tv_wishlist', JSON.stringify(wishlist));
    showToast('Removed from wishlist.', 'error');
    renderWishlist();
  }

  let calDate = new Date();
  function renderCalendar() {
    const year = calDate.getFullYear();
    const month = calDate.getMonth();
    const today = new Date();
    const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const dayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    document.getElementById('calTitle').textContent = monthNames[month] + ' ' + year;
    const grid = document.getElementById('calGrid');
    let html = dayNames.map(d => '<div class="cal-day-name">' + d + '</div>').join('');
    const first = new Date(year, month, 1).getDay();
    const days = new Date(year, month + 1, 0).getDate();
    const prevDays = new Date(year, month, 0).getDate();
    const eventDays = [15, 2, 20, 5, 18, 3];
    for (let i = 0; i < first; i++) {
      html += '<div class="cal-day other-month">' + (prevDays - first + 1 + i) + '</div>';
    }
    for (let d = 1; d <= days; d++) {
      let cls = 'cal-day';
      if (d === today.getDate() && month === today.getMonth() && year === today.getFullYear()) cls += ' today';
      else if (eventDays.includes(d)) cls += ' has-event';
      html += '<div class="' + cls + '">' + d + '</div>';
    }
    const total = first + days;
    const remaining = total % 7 === 0 ? 0 : 7 - (total % 7);
    for (let i = 1; i <= remaining; i++) html += '<div class="cal-day other-month">' + i + '</div>';
    grid.innerHTML = html;
    document.getElementById('calEventsList').innerHTML =
      '<div class="cal-event-item"><div class="cal-event-dot"></div><div><div class="cal-event-name">Summer Beats Festival</div><div class="cal-event-date">June 15, 2025 · Madison Square Garden</div></div></div>' +
      '<div class="cal-event-item"><div class="cal-event-dot"></div><div><div class="cal-event-name">Global Tech Summit</div><div class="cal-event-date">July 2, 2025 · Silicon Valley</div></div></div>' +
      '<div class="cal-event-item"><div class="cal-event-dot"></div><div><div class="cal-event-name">Championship Finals</div><div class="cal-event-date">July 20, 2025 · National Stadium</div></div></div>';
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('calPrev').addEventListener('click', () => { calDate.setMonth(calDate.getMonth() - 1); renderCalendar(); });
    document.getElementById('calNext').addEventListener('click', () => { calDate.setMonth(calDate.getMonth() + 1); renderCalendar(); });
  });

  function renderNotifications() {
    const notifs = getNotifications();
    const panel = document.getElementById('notifPanel');
    if (!panel) return;
    panel.innerHTML = notifs.map(n =>
      '<div class="notif-item ' + (n.read ? '' : 'unread') + '">' +
      '<div class="notif-dot ' + (n.read ? 'notif-dot-read' : '') + '"></div>' +
      '<div class="act-info"><div class="notif-text">' + n.text + '</div><div class="notif-time">' + n.time + '</div></div>' +
      (n.read ? '' : '<button class="notif-mark" onclick="markRead(' + n.id + ')">Mark read</button>') +
      '</div>'
    ).join('');
    const unread = notifs.filter(n => !n.read).length;
    document.getElementById('notifCountLabel').textContent = unread + ' unread alerts';
  }

  function markRead(id) {
    const notifs = getNotifications();
    const n = notifs.find(n => n.id === id);
    if (n) n.read = true;
    saveNotifications(notifs);
    renderNotifications();
  }

  function markAllRead() {
    const notifs = getNotifications();
    notifs.forEach(n => n.read = true);
    saveNotifications(notifs);
    renderNotifications();
    showToast('All notifications marked as read.', 'success');
  }

  function loadProfile() {
    const user = JSON.parse(localStorage.getItem('tv_user') || '{}');
    const first = user.first || 'Hina';
    const last = user.last || 'Imran';
    const email = user.email || 'hina@gmail.com';
    document.getElementById('profFirst').value = first;
    document.getElementById('profLast').value = last;
    document.getElementById('profEmail').value = email;
    document.getElementById('profileName').textContent = first + ' ' + last;
    document.getElementById('profileEmail').textContent = email;
    const firstChar = first ? first[0] : 'H';
    const lastChar = last ? last[0] : 'I';
    document.getElementById('profileAvatar').textContent = (firstChar + lastChar).toUpperCase();
  }

  function saveProfile() {
    const first = document.getElementById('profFirst').value.trim();
    const last = document.getElementById('profLast').value.trim();
    const email = document.getElementById('profEmail').value.trim();
    const pass = document.getElementById('profPass').value;
    if (!first || !last || !email) { showToast('Please fill all required fields.', 'error'); return; }
    const user = { first, last, email };
    if (pass) user.password = pass;
    localStorage.setItem('tv_user', JSON.stringify(user));
    document.getElementById('profileName').textContent = first + ' ' + last;
    document.getElementById('profileEmail').textContent = email;
    const firstChar = first[0];
    const lastChar = last[0];
    document.getElementById('profileAvatar').textContent = (firstChar + lastChar).toUpperCase();
    document.getElementById('sidebarName').textContent = first + ' ' + last;
    document.getElementById('sidebarEmail').textContent = email;
    document.getElementById('sidebarAvatar').textContent = (firstChar + lastChar).toUpperCase();
    showToast('✅ Profile updated successfully!', 'success');
  }

  function renderReports() {
    const stock = getStock();
    const grid = document.getElementById('reportsGrid');
    if (!grid) return;
    const total = stock.reduce((a,b) => a + b.qty, 0);
    const value = stock.reduce((a,b) => a + (b.qty * b.price), 0);
    const active = stock.filter(s => s.status === 'Active').length;
    const sold = stock.filter(s => s.status === 'Sold Out').length;
    grid.innerHTML =
      '<div class="report-card"><div class="report-title">📦 Stock Summary</div>' +
      stock.map(s => '<div class="report-row"><span>' + s.name + '</span><strong>' + s.qty + ' tickets</strong></div>').join('') + '</div>' +
      '<div class="report-card"><div class="report-title">💰 Financial Summary</div>' +
      '<div class="report-row"><span>Total Stock Value</span><strong>$' + value.toLocaleString() + '</strong></div>' +
      '<div class="report-row"><span>Total Tickets</span><strong>' + total + '</strong></div>' +
      '<div class="report-row"><span>Active Events</span><strong>' + active + '</strong></div>' +
      '<div class="report-row"><span>Sold Out Events</span><strong>' + sold + '</strong></div>' +
      '</div>';
  }

  function getBarClass(pct) {
    if (pct > 80) return 'bar bar-high';
    if (pct > 50) return 'bar bar-mid';
    return 'bar bar-low';
  }

  function renderAnalytics() {
    const stock = getStock();
    const grid = document.getElementById('analyticsGrid');
    const chart = document.getElementById('analyticsChart');
    if (!grid || !chart) return;
    const total = stock.reduce((a,b) => a + b.qty, 0);
    const value = stock.reduce((a,b) => a + (b.qty * b.price), 0);
    const low = stock.filter(s => s.qty > 0 && s.qty <= 15).length;
    grid.innerHTML =
      '<div class="analytic-card"><div class="analytic-num">' + total + '</div><div class="analytic-label">Total Tickets Available</div><div class="analytic-trend trend-up">↑ 12% this month</div></div>' +
      '<div class="analytic-card"><div class="analytic-num">$' + Math.round(value/1000) + 'K</div><div class="analytic-label">Total Stock Value</div><div class="analytic-trend trend-up">↑ 8% from last month</div></div>' +
      '<div class="analytic-card"><div class="analytic-num">' + low + '</div><div class="analytic-label">Low Stock Alerts</div><div class="analytic-trend trend-down">↑ Need restock</div></div>';
    const cats = {};
    stock.forEach(s => { cats[s.cat] = (cats[s.cat] || 0) + (s.qty * s.price); });
    const max = Math.max(...Object.values(cats));
    const barItems = document.createElement('div');
    barItems.className = 'bar-chart';
    Object.entries(cats).forEach(([k, v]) => {
      const pct = Math.round((v / max) * 100);
      const wrap = document.createElement('div');
      wrap.className = 'bar-wrap';
      const valEl = document.createElement('div');
      valEl.className = 'bar-val';
      valEl.textContent = '$' + Math.round(v/1000) + 'K';
      const barEl = document.createElement('div');
      barEl.className = getBarClass(pct);
      barEl.style.setProperty('--bar-height', pct + '%');
      const labelEl = document.createElement('div');
      labelEl.className = 'bar-label';
      labelEl.textContent = k.replace(/[^\w\s]/g,'').trim().slice(0,4);
      wrap.appendChild(valEl);
      wrap.appendChild(barEl);
      wrap.appendChild(labelEl);
      barItems.appendChild(wrap);
    });
    chart.innerHTML = '';
    chart.appendChild(barItems);
  }

  function exportData(type) {
    const stock = getStock();
    if (type === 'csv') {
      let csv = 'ID,Name,Category,Qty,Price,Date,Status\n';
      stock.forEach((s,i) => { csv += (i+1) + ',' + s.name + ',' + s.cat + ',' + s.qty + ',' + s.price + ',' + s.date + ',' + s.status + '\n'; });
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = 'ticketverse_stock.csv'; a.click();
      showToast('📄 CSV exported successfully!', 'success');
    } else if (type === 'json') {
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(stock, null, 2)], { type: 'application/json' })); a.download = 'ticketverse_stock.json'; a.click();
      showToast('📋 JSON exported successfully!', 'success');
    } else if (type === 'pdf') {
      let content = 'TicketVerse Stock Report\n\n';
      stock.forEach((s,i) => { content += (i+1) + '. ' + s.name + ' | ' + s.cat + ' | Qty: ' + s.qty + ' | $' + s.price + ' | ' + s.status + '\n'; });
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([content], { type: 'text/plain' })); a.download = 'ticketverse_report.txt'; a.click();
      showToast('📕 Report exported successfully!', 'success');
    }
  }

  function renderBarChart() {
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const values = [120,180,95,220,310,280,390,175,260,340,290,410];
    const max = Math.max(...values);
    const chart = document.getElementById('barChart');
    if (!chart) return;
    chart.innerHTML = '';
    months.forEach((m, i) => {
      const pct = Math.round((values[i] / max) * 100);
      const wrap = document.createElement('div');
      wrap.className = 'bar-wrap';
      const valEl = document.createElement('div');
      valEl.className = 'bar-val';
      valEl.textContent = values[i];
      const barEl = document.createElement('div');
      barEl.className = getBarClass(pct);
      barEl.style.setProperty('--bar-height', pct + '%');
      const labelEl = document.createElement('div');
      labelEl.className = 'bar-label';
      labelEl.textContent = m;
      wrap.appendChild(valEl);
      wrap.appendChild(barEl);
      wrap.appendChild(labelEl);
      chart.appendChild(wrap);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const now = new Date();
    const dateEl = document.getElementById('dashDate');
    if (dateEl) dateEl.textContent = now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    const user = JSON.parse(localStorage.getItem('tv_user') || '{}');
    const first = user.first || 'Hina';
    const last = user.last || 'Imran';
    const email = user.email || 'hina@gmail.com';
    const firstChar = first ? first[0] : 'H';
    const lastChar = last ? last[0] : 'I';

    document.getElementById('sidebarName').textContent = first + ' ' + last;
    document.getElementById('sidebarEmail').textContent = email;
    document.getElementById('sidebarAvatar').textContent = (firstChar + lastChar).toUpperCase();

    renderStockTable();
    renderBarChart();
    updateStats();
  });
  

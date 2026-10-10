/* ═══════════════════════════════════════════════════
   Smart Campus — Main JS (index page logic)
   ═══════════════════════════════════════════════════ */

const API_BASE = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' || window.location.protocol === 'file:')
  ? 'http://localhost:3000/api'
  : '/api';

// Animate stat counters on the index page
function animateCounter(elementId, target) {
  const el = document.getElementById(elementId);
  if (!el) return;
  let current = 0;
  const step = Math.max(1, Math.ceil(target / 40));
  const interval = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(interval);
    }
    el.textContent = current;
  }, 30);
}

// Fetch live stats from backend
async function loadStats() {
  try {
    const [studentsRes, ordersRes, complaintsRes, pollsRes] = await Promise.allSettled([
      fetch(`${API_BASE}/students`),
      fetch(`${API_BASE}/food/orders`),
      fetch(`${API_BASE}/complaints`),
      fetch(`${API_BASE}/votes`)
    ]);

    const students   = studentsRes.status === 'fulfilled' ? await studentsRes.value.json() : [];
    const orders     = ordersRes.status === 'fulfilled' ? await ordersRes.value.json() : [];
    const complaints = complaintsRes.status === 'fulfilled' ? await complaintsRes.value.json() : [];
    const polls      = pollsRes.status === 'fulfilled' ? await pollsRes.value.json() : [];

    animateCounter('stat-students', Array.isArray(students) ? students.length : 0);
    animateCounter('stat-orders', Array.isArray(orders) ? orders.length : 0);
    animateCounter('stat-complaints', Array.isArray(complaints) ? complaints.length : 0);
    animateCounter('stat-polls', Array.isArray(polls) ? polls.length : 0);
  } catch (err) {
    console.log('Backend not available — showing default stats');
    animateCounter('stat-students', 0);
    animateCounter('stat-orders', 0);
    animateCounter('stat-complaints', 0);
    animateCounter('stat-polls', 0);
  }
}

// Check login state and update navbar
function updateAuthUI() {
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  
  if (user) {
    // Hide login, show logout
    const loginLink = document.getElementById('nav-login-link');
    const logoutLink = document.getElementById('nav-logout-link');
    if (loginLink) loginLink.style.display = 'none';
    if (logoutLink) logoutLink.style.display = 'inline-block';

    // Update Hero welcome message
    const welcomeMsg = document.getElementById('welcome-message');
    const heroButtons = document.getElementById('hero-auth-buttons');
    if (welcomeMsg) welcomeMsg.innerHTML = `Welcome back, <strong>${user.name}</strong>! Role: <span class="badge badge-success">${user.role}</span>`;
    if (heroButtons) heroButtons.style.display = 'none';

    // Role-based visibility
    if (user.role === 'admin' || user.role === 'faculty') {
      document.querySelectorAll('.admin-only-feature').forEach(el => {
        el.style.display = 'block';
      });
      const navStudent = document.getElementById('nav-student-link');
      if (navStudent) navStudent.style.display = 'inline-block';
    } else {
      const msg = document.getElementById('dashboard-message');
      if (msg) msg.style.display = 'block'; // Show restriction message to students
    }
  } else {
    // Show login, hide logout
    const loginLink = document.getElementById('nav-login-link');
    const logoutLink = document.getElementById('nav-logout-link');
    if (loginLink) loginLink.style.display = 'inline-block';
    if (logoutLink) logoutLink.style.display = 'none';
  }
}

// Logout mechanism
window.logoutUser = function() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.reload();
};

// Init
document.addEventListener('DOMContentLoaded', () => {
  loadStats();
  updateAuthUI();
});

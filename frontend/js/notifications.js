/* ═══════════════════════════════════════════════════
   Smart Campus — Notifications System
   ═══════════════════════════════════════════════════ */

const Notifications = {
  container: null,

  init() {
    if (this.container) return;
    this.container = document.createElement('div');
    this.container.id = 'notification-container';
    this.container.style.cssText = `
      position: fixed; top: 20px; right: 20px; z-index: 9999;
      display: flex; flex-direction: column; gap: 10px;
      max-width: 360px; width: 100%;
    `;
    document.body.appendChild(this.container);
  },

  show(message, type = 'success', duration = 3000) {
    this.init();

    const colors = {
      success: { bg: 'rgba(0,200,151,0.15)', border: '#00c897', icon: '✅' },
      warning: { bg: 'rgba(245,166,35,0.15)', border: '#f5a623', icon: '⚠️' },
      danger:  { bg: 'rgba(233,69,96,0.15)',  border: '#e94560', icon: '❌' },
      info:    { bg: 'rgba(15,52,96,0.15)',    border: '#0f3460', icon: 'ℹ️' },
    };
    const c = colors[type] || colors.info;

    const el = document.createElement('div');
    el.style.cssText = `
      background: ${c.bg}; border-left: 4px solid ${c.border};
      backdrop-filter: blur(10px); padding: 14px 20px;
      border-radius: 8px; font-size: 0.9rem; color: #f0f0f0;
      font-family: 'Inter', sans-serif; display: flex; align-items: center; gap: 10px;
      animation: slideIn 0.3s ease forwards; cursor: pointer;
      box-shadow: 0 4px 20px rgba(0,0,0,0.3);
    `;
    el.innerHTML = `<span>${c.icon}</span><span>${message}</span>`;
    el.onclick = () => this.dismiss(el);

    // Add animation keyframes if not already present
    if (!document.getElementById('notif-styles')) {
      const style = document.createElement('style');
      style.id = 'notif-styles';
      style.textContent = `
        @keyframes slideIn { from { opacity:0; transform:translateX(100px); } to { opacity:1; transform:translateX(0); } }
        @keyframes slideOut { from { opacity:1; transform:translateX(0); } to { opacity:0; transform:translateX(100px); } }
      `;
      document.head.appendChild(style);
    }

    this.container.appendChild(el);

    // Auto-dismiss
    setTimeout(() => this.dismiss(el), duration);
  },

  dismiss(el) {
    if (!el || !el.parentNode) return;
    el.style.animation = 'slideOut 0.3s ease forwards';
    setTimeout(() => el.remove(), 300);
  }
};

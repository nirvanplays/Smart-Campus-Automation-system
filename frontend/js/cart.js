/* ═══════════════════════════════════════════════════
   Smart Campus — Shopping Cart System (Task 2)
   ═══════════════════════════════════════════════════ */

const Cart = {
  items: JSON.parse(localStorage.getItem('campus_cart') || '[]'),

  save() {
    localStorage.setItem('campus_cart', JSON.stringify(this.items));
    this.updateUI();
  },

  addItem(item) {
    const existing = this.items.find(i => i.id === item.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      this.items.push({ ...item, quantity: 1 });
    }
    this.save();
    Notifications.show(`✅ ${item.name} added to cart!`, 'success');
  },

  removeItem(id) {
    this.items = this.items.filter(i => i.id !== id);
    this.save();
    Notifications.show('🗑️ Item removed from cart', 'warning');
  },

  updateQuantity(id, qty) {
    const item = this.items.find(i => i.id === id);
    if (item) {
      item.quantity = Math.max(1, qty);
      this.save();
    }
  },

  getTotal() {
    return this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  },

  getCount() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  },

  clear() {
    this.items = [];
    this.save();
    Notifications.show('🛒 Cart cleared', 'warning');
  },

  updateUI() {
    // Update cart badge count
    const badges = document.querySelectorAll('.cart-count');
    badges.forEach(b => b.textContent = this.getCount());

    // Update cart total
    const totals = document.querySelectorAll('.cart-total');
    totals.forEach(t => t.textContent = `₹${this.getTotal()}`);

    // Render cart items if container exists
    const container = document.getElementById('cart-items');
    if (container) {
      if (this.items.length === 0) {
        container.innerHTML = `
          <div class="text-center p-3">
            <div style="font-size:3rem">🛒</div>
            <p class="text-muted mt-1">Your cart is empty</p>
          </div>`;
        return;
      }

      container.innerHTML = this.items.map(item => `
        <div class="card" style="display:flex;align-items:center;justify-content:space-between;flex-direction:row;padding:16px;margin-bottom:12px">
          <div style="display:flex;align-items:center;gap:16px">
            <span style="font-size:2rem">${item.image || '📦'}</span>
            <div>
              <strong>${item.name}</strong>
              <div class="text-muted" style="font-size:0.85rem">₹${item.price} each</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:12px">
            <button class="btn btn-secondary btn-sm" onclick="Cart.updateQuantity(${item.id}, ${item.quantity - 1})">−</button>
            <span style="font-weight:600;min-width:24px;text-align:center">${item.quantity}</span>
            <button class="btn btn-secondary btn-sm" onclick="Cart.updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
            <span style="font-weight:700;color:var(--success);min-width:60px;text-align:right">₹${item.price * item.quantity}</span>
            <button class="btn btn-danger btn-sm" onclick="Cart.removeItem(${item.id})">✕</button>
          </div>
        </div>
      `).join('');
    }
  },

  async checkout() {
    if (this.items.length === 0) {
      Notifications.show('⚠️ Cart is empty!', 'warning');
      return;
    }
    try {
      // Strip `id` (which clashes with Mongoose `_id`) & `image` from payload
      const sanitizedItems = this.items.map(item => ({
        name: item.name,
        price: item.price,
        quantity: item.quantity
      }));

      const apiEndpoint = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' || window.location.protocol === 'file:')
        ? 'http://localhost:3000/api/food/orders'
        : '/api/food/orders';

      const res = await fetch(apiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: sanitizedItems })
      });
      if (res.ok) {
        Notifications.show('🎉 Order placed successfully!', 'success');
        this.clear();
      } else {
        const errData = await res.json().catch(() => ({}));
        console.error('Order error:', errData);
        Notifications.show('❌ Failed to place order', 'danger');
      }
    } catch (err) {
      console.error(err);
      Notifications.show('❌ Server not reachable', 'danger');
    }
  }
};

// Init cart UI on page load
document.addEventListener('DOMContentLoaded', () => Cart.updateUI());

const Order = require('../models/Order');

// Menu items (in-memory for simplicity)
const menuItems = [
  { id: 1, name: 'Masala Dosa',    price: 60,  category: 'breakfast', image: '🥞' },
  { id: 2, name: 'Idli Sambar',    price: 40,  category: 'breakfast', image: '🍚' },
  { id: 3, name: 'Veg Biryani',    price: 120, category: 'lunch',     image: '🍛' },
  { id: 4, name: 'Paneer Butter',  price: 150, category: 'lunch',     image: '🧈' },
  { id: 5, name: 'Chicken Biryani',price: 180, category: 'lunch',     image: '🍗' },
  { id: 6, name: 'Fried Rice',     price: 100, category: 'dinner',    image: '🍜' },
  { id: 7, name: 'Coffee',         price: 30,  category: 'beverages', image: '☕' },
  { id: 8, name: 'Fresh Juice',    price: 50,  category: 'beverages', image: '🧃' },
  { id: 9, name: 'Samosa',         price: 20,  category: 'snacks',    image: '🥟' },
  { id: 10,name: 'Sandwich',       price: 70,  category: 'snacks',    image: '🥪' },
];

// GET menu
exports.getMenu = (req, res) => {
  res.json(menuItems);
};

// POST place order
exports.placeOrder = async (req, res) => {
  try {
    const { items, userId } = req.body;
    const totalAmount = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const order = new Order({ userId, items, totalAmount });
    const saved = await order.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// GET all orders
exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PUT update order status
exports.updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE cancel order
exports.deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.json({ message: 'Order cancelled successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

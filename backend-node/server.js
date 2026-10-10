const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const connectDB = require('./config/db');
const path = require('path');

// Import routes
const studentRoutes   = require('./routes/studentRoutes');
const foodRoutes      = require('./routes/foodRoutes');
const authRoutes      = require('./routes/authRoutes');
const complaintRoutes = require('./routes/complaintRoutes');
const voteRoutes      = require('./routes/voteRoutes');
const leaveRoutes     = require('./routes/leaveRoutes');
const eventRoutes     = require('./routes/eventRoutes');
const lostFoundRoutes = require('./routes/lostFoundRoutes');
const roomRoutes      = require('./routes/roomRoutes');
const bookingRoutes   = require('./routes/bookingRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// View engine (EJS)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static frontend files
app.use('/static', express.static(path.join(__dirname, '..', 'frontend')));

// ─── API Routes ────────────────────────────────────────────
app.use('/api/students',   studentRoutes);
app.use('/api/food',       foodRoutes);
app.use('/api/auth',       authRoutes);
app.use('/api/complaints', complaintRoutes);
app.use('/api/votes',      voteRoutes);
app.use('/api/leaves',     leaveRoutes);
app.use('/api/events',     eventRoutes);
app.use('/api/lost-found', lostFoundRoutes);
app.use('/api/rooms',      roomRoutes);
app.use('/api/bookings',   bookingRoutes);

// ─── EJS Rendered Pages ────────────────────────────────────
app.get('/', (req, res) => {
  res.render('index');
});

app.get('/menu', (req, res) => {
  // In-memory menu for the EJS view
  const menu = [
    { id: 1, name: 'Masala Dosa',     price: 60,  category: 'breakfast', image: '🥞' },
    { id: 2, name: 'Idli Sambar',     price: 40,  category: 'breakfast', image: '🍚' },
    { id: 3, name: 'Veg Biryani',     price: 120, category: 'lunch',     image: '🍛' },
    { id: 4, name: 'Paneer Butter',   price: 150, category: 'lunch',     image: '🧈' },
    { id: 5, name: 'Chicken Biryani', price: 180, category: 'lunch',     image: '🍗' },
    { id: 6, name: 'Fried Rice',      price: 100, category: 'dinner',    image: '🍜' },
    { id: 7, name: 'Coffee',          price: 30,  category: 'beverages', image: '☕' },
    { id: 8, name: 'Fresh Juice',     price: 50,  category: 'beverages', image: '🧃' },
    { id: 9, name: 'Samosa',          price: 20,  category: 'snacks',    image: '🥟' },
    { id: 10,name: 'Sandwich',        price: 70,  category: 'snacks',    image: '🥪' },
  ];
  res.render('menu', { menu });
});

// ─── Start Server ──────────────────────────────────────────
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`\n🚀 Smart Campus Server running at http://localhost:${PORT}`);
    console.log(`📡 API Endpoints:`);
    console.log(`   GET    /api/students`);
    console.log(`   POST   /api/students`);
    console.log(`   GET    /api/food/menu`);
    console.log(`   POST   /api/food/orders`);
    console.log(`   POST   /api/auth/register`);
    console.log(`   POST   /api/auth/login`);
    console.log(`   GET    /api/complaints`);
    console.log(`   GET    /api/votes`);
    console.log(`\n🌐 EJS Views:`);
    console.log(`   GET    /       → Dashboard`);
    console.log(`   GET    /menu   → Food Menu\n`);
  });
}

module.exports = app;

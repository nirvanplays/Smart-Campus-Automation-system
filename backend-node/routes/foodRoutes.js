const express = require('express');
const router = express.Router();
const foodController = require('../controllers/foodController');

router.get('/menu',          foodController.getMenu);
router.post('/orders',       foodController.placeOrder);
router.get('/orders',        foodController.getOrders);
router.put('/orders/:id',    foodController.updateOrderStatus);
router.delete('/orders/:id', foodController.deleteOrder);

module.exports = router;

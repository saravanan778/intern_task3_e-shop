const express = require('express');
const {
  createOrder,
  getOrderById,
  updateOrderToPaid,
  updateOrderToDelivered,
  getMyOrders,
  getOrders,
  getMonthlyIncome,
  deleteOrder
} = require('../controllers/orderController');

const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// User routes
router.route('/')
  .post(protect, createOrder)
  .get(protect, authorize('admin'), getOrders);

router.get('/myorders', protect, getMyOrders);
router.get('/income', protect, authorize('admin'), getMonthlyIncome);

router.route('/:id')
  .get(protect, getOrderById)
  .delete(protect, authorize('admin'), deleteOrder);

router.put('/:id/pay', protect, updateOrderToPaid);
router.put('/:id/deliver', protect, authorize('admin'), updateOrderToDelivered);

module.exports = router;

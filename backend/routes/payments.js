const express = require('express');
const router = express.Router();
const { 
  createPaymentIntent, 
  webhook,
  getConfig
} = require('../controllers/paymentController');
const { protect } = require('../middleware/auth');

// Webhook endpoint needs to be public for Stripe to access it
router.post('/webhook', express.raw({ type: 'application/json' }), webhook);

// Protected routes
router.use(protect);
router.get('/config', getConfig);
router.post('/create-payment-intent', createPaymentIntent);

module.exports = router;

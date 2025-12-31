const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const ErrorResponse = require('../utils/errorResponse');
const asyncHandler = require('../middleware/asyncHandler');
const Order = require('../models/Order');

// @desc    Create payment intent
// @route   POST /api/v1/payments/create-payment-intent
// @access  Private
exports.createPaymentIntent = asyncHandler(async (req, res, next) => {
  const { orderId } = req.body;

  const order = await Order.findById(orderId);

  if (!order) {
    return next(new ErrorResponse('Order not found', 404));
  }

  // Make sure order belongs to user or user is admin
  if (order.user.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(
      new ErrorResponse('Not authorized to access this order', 401)
    );
  }

  // Calculate the order amount in cents (Stripe uses smallest currency unit)
  const paymentIntent = await stripe.paymentIntents.create({
    amount: Math.round(order.totalPrice * 100), // Convert to cents
    currency: 'usd', // or your preferred currency
    metadata: { integration_check: 'accept_a_payment', orderId: order._id.toString() },
  });

  res.status(200).json({
    success: true,
    clientSecret: paymentIntent.client_secret,
    orderId: order._id
  });
});

// @desc    Process webhook from Stripe
// @route   POST /api/v1/payments/webhook
// @access  Public
exports.webhook = asyncHandler(async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error('Webhook signature verification failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  switch (event.type) {
    case 'payment_intent.succeeded':
      const paymentIntent = event.data.object;
      await handlePaymentIntentSucceeded(paymentIntent);
      break;
    case 'payment_intent.payment_failed':
      const paymentFailed = event.data.object;
      await handlePaymentFailed(paymentFailed);
      break;
    // ... handle other event types
    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  // Return a 200 response to acknowledge receipt of the event
  res.json({ received: true });
});

// Helper function to handle successful payment
const handlePaymentIntentSucceeded = async (paymentIntent) => {
  try {
    const order = await Order.findById(paymentIntent.metadata.orderId);
    
    if (order) {
      order.isPaid = true;
      order.paidAt = Date.now();
      order.paymentResult = {
        id: paymentIntent.id,
        status: paymentIntent.status,
        update_time: new Date().toISOString(),
        email_address: paymentIntent.receipt_email
      };
      
      await order.save();
      
      // Here you can send order confirmation email to the customer
      // await sendOrderConfirmationEmail(order);
    }
  } catch (error) {
    console.error('Error handling payment success:', error);
  }
};

// Helper function to handle failed payment
const handlePaymentFailed = async (paymentIntent) => {
  try {
    const order = await Order.findById(paymentIntent.metadata.orderId);
    
    if (order) {
      // Update order status to reflect payment failure
      order.paymentResult = {
        id: paymentIntent.id,
        status: paymentIntent.status,
        update_time: new Date().toISOString(),
        message: paymentIntent.last_payment_error?.message || 'Payment failed'
      };
      
      await order.save();
      
      // Here you can send payment failure notification to the customer
      // await sendPaymentFailedEmail(order);
    }
  } catch (error) {
    console.error('Error handling payment failure:', error);
  }
};

// @desc    Get Stripe publishable key
// @route   GET /api/v1/payments/config
// @access  Public
exports.getConfig = asyncHandler(async (req, res) => {
  res.status(200).json({
    publishableKey: process.env.STRIPE_PUBLISHABLE_KEY
  });
});

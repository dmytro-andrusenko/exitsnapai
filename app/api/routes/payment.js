const express = require('express');
const router = express.Router();
const { createPaymentSession, verifyPayment, handleStripeWebhook } = require('../controllers/paymentController');

// Middleware для инициализации Stripe
let stripe;
router.use((req, res, next) => {
  if (!stripe) {
    stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
  }
  next();
});

// Create payment session
router.post('/create-session', createPaymentSession);

// Verify payment status
router.post('/verify', verifyPayment);

// Stripe webhooks
// router.post('/webhook', handleStripeWebhook);
// Stripe webhooks - IMPORTANT: use express.raw() to preserve raw request body
router.post('/webhook', express.raw({type: 'application/json'}), handleStripeWebhook);

module.exports = router;
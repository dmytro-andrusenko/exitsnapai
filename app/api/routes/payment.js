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

// Создание сессии оплаты
router.post('/create-session', createPaymentSession);

// Проверка статуса оплаты
router.post('/verify', verifyPayment);

// Обработка вебхуков от Stripe
router.post('/webhook', handleStripeWebhook);

module.exports = router;
// load environment variables
require('dotenv').config()

const express = require('express')
const bodyParser = require('body-parser')
const cors = require('cors')
const app = express()
const emailRoutes = require('./routes/email')

// Middleware
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}))

// JSON Body parser middleware - исключаем путь /payment/webhook, чтобы он обрабатывался отдельно
app.use((req, res, next) => {
  if (req.originalUrl === '/payment/webhook' || req.originalUrl === '/api/payment/webhook') {
    next();
  } else {
    bodyParser.json()(req, res, next);
  }
});

// Logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`)
  next()
})

// Security middleware
app.use((req, res, next) => {
  // Block direct access to data/reports
  if (req.path.startsWith('/data/reports/')) {
    return res.status(403).json({
      success: false,
      message: 'Access denied'
    });
  }
  
  // Add security headers
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  
  next();
});

// Routes
app.use('/payment', require('./routes/payment'))
app.use('/report', require('./routes/report'))
app.use('/api/email', emailRoutes)

// Error handling
app.use((err, req, res, next) => {
  console.error('Error:', err)
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  })
})

module.exports = app 
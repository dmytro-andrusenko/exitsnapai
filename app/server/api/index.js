// Загрузка переменных окружения
require('dotenv').config()

const express = require('express')
const bodyParser = require('body-parser')
const path = require('path')
const app = express()

// Проверка необходимых переменных окружения
const requiredEnvVars = [
  'STRIPE_SECRET_KEY',
  'STRIPE_PUBLIC_KEY',
  'STRIPE_WEBHOOK_SECRET',
  'FRONTEND_URL'
];

for (const envVar of requiredEnvVars) {
  if (!process.env[envVar]) {
    console.error(`Missing required environment variable: ${envVar}`);
    process.exit(1);
  }
}

console.log('Environment variables check passed');

// Log current working directory and data directory
const cwd = process.cwd();
const dataDir = path.join(cwd, 'data');
console.log('Current working directory:', cwd);
console.log('Data directory:', dataDir);
console.log('Data directory exists:', require('fs').existsSync(dataDir));

// Middleware для вебхуков Stripe
app.use('/payment/webhook', express.raw({type: 'application/json'}));

// Middleware для остальных роутов
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files from the data directory
app.use('/data', express.static(dataDir, {
  setHeaders: (res, path) => {
    if (path.endsWith('.json')) {
      res.setHeader('Content-Type', 'application/json');
    }
  }
}));

// Routes
app.use('/payment', require('../../api/routes/payment'))
app.use('/report', require('../../api/routes/report'))

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
})

module.exports = app 
// Загрузка переменных окружения
require('dotenv').config();

console.log('Проверка переменных окружения:');
console.log('-------------------------------------');
console.log('OPENAI_API_KEY:', process.env.OPENAI_API_KEY ? '****' + process.env.OPENAI_API_KEY.substring(process.env.OPENAI_API_KEY.length - 4) : 'не определен');
console.log('STRIPE_PUBLIC_KEY:', process.env.STRIPE_PUBLIC_KEY ? '****' + process.env.STRIPE_PUBLIC_KEY.substring(process.env.STRIPE_PUBLIC_KEY.length - 4) : 'не определен');
console.log('STRIPE_SECRET_KEY:', process.env.STRIPE_SECRET_KEY ? '****' + process.env.STRIPE_SECRET_KEY.substring(process.env.STRIPE_SECRET_KEY.length - 4) : 'не определен');
console.log('STRIPE_WEBHOOK_SECRET:', process.env.STRIPE_WEBHOOK_SECRET ? '****' + process.env.STRIPE_WEBHOOK_SECRET.substring(process.env.STRIPE_WEBHOOK_SECRET.length - 4) : 'не определен');
console.log('FRONTEND_URL:', process.env.FRONTEND_URL || 'не определен');
console.log('-------------------------------------'); 
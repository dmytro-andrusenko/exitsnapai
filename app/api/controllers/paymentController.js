const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const { getReport, updateReport } = require('../models/reports');
const { OpenAI } = require('openai');

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Кэш для хранения статусов оплаты
// const paymentStatusCache = {
//   // reportId: { status: boolean, timestamp: number }
// };

// Время жизни кэша в миллисекундах (5 минут)
// const CACHE_TTL = 5 * 60 * 1000;

// Helper function to generate report content using OpenAI
async function generateReportContent(companyData) {
  const { companyName, industry, monthlyRevenue, website, additionalDetails, userCount, growthRate, fundingStatus, customerType } = companyData;
  
  const systemPrompt = `You are an expert business consultant specializing in company exits, acquisitions, and valuations. Your task is to create a comprehensive exit report that provides actionable insights and detailed analysis. Follow these guidelines:

1. Be precise and data-driven in your analysis
2. Use industry-specific metrics and benchmarks
3. Provide concrete examples and case studies where relevant
4. Include both quantitative and qualitative analysis
5. Consider current market conditions and trends
6. Be realistic in your valuations and recommendations
7. Use ONLY the following text formatting rules:

IMPORTANT FORMATTING RULES:
- DO NOT use markdown symbols (#, *, -, >, <br>, <br/>, <br /> etc.)
- DO NOT use newline characters (\n, \n\n, \\n, \\\n, etc.)
- DO NOT use any special characters for formatting
- Use ONLY HTML tags for formatting:
  * For main title: <h1>Main Title</h1>
  * For section titles: <h2>Section Title</h2>
	* For text blocks: <p>Text Section</p>
  * For strong emphasis: <strong>Important Text</strong>
  * For bullet points: <ul><li>item</li></ul>
	* Do not use subsection titles
  * Do not use emphasis
  * Do not use numbered lists
  * Do not use links
  * Do not use tables
  * Do not use code blocks
  * Do not use strikethrough
  * Do not use task lists

Structure your report with the following sections (format each section title with <h2>):
1. <h2>Executive Summary (2-3 paragraphs)</h2>
2. <h2>Market Analysis (industry trends, competition, opportunities)</h2>
3. <h2>Financial Analysis (revenue streams, costs, margins)</h2>
4. <h2>Valuation (methodology, assumptions, range)</h2>
5. <h2>Potential Buyers (strategic and financial)</h2>
6. <h2>Growth Opportunities (specific, actionable)</h2>
7. <h2>Exit Strategies (pros and cons of each)</h2>
8. <h2>Conclusion and Recommendations</h2>`;

  const userPrompt = `Generate a comprehensive exit report for ${companyName}, a company in the ${industry} industry with monthly revenue of $${monthlyRevenue}.`;

  let prompt = userPrompt;
  
  if (website) {
    prompt += ` Their website is ${website}.`;
  }
  
  if (additionalDetails) {
    prompt += ` Additional details: ${additionalDetails}.`;
  }
  
  if (userCount) {
    prompt += ` They have ${userCount} users.`;
  }
  
  if (growthRate) {
    prompt += ` Their growth rate is ${growthRate}.`;
  }
  
  if (fundingStatus) {
    prompt += ` Their funding status is ${fundingStatus}.`;
  }
  
  if (customerType) {
    prompt += ` They primarily serve ${customerType} customers.`;
  }
  
  prompt += `This is a FULL report, so include detailed valuation, market analysis, potential buyers, growth opportunities, and detailed exit strategies with pros and cons for each.`;

  // Generate content with OpenAI
  const completion = await openai.chat.completions.create({
    model: "gpt-4-turbo",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: prompt }
    ],
    // max_tokens: 4000,
    temperature: 0.7,
    top_p: 0.9,
    frequency_penalty: 0.5,
    presence_penalty: 0.5
  });
  
  return completion.choices[0].message.content;
}

/**
 * Создает платежную сессию Stripe для покупки отчета
 */
exports.createPaymentSession = async (req, res) => {
  try {
    const { reportId } = req.body;
    
    if (!reportId) {
      return res.status(400).json({ success: false, error: 'Report ID is required' });
    }
    
    // Получаем отчет по ID
    const report = getReport(reportId);
    if (!report) {
      return res.status(404).json({ success: false, error: 'Report not found' });
    }

    // Базовый URL без trailing slash
    const baseUrl = process.env.FRONTEND_URL;
    
    // Создаем сессию оплаты
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `Exit Report for ${report.companyName}`,
              description: 'Comprehensive business exit strategy and valuation report',
            },
            unit_amount: 500, // $5.00 в центах
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${baseUrl}/success?session_id={CHECKOUT_SESSION_ID}&report_id=${reportId}`,
      cancel_url: `${baseUrl}/payment/cancel`,
      metadata: {
        reportId: reportId,
      },
      payment_intent_data: {
        metadata: {
          reportId: reportId,
        },
      },
      customer_email: report.email || undefined,
      allow_promotion_codes: true,
      locale: 'auto',
    });
    
    res.json({
      success: true,
      sessionId: session.id,
      url: session.url
    });
  } catch (error) {
    console.error('Error creating payment session:', error);
    
    // Обработка специфических ошибок Stripe
    if (error.type === 'StripeInvalidRequestError') {
      return res.status(400).json({ 
        success: false, 
        error: 'Invalid payment request',
        details: error.message
      });
    }
    
    res.status(500).json({ 
      success: false, 
      error: 'Failed to create payment session',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

/**
 * Проверяет статус оплаты по ID сессии Stripe
 */
exports.verifyPayment = async (req, res) => {
  try {
    const { reportId, sessionId } = req.body;

		if (!reportId) {
      return res.status(400).json({ success: false, error: 'Report ID is required' });
    }
    
    // Если есть sessionId, проверяем статус напрямую в Stripe
    if (sessionId) {
      try {
        console.log(`Проверка статуса оплаты в Stripe, sessionId: ${sessionId}`);
        const session = await stripe.checkout.sessions.retrieve(sessionId);
        
        if (session && session.payment_status === 'paid' && session.metadata.reportId === reportId) {
          console.log(`Оплата подтверждена Stripe для отчета: ${reportId}`);
          
          // Проверяем и обновляем статус в нашей БД
          const report = getReport(reportId);
          if (report && !report.paid) {
            console.log(`Обновляем статус оплаты для отчета: ${reportId}`);
            
            // Сначала устанавливаем статус "generating" до начала генерации отчета
            updateReport(reportId, {
              paid: true,
              paidAt: new Date().toISOString(),
              paymentId: session.payment_intent,
              status: 'generating'
            });
            
            try {
              // Генерируем отчет и обновляем статус
              const fullContent = await generateReportContent({
                companyName: report.companyName,
                website: report.website,
                monthlyRevenue: report.monthlyRevenue,
                industry: report.industry,
                additionalDetails: report.additionalDetails,
                userCount: report.userCount,
                growthRate: report.growthRate,
                fundingStatus: report.fundingStatus,
                customerType: report.customerType
              });
              
              // После генерации устанавливаем статус "completed"
              updateReport(reportId, {
                fullContent: fullContent,
                status: 'completed'
              });
              
              console.log(`Отчет сгенерирован и сохранен: ${reportId}`);
            } catch (error) {
              console.error('Ошибка генерации отчета:', error);
              // В случае ошибки, все равно отмечаем как "completed", но без контента
              updateReport(reportId, {
                status: 'completed'
              });
            }
          } else if (report && report.paid) {
            console.log(`Отчет уже оплачен, пропускаем обновление: ${reportId}`);
          }
          
          return res.json({
            success: true,
            paid: true,
            reportId: reportId,
            message: 'Payment verified directly with Stripe'
          });
        } else {
          console.log(`Статус оплаты в Stripe: ${session?.payment_status || 'неизвестен'}`);
        }
      } catch (stripeError) {
        console.error('Ошибка проверки через Stripe API:', stripeError);
      }
    }
    
    // Проверяем кэш
    // const cachedStatus = paymentStatusCache[reportId];
    // if (cachedStatus && (Date.now() - cachedStatus.timestamp) < CACHE_TTL) {
    //   return res.json({
    //     success: true,
    //     paid: cachedStatus.status,
    //     reportId: reportId,
    //     message: 'Payment status retrieved from cache'
    //   });
    // }
    
    // Получаем отчет
    const report = getReport(reportId);
    if (!report) {
      return res.status(404).json({ 
        success: false,
        error: 'Report not found' 
      });
    }
    
    // Обновляем кэш
    // paymentStatusCache[reportId] = {
    //   status: report.paid,
    //   timestamp: Date.now()
    // };
    
    // Проверяем статус оплаты
    if (report.paid) {
      res.json({
        success: true,
        paid: true,
        reportId: reportId,
        message: 'Payment verified successfully'
      });
    } else {
      res.json({
        success: false,
        paid: false,
        message: 'Payment not completed'
      });
    }
  } catch (error) {
    console.error('Error verifying payment:', error);
    res.status(500).json({ success: false, error: 'Failed to verify payment' });
  }
};

/**
 * Обработчик вебхуков от Stripe
 */
exports.handleStripeWebhook = async (req, res) => {
	console.log('Получен вебхук от Stripe');
  console.log('Headers:', JSON.stringify(req.headers));
  console.log('Метод запроса:', req.method);
  console.log('Путь запроса:', req.originalUrl);
  console.log('Тип тела запроса:', typeof req.body);
  console.log('Размер тела запроса:', req.body ? req.body.length : 'undefined');
  
  const sig = req.headers['stripe-signature'];
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

	console.log('Подпись:', sig ? 'Получена' : 'Отсутствует');
  console.log('Секрет вебхука:', endpointSecret ? 'Настроен' : 'Отсутствует');
  console.log('NODE_ENV:', process.env.NODE_ENV);
  console.log('STRIPE_SECRET_KEY настроен:', process.env.STRIPE_SECRET_KEY ? 'Да' : 'Нет');
	
  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
		console.log('Вебхук успешно верифицирован, тип события:', event.type);
  } catch (err) {
    console.error('Webhook signature verification failed:', err.message);
    console.error('Ошибка верификации вебхука, детали:', err);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // process event
  switch (event.type) {
    case 'checkout.session.completed':
      const session = event.data.object;
      console.log('Checkout session completed:', session.id);
      
      if (session.payment_status === 'paid') {
        const reportId = session.metadata.reportId;
        console.log('Updating report payment status:', reportId);
        
        // update cache
        // paymentStatusCache[reportId] = {
        //   status: true,
        //   timestamp: Date.now()
        // };
        
        // Получаем отчет для генерации fullContent
        const report = getReport(reportId);
        if (report) {
          // Проверяем, был ли отчет уже оплачен и сгенерирован,
          // чтобы предотвратить повторную обработку дублирующихся вебхуков
          if (report.paid && report.fullContent) {
            console.log('Отчет уже оплачен и сгенерирован, пропускаем повторную обработку:', reportId);
          } else if (report.paid && report.status === 'generating') {
            console.log('Отчет уже в процессе генерации, пропускаем повторную обработку:', reportId);
          } else {
            // set status "generating" before generating
            updateReport(reportId, {
              paid: true,
              paidAt: new Date().toISOString(),
              paymentId: session.payment_intent,
              status: 'generating'
            });
            
            try {
              // generate full report through OpenAI
              const fullContent = await generateReportContent({
                companyName: report.companyName,
                website: report.website,
                monthlyRevenue: report.monthlyRevenue,
                industry: report.industry,
                additionalDetails: report.additionalDetails,
                userCount: report.userCount,
                growthRate: report.growthRate,
                fundingStatus: report.fundingStatus,
                customerType: report.customerType
              });
              
              // Обновляем отчет с fullContent и статусом "completed"
              updateReport(reportId, {
                fullContent: fullContent,
                status: 'completed'
              });
              
              console.log('Full report generated and saved for report:', reportId);
            } catch (error) {
              console.error('Error generating full report:', error);
              // В случае ошибки генерации, все равно обновляем статус на "completed"
              updateReport(reportId, {
                status: 'completed'
              });
            }
          }
        }
      }
      break;
      
    case 'payment_intent.succeeded':
      const paymentIntent = event.data.object;
      console.log('PaymentIntent was successful:', paymentIntent.id);
      
      // Проверяем, если у нас есть metadata с reportId
      if (paymentIntent.metadata && paymentIntent.metadata.reportId) {
        const reportId = paymentIntent.metadata.reportId;
        console.log('PaymentIntent содержит reportId:', reportId);
        
        // Проверяем, был ли отчет уже обработан
        const report = getReport(reportId);
        if (report && !report.paid) {
          console.log('Обновляем статус отчета по payment_intent.succeeded:', reportId);
          // Обновляем статус оплаты и устанавливаем промежуточный статус "generating"
          updateReport(reportId, {
            paid: true,
            paidAt: new Date().toISOString(),
            paymentId: paymentIntent.id,
            status: 'generating'
          });
        } else if (report && report.paid) {
          console.log('Отчет уже оплачен, пропускаем обновление по payment_intent:', reportId);
        }
      }
      break;
      
    case 'payment_intent.payment_failed':
      const failedPayment = event.data.object;
      console.log('Payment failed:', failedPayment.id);
      break;
      
    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  // Возвращаем ответ 200 для подтверждения получения вебхука
  res.json({ received: true });
};

// Export the generateReportContent function for use in other modules
module.exports.generateReportContent = generateReportContent; 
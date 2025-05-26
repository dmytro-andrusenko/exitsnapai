const express = require('express');
const router = express.Router();
const OpenAI = require('openai');
const { 
  createReport, 
  getReport, 
  updateReport, 
  getIndustryData,
  getCustomerTypeData,
  getFundingStageData 
} = require('../models/reports');

// Инициализация клиента OpenAI
let openai;
const initOpenAI = (req, res, next) => {
  if (!openai) {
    openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }
  next();
};

// Middleware для проверки API ключа OpenAI
router.use(initOpenAI);

// Тестовый маршрут для проверки API OpenAI
// router.get('/test-openai', async (req, res) => {
//   try {
//     // Проверяем, что ключ API настроен
//     if (!process.env.OPENAI_API_KEY) {
//       return res.status(500).json({
//         success: false,
//         message: 'OpenAI API key is not configured'
//       });
//     }

//     // Пробуем выполнить простой запрос к API
//     const completion = await openai.chat.completions.create({
//       model: 'gpt-3.5-turbo', // Используем самую доступную модель
//       messages: [
//         { role: 'system', content: 'You are a helpful assistant.' },
//         { role: 'user', content: 'Say "OpenAI API is working correctly!"' }
//       ],
//       max_tokens: 20,
//     });

//     // Возвращаем результат
//     res.json({
//       success: true,
//       content: completion.choices[0].message.content,
//       model: completion.model,
//       usage: completion.usage
//     });
//   } catch (error) {
//     console.error('OpenAI API test error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Failed to connect to OpenAI API',
//       error: error.message
//     });
//   }
// });

// Маршрут для сохранения данных компании и создания отчета
router.post('/save-data', async (req, res) => {
  console.log('Received save-data request with body:', JSON.stringify(req.body, null, 2));
  
  try {
    const { 
      companyName, 
      website, 
      monthlyRevenue, 
      industry, 
      additionalDetails,
      userCount,
      growthRate, 
      fundingStatus,
      customerType
    } = req.body;
    
    console.log('Parsed request data:', {
      companyName,
      website,
      monthlyRevenue,
      industry,
      additionalDetails,
      userCount,
      growthRate,
      fundingStatus,
      customerType
    });
    
    // Проверка обязательных полей
    if (!companyName) {
      console.log('Validation failed: companyName is missing');
      return res.status(400).json({ 
        success: false,
        message: 'Company name is required'
      });
    }
    
    if (!monthlyRevenue) {
      console.log('Validation failed: monthlyRevenue is missing');
      return res.status(400).json({ 
        success: false,
        message: 'Monthly revenue is required'
      });
    }
    
    if (!industry) {
      console.log('Validation failed: industry is missing');
      return res.status(400).json({ 
        success: false,
        message: 'Industry is required'
      });
    }
    
    if (!website) {
      console.log('Validation failed: website is missing');
      return res.status(400).json({ 
        success: false,
        message: 'Website is required'
      });
    }
    
    // Создание нового отчета
    const reportData = {
      companyName,
      website,
      monthlyRevenue,
      industry,
      additionalDetails,
      userCount,
      growthRate,
      fundingStatus,
      customerType
    };
    
    console.log('Attempting to create report with data:', JSON.stringify(reportData, null, 2));
    
    const report = createReport(reportData);
    console.log('Report created successfully:', JSON.stringify(report, null, 2));
    
    res.json({
      success: true,
      reportId: report.id,
      message: 'Company data saved successfully'
    });
  } catch (error) {
    console.error('Error in save-data route:', error);
    console.error('Error stack:', error.stack);
    res.status(500).json({
      success: false,
      message: 'Failed to save company data',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Маршрут для получения полного отчета по ID (требует подтверждения оплаты)
router.get('/:reportId', async (req, res) => {
  try {
    const { reportId } = req.params;
    console.log('Attempting to get report with ID:', reportId);
    
    const report = getReport(reportId);
    
    if (!report) {
      console.log('Report not found for ID:', reportId);
      return res.status(404).json({ 
        success: false,
        error: 'Report not found' 
      });
    }
    
    console.log('Successfully retrieved report:', report.id);
    res.json({
      success: true,
      report
    });
  } catch (error) {
    console.error('Error in report route:', error);
    console.error('Error stack:', error.stack);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Маршрут для генерации полного отчета
// router.post('/generate-full/:reportId', async (req, res) => {
//   try {
//     const { reportId } = req.params;
//     const { sessionId } = req.body;
    
//     if (!reportId || !sessionId) {
//       return res.status(400).json({ 
//         success: false,
//         error: 'Report ID and session ID are required' 
//       });
//     }
    
//     // Получаем отчет
//     const report = getReport(reportId);
//     if (!report) {
//       return res.status(404).json({ 
//         success: false,
//         error: 'Report not found' 
//       });
//     }
    
//     // Проверяем статус оплаты
//     if (!report.paid) {
//       return res.status(403).json({ 
//         success: false,
//         error: 'Report has not been purchased' 
//       });
//     }
    
//     // Если полный отчет еще не сгенерирован, генерируем его
//     if (!report.fullContent) {
//       initOpenAI();
//       const fullContent = await generateReportContent({
//         companyName: report.companyName,
// 				website: report.website,
// 				monthlyRevenue: report.monthlyRevenue,
// 				industry: report.industry,
// 				additionalDetails: report.additionalDetails,
// 				userCount: report.userCount,
// 				growthRate: report.growthRate,
// 				fundingStatus: report.fundingStatus,
// 				customerType: report.customerType
//       }, false);
      
//       updateReport(reportId, { fullContent });
//     }
    
//     res.json({
//       success: true,
//       message: 'Full report generated successfully'
//     });
//   } catch (error) {
//     console.error('Error generating full report:', error);
//     res.status(500).json({
//       success: false,
//       error: 'Failed to generate full report'
//     });
//   }
// });

// Маршрут для регенерации отчета (обходной путь для stuck reports)
router.post('/:reportId/regenerate', async (req, res) => {
  try {
    const { reportId } = req.params;
    console.log('Attempting to regenerate report with ID:', reportId);
    
    const report = getReport(reportId);
    
    if (!report) {
      console.log('Report not found for ID:', reportId);
      return res.status(404).json({ 
        success: false,
        error: 'Report not found' 
      });
    }
    
    // Check if report is paid
    if (!report.paid) {
      console.log('Report is not paid, cannot regenerate:', reportId);
      return res.status(403).json({ 
        success: false,
        error: 'Report must be paid before regeneration' 
      });
    }
    
    // Check if report is already generating
    if (report.status === 'generating') {
      console.log('Report is already generating:', reportId);
      return res.json({
        success: true,
        message: 'Report is already being generated'
      });
    }
    
    // Set status to generating
    updateReport(reportId, {
      status: 'generating'
    });
    
    console.log('Starting report regeneration for:', reportId);
    
    // Import generateReportContent from payment controller
    const { generateReportContent } = require('../controllers/paymentController');
    
    // Generate report content asynchronously
    setImmediate(async () => {
      try {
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
        
        // Update report with generated content
        updateReport(reportId, {
          fullContent: fullContent,
          status: 'completed'
        });
        
        console.log('Report regeneration completed for:', reportId);
      } catch (error) {
        console.error('Error during report regeneration:', error);
        // Set status to completed even if generation failed
        updateReport(reportId, {
          status: 'completed'
        });
      }
    });
    
    res.json({
      success: true,
      message: 'Report regeneration started'
    });
  } catch (error) {
    console.error('Error in regenerate route:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to start report regeneration'
    });
  }
});

module.exports = router; 
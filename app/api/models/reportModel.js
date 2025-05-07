const crypto = require('crypto');

// В реальном приложении используйте базу данных
// Это временное решение для хранения отчетов в памяти
const reports = {};

/**
 * Создание нового отчета
 * 
 * @param {Object} reportData - Данные отчета
 * @returns {Object} - Созданный отчет
 */
const createReport = (reportData) => {
  const reportId = crypto.randomUUID();
  
  const newReport = {
    id: reportId,
    companyName: reportData.companyName,
    website: reportData.website || null,
    monthlyRevenue: reportData.monthlyRevenue,
    industry: reportData.industry,
    additionalDetails: reportData.additionalDetails || null,
    userCount: reportData.userCount || null,
    growthRate: reportData.growthRate || null,
    fundingStatus: reportData.fundingStatus || null,
    customerType: reportData.customerType || null,
    fullContent: null,
    createdAt: new Date().toISOString(),
    isPaid: false,
    completedAt: null
  };
  
  reports[reportId] = newReport;
  return newReport;
};

/**
 * Получение отчета по ID
 * 
 * @param {string} reportId - ID отчета
 * @returns {Object|null} - Найденный отчет или null
 */
const getReport = (reportId) => {
  return reports[reportId] || null;
};

/**
 * Обновление существующего отчета
 * 
 * @param {string} reportId - ID отчета
 * @param {Object} updateData - Данные для обновления
 * @returns {Object|null} - Обновленный отчет или null, если отчет не найден
 */
const updateReport = (reportId, updateData) => {
  if (!reports[reportId]) {
    return null;
  }
  
  const updatedReport = {
    ...reports[reportId],
    ...updateData
  };
  
  // Если обновляем fullContent, также обновляем completedAt
  if (updateData.fullContent) {
    updatedReport.completedAt = new Date().toISOString();
  }
  
  // Если обновляем isPaid, проверяем, что значение - boolean
  if (updateData.hasOwnProperty('isPaid')) {
    updatedReport.isPaid = Boolean(updateData.isPaid);
  }
  
  reports[reportId] = updatedReport;
  return updatedReport;
};

// Данные о мультипликаторах и стратегиях по отраслям
const industryData = {
  'Software as a Service (SaaS)': {
    valuationMultiples: 'Annual Recurring Revenue (ARR) multiplier typically ranges from 5x to 15x, with premium SaaS companies reaching 20x+ ARR',
    keyMetrics: 'Annual Recurring Revenue (ARR), growth rate, churn rate, customer acquisition cost (CAC), customer lifetime value (LTV), gross margin',
    topAcquirers: 'Microsoft, Salesforce, Oracle, Adobe, SAP, private equity firms (Thoma Bravo, Vista Equity Partners)'
  },
  'E-commerce': {
    valuationMultiples: 'Typically valued at 2x-5x annual profit (EBITDA) or 0.5x-3x annual revenue, depending on growth rate and margins',
    keyMetrics: 'Revenue growth, gross margin, customer acquisition cost, average order value, repeat purchase rate, inventory turnover',
    topAcquirers: 'Amazon, Walmart, Target, established DTC brands, consumer-focused private equity firms'
  },
  'Mobile Apps': {
    valuationMultiples: 'Varies widely from 3x-10x annual revenue, with emphasis on user metrics and engagement',
    keyMetrics: 'Monthly active users (MAU), daily active users (DAU), user retention, average revenue per user (ARPU), engagement metrics',
    topAcquirers: 'Big tech (Apple, Google, Facebook/Meta), gaming companies, category leaders looking to expand'
  },
  'Digital Marketing Agency': {
    valuationMultiples: 'Typically 2x-5x EBITDA or 0.7x-1.5x annual revenue depending on client retention and growth',
    keyMetrics: 'Client retention rate, revenue per client, profit margins, recurring revenue percentage, team utilization rate',
    topAcquirers: 'Large agency holding companies (WPP, Publicis, Omnicom), mid-market agencies looking to expand capabilities or market reach'
  },
  'Financial Technology (Fintech)': {
    valuationMultiples: 'Wide range from 5x-15x revenue for high-growth fintech, with emphasis on processed volume metrics',
    keyMetrics: 'Transaction volume, processing volume, user growth, regulatory compliance, market share in niche, unit economics',
    topAcquirers: 'PayPal, Block (Square), Stripe, traditional financial institutions (JPMorgan, Goldman Sachs), Visa/Mastercard, and fintech-focused PE firms'
  }
};

// Данные по умолчанию для отраслей, которых нет в списке
const defaultIndustryData = {
  valuationMultiples: 'Typically ranges from 2x-5x annual profit (EBITDA) or 1x-3x annual revenue, depending on industry-specific factors and growth rate',
  keyMetrics: 'Revenue growth, profit margins, customer acquisition costs, customer retention, market share',
  topAcquirers: 'Strategic acquirers within the industry, adjacent industry players looking to expand, and private equity firms focused on the sector'
};

/**
 * Получение данных по отрасли
 * 
 * @param {string} industry - Название отрасли
 * @returns {Object} - Данные по отрасли
 */
const getIndustryData = (industry) => {
  return industryData[industry] || defaultIndustryData;
};

// Данные по типам клиентов
const customerTypeData = {
  'B2B': {
    acquisitionStrategy: 'For B2B companies, strategic acquirers often look for complementary product offerings, enterprise client relationships, and strong sales teams. Focus on showcasing annual contract value (ACV), contract length, and enterprise penetration.',
    keyAcquirers: 'Other B2B companies in your space, enterprise software platforms looking to expand their offering, vertical-specific software conglomerates'
  },
  'B2C': {
    acquisitionStrategy: 'B2C companies are typically valued on user growth, engagement metrics, and ability to monetize the user base. Focus on customer acquisition cost (CAC), lifetime value (LTV), and virality metrics.',
    keyAcquirers: 'Consumer platforms looking to expand user base, media companies seeking digital engagement, established brands entering digital markets'
  },
  'Both': {
    acquisitionStrategy: 'Companies serving both B2B and B2C markets can be attractive to a wide range of acquirers but need clear segmentation of metrics for each market. Highlight how the two sides of the business create synergies.',
    keyAcquirers: 'Platform companies looking to expand in multiple directions, omnichannel retailers, digital transformation specialists'
  },
  'Nonprofit': {
    acquisitionStrategy: 'For nonprofit or community-led organizations, acquisition often takes the form of mergers with complementary organizations or transitioning to a for-profit social enterprise. Focus on impact metrics and community engagement.',
    keyAcquirers: 'Larger nonprofits, social impact investors, corporate social responsibility (CSR) initiatives from larger companies'
  },
  'Education': {
    acquisitionStrategy: 'Education and public sector-focused businesses often attract specific types of acquirers who understand these markets. Highlight contracts, relationship longevity, and case studies.',
    keyAcquirers: 'Education-focused private equity firms, established EdTech players, publishing companies expanding into digital'
  }
};

// Данные по стадиям финансирования
const fundingStageData = {
  'Bootstrapped': {
    exitConsiderations: 'Bootstrapped companies often command premium multiples due to capital efficiency and clear profitability. Highlight your efficient growth and strong unit economics.',
    bestFitAcquirers: 'Private equity firms, profitable strategic acquirers, search funds and individual acquirers'
  },
  'Pre-seed': {
    exitConsiderations: 'Very early stage companies typically exit through acquihire scenarios or early strategic acquisition. Focus on team capabilities and innovative technology/IP.',
    bestFitAcquirers: 'Larger startups looking to expand their team, strategic acquirers interested in your technology'
  },
  'Seed': {
    exitConsiderations: 'Seed-stage companies need to highlight growth trajectory and market opportunity. Early exits at this stage are often strategic in nature.',
    bestFitAcquirers: 'Strategic acquirers threatened by your innovation, companies looking to quickly enter your market'
  },
  'Series A': {
    exitConsiderations: 'Series A companies need to demonstrate product-market fit and early scaling success. Expect more rigorous due diligence on growth projections.',
    bestFitAcquirers: 'Growth-focused strategic acquirers, private equity firms with add-on strategies'
  },
  'Series B+': {
    exitConsiderations: 'Later-stage funded companies need to demonstrate clear path to exit at a multiple that satisfies investors. Focus on growth metrics and market leadership.',
    bestFitAcquirers: 'Public companies, pre-IPO companies, larger private equity firms'
  },
  'Crowdfunded': {
    exitConsiderations: 'Crowdfunded companies need to consider crowd investor expectations and potential regulatory requirements for exit. Community support can be a valuable asset.',
    bestFitAcquirers: 'Community-minded acquirers, companies with strong brand alignment, strategic buyers who value your community'
  },
  'Grant-Funded': {
    exitConsiderations: 'Grant-funded companies may have specific obligations or restrictions related to intellectual property. Highlight impact metrics alongside business metrics.',
    bestFitAcquirers: 'Impact investors, strategic acquirers with aligned mission, corporate social responsibility initiatives'
  }
};

/**
 * Получение данных по типу клиентов
 * 
 * @param {string} customerType - Тип клиентов
 * @returns {Object} - Данные по типу клиентов
 */
const getCustomerTypeData = (customerType) => {
  // Use a default if the customer type isn't found
  return customerTypeData[customerType] || {
    acquisitionStrategy: 'Focus on your specific customer segment and how it creates value for potential acquirers.',
    keyAcquirers: 'Strategic acquirers in your industry who want to expand to your customer segment'
  };
};

/**
 * Получение данных по стадии финансирования
 * 
 * @param {string} fundingStage - Стадия финансирования
 * @returns {Object} - Данные по стадии финансирования
 */
const getFundingStageData = (fundingStage) => {
  // Use a default if the funding stage isn't found
  return fundingStageData[fundingStage] || {
    exitConsiderations: 'Focus on demonstrating the value of your business model and growth trajectory.',
    bestFitAcquirers: 'Strategic acquirers with complementary offerings and private equity firms interested in your market'
  };
};

module.exports = {
  createReport,
  getReport,
  updateReport,
  getIndustryData,
  getCustomerTypeData,
  getFundingStageData
}; 
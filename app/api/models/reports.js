const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

// Create reports directory if it doesn't exist
const reportsDir = path.join(process.cwd(), 'data', 'reports');

// Ensure the data directory exists first
const dataDir = path.join(process.cwd(), 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir);
}

// Then ensure the reports directory exists
if (!fs.existsSync(reportsDir)) {
  fs.mkdirSync(reportsDir);
}

// Generate a unique ID for a new report
const generateReportId = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
};

// Create a new report
const createReport = (companyData) => {
  try {
    console.log('Creating report with data:', JSON.stringify(companyData, null, 2));
    
    const reportId = generateReportId();
    console.log('Generated report ID:', reportId);
    
    const report = {
      id: reportId,
      companyName: companyData.companyName,
      website: companyData.website || null,
      monthlyRevenue: companyData.monthlyRevenue,
      industry: companyData.industry,
      additionalDetails: companyData.additionalDetails || null,
      userCount: companyData.userCount || null,
      growthRate: companyData.growthRate || null,
      fundingStatus: companyData.fundingStatus || null,
      customerType: companyData.customerType || null,
      fullContent: null,
      createdAt: new Date().toISOString(),
      paid: false,
      paidAt: null,
      paymentId: null,
      status: 'unpaid'
    };
    
    console.log('Report object created:', JSON.stringify(report, null, 2));
    
    // Save report to file
    const reportPath = path.join(reportsDir, `${reportId}.json`);
    console.log('Saving report to:', reportPath);
    
    // Ensure directory exists
    if (!fs.existsSync(reportsDir)) {
      console.log('Reports directory does not exist, creating...');
      fs.mkdirSync(reportsDir, { recursive: true });
    }
    
    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
    console.log('Report saved successfully');
    
    return report;
  } catch (error) {
    console.error('Error creating report:', error);
    console.error('Error stack:', error.stack);
    throw error;
  }
};

// Get a report by ID
const getReport = (reportId) => {
  try {
    const reportPath = path.join(reportsDir, `${reportId}.json`);
    console.log('Looking for report at path:', reportPath);
    console.log('Report file exists:', fs.existsSync(reportPath));
    
    if (!fs.existsSync(reportPath)) {
      console.log('Report file not found at path:', reportPath);
      return null;
    }
    
    const reportData = fs.readFileSync(reportPath, 'utf8');
    const report = JSON.parse(reportData);
    console.log('Successfully loaded report:', report.id);
    return report;
  } catch (error) {
    console.error('Error reading report:', error);
    console.error('Error stack:', error.stack);
    return null;
  }
};

// Update a report
const updateReport = (reportId, updates) => {
  try {
    const reportPath = path.join(reportsDir, `${reportId}.json`);
    if (!fs.existsSync(reportPath)) {
      return false;
    }
    
    const reportData = fs.readFileSync(reportPath, 'utf8');
    const report = JSON.parse(reportData);
    
    // Merge updates with existing report
    const updatedReport = {
      ...report,
      ...updates
    };
    
    // Save updated report
    fs.writeFileSync(reportPath, JSON.stringify(updatedReport, null, 2));
    
    return true;
  } catch (error) {
    console.error('Error updating report:', error);
    return false;
  }
};

module.exports = {
  createReport,
  getReport,
  updateReport
}; 
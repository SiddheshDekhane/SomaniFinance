import api from './api';

export const portfolioService = {
  // Get portfolio summary
  getPortfolioSummary: () => api.get('/api/portfolio/summary'),
  
  // Get stock holdings
  getStockHoldings: () => api.get('/api/portfolio/stocks'),
  
  // Get mutual fund holdings
  getMutualFundHoldings: () => api.get('/api/portfolio/mutual-funds'),
  
  // Add new transaction
  addTransaction: (transactionData) => api.post('/api/portfolio/transaction', transactionData),
  
  // Update transaction
  updateTransaction: (id, transactionData) => api.put(`/api/portfolio/transaction/${id}`, transactionData),
  
  // Delete transaction
  deleteTransaction: (id) => api.delete(`/api/portfolio/transaction/${id}`),
  
  // Sync with Motilal Oswal
  syncMotilalOswal: () => api.post('/api/sync/motilal-oswal'),
  
  // Upload CSV
  uploadPortfolioCSV: (formData) => api.post('/api/upload/portfolio-csv', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  }),
};
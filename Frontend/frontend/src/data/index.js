// Mock data for development
export const mockData = {
  summary: {
    totalInvested: 11000000, 
    currentValue: 1625000000,
    totalPL: 1614000000,
    totalPLPercentage: 14672.7,
  },
  stocks: [
    {
      id: 1,
      symbol: "507944.BO",
      name: "Bajaj Steel Industries Ltd",
      qty: 909091,
      purchasedDate: "2025-08-05",
      pricePerUnit: 12.0,
      totalPrice: 10909092.0,
      currentPrice: 1773.20,
      agingDays: 14,
      gainLoss: 1601091069.20,
    },
    {
      id: 2,
      symbol: "JINDALSTEL.NS",
      name: "Jindal Steel And Power Ltd",
      qty: 9090,
      purchasedDate: "2025-08-03",
      pricePerUnit: 100.0,
      totalPrice: 909000.0,
      currentPrice: 987.10,
      agingDays: 16,
      gainLoss: 8063739.0,
    },
    {
      id: 3,
      symbol: "507944.BO",
      name: "Bajaj Steel Industries Ltd",
      qty: 1122,
      purchasedDate: "2025-08-04",
      pricePerUnit: 22.0,
      totalPrice: 24684.0,
      currentPrice: 1773.20,
      agingDays: 15,
      gainLoss: 1964846.40,
    },
    {
      id: 4,
      symbol: "BAJAJFINSV.NS",
      name: "Bajaj Finserv Ltd",
      qty: 767,
      purchasedDate: "2025-08-04",
      pricePerUnit: 66.0,
      totalPrice: 50622.0,
      currentPrice: 2007.80,
      agingDays: 15,
      gainLoss: 1489360.60,
    },
  ],
};

// Mock user data
export const mockUsers = [
  {
    id: 1,
    email: "admin@somanifinance.com",
    password: "admin123",
    name: "Admin User",
    role: "admin",
  },
  {
    id: 2,
    email: "user@somanifinance.com",
    password: "user123",
    name: "Regular User",
    role: "user",
  },
];

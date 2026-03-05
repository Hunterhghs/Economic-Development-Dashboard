// ============================================================
// Global Economic Development Dashboard — Data Module
// Realistic mock data for all 6 dashboard sheets
// ============================================================

const DATA = {
  // ─── OVERVIEW TAB ──────────────────────────────────────────
  overview: {
    kpis: [
      { label: 'Global GDP', value: '$105.4T', change: '+3.2%', icon: 'dollarCircle', trend: 'up' },
      { label: 'World Population', value: '8.12B', change: '+0.88%', icon: 'users', trend: 'up' },
      { label: 'Trade Volume', value: '$32.1T', change: '+4.7%', icon: 'ship', trend: 'up' },
      { label: 'Avg. HDI', value: '0.739', change: '+0.5%', icon: 'barChart', trend: 'up' },
      { label: 'FDI Inflows', value: '$1.37T', change: '-2.1%', icon: 'trendingUp', trend: 'down' },
      { label: 'Unemployment', value: '5.8%', change: '-0.3%', icon: 'hardHat', trend: 'down' }
    ],
    gdpGrowthTimeline: {
      labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024'],
      datasets: [
        { label: 'World', data: [2.9, 2.6, 3.3, 3.0, 2.6, -3.1, 6.0, 3.1, 3.2, 3.2], color: '#ef4444' },
        { label: 'Advanced', data: [2.3, 1.7, 2.5, 2.3, 1.7, -4.5, 5.2, 2.6, 1.5, 1.7], color: '#06b6d4' },
        { label: 'Emerging', data: [4.0, 4.4, 4.8, 4.5, 3.6, -2.0, 6.8, 3.7, 4.3, 4.2], color: '#f59e0b' }
      ]
    },
    regionGDP: {
      labels: ['North America', 'Europe', 'East Asia', 'South Asia', 'Middle East', 'Sub-Saharan Africa', 'Latin America'],
      data: [29.8, 23.1, 25.6, 4.9, 3.8, 1.9, 5.4],
      colors: ['#ef4444', '#06b6d4', '#f59e0b', '#10b981', '#8b5cf6', '#ec4899', '#f97316']
    }
  },

  // ─── GDP & TRADE TAB ───────────────────────────────────────
  gdpTrade: {
    topEconomies: {
      labels: ['United States', 'China', 'Germany', 'Japan', 'India', 'United Kingdom', 'France', 'Italy', 'Brazil', 'Canada',
        'Russia', 'South Korea', 'Australia', 'Mexico', 'Spain', 'Indonesia', 'Turkey', 'Saudi Arabia', 'Netherlands', 'Switzerland'],
      data: [27.36, 17.79, 4.46, 4.23, 3.93, 3.34, 3.05, 2.25, 2.17, 2.14,
        1.86, 1.72, 1.69, 1.66, 1.58, 1.42, 1.11, 1.07, 1.09, 0.91],
      colors: '#ef4444'
    },
    tradeBalance: {
      labels: ['China', 'Germany', 'Japan', 'S. Korea', 'Russia', 'Saudi Arabia', 'Netherlands', 'Australia', 'USA', 'UK', 'India', 'France', 'Brazil', 'Turkey'],
      exports: [3.51, 1.81, 0.76, 0.68, 0.59, 0.35, 0.94, 0.41, 2.05, 0.51, 0.45, 0.63, 0.34, 0.26],
      imports: [2.68, 1.42, 0.81, 0.64, 0.28, 0.19, 0.82, 0.31, 3.24, 0.78, 0.71, 0.72, 0.22, 0.36]
    },
    gdpGrowthByRegion: {
      labels: ['North America', 'Europe', 'East Asia', 'South Asia', 'Middle East', 'Sub-Saharan Africa', 'Latin America', 'Central Asia'],
      data: [2.5, 0.9, 4.8, 6.2, 2.0, 3.8, 2.3, 4.5],
      colors: ['#ef4444', '#06b6d4', '#f59e0b', '#10b981', '#8b5cf6', '#ec4899', '#f97316', '#14b8a6']
    },
    gdpPerCapita: {
      labels: ['Luxembourg', 'Singapore', 'Ireland', 'Qatar', 'Switzerland', 'Norway', 'USA', 'Denmark', 'Australia', 'Netherlands'],
      data: [126, 88, 85, 83, 82, 78, 76, 68, 65, 63],
      colors: ['#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#f97316', '#14b8a6', '#3b82f6', '#a855f7']
    }
  },

  // ─── DEMOGRAPHICS TAB ─────────────────────────────────────
  demographics: {
    populationTrends: {
      labels: ['2000', '2005', '2010', '2015', '2020', '2024'],
      datasets: [
        { label: 'Asia', data: [3714, 3937, 4170, 4393, 4641, 4780], color: '#ef4444' },
        { label: 'Africa', data: [811, 920, 1044, 1186, 1341, 1461], color: '#f59e0b' },
        { label: 'Europe', data: [726, 730, 735, 742, 747, 745], color: '#06b6d4' },
        { label: 'Americas', data: [841, 886, 934, 980, 1027, 1055], color: '#10b981' },
        { label: 'Oceania', data: [31, 34, 37, 40, 43, 46], color: '#8b5cf6' }
      ]
    },
    urbanization: {
      labels: ['Sub-Saharan Africa', 'South Asia', 'East Asia', 'Southeast Asia', 'Middle East', 'Latin America', 'Europe', 'North America'],
      data: [42, 36, 64, 51, 73, 82, 75, 83],
      colors: ['#ef4444', '#f59e0b', '#06b6d4', '#10b981', '#8b5cf6', '#ec4899', '#f97316', '#14b8a6']
    },
    hdiRadar: {
      labels: ['Life Expectancy', 'Education Index', 'GNI per Capita', 'Gender Equality', 'Digital Access'],
      datasets: [
        { label: 'Europe', data: [0.92, 0.90, 0.88, 0.91, 0.93], color: '#06b6d4' },
        { label: 'East Asia', data: [0.85, 0.82, 0.80, 0.78, 0.88], color: '#f59e0b' },
        { label: 'Latin America', data: [0.78, 0.72, 0.65, 0.74, 0.71], color: '#10b981' },
        { label: 'South Asia', data: [0.70, 0.55, 0.48, 0.52, 0.45], color: '#ef4444' },
        { label: 'Sub-Saharan Africa', data: [0.58, 0.42, 0.30, 0.45, 0.28], color: '#8b5cf6' }
      ]
    },
    lifeExpectancy: {
      labels: ['North America', 'Europe', 'East Asia', 'Latin America', 'Middle East', 'Southeast Asia', 'South Asia', 'Sub-Saharan Africa'],
      data: [79.1, 78.6, 77.8, 75.4, 74.2, 71.8, 69.5, 61.2],
      colors: ['#06b6d4', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#f97316', '#ef4444', '#14b8a6']
    }
  },

  // ─── INFRASTRUCTURE TAB ────────────────────────────────────
  infrastructure: {
    investmentByCountry: {
      labels: ['China', 'United States', 'India', 'Japan', 'Germany', 'Indonesia', 'South Korea', 'Brazil', 'France', 'UK',
        'Turkey', 'Saudi Arabia', 'Canada', 'Australia', 'Mexico', 'Russia', 'Italy', 'Spain', 'UAE', 'Vietnam'],
      data: [1380, 520, 340, 280, 190, 170, 155, 140, 130, 125,
        110, 105, 95, 90, 85, 80, 75, 70, 68, 62],
      color: '#06b6d4'
    },
    internetPenetration: {
      labels: ['North America', 'Europe', 'East Asia', 'Middle East', 'Latin America', 'Southeast Asia', 'South Asia', 'Sub-Saharan Africa'],
      data: [93, 89, 76, 72, 68, 63, 47, 36],
      colors: ['#06b6d4', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#f97316', '#ef4444', '#14b8a6']
    },
    transportIndex: {
      labels: ['Quality Index', 'Road Density', 'Rail Network', 'Air Connectivity', 'Port Efficiency'],
      datasets: [
        { label: 'Developed', data: [88, 82, 85, 92, 87], color: '#06b6d4' },
        { label: 'Emerging', data: [62, 55, 48, 65, 58], color: '#f59e0b' },
        { label: 'Developing', data: [38, 30, 22, 35, 32], color: '#ef4444' }
      ]
    },
    logisticsIndex: {
      labels: ['Germany', 'Singapore', 'Netherlands', 'Japan', 'Sweden', 'USA', 'UK', 'UAE', 'China', 'South Korea'],
      data: [4.20, 4.14, 4.02, 3.97, 3.92, 3.89, 3.85, 3.79, 3.75, 3.68],
      colors: ['#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#f97316', '#ec4899', '#14b8a6', '#3b82f6', '#a855f7']
    }
  },

  // ─── ENERGY & CLIMATE TAB ─────────────────────────────────
  energy: {
    energyMix: {
      labels: ['Oil', 'Natural Gas', 'Coal', 'Nuclear', 'Hydro', 'Wind', 'Solar', 'Biomass', 'Other Renewables'],
      data: [31, 23, 27, 5, 7, 3, 2, 1.5, 0.5],
      colors: ['#1e293b', '#334155', '#475569', '#06b6d4', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899']
    },
    emissionsTrends: {
      labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024'],
      datasets: [
        { label: 'China', data: [10.2, 10.0, 10.3, 10.7, 11.0, 10.7, 11.5, 11.4, 11.9, 12.1], color: '#ef4444' },
        { label: 'United States', data: [5.3, 5.2, 5.1, 5.4, 5.1, 4.5, 5.0, 5.1, 4.9, 4.8], color: '#06b6d4' },
        { label: 'EU', data: [3.5, 3.4, 3.5, 3.4, 3.2, 2.9, 3.1, 3.0, 2.8, 2.7], color: '#f59e0b' },
        { label: 'India', data: [2.4, 2.5, 2.6, 2.7, 2.6, 2.4, 2.7, 2.8, 2.9, 3.0], color: '#10b981' },
        { label: 'Rest of World', data: [14.8, 14.9, 15.2, 15.5, 15.4, 14.2, 15.1, 15.3, 15.6, 15.9], color: '#8b5cf6' }
      ]
    },
    renewablesAdoption: {
      labels: ['Iceland', 'Norway', 'Brazil', 'New Zealand', 'Denmark', 'Sweden', 'Uruguay', 'Costa Rica', 'Austria', 'Portugal',
        'Canada', 'Germany', 'UK', 'Spain', 'Chile', 'China', 'India', 'USA', 'Japan', 'Australia'],
      data: [85, 71, 65, 57, 55, 52, 50, 48, 42, 38,
        35, 32, 30, 28, 26, 22, 18, 15, 12, 14],
      color: '#10b981'
    }
  },

  // ─── EMERGING ECONOMIES TAB ────────────────────────────────
  emerging: {
    kpis: [
      { label: 'Emerging GDP', value: '$43.8T', change: '+4.2%', icon: 'trendingUp', trend: 'up' },
      { label: 'EM Population', value: '6.6B', change: '+1.1%', icon: 'users', trend: 'up' },
      { label: 'FDI to EM', value: '$916B', change: '+5.8%', icon: 'dollarCircle', trend: 'up' },
      { label: 'Avg. Inflation', value: '6.4%', change: '-1.2%', icon: 'barChart', trend: 'down' },
      { label: 'Debt-to-GDP', value: '56%', change: '+2.4%', icon: 'ship', trend: 'up' },
      { label: 'EM Trade', value: '$18.2T', change: '+3.9%', icon: 'hardHat', trend: 'up' }
    ],
    gdpGrowth: {
      labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024'],
      datasets: [
        { label: 'India', data: [7.4, 8.3, 6.8, 6.5, 3.9, -6.6, 8.7, 7.2, 7.8, 6.8], color: '#f59e0b' },
        { label: 'China', data: [7.0, 6.8, 6.9, 6.7, 6.0, 2.2, 8.4, 3.0, 5.2, 4.6], color: '#ef4444' },
        { label: 'Brazil', data: [-3.5, -3.3, 1.3, 1.8, 1.2, -3.9, 5.0, 2.9, 3.1, 2.9], color: '#10b981' },
        { label: 'Indonesia', data: [4.9, 5.0, 5.1, 5.2, 5.0, -2.1, 3.7, 5.3, 5.1, 5.0], color: '#06b6d4' },
        { label: 'Vietnam', data: [6.7, 6.2, 6.8, 7.1, 7.0, 2.9, 2.6, 8.0, 5.1, 6.5], color: '#8b5cf6' }
      ]
    },
    fdiInflows: {
      labels: ['China', 'India', 'Brazil', 'Mexico', 'Indonesia', 'Vietnam', 'Thailand', 'Poland', 'Turkey', 'Malaysia',
        'Philippines', 'South Africa', 'Colombia', 'Chile', 'Nigeria'],
      data: [189, 85, 72, 38, 34, 31, 26, 24, 21, 18, 16, 14, 12, 10, 8],
      color: '#f59e0b'
    }
  }
};

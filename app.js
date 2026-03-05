// ============================================================
// Global Economic Development Dashboard — Application Logic
// Chart rendering, tab navigation, and interactions
// ============================================================

(function () {
    'use strict';

    // ─── CHART.JS GLOBAL CONFIG ──────────────────────────────────
    Chart.defaults.color = '#94a3b8';
    Chart.defaults.borderColor = 'rgba(51, 65, 85, 0.3)';
    Chart.defaults.font.family = "'Inter', sans-serif";
    Chart.defaults.font.size = 11;
    Chart.defaults.plugins.legend.labels.usePointStyle = true;
    Chart.defaults.plugins.legend.labels.pointStyleWidth = 8;
    Chart.defaults.plugins.legend.labels.padding = 16;
    Chart.defaults.plugins.tooltip.backgroundColor = 'rgba(15, 23, 42, 0.95)';
    Chart.defaults.plugins.tooltip.borderColor = 'rgba(56, 78, 119, 0.5)';
    Chart.defaults.plugins.tooltip.borderWidth = 1;
    Chart.defaults.plugins.tooltip.cornerRadius = 8;
    Chart.defaults.plugins.tooltip.padding = 10;
    Chart.defaults.plugins.tooltip.titleFont = { weight: '600' };

    const chartInstances = {};

    // ─── UTILITY ────────────────────────────────────────────────
    function makeGradient(ctx, color, height = 320) {
        const g = ctx.createLinearGradient(0, 0, 0, height);
        g.addColorStop(0, color.replace(')', ', 0.25)').replace('rgb', 'rgba'));
        g.addColorStop(1, color.replace(')', ', 0.02)').replace('rgb', 'rgba'));
        return g;
    }

    function hexToRgba(hex, alpha) {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }

    // ─── SVG ICON INJECTION ─────────────────────────────────────
    function injectIcons() {
        const iconMap = {
            // Header
            'header-logo-icon': ICONS.globe,
            // Overview chart cards
            'icon-gdp-growth': ICONS.lineChart,
            'icon-region-gdp': ICONS.globeAlt,
            // GDP & Trade chart cards
            'icon-top-economies': ICONS.bank,
            'icon-trade-balance': ICONS.shipSmall,
            'icon-gdp-region': ICONS.barChartSmall,
            // Demographics chart cards
            'icon-population': ICONS.usersSmall,
            'icon-urbanization': ICONS.building,
            'icon-hdi': ICONS.radar,
            // Infrastructure chart cards
            'icon-infra-invest': ICONS.constructionSmall,
            'icon-internet': ICONS.wifiSmall,
            'icon-transport': ICONS.trainSmall,
            'icon-logistics': ICONS.shipSmall,
            // GDP & Trade extra
            'icon-gdp-percapita': ICONS.dollarCircle,
            // Demographics extra
            'icon-life-exp': ICONS.usersSmall,
            // Energy chart cards
            'icon-energy-mix': ICONS.bolt,
            'icon-emissions': ICONS.factory,
            'icon-renewables': ICONS.leaf,
            // About section headings
            'icon-about-dashboard': ICONS.clipboard,
            'icon-about-sources': ICONS.bookOpen,
            'icon-about-methodology': ICONS.cog,
            'icon-about-tech': ICONS.wrench,
            // Emerging economies chart cards
            'icon-emerging-gdp': ICONS.lineChart,
            'icon-emerging-fdi': ICONS.trendingUp,
            // Tab bar icons
            'tab-icon-overview': ICONS.tabOverview,
            'tab-icon-gdp': ICONS.tabGdp,
            'tab-icon-demographics': ICONS.tabDemographics,
            'tab-icon-infra': ICONS.tabInfra,
            'tab-icon-energy': ICONS.tabEnergy,
            'tab-icon-emerging': ICONS.tabGdp,
            'tab-icon-about': ICONS.tabAbout
        };
        Object.entries(iconMap).forEach(([id, svg]) => {
            const el = document.getElementById(id);
            if (el) el.innerHTML = svg;
        });
    }

    // ─── KPI CARDS ──────────────────────────────────────────────
    function renderKPIs() {
        const grid = document.getElementById('kpi-grid');
        grid.innerHTML = DATA.overview.kpis.map(kpi => `
      <div class="kpi-card">
        <div class="kpi-icon">${ICONS[kpi.icon] || ''}</div>
        <div class="kpi-value">${kpi.value}</div>
        <div class="kpi-label">${kpi.label}</div>
        <span class="kpi-change ${kpi.change.startsWith('-') ? 'down' : 'up'}">
          ${kpi.change.startsWith('-') ? '▼' : '▲'} ${kpi.change}
        </span>
      </div>
    `).join('');
    }

    // ─── CHART BUILDERS ─────────────────────────────────────────

    // OVERVIEW: GDP Growth Line Chart
    function buildGdpGrowthChart() {
        const ctx = document.getElementById('chart-gdp-growth').getContext('2d');
        const d = DATA.overview.gdpGrowthTimeline;
        chartInstances['gdp-growth'] = new Chart(ctx, {
            type: 'line',
            data: {
                labels: d.labels,
                datasets: d.datasets.map(ds => ({
                    label: ds.label,
                    data: ds.data,
                    borderColor: ds.color,
                    backgroundColor: hexToRgba(ds.color, 0.08),
                    borderWidth: 2.5,
                    pointRadius: 3,
                    pointHoverRadius: 6,
                    pointBackgroundColor: ds.color,
                    pointBorderColor: '#0c1222',
                    pointBorderWidth: 2,
                    tension: 0.4,
                    fill: true
                }))
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: { intersect: false, mode: 'index' },
                scales: {
                    y: { grid: { color: 'rgba(51,65,85,0.15)' }, ticks: { callback: v => v + '%' } },
                    x: { grid: { display: false } }
                }
            }
        });
    }

    // OVERVIEW: Region GDP Bar Chart
    function buildRegionGdpChart() {
        const ctx = document.getElementById('chart-region-gdp').getContext('2d');
        const d = DATA.overview.regionGDP;
        chartInstances['region-gdp'] = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: d.labels,
                datasets: [{
                    label: 'GDP (Trillions USD)',
                    data: d.data,
                    backgroundColor: d.colors.map(c => hexToRgba(c, 0.75)),
                    borderColor: d.colors,
                    borderWidth: 1,
                    borderRadius: 6,
                    borderSkipped: false,
                    maxBarThickness: 42
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: {
                        grid: { color: 'rgba(51,65,85,0.15)' },
                        ticks: { callback: v => '$' + v + 'T' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { maxRotation: 45, minRotation: 30 }
                    }
                }
            }
        });
    }

    // GDP & TRADE: Top Economies Horizontal Bar
    function buildTopEconomiesChart() {
        const ctx = document.getElementById('chart-top-economies').getContext('2d');
        const d = DATA.gdpTrade.topEconomies;
        chartInstances['top-economies'] = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: d.labels,
                datasets: [{
                    label: 'GDP (Trillions USD)',
                    data: d.data,
                    backgroundColor: d.labels.map((_, i) => hexToRgba('#ef4444', 0.5 + (0.5 * (1 - i / d.labels.length)))),
                    borderColor: '#ef4444',
                    borderWidth: 1,
                    borderRadius: 4,
                    borderSkipped: false
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                indexAxis: 'y',
                plugins: { legend: { display: false } },
                scales: {
                    x: {
                        grid: { color: 'rgba(51,65,85,0.15)' },
                        ticks: { callback: v => '$' + v + 'T' }
                    },
                    y: { grid: { display: false } }
                }
            }
        });
    }

    // GDP & TRADE: Trade Balance Grouped Bar
    function buildTradeBalanceChart() {
        const ctx = document.getElementById('chart-trade-balance').getContext('2d');
        const d = DATA.gdpTrade.tradeBalance;
        chartInstances['trade-balance'] = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: d.labels,
                datasets: [
                    {
                        label: 'Exports',
                        data: d.exports,
                        backgroundColor: hexToRgba('#06b6d4', 0.7),
                        borderColor: '#06b6d4',
                        borderWidth: 1,
                        borderRadius: 4,
                        borderSkipped: false
                    },
                    {
                        label: 'Imports',
                        data: d.imports,
                        backgroundColor: hexToRgba('#f59e0b', 0.7),
                        borderColor: '#f59e0b',
                        borderWidth: 1,
                        borderRadius: 4,
                        borderSkipped: false
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                indexAxis: 'y',
                scales: {
                    x: {
                        grid: { color: 'rgba(51,65,85,0.15)' },
                        ticks: { callback: v => '$' + v + 'T' }
                    },
                    y: { grid: { display: false } }
                }
            }
        });
    }

    // GDP & TRADE: GDP Growth by Region Polar Area
    function buildGdpRegionGrowthChart() {
        const ctx = document.getElementById('chart-gdp-region-growth').getContext('2d');
        const d = DATA.gdpTrade.gdpGrowthByRegion;
        chartInstances['gdp-region-growth'] = new Chart(ctx, {
            type: 'polarArea',
            data: {
                labels: d.labels,
                datasets: [{
                    data: d.data,
                    backgroundColor: d.colors.map(c => hexToRgba(c, 0.6)),
                    borderColor: d.colors,
                    borderWidth: 1.5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        grid: { color: 'rgba(51,65,85,0.2)' },
                        ticks: { display: false, stepSize: 2 },
                        beginAtZero: true
                    }
                },
                plugins: {
                    legend: { position: 'right' },
                    tooltip: {
                        callbacks: { label: (ctx) => `${ctx.label}: ${ctx.raw}%` }
                    }
                }
            }
        });
    }

    // DEMOGRAPHICS: Population Trends Line
    function buildPopulationChart() {
        const ctx = document.getElementById('chart-population').getContext('2d');
        const d = DATA.demographics.populationTrends;
        chartInstances['population'] = new Chart(ctx, {
            type: 'line',
            data: {
                labels: d.labels,
                datasets: d.datasets.map(ds => ({
                    label: ds.label,
                    data: ds.data,
                    borderColor: ds.color,
                    backgroundColor: hexToRgba(ds.color, 0.06),
                    borderWidth: 2.5,
                    pointRadius: 3,
                    pointHoverRadius: 6,
                    pointBackgroundColor: ds.color,
                    pointBorderColor: '#0c1222',
                    pointBorderWidth: 2,
                    tension: 0.35,
                    fill: true
                }))
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: { intersect: false, mode: 'index' },
                scales: {
                    y: {
                        grid: { color: 'rgba(51,65,85,0.15)' },
                        ticks: { callback: v => v >= 1000 ? (v / 1000).toFixed(1) + 'B' : v + 'M' }
                    },
                    x: { grid: { display: false } }
                }
            }
        });
    }

    // DEMOGRAPHICS: Urbanization Bar
    function buildUrbanizationChart() {
        const ctx = document.getElementById('chart-urbanization').getContext('2d');
        const d = DATA.demographics.urbanization;
        chartInstances['urbanization'] = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: d.labels,
                datasets: [{
                    label: 'Urban %',
                    data: d.data,
                    backgroundColor: d.colors.map(c => hexToRgba(c, 0.7)),
                    borderColor: d.colors,
                    borderWidth: 1,
                    borderRadius: 6,
                    borderSkipped: false,
                    maxBarThickness: 38
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: {
                        grid: { color: 'rgba(51,65,85,0.15)' },
                        ticks: { callback: v => v + '%' },
                        max: 100
                    },
                    x: { grid: { display: false }, ticks: { maxRotation: 45, minRotation: 25 } }
                }
            }
        });
    }

    // DEMOGRAPHICS: HDI Radar
    function buildHdiRadarChart() {
        const ctx = document.getElementById('chart-hdi').getContext('2d');
        const d = DATA.demographics.hdiRadar;
        chartInstances['hdi'] = new Chart(ctx, {
            type: 'radar',
            data: {
                labels: d.labels,
                datasets: d.datasets.map(ds => ({
                    label: ds.label,
                    data: ds.data,
                    borderColor: ds.color,
                    backgroundColor: hexToRgba(ds.color, 0.12),
                    borderWidth: 2,
                    pointRadius: 3,
                    pointHoverRadius: 6,
                    pointBackgroundColor: ds.color,
                    pointBorderColor: '#0c1222',
                    pointBorderWidth: 2
                }))
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        angleLines: { color: 'rgba(51,65,85,0.2)' },
                        grid: { color: 'rgba(51,65,85,0.2)' },
                        ticks: { display: false, stepSize: 0.2 },
                        min: 0,
                        max: 1,
                        pointLabels: { font: { size: 11 } }
                    }
                }
            }
        });
    }

    // INFRASTRUCTURE: Investment Horizontal Bar
    function buildInfraInvestChart() {
        const ctx = document.getElementById('chart-infra-invest').getContext('2d');
        const d = DATA.infrastructure.investmentByCountry;
        chartInstances['infra-invest'] = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: d.labels,
                datasets: [{
                    label: 'Investment (Billions USD)',
                    data: d.data,
                    backgroundColor: d.labels.map((_, i) => hexToRgba('#06b6d4', 0.5 + (0.5 * (1 - i / d.labels.length)))),
                    borderColor: '#06b6d4',
                    borderWidth: 1,
                    borderRadius: 4,
                    borderSkipped: false
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                indexAxis: 'y',
                plugins: { legend: { display: false } },
                scales: {
                    x: {
                        grid: { color: 'rgba(51,65,85,0.15)' },
                        ticks: { callback: v => '$' + v + 'B' }
                    },
                    y: { grid: { display: false } }
                }
            }
        });
    }

    // INFRASTRUCTURE: Internet Penetration Bar
    function buildInternetChart() {
        const ctx = document.getElementById('chart-internet').getContext('2d');
        const d = DATA.infrastructure.internetPenetration;
        chartInstances['internet'] = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: d.labels,
                datasets: [{
                    label: '% Online',
                    data: d.data,
                    backgroundColor: d.colors.map(c => hexToRgba(c, 0.7)),
                    borderColor: d.colors,
                    borderWidth: 1,
                    borderRadius: 6,
                    borderSkipped: false,
                    maxBarThickness: 38
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: {
                        grid: { color: 'rgba(51,65,85,0.15)' },
                        ticks: { callback: v => v + '%' },
                        max: 100
                    },
                    x: { grid: { display: false }, ticks: { maxRotation: 45, minRotation: 25 } }
                }
            }
        });
    }

    // INFRASTRUCTURE: Transport Radar
    function buildTransportRadarChart() {
        const ctx = document.getElementById('chart-transport').getContext('2d');
        const d = DATA.infrastructure.transportIndex;
        chartInstances['transport'] = new Chart(ctx, {
            type: 'radar',
            data: {
                labels: d.labels,
                datasets: d.datasets.map(ds => ({
                    label: ds.label,
                    data: ds.data,
                    borderColor: ds.color,
                    backgroundColor: hexToRgba(ds.color, 0.12),
                    borderWidth: 2,
                    pointRadius: 3,
                    pointHoverRadius: 6,
                    pointBackgroundColor: ds.color,
                    pointBorderColor: '#0c1222',
                    pointBorderWidth: 2
                }))
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        angleLines: { color: 'rgba(51,65,85,0.2)' },
                        grid: { color: 'rgba(51,65,85,0.2)' },
                        ticks: { display: false, stepSize: 20 },
                        min: 0,
                        max: 100,
                        pointLabels: { font: { size: 11 } }
                    }
                }
            }
        });
    }

    // ENERGY: Energy Mix Doughnut
    function buildEnergyMixChart() {
        const ctx = document.getElementById('chart-energy-mix').getContext('2d');
        const d = DATA.energy.energyMix;
        chartInstances['energy-mix'] = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: d.labels,
                datasets: [{
                    data: d.data,
                    backgroundColor: d.colors.map(c => hexToRgba(c, 0.75)),
                    borderColor: d.colors,
                    borderWidth: 1.5,
                    hoverOffset: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '55%',
                plugins: {
                    legend: { position: 'right', labels: { font: { size: 11 } } },
                    tooltip: {
                        callbacks: { label: (ctx) => `${ctx.label}: ${ctx.raw}%` }
                    }
                }
            }
        });
    }

    // ENERGY: Emissions Trends Line
    function buildEmissionsChart() {
        const ctx = document.getElementById('chart-emissions').getContext('2d');
        const d = DATA.energy.emissionsTrends;
        chartInstances['emissions'] = new Chart(ctx, {
            type: 'line',
            data: {
                labels: d.labels,
                datasets: d.datasets.map(ds => ({
                    label: ds.label,
                    data: ds.data,
                    borderColor: ds.color,
                    backgroundColor: hexToRgba(ds.color, 0.06),
                    borderWidth: 2.5,
                    pointRadius: 3,
                    pointHoverRadius: 6,
                    pointBackgroundColor: ds.color,
                    pointBorderColor: '#0c1222',
                    pointBorderWidth: 2,
                    tension: 0.35,
                    fill: true
                }))
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: { intersect: false, mode: 'index' },
                scales: {
                    y: {
                        grid: { color: 'rgba(51,65,85,0.15)' },
                        ticks: { callback: v => v + ' Gt' }
                    },
                    x: { grid: { display: false } }
                }
            }
        });
    }

    // ENERGY: Renewables Adoption Horizontal Bar
    function buildRenewablesChart() {
        const ctx = document.getElementById('chart-renewables').getContext('2d');
        const d = DATA.energy.renewablesAdoption;
        chartInstances['renewables'] = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: d.labels,
                datasets: [{
                    label: '% Renewable',
                    data: d.data,
                    backgroundColor: d.labels.map((_, i) => hexToRgba('#10b981', 0.4 + (0.6 * (1 - i / d.labels.length)))),
                    borderColor: '#10b981',
                    borderWidth: 1,
                    borderRadius: 4,
                    borderSkipped: false
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                indexAxis: 'y',
                plugins: { legend: { display: false } },
                scales: {
                    x: {
                        grid: { color: 'rgba(51,65,85,0.15)' },
                        ticks: { callback: v => v + '%' },
                        max: 100
                    },
                    y: { grid: { display: false } }
                }
            }
        });
    }

    // EMERGING: GDP Growth Line
    function buildEmergingGdpChart() {
        const ctx = document.getElementById('chart-emerging-gdp').getContext('2d');
        const d = DATA.emerging.gdpGrowth;
        chartInstances['emerging-gdp'] = new Chart(ctx, {
            type: 'line',
            data: {
                labels: d.labels,
                datasets: d.datasets.map(ds => ({
                    label: ds.label,
                    data: ds.data,
                    borderColor: ds.color,
                    backgroundColor: hexToRgba(ds.color, 0.06),
                    borderWidth: 2.5,
                    pointRadius: 3,
                    pointHoverRadius: 6,
                    pointBackgroundColor: ds.color,
                    pointBorderColor: '#0c1222',
                    pointBorderWidth: 2,
                    tension: 0.35,
                    fill: true
                }))
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: { intersect: false, mode: 'index' },
                scales: {
                    y: {
                        grid: { color: 'rgba(51,65,85,0.15)' },
                        ticks: { callback: v => v + '%' }
                    },
                    x: { grid: { display: false } }
                }
            }
        });
    }

    // EMERGING: FDI Inflows Horizontal Bar
    function buildEmergingFdiChart() {
        const ctx = document.getElementById('chart-emerging-fdi').getContext('2d');
        const d = DATA.emerging.fdiInflows;
        chartInstances['emerging-fdi'] = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: d.labels,
                datasets: [{
                    label: 'FDI (Billions USD)',
                    data: d.data,
                    backgroundColor: d.labels.map((_, i) => hexToRgba('#f59e0b', 0.5 + (0.5 * (1 - i / d.labels.length)))),
                    borderColor: '#f59e0b',
                    borderWidth: 1,
                    borderRadius: 4,
                    borderSkipped: false
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                indexAxis: 'y',
                plugins: { legend: { display: false } },
                scales: {
                    x: {
                        grid: { color: 'rgba(51,65,85,0.15)' },
                        ticks: { callback: v => '$' + v + 'B' }
                    },
                    y: { grid: { display: false } }
                }
            }
        });
    }

    // GDP & TRADE: GDP per Capita Bar
    function buildGdpPerCapitaChart() {
        const ctx = document.getElementById('chart-gdp-percapita').getContext('2d');
        const d = DATA.gdpTrade.gdpPerCapita;
        chartInstances['gdp-percapita'] = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: d.labels,
                datasets: [{
                    label: 'GDP per Capita ($K)',
                    data: d.data,
                    backgroundColor: d.colors.map(c => hexToRgba(c, 0.7)),
                    borderColor: d.colors,
                    borderWidth: 1,
                    borderRadius: 4,
                    borderSkipped: false,
                    maxBarThickness: 32
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: {
                        grid: { color: 'rgba(51,65,85,0.15)' },
                        ticks: { callback: v => '$' + v + 'K' }
                    },
                    x: { grid: { display: false }, ticks: { maxRotation: 45, minRotation: 25 } }
                }
            }
        });
    }

    // DEMOGRAPHICS: Life Expectancy Bar
    function buildLifeExpectancyChart() {
        const ctx = document.getElementById('chart-life-expectancy').getContext('2d');
        const d = DATA.demographics.lifeExpectancy;
        chartInstances['life-expectancy'] = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: d.labels,
                datasets: [{
                    label: 'Life Expectancy (years)',
                    data: d.data,
                    backgroundColor: d.colors.map(c => hexToRgba(c, 0.7)),
                    borderColor: d.colors,
                    borderWidth: 1,
                    borderRadius: 4,
                    borderSkipped: false,
                    maxBarThickness: 32
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: {
                        grid: { color: 'rgba(51,65,85,0.15)' },
                        ticks: { callback: v => v + ' yrs' },
                        min: 50
                    },
                    x: { grid: { display: false }, ticks: { maxRotation: 45, minRotation: 25 } }
                }
            }
        });
    }

    // INFRASTRUCTURE: Logistics Performance Index Bar
    function buildLogisticsChart() {
        const ctx = document.getElementById('chart-logistics').getContext('2d');
        const d = DATA.infrastructure.logisticsIndex;
        chartInstances['logistics'] = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: d.labels,
                datasets: [{
                    label: 'LPI Score',
                    data: d.data,
                    backgroundColor: d.colors.map(c => hexToRgba(c, 0.7)),
                    borderColor: d.colors,
                    borderWidth: 1,
                    borderRadius: 4,
                    borderSkipped: false,
                    maxBarThickness: 32
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: {
                        grid: { color: 'rgba(51,65,85,0.15)' },
                        min: 3,
                        max: 4.5
                    },
                    x: { grid: { display: false }, ticks: { maxRotation: 45, minRotation: 25 } }
                }
            }
        });
    }

    // ─── CHART INITIALIZATION MAP ───────────────────────────────
    const chartBuilders = {
        'overview': [buildGdpGrowthChart, buildRegionGdpChart],
        'gdp-trade': [buildTopEconomiesChart, buildTradeBalanceChart, buildGdpRegionGrowthChart, buildGdpPerCapitaChart],
        'demographics': [buildPopulationChart, buildUrbanizationChart, buildHdiRadarChart, buildLifeExpectancyChart],
        'infrastructure': [buildInfraInvestChart, buildInternetChart, buildTransportRadarChart, buildLogisticsChart],
        'energy': [buildEnergyMixChart, buildEmissionsChart, buildRenewablesChart],
        'emerging': [buildEmergingGdpChart, buildEmergingFdiChart]
    };

    const initializedSheets = new Set();

    function initSheetCharts(sheetId) {
        if (initializedSheets.has(sheetId) || !chartBuilders[sheetId]) return;
        // Short delay so canvas dimensions are resolved after display:block
        requestAnimationFrame(() => {
            chartBuilders[sheetId].forEach(fn => fn());
            initializedSheets.add(sheetId);
        });
    }

    // ─── TAB NAVIGATION ────────────────────────────────────────
    const tabBtns = document.querySelectorAll('.tab-btn');
    const panels = document.querySelectorAll('.sheet-panel');

    function switchTab(sheetId) {
        // Update buttons
        tabBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.sheet === sheetId));
        // Update panels
        panels.forEach(panel => {
            if (panel.id === 'sheet-' + sheetId) {
                panel.classList.add('active');
            } else {
                panel.classList.remove('active');
            }
        });
        // Init charts lazily
        initSheetCharts(sheetId);
    }

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.sheet));
    });

    // ─── EMERGING KPI CARDS ──────────────────────────────────
    function renderEmergingKPIs() {
        const grid = document.getElementById('emerging-kpi-grid');
        if (!grid) return;
        grid.innerHTML = DATA.emerging.kpis.map(kpi => `
      <div class="kpi-card">
        <div class="kpi-icon">${ICONS[kpi.icon] || ''}</div>
        <div class="kpi-value">${kpi.value}</div>
        <div class="kpi-label">${kpi.label}</div>
        <span class="kpi-change ${kpi.change.startsWith('-') ? 'down' : 'up'}">
          ${kpi.change.startsWith('-') ? '▼' : '▲'} ${kpi.change}
        </span>
      </div>
    `).join('');
    }

    // ─── INIT ──────────────────────────────────────────────────
    injectIcons();
    renderKPIs();
    renderEmergingKPIs();
    initSheetCharts('overview');

})();

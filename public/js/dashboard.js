// ---------- DARK/LIGHT THEME TOGGLE (Bootstrap 5.3 compatible) ----------
const rootElement = document.documentElement;
const themeToggleBtn = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

function setTheme(theme) {
  rootElement.setAttribute('data-bs-theme', theme);
  localStorage.setItem('farmbuddy-theme', theme);
  if (theme === 'dark') {
    themeIcon.className = 'fas fa-sun';
  } else {
    themeIcon.className = 'fas fa-moon';
  }
  // Refresh chart colors on theme change
  if (window.yieldChartInstance) {
    updateChartTheme();
  }
}

function toggleTheme() {
  const current = rootElement.getAttribute('data-bs-theme');
  setTheme(current === 'dark' ? 'light' : 'dark');
}

// Load saved theme
const savedTheme = localStorage.getItem('farmbuddy-theme');
if (savedTheme && (savedTheme === 'dark' || savedTheme === 'light')) {
  setTheme(savedTheme);
} else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
  setTheme('dark');
} else {
  setTheme('light');
}

if (themeToggleBtn) themeToggleBtn.addEventListener('click', toggleTheme);

// ---------- CHART.JS WITH THEME-AWARE COLORS ----------
let yieldChart = null;

function getChartColors() {
  const isDark = rootElement.getAttribute('data-bs-theme') === 'dark';
  return {
    gridColor: isDark ? '#3a3a4a' : '#e2e8f0',
    tickColor: isDark ? '#cbd5e1' : '#1e293b',
    labelColor: isDark ? '#f1f5f9' : '#0f172a'
  };
}

function initYieldChart() {
  const ctx = document.getElementById('yieldChart').getContext('2d');
  const colors = getChartColors();
  
  if (yieldChart) yieldChart.destroy();
  
  yieldChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [{
        label: 'Corn (kg/acre)',
        data: [420, 445, 478, 512, 589, 635, 702],
        borderColor: '#10b981',
        backgroundColor: 'rgba(16,185,129,0.05)',
        tension: 0.3,
        fill: true,
        pointBackgroundColor: '#059669',
        pointBorderColor: '#ffffff'
      }, {
        label: 'Wheat (kg/acre)',
        data: [305, 332, 378, 401, 433, 467, 502],
        borderColor: '#f59e0b',
        backgroundColor: 'rgba(245,158,11,0.05)',
        tension: 0.3,
        fill: true
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      scales: {
        y: { grid: { color: colors.gridColor }, ticks: { color: colors.tickColor } },
        x: { grid: { color: colors.gridColor }, ticks: { color: colors.tickColor } }
      },
      plugins: {
        legend: { labels: { color: colors.labelColor } },
        tooltip: { mode: 'index', intersect: false }
      }
    }
  });
}

function updateChartTheme() {
  if (!yieldChart) return;
  const colors = getChartColors();
  yieldChart.options.scales.y.grid.color = colors.gridColor;
  yieldChart.options.scales.x.grid.color = colors.gridColor;
  yieldChart.options.scales.y.ticks.color = colors.tickColor;
  yieldChart.options.scales.x.ticks.color = colors.tickColor;
  yieldChart.options.plugins.legend.labels.color = colors.labelColor;
  yieldChart.update();
}

// Wait for DOM and initialize chart
document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('yieldChart')) {
    initYieldChart();
    window.yieldChartInstance = yieldChart;
  }
});

// Optional: Reinitialize chart on window resize (maintain quality)
window.addEventListener('resize', () => {
  if (yieldChart) yieldChart.resize();
});

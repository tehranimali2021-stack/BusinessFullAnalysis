let appData = null;
const STORAGE_KEY = 'biz_analyzer_draft_data';
const GH_CONFIG_KEY = 'biz_analyzer_gh_config';

// راه‌اندازی اولیه
document.addEventListener('DOMContentLoaded', async () => {
  initTheme();
  initTabs();
  await loadAppData();

  const pageType = document.body.getAttribute('data-page');
  if (pageType === 'public') {
    renderPublicDashboard();
  } else if (pageType === 'admin') {
    initAdminPanel();
  }
});

// مدیریت تم تاریک و روشن
function initTheme() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });
}

// مدیریت تب‌ها
function initTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.target).classList.add('active');
    });
  });
}

// بارگذاری داده‌ها (پشتیبانی از پیش‌نمایش زنده و فایل data.json گیت‌هاب)
async function loadAppData() {
  const urlParams = new URLSearchParams(window.location.search);
  const isPreview = urlParams.get('preview') === '1';
  const draft = localStorage.getItem(STORAGE_KEY);

  if ((isPreview || document.body.getAttribute('data-page') === 'admin') && draft) {
    appData = JSON.parse(draft);
    return;
  }

  try {
    const res = await fetch(`data.json?t=${Date.now()}`);
    if (!res.ok) throw new Error('File not found');
    appData = await res.json();
    if (document.body.getAttribute('data-page') === 'admin') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
    }
  } catch (e) {
    console.warn('بارگذاری از حافظه محلی به دلیل عدم دسترسی به data.json');
    appData = draft ? JSON.parse(draft) : {
      businessInfo: { name: "کسب‌وکار نمونه", industry: "عمومی", type: "B2B", currency: "میلیون تومان" },
      customFields: [], monthlyData: [], performance: [], okr: [], strategyChecklist: []
    };
  }
}

function saveDraft() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
}

// ==========================================
// بخش ۱: رندر داشبورد عمومی (index.html)
// ==========================================
function renderPublicDashboard() {
  if (!appData) return;

  // هدر و اطلاعات پایه
  document.getElementById('biz-name').textContent = appData.businessInfo.name;
  document.getElementById('biz-meta').textContent = `${appData.businessInfo.industry} | مدل: ${appData.businessInfo.type}`;
  document.querySelectorAll('.currency-label').forEach(el => el.textContent = appData.businessInfo.currency);

  const months = appData.monthlyData;
  if (months.length === 0) return;

  // محاسبه شاخص‌های هر ماه
  const incomeFields = appData.customFields.filter(f => f.type === 'income').map(f => f.id);
  const expenseFields = appData.customFields.filter(f => f.type === 'expense').map(f => f.id);

  const processed = months.map(m => {
    const totalIncome = incomeFields.reduce((sum, id) => sum + (Number(m.values[id]) || 0), 0);
    const totalExpense = expenseFields.reduce((sum, id) => sum + (Number(m.values[id]) || 0), 0);
    const netProfit = totalIncome - totalExpense;
    const margin = totalIncome > 0 ? ((netProfit / totalIncome) * 100).toFixed(1) : 0;
    return { month: m.month, totalIncome, totalExpense, netProfit, margin, raw: m.values };
  });

  const latest = processed[processed.length - 1];
  const prev = processed.length > 1 ? processed[processed.length - 2] : latest;
  const revGrowth = prev.totalIncome > 0 ? (((latest.totalIncome - prev.totalIncome) / prev.totalIncome) * 100).toFixed(1) : 0;

  // کارت‌های KPI
  const kpiContainer = document.getElementById('kpi-container');
  kpiContainer.innerHTML = `
    <div class="kpi-card">
      <span class="kpi-title">درآمد دوره اخیر (${latest.month})</span>
      <span class="kpi-value">${latest.totalIncome.toLocaleString()}</span>
      <span class="kpi-trend ${revGrowth >= 0 ? 'trend-up' : 'trend-down'}">${revGrowth >= 0 ? '▲' : '▼'} ${Math.abs(revGrowth)}% نسبت به ماه قبل</span>
    </div>
    <div class="kpi-card" style="border-color: var(--danger);">
      <span class="kpi-title">مجموع هزینه‌ها</span>
      <span class="kpi-value">${latest.totalExpense.toLocaleString()}</span>
      <span class="kpi-trend">نسبت هزینه به درآمد: ${latest.totalIncome > 0 ? ((latest.totalExpense/latest.totalIncome)*100).toFixed(1) : 0}%</span>
    </div>
    <div class="kpi-card" style="border-color: var(--success);">
      <span class="kpi-title">سود خالص عملیاتی</span>
      <span class="kpi-value">${latest.netProfit.toLocaleString()}</span>
      <span class="kpi-trend trend-up">حاشیه سود: ${latest.margin}%</span>
    </div>
    <div class="kpi-card" style="border-color: var(--info);">
      <span class="kpi-title">میانگین درآمد ماهانه</span>
      <span class="kpi-value">${Math.round(processed.reduce((a,b)=>a+b.totalIncome,0)/processed.length).toLocaleString()}</span>
      <span class="kpi-trend">${appData.businessInfo.currency}</span>
    </div>
  `;

  // نمودار روند اصلی
  new Chart(document.getElementById('mainTrendChart'), {
    type: 'line',
    data: {
      labels: processed.map(p => p.month),
      datasets: [
        { label: 'درآمد کل', data: processed.map(p => p.totalIncome), borderColor: '#4318ff', backgroundColor: 'rgba(67,24,255,0.1)', fill: true, tension: 0.4 },
        { label: 'هزینه کل', data: processed.map(p => p.totalExpense), borderColor: '#ee5d50', tension: 0.4 },
        { label: 'سود خالص', data: processed.map(p => p.netProfit), borderColor: '#05cd99', tension: 0.4 }
      ]
    }
  });

  // نمودار دونات ساختار هزینه‌ها
  new Chart(document.getElementById('structureDoughnutChart'), {
    type: 'doughnut',
    data: {
      labels: expenseFields.map(id => appData.customFields.find(f => f.id === id)?.label || id),
      datasets: [{
        data: expenseFields.map(id => Number(latest.raw[id]) || 0),
        backgroundColor: ['#4318ff', '#39b8ff', '#05cd99', '#ffce20', '#ee5d50']
      }]
    }
  });

  // نسبت‌های مالی
  const assets = Number(latest.raw['assets']) || 0;
  const liabilities = Number(latest.raw['liabilities']) || 0;
  const currentRatio = liabilities > 0 ? (assets / liabilities).toFixed(2) : 'نامشخص';

  document.getElementById('ratios-container').innerHTML = `
    <div class="ratio-box">
      <strong>حاشیه سود خالص (Net Profit Margin)</strong>
      <h2>${latest.margin}%</h2>
      <div class="progress-bar"><div class="progress-fill" style="width: ${Math.min(Math.max(latest.margin, 0), 100)}%"></div></div>
      <small>نشان‌دهنده میزان سود باقی‌مانده از هر واحد فروش</small>
    </div>
    <div class="ratio-box">
      <strong>نسبت جاری (Current Ratio)</strong>
      <h2>${currentRatio}</h2>
      <div class="progress-bar"><div class="progress-fill" style="width: ${Math.min((Number(currentRatio)||0)*30, 100)}%"></div></div>
      <small>توانایی پوشش بدهی‌های کوتاه‌مدت (استاندارد: بالای ۱.۵)</small>
    </div>
    <div class="ratio-box">
      <strong>نسبت کارایی عملیاتی</strong>
      <h2>${latest.totalIncome > 0 ? (100 - (latest.totalExpense/latest.totalIncome)*100).toFixed(1) : 0}%</h2>
      <div class="progress-bar"><div class="progress-fill" style="width: 75%"></div></div>
      <small>بهره‌وری کنترل هزینه‌ها نسبت به درآمد</small>
    </div>
  `;

  // پیش‌بینی ۳ ماه آینده (رگرسیون خطی ساده)
  const n = processed.length;
  const avgGrowth = n > 1 ? (processed[n-1].totalIncome - processed[0].totalIncome) / (n - 1) : latest.totalIncome * 0.05;
  const f1 = Math.round(latest.totalIncome + avgGrowth);
  const f2 = Math.round(latest.totalIncome + avgGrowth * 2);
  const f3 = Math.round(latest.totalIncome + avgGrowth * 3);

  new Chart(document.getElementById('forecastChart'), {
    type: 'bar',
    data: {
      labels: [...processed.map(p => p.month), 'ماه آینده (پیش‌بینی ۱)', 'ماه دوم (پیش‌بینی ۲)', 'ماه سوم (پیش‌بینی ۳)'],
      datasets: [{
        label: 'درآمد واقعی و پیش‌بینی‌شده',
        data: [...processed.map(p => p.totalIncome), f1, f2, f3],
        backgroundColor: [...processed.map(() => '#4318ff'), '#05cd99', '#05cd99', '#05cd99']
      }]
    }
  });

  document.getElementById('forecast-summary').innerHTML = `
    📈 <strong>تحلیل پیش‌بینی:</strong> با حفظ روند فعلی، درآمد کسب‌وکار در ۳ ماه آینده به ترتیب به <strong>${f1.toLocaleString()}</strong>، <strong>${f2.toLocaleString()}</strong> و <strong>${f3.toLocaleString()}</strong> ${appData.businessInfo.currency} خواهد رسید.
  `;

  // صورت سود و زیان مقایسه‌ای
  const table = document.getElementById('income-statement-table');
  let thead = `<thead><tr><th>شرح اقلام مالی</th>${processed.map(p => `<th>${p.month}</th>`).join('')}</tr></thead>`;
  let tbody = `<tbody>`;
  appData.customFields.forEach(field => {
    tbody += `<tr><td>${field.label}</td>${months.map(m => `<td>${(Number(m.values[field.id])||0).toLocaleString()}</td>`).join('')}</tr>`;
  });
  tbody += `<tr style="font-weight:bold; background:rgba(5,205,153,0.1);"><td>سود / زیان خالص</td>${processed.map(p => `<td>${p.netProfit.toLocaleString()}</td>`).join('')}</tr></tbody>`;
  table.innerHTML = thead + tbody;

  // گزارش مدیریتی و تحلیل با جزئیات
  document.getElementById('detailed-analysis-box').innerHTML = `
    <p>• <strong>وضعیت نقدینگی و سودآوری:</strong> در دوره ${latest.month}، کسب‌وکار توانسته حاشیه سود <strong>${latest.margin}%</strong> را ثبت کند که نسبت به دوره قبل ${revGrowth >= 0 ? 'رشد مثبت' : 'کاهش'} داشته است.</p>

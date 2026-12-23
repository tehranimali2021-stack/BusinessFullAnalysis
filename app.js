let appData = null;
const STORAGE_KEY = 'biz_analyzer_draft_data';
const GH_CONFIG_KEY = 'biz_analyzer_gh_config';

document.addEventListener('DOMContentLoaded', async function () {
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

function initTheme() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  const toggleBtn = document.getElementById('theme-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
    });
  }
}

function initTabs() {
  document.querySelectorAll('.tab-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.tab-btn').forEach(function (b) {
        b.classList.remove('active');
      });
      document.querySelectorAll('.tab-content').forEach(function (c) {
        c.classList.remove('active');
      });
      btn.classList.add('active');
      const target = document.getElementById(btn.dataset.target);
      if (target) target.classList.add('active');
    });
  });
}

async function loadAppData() {
  const urlParams = new URLSearchParams(window.location.search);
  const isPreview = urlParams.get('preview') === '1';
  const draft = localStorage.getItem(STORAGE_KEY);

  if ((isPreview || document.body.getAttribute('data-page') === 'admin') && draft) {
    appData = JSON.parse(draft);
    return;
  }

  try {
    const res = await fetch('data.json?t=' + Date.now());
    if (!res.ok) throw new Error('File not found');
    appData = await res.json();
    if (document.body.getAttribute('data-page') === 'admin') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
    }
  } catch (e) {
    appData = draft ? JSON.parse(draft) : {
      businessInfo: { name: "کسب‌وکار نمونه", industry: "عمومی", type: "B2B", currency: "میلیون تومان" },
      customFields: [],
      monthlyData: [],
      performance: [],
      okr: [],
      strategyChecklist: []
    };
  }
}

function saveDraft() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
}
function renderPublicDashboard() {
  if (!appData) return;

  document.getElementById('biz-name').textContent = appData.businessInfo.name;
  document.getElementById('biz-meta').textContent = appData.businessInfo.industry + ' | مدل: ' + appData.businessInfo.type;
  document.querySelectorAll('.currency-label').forEach(function (el) {
    el.textContent = appData.businessInfo.currency;
  });

  const months = appData.monthlyData || [];
  if (months.length === 0) return;

  const incomeFields = appData.customFields.filter(function (f) { return f.type === 'income'; }).map(function (f) { return f.id; });
  const expenseFields = appData.customFields.filter(function (f) { return f.type === 'expense'; }).map(function (f) { return f.id; });

  const processed = months.map(function (m) {
    const totalIncome = incomeFields.reduce(function (sum, id) { return sum + (Number(m.values[id]) || 0); }, 0);
    const totalExpense = expenseFields.reduce(function (sum, id) { return sum + (Number(m.values[id]) || 0); }, 0);
    const netProfit = totalIncome - totalExpense;
    const margin = totalIncome > 0 ? ((netProfit / totalIncome) * 100).toFixed(1) : 0;
    return { month: m.month, totalIncome: totalIncome, totalExpense: totalExpense, netProfit: netProfit, margin: margin, raw: m.values };
  });

  const latest = processed[processed.length - 1];
  const prev = processed.length > 1 ? processed[processed.length - 2] : latest;
  const revGrowth = prev.totalIncome > 0 ? (((latest.totalIncome - prev.totalIncome) / prev.totalIncome) * 100).toFixed(1) : 0;
  const avgIncome = Math.round(processed.reduce(function (a, b) { return a + b.totalIncome; }, 0) / processed.length);
  const expRatio = latest.totalIncome > 0 ? ((latest.totalExpense / latest.totalIncome) * 100).toFixed(1) : 0;

  const kpiEl = document.getElementById('kpi-container');
  kpiEl.textContent = '';
  const kpis = [
    { title: 'درآمد دوره اخیر (' + latest.month + ')', val: latest.totalIncome.toLocaleString(), trend: (revGrowth >= 0 ? '▲ ' : '▼ ') + Math.abs(revGrowth) + '% نسبت به ماه قبل', cls: revGrowth >= 0 ? 'trend-up' : 'trend-down', color: '' },
    { title: 'مجموع هزینه‌ها', val: latest.totalExpense.toLocaleString(), trend: 'نسبت هزینه به درآمد: ' + expRatio + '%', cls: '', color: 'var(--danger)' },
    { title: 'سود خالص عملیاتی', val: latest.netProfit.toLocaleString(), trend: 'حاشیه سود: ' + latest.margin + '%', cls: 'trend-up', color: 'var(--success)' },
    { title: 'میانگین درآمد ماهانه', val: avgIncome.toLocaleString(), trend: appData.businessInfo.currency, cls: '', color: 'var(--info)' }
  ];

  kpis.forEach(function (k) {
    const card = document.createElement('div');
    card.className = 'kpi-card';
    if (k.color) card.style.borderColor = k.color;
    const s1 = document.createElement('span'); s1.className = 'kpi-title'; s1.textContent = k.title;
    const s2 = document.createElement('span'); s2.className = 'kpi-value'; s2.textContent = k.val;
    const s3 = document.createElement('span'); s3.className = 'kpi-trend ' + k.cls; s3.textContent = k.trend;
    card.append(s1, s2, s3);
    kpiEl.appendChild(card);
  });

  new Chart(document.getElementById('mainTrendChart'), {
    type: 'line',
    data: {
      labels: processed.map(function (p) { return p.month; }),
      datasets: [
        { label: 'درآمد کل', data: processed.map(function (p) { return p.totalIncome; }), borderColor: '#4318ff', backgroundColor: 'rgba(67,24,255,0.1)', fill: true, tension: 0.4 },
        { label: 'هزینه کل', data: processed.map(function (p) { return p.totalExpense; }), borderColor: '#ee5d50', tension: 0.4 },
        { label: 'سود خالص', data: processed.map(function (p) { return p.netProfit; }), borderColor: '#05cd99', tension: 0.4 }
      ]
    }
  });

  new Chart(document.getElementById('structureDoughnutChart'), {
    type: 'doughnut',
    data: {
      labels: expenseFields.map(function (id) {
        const found = appData.customFields.find(function (f) { return f.id === id; });
        return found ? found.label : id;
      }),
      datasets: [{
        data: expenseFields.map(function (id) { return Number(latest.raw[id]) || 0; }),
        backgroundColor: ['#4318ff', '#39b8ff', '#05cd99', '#ffce20', '#ee5d50']
      }]
    }
  });

  renderRatiosForecastAndReports(months, processed, latest, revGrowth);
}
function renderRatiosForecastAndReports(months, processed, latest, revGrowth) {
  const assets = Number(latest.raw['assets']) || 0;
  const liabilities = Number(latest.raw['liabilities']) || 0;
  const currentRatio = liabilities > 0 ? (assets / liabilities).toFixed(2) : 'نامشخص';
  const efficiency = latest.totalIncome > 0 ? (100 - (latest.totalExpense / latest.totalIncome) * 100).toFixed(1) : 0;

  const ratiosEl = document.getElementById('ratios-container');
  ratiosEl.textContent = '';
  const ratioItems = [
    { name: 'حاشیه سود خالص (Net Profit Margin)', val: latest.margin + '%', pct: Math.min(Math.max(latest.margin, 0), 100), desc: 'نشان‌دهنده میزان سود باقی‌مانده از هر واحد فروش' },
    { name: 'نسبت جاری (Current Ratio)', val: currentRatio, pct: Math.min((Number(currentRatio) || 0) * 30, 100), desc: 'توانایی پوشش بدهی‌های کوتاه‌مدت (استاندارد: بالای ۱.۵)' },
    { name: 'نسبت کارایی عملیاتی', val: efficiency + '%', pct: 75, desc: 'بهره‌وری کنترل هزینه‌ها نسبت به درآمد' }
  ];

  ratioItems.forEach(function (r) {
    const box = document.createElement('div'); box.className = 'ratio-box';
    const st = document.createElement('strong'); st.textContent = r.name;
    const h2 = document.createElement('h2'); h2.textContent = r.val;
    const pb = document.createElement('div'); pb.className = 'progress-bar';
    const pf = document.createElement('div'); pf.className = 'progress-fill'; pf.style.width = r.pct + '%';
    pb.appendChild(pf);
    const sm = document.createElement('small'); sm.textContent = r.desc;
    box.append(st, h2, pb, sm);
    ratiosEl.appendChild(box);
  });

  const n = processed.length;
  const avgGrowth = n > 1 ? (processed[n - 1].totalIncome - processed[0].totalIncome) / (n - 1) : latest.totalIncome * 0.05;
  const f1 = Math.round(latest.totalIncome + avgGrowth);
  const f2 = Math.round(latest.totalIncome + avgGrowth * 2);
  const f3 = Math.round(latest.totalIncome + avgGrowth * 3);

  new Chart(document.getElementById('forecastChart'), {
    type: 'bar',
    data: {
      labels: processed.map(function (p) { return p.month; }).concat(['ماه آینده (پیش‌بینی ۱)', 'ماه دوم (پیش‌بینی ۲)', 'ماه سوم (پیش‌بینی ۳)']),
      datasets: [{
        label: 'درآمد واقعی و پیش‌بینی‌شده',
        data: processed.map(function (p) { return p.totalIncome; }).concat([f1, f2, f3]),
        backgroundColor: processed.map(function () { return '#4318ff'; }).concat(['#05cd99', '#05cd99', '#05cd99'])
      }]
    }
  });

  document.getElementById('forecast-summary').textContent =
    '📈 تحلیل پیش‌بینی: با حفظ روند فعلی، درآمد کسب‌وکار در ۳ ماه آینده به ترتیب به ' +
    f1.toLocaleString() + '، ' + f2.toLocaleString() + ' و ' + f3.toLocaleString() + ' ' + appData.businessInfo.currency + ' خواهد رسید.';

  const table = document.getElementById('income-statement-table');
  table.textContent = '';
  const thead = document.createElement('thead');
  const headRow = document.createElement('tr');
  const th0 = document.createElement('th'); th0.textContent = 'شرح اقلام مالی';
  headRow.appendChild(th0);
  processed.forEach(function (p) {
    const th = document.createElement('th'); th.textContent = p.month;
    headRow.appendChild(th);
  });
  thead.appendChild(headRow);

  const tbody = document.createElement('tbody');
  appData.customFields.forEach(function (field) {
    const tr = document.createElement('tr');
    const tdName = document.createElement('td'); tdName.textContent = field.label;
    tr.appendChild(tdName);
    months.forEach(function (m) {
      const td = document.createElement('td');
      td.textContent = (Number(m.values[field.id]) || 0).toLocaleString();
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });

  const profitRow = document.createElement('tr');
  profitRow.style.fontWeight = 'bold';
  profitRow.style.background = 'rgba(5,205,153,0.1)';
  const tdProfitLabel = document.createElement('td'); tdProfitLabel.textContent = 'سود / زیان خالص';
  profitRow.appendChild(tdProfitLabel);
  processed.forEach(function (p) {
    const td = document.createElement('td'); td.textContent = p.netProfit.toLocaleString();
    profitRow.appendChild(td);
  });
  tbody.appendChild(profitRow);
  table.append(thead, tbody);

  const analysisEl = document.getElementById('detailed-analysis-box');
  analysisEl.textContent = '';
  const p1 = document.createElement('p');
  p1.textContent = '• وضعیت نقدینگی و سودآوری: در دوره ' + latest.month + '، کسب‌وکار توانسته حاشیه سود ' + latest.margin + '% را ثبت کند.';
  const p2 = document.createElement('p');
  p2.textContent = '• توصیه استراتژیک: کنترل هزینه‌ها و اجرای کامل اهداف تعریف‌شده در بخش اکشن پلن (OKR) سود خالص فصل آینده را بهبود می‌بخشد.';
  analysisEl.append(p1, p2);

  const execEl = document.getElementById('executive-report');
  execEl.textContent = '';
  const h4 = document.createElement('h4'); h4.textContent = 'گزارش جامع هیئت‌مدیره - ' + appData.businessInfo.name;
  const ep = document.createElement('p');
  ep.textContent = 'بر اساس داده‌های ثبت‌شده تا پایان ' + latest.month + ' در صنعت ' + appData.businessInfo.industry + '، مجموع درآمد دوره اخیر برابر با ' + latest.totalIncome.toLocaleString() + ' ' + appData.businessInfo.currency + ' و سود خالص معادل ' + latest.netProfit.toLocaleString() + ' ' + appData.businessInfo.currency + ' بوده است.';
  execEl.append(h4, ep);

  const okrEl = document.getElementById('okr-list');
  okrEl.textContent = '';
  (appData.okr || []).forEach(function (item) {
    const div = document.createElement('div'); div.className = 'okr-item';
    const st = document.createElement('strong'); st.textContent = '🎯 هدف: ' + item.objective;
    const pKr = document.createElement('p'); pKr.textContent = 'نتیجه کلیدی: ' + item.keyResult;
    const info = document.createElement('div');
    info.style.cssText = 'display:flex; justify-content:space-between; margin-top:0.5rem; font-size:0.85rem;';
    info.textContent = 'پیشرفت محقق‌شده: ' + item.progress + '%';
    const pb = document.createElement('div'); pb.className = 'progress-bar';
    const pf = document.createElement('div'); pf.className = 'progress-fill'; pf.style.width = item.progress + '%';
    pb.appendChild(pf);
    div.append(st, pKr, info, pb);
    okrEl.appendChild(div);
  });

  const stratEl = document.getElementById('strategy-list');
  stratEl.textContent = '';
  (appData.strategyChecklist || []).forEach(function (st) {
    const li = document.createElement('li');
    const icon = document.createElement('span'); icon.textContent = st.done ? '✅' : '⏳';
    const txt = document.createElement('span'); txt.textContent = st.task;
    if (st.done) { txt.style.textDecoration = 'line-through'; txt.style.opacity = '0.7'; }
    li.append(icon, txt);
    stratEl.appendChild(li);
  });
}
function initAdminPanel() {
  document.getElementById('inp-biz-name').value = appData.businessInfo.name || '';
  document.getElementById('inp-biz-industry').value = appData.businessInfo.industry || '';
  document.getElementById('inp-biz-type').value = appData.businessInfo.type || 'B2B';
  document.getElementById('inp-biz-currency').value = appData.businessInfo.currency || 'میلیون تومان';

  document.getElementById('btn-save-biz').addEventListener('click', function () {
    appData.businessInfo = {
      name: document.getElementById('inp-biz-name').value,
      industry: document.getElementById('inp-biz-industry').value,
      type: document.getElementById('inp-biz-type').value,
      currency: document.getElementById('inp-biz-currency').value
    };
    saveDraft();
    alert('اطلاعات پایه کسب‌وکار ذخیره شد.');
  });

  renderAdminFields();
  renderAdminMonths();
  renderAdminOKRAndStrategy();
  renderPerformanceTable();
  initGitHubSync();

  document.getElementById('btn-add-field').addEventListener('click', function () {
    const label = document.getElementById('new-field-label').value.trim();
    const type = document.getElementById('new-field-type').value;
    if (!label) return;
    const id = 'field_' + Date.now();
    appData.customFields.push({ id: id, label: label, type: type });
    document.getElementById('new-field-label').value = '';
    saveDraft();
    renderAdminFields();
    renderAdminMonths();
  });

  document.getElementById('btn-submit-month').addEventListener('click', function () {
    const month = document.getElementById('inp-month-name').value.trim();
    if (!month) return alert('نام ماه را وارد کنید.');
    const values = {};
    appData.customFields.forEach(function (f) {
      const inp = document.getElementById('dyn_' + f.id);
      values[f.id] = Number(inp.value) || 0;
      inp.value = '';
    });
    appData.monthlyData.push({ month: month, values: values });
    document.getElementById('inp-month-name').value = '';
    saveDraft();
    renderAdminMonths();
    alert('دوره مالی جدید به حافظه موقت اضافه شد.');
  });

  const modal = document.getElementById('preview-modal');
  const iframe = document.getElementById('preview-frame');
  document.getElementById('btn-live-preview').addEventListener('click', function () {
    saveDraft();
    iframe.src = 'index.html?preview=1&t=' + Date.now();
    modal.style.display = 'block';
  });
  document.getElementById('close-preview').addEventListener('click', function () {
    modal.style.display = 'none';
  });
}

function renderAdminFields() {
  const list = document.getElementById('custom-fields-list');
  const dynInputs = document.getElementById('dynamic-data-inputs');
  const typeLabels = { income: 'درآمد', expense: 'هزینه', balance: 'ترازنامه‌ای' };

  list.textContent = '';
  appData.customFields.forEach(function (f, idx) {
    const li = document.createElement('li');
    const sp = document.createElement('span');
    sp.textContent = f.label + ' (' + (typeLabels[f.type] || f.type) + ')';
    const btn = document.createElement('button');
    btn.className = 'btn btn-danger';
    btn.style.padding = '0.3rem 0.7rem';
    btn.textContent = 'حذف';
    btn.onclick = function () {
      appData.customFields.splice(idx, 1);
      saveDraft();
      renderAdminFields();
      renderAdminMonths();
    };
    li.append(sp, btn);
    list.appendChild(li);
  });

  dynInputs.textContent = '';
  appData.customFields.forEach(function (f) {
    const grp = document.createElement('div'); grp.className = 'form-group';
    const lbl = document.createElement('label'); lbl.textContent = f.label + ':';
    const inp = document.createElement('input');
    inp.type = 'number';
    inp.id = 'dyn_' + f.id;
    inp.className = 'form-control';
    inp.placeholder = '0';
    grp.append(lbl, inp);
    dynInputs.appendChild(grp);
  });
}

function renderAdminMonths() {
  const table = document.getElementById('admin-months-table');
  table.textContent = '';
  const thead = document.createElement('thead');
  const hRow = document.createElement('tr');
  const thMonth = document.createElement('th');
  thMonth.textContent = 'ماه';
  hRow.appendChild(thMonth);

  appData.customFields.forEach(function (f) {
    const th = document.createElement('th');
    th.textContent = f.label;
    hRow.appendChild(th);
  });

  const thAct = document.createElement('th');
  thAct.textContent = 'عملیات';
  hRow.appendChild(thAct);
  thead.appendChild(hRow);

  const tbody = document.createElement('tbody');
  appData.monthlyData.forEach(function (m, idx) {
    const tr = document.createElement('tr');

    // ویرایش نام ماه
    const tdM = document.createElement('td');
    const inpMonth = document.createElement('input');
    inpMonth.type = 'text';
    inpMonth.className = 'form-control';
    inpMonth.style.minWidth = '110px';
    inpMonth.style.fontWeight = 'bold';
    inpMonth.value = m.month;
    tdM.appendChild(inpMonth);
    tr.appendChild(tdM);

    // کادرهای ورودی قابل ویرایش برای تک‌تک فیلدهای مالی آن ماه
    const rowInputs = {};
    appData.customFields.forEach(function (f) {
      const td = document.createElement('td');
      const inpVal = document.createElement('input');
      inpVal.type = 'number';
      inpVal.className = 'form-control';
      inpVal.style.minWidth = '95px';
      inpVal.value = m.values[f.id] || 0;
      rowInputs[f.id] = inpVal;
      td.appendChild(inpVal);
      tr.appendChild(td);
    });

    // دکمه‌های ذخیره تغییرات و حذف ردیف
    const tdBtn = document.createElement('td');
    tdBtn.style.whiteSpace = 'nowrap';

    const saveBtn = document.createElement('button');
    saveBtn.className = 'btn btn-success';
    saveBtn.style.padding = '0.3rem 0.7rem';
    saveBtn.style.marginLeft = '0.4rem';
    saveBtn.textContent = '💾 ذخیره';
    saveBtn.onclick = function () {
      const newMonthName = inpMonth.value.trim();
      if (!newMonthName) return alert('نام ماه نمی‌تواند خالی باشد.');
      appData.monthlyData[idx].month = newMonthName;
      appData.customFields.forEach(function (f) {
        appData.monthlyData[idx].values[f.id] = Number(rowInputs[f.id].value) || 0;
      });
      saveDraft();
      saveBtn.textContent = '✅ ثبت شد';
      setTimeout(function () {
        saveBtn.textContent = '💾 ذخیره';
      }, 1500);
    };

    const delBtn = document.createElement('button');
    delBtn.className = 'btn btn-danger';
    delBtn.style.padding = '0.3rem 0.7rem';
    delBtn.textContent = 'حذف';
    delBtn.onclick = function () {
      if (confirm('آیا از حذف دوره «' + m.month + '» مطمئن هستید؟')) {
        appData.monthlyData.splice(idx, 1);
        saveDraft();
        renderAdminMonths();
      }
    };

    tdBtn.append(saveBtn, delBtn);
    tr.appendChild(tdBtn);
    tbody.appendChild(tr);
  });

  table.append(thead, tbody);
}

function renderAdminOKRAndStrategy() {
  const progSlider = document.getElementById('okr-prog');
  progSlider.oninput = function () {
    document.getElementById('okr-prog-val').textContent = progSlider.value;
  };

  document.getElementById('btn-add-okr').onclick = function () {
    const objective = document.getElementById('okr-obj').value.trim();
    const keyResult = document.getElementById('okr-kr').value.trim();
    const progress = Number(progSlider.value);
    if (!objective) return;
    appData.okr.push({ objective: objective, keyResult: keyResult, progress: progress });
    document.getElementById('okr-obj').value = '';
    document.getElementById('okr-kr').value = '';
    saveDraft();
    renderAdminOKRAndStrategy();
  };

  const okrList = document.getElementById('admin-okr-list');
  okrList.textContent = '';
  appData.okr.forEach(function (o, i) {
    const li = document.createElement('li');
    const sp = document.createElement('span'); sp.textContent = o.objective + ' (' + o.progress + '%)';
    const btn = document.createElement('button');
    btn.className = 'btn btn-danger'; btn.style.padding = '0.2rem 0.6rem'; btn.textContent = '✖';
    btn.onclick = function () { appData.okr.splice(i, 1); saveDraft(); renderAdminOKRAndStrategy(); };
    li.append(sp, btn);
    okrList.appendChild(li);
  });

  document.getElementById('btn-add-strat').onclick = function () {
    const task = document.getElementById('strat-task').value.trim();
    if (!task) return;
    appData.strategyChecklist.push({ task: task, done: false });
    document.getElementById('strat-task').value = '';
    saveDraft();
    renderAdminOKRAndStrategy();
  };

  const stratList = document.getElementById('admin-strat-list');
  stratList.textContent = '';
  appData.strategyChecklist.forEach(function (s, i) {
    const li = document.createElement('li');
    const lbl = document.createElement('label');
    const chk = document.createElement('input');
    chk.type = 'checkbox'; chk.checked = s.done;
    chk.onchange = function () { appData.strategyChecklist[i].done = chk.checked; saveDraft(); };
    lbl.append(chk, ' ' + s.task);
    const btn = document.createElement('button');
    btn.className = 'btn btn-danger'; btn.style.padding = '0.2rem 0.6rem'; btn.textContent = '✖';
    btn.onclick = function () { appData.strategyChecklist.splice(i, 1); saveDraft(); renderAdminOKRAndStrategy(); };
    li.append(lbl, btn);
    stratList.appendChild(li);
  });
}

function renderPerformanceTable() {
  document.getElementById('btn-add-perf').onclick = function () {
    const entity = document.getElementById('perf-entity').value.trim();
    const role = document.getElementById('perf-role').value;
    const score = Number(document.getElementById('perf-score').value) || 0;
    const revenue = Number(document.getElementById('perf-rev').value) || 0;
    if (!entity) return;
    appData.performance.push({ entity: entity, role: role, score: score, revenue: revenue, status: score >= 80 ? 'عالی' : 'نیاز به بهبود' });
    document.getElementById('perf-entity').value = '';
    document.getElementById('perf-score').value = '';
    document.getElementById('perf-rev').value = '';
    saveDraft();
    renderPerformanceTable();
  };

  const table = document.getElementById('performance-table');
  table.textContent = '';
  const thead = document.createElement('thead');
  const hRow = document.createElement('tr');
  ['نام فرد / مشتری', 'دسته‌بندی', 'امتیاز عملکرد', 'آورده مالی', 'وضعیت', 'حذف'].forEach(function (h) {
    const th = document.createElement('th'); th.textContent = h; hRow.appendChild(th);
  });
  thead.appendChild(hRow);

  const tbody = document.createElement('tbody');
  appData.performance.forEach(function (p, i) {
    const tr = document.createElement('tr');
    [p.entity, p.role, p.score + ' / 100', p.revenue.toLocaleString(), p.status].forEach(function (val) {
      const td = document.createElement('td'); td.textContent = val; tr.appendChild(td);
    });
    const tdBtn = document.createElement('td');
    const btn = document.createElement('button');
    btn.className = 'btn btn-danger'; btn.style.padding = '0.2rem 0.6rem'; btn.textContent = 'حذف';
    btn.onclick = function () { appData.performance.splice(i, 1); saveDraft(); renderPerformanceTable(); };
    tdBtn.appendChild(btn);
    tr.appendChild(tdBtn);
    tbody.appendChild(tr);
  });
  table.append(thead, tbody);
}

function initGitHubSync() {
  const savedCfg = JSON.parse(localStorage.getItem(GH_CONFIG_KEY) || '{}');
  if (savedCfg.owner) document.getElementById('gh-owner').value = savedCfg.owner;
  if (savedCfg.repo) document.getElementById('gh-repo').value = savedCfg.repo;
  if (savedCfg.path) document.getElementById('gh-path').value = savedCfg.path;
  if (savedCfg.token) document.getElementById('gh-token').value = savedCfg.token;

  document.getElementById('btn-push-github').addEventListener('click', async function () {
    const owner = document.getElementById('gh-owner').value.trim();
    const repo = document.getElementById('gh-repo').value.trim();
    const path = document.getElementById('gh-path').value.trim() || 'data.json';
    const token = document.getElementById('gh-token').value.trim();
    const statusBox = document.getElementById('github-status');

    if (!owner || !repo || !token) {
      statusBox.textContent = '❌ لطفاً نام کاربری، نام مخزن و توکن گیت‌هاب را کامل وارد کنید.';
      return;
    }

    localStorage.setItem(GH_CONFIG_KEY, JSON.stringify({ owner: owner, repo: repo, path: path, token: token }));
    statusBox.textContent = '⏳ در حال اتصال به گیت‌هاب و دریافت نسخه فعلی فایل...';

    try {
      const apiUrl = 'https://github.com' + owner + '/' + repo + '/contents/' + path;
      let sha = null;

      const getRes = await fetch(apiUrl, {
        headers: {
          'Authorization': 'token ' + token,
          'Accept': 'application/vnd.github.v3+json'
        }
      });

      if (getRes.ok) {
        const fileData = await getRes.json();
        sha = fileData.sha;
      }

      const jsonString = JSON.stringify(appData, null, 2);
      const base64Content = btoa(unescape(encodeURIComponent(jsonString)));

      const putRes = await fetch(apiUrl, {
        method: 'PUT',
        headers: {
          'Authorization': 'token ' + token,
          'Accept': 'application/vnd.github.v3+json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: 'Update business data from admin panel',
          content: base64Content,
          sha: sha || undefined
        })
      });

      if (!putRes.ok) {
        const err = await putRes.json();
        throw new Error(err.message || 'خطا در ارتباط با گیت‌هاب');
      }

      statusBox.textContent = '✅ موفقیت‌آمیز! تغییرات در مخزن گیت‌هاب ثبت شد و تا ۱ دقیقه آینده روی سایت اصلی اعمال می‌شود.';
    } catch (error) {
      statusBox.textContent = '❌ خطا در انتشار: ' + error.message;
    }
  });

  document.getElementById('btn-export-json').addEventListener('click', function () {
    const blob = new Blob([JSON.stringify(appData, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'data.json';
    a.click();
  });

  document.getElementById('inp-import-json').addEventListener('change', function (e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (ev) {
      appData = JSON.parse(ev.target.result);
      saveDraft();
      location.reload();
    };
    reader.readAsText(file);
  });
}

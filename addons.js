/* ۱. فرم ورود اطلاعات ماهانه — قابل ویرایش، افزودن و حذف فیلد */
const FFg = () => {
  DS.ff = DS.ff || { hide: [], lab: {}, x: [] };
  return DS.ff;
};
const flab = f => FFg().lab[f] || FNf(f);
const _adm1 = adm;
adm = function () {
  _adm1();
  frm();
};

function frm() {
  const c = $("nm");
  if (!c) return;
  c.closest(".card").querySelector("h3").textContent = "➕ ثبت اطلاعات ماهانه (فرم ورود)";
  if ($("addm")) $("addm").style.display = "none";
  c.className = "";
  const ff = FFg(), L = D[D.length - 1] ||, Y = window.FY_ || L[0], M = window.FM_ || (L[1] % 12 + 1), ed = !!window.FE, keys = FA(), vis = f => !ff.hide.includes(f);

  const inp = f => '<div class="fg"><label>' + esc(flab(f)) + '</label><input type="number" inputmode="decimal" class="fi" data-f="' + f + '" value="0">' +
    ff.x.filter(x => x.p == f).map(x => '<div class="fs"><label>↳ ' + esc(x.l) + '</label><input type="number" inputmode="decimal" class="fx" data-id="' + x.id + '" data-p="' + f + '" value="0"></div>').join("") + '</div>';

  const G = [
    ["💰 درآمد", keys.filter(f => f == "sales" && vis(f))],
    ["🧾 هزینه‌ها", keys.filter(f => ["pur", "sal", "ins", "rent", "exp"].includes(f) && vis(f))],
    ["📦 سایر", keys.filter(f => f == "oth" && vis(f))],
    ["👥 برداشت شرکا", keys.filter(f => !FK.includes(f) && vis(f))]
  ].filter(g => g[1].length);

  let html = '<div class="bar"><label>سال</label><input type="number" id="fm_y" value="' + Y + '" style="width:90px"><label>ماه</label><select id="fm_m">' +
    MN.map((n, i) => '<option value="' + (i + 1) + '"' + (i + 1 == M ? " selected" : "") + '>' + n + '</option>').join("") +
    '</select><span id="fm_st" class="chip"></span><button class="btn" id="fm_e">' + (ed ? "✔ پایان ویرایش فرم" : "✏️ ویرایش فرم (افزودن و حذف فیلد)") + '</button></div>';

  html += '<div class="frmg">' + G.map(g => '<div><b>' + g[0] + '</b>' + g[1].map(inp).join("") + '</div>').join("") + '</div><div class="fsum" id="fsum"></div><button class="btn p" id="fm_s">ثبت ماه</button>';

  if (ed) {
    html += '<div class="card"><h3>⚙️ طراحی فرم</h3><div class="tw"><table><tr><th>فیلد</th><th>عنوان در فرم</th><th>نمایش</th></tr>' +
      keys.map(f => '<tr><td>' + esc(FNf(f)) + '</td><td><input class="fe_l" data-f="' + f + '" value="' + esc(ff.lab[f] || "") + '" placeholder="' + esc(FNf(f)) + '"></td><td><input type="checkbox" class="fe_h" data-f="' + f + '"' + (vis(f) ? " checked" : "") + '></td></tr>').join("") +
      '</table></div><b>زیرفیلدهای سفارشی</b>' +
      (ff.x.map(x => '<div class="bar"><span>↳ ' + esc(x.l) + ' ← ' + esc(flab(x.p)) + '</span><button class="btn fe_xd" data-id="' + x.id + '">🗑</button></div>').join("") || '<div class="tip">هنوز زیرفیلدی تعریف نشده؛ جمع زیرفیلدها به سرفصل اصلی اضافه می‌شود.</div>') +
      '<div class="bar"><input id="fe_nl" placeholder="عنوان زیرفیلد (مثلاً بازاریابی)"><select id="fe_np">' +
      keys.map(f => '<option value="' + f + '">' + esc(flab(f)) + '</option>').join("") +
      '</select><button class="btn p" id="fe_na">➕ افزودن زیرفیلد</button></div></div>';
  }
  c.innerHTML = html;

  const val = () => {
    const o = {}, old = D.find(r => r[0] == +$("fm_y").value && r[1] == +$("fm_m").value);
    keys.forEach((f, i) => {
      if (!vis(f)) { o[f] = old ? old[2 + i] : 0; return; }
      const b = document.querySelector('.fi[data-f="' + f + '"]');
      o[f] = (+b.value || 0) + sum([...document.querySelectorAll('.fx[data-p="' + f + '"]')], e => +e.value || 0);
    });
    return o;
  };

  const sm = () => {
    const v = val(), cost = ["pur", "sal", "ins", "rent", "exp"].reduce((a, k) => a + (v[k] || 0), 0), wd = keys.filter(f => !FK.includes(f)).reduce((a, k) => a + (v[k] || 0), 0);
    $("fsum").innerHTML = '<div><small>فروش</small><b>' + fa(v.sales || 0) + '</b></div><div><small>جمع هزینه‌ها</small><b>' + fa(cost) + '</b></div><div><small>سود تقریبی</small><b class="' + ((v.sales || 0) - cost >= 0 ? "pos" : "neg") + '">' + fa((v.sales || 0) - cost) + '</b></div><div><small>برداشت شرکا</small><b>' + fa(wd) + '</b></div>';
  };

  const fill = () => {
    const y = +$("fm_y").value, m = +$("fm_m").value, r = D.find(x => x[0] == y && x[1] == m), sb = DX[y + "-" + m] || {};
    document.querySelectorAll(".fx").forEach(e => e.value = sb[e.dataset.id] || 0);
    document.querySelectorAll(".fi").forEach(e => {
      const i = keys.indexOf(e.dataset.f), sx = sum([...document.querySelectorAll('.fx[data-p="' + e.dataset.f + '"]')], q => +q.value || 0);
      e.value = r ? (r[2 + i] || 0) - sx : 0;
    });
    $("fm_st").textContent = r ? "✏️ ماه ثبت‌شده — در حال ویرایش" : "🆕 ماه جدید";
    sm();
  };

  fill();
  document.querySelectorAll(".fi,.fx").forEach(e => e.oninput = sm);
  $("fm_y").onchange = e => { window.FY_ = +e.target.value; fill(); };
  $("fm_m").onchange = e => { window.FM_ = +e.target.value; fill(); };
  $("fm_e").onclick = () => { window.FE = !window.FE; frm(); };

  $("fm_s").onclick = () => {
    const y = +$("fm_y").value, m = +$("fm_m").value;
    if (!(y > 1300 && m >= 1 && m <= 12)) return toast("⚠️ سال یا ماه نامعتبر است");
    const v = val(), r = pad([y, m, ...keys.map(f => v[f] || 0)]), ex = D.some(x => x[0] == y && x[1] == m), sb = {};
    document.querySelectorAll(".fx").forEach(e => { if (+e.value) sb[e.dataset.id] = +e.value; });
    D = D.filter(x => !(x[0] == y && x[1] == m));
    D.push(r);
    if (Object.keys(sb).length) DX[y + "-" + m] = sb; else delete DX[y + "-" + m];
    window.FY_ = y; window.FM_ = m % 12 + 1; if (m == 12) window.FY_ = y + 1;
    fil(); all();
    toast(ex ? "✅ ماه جایگزین شد" : "✅ ماه جدید ثبت شد");
    flush((ex ? "جایگزینی ماه " : "ثبت ماه جدید ") + y + "/" + m + " — فروش " + r[2]);
  };

  if (ed) {
    const sv = m2 => { flush(m2); frm(); };
    document.querySelectorAll(".fe_l").forEach(e => e.onchange = () => { if (e.value.trim()) ff.lab[e.dataset.f] = e.value.trim(); else delete ff.lab[e.dataset.f]; sv("تغییر عنوان فیلد فرم"); });
    document.querySelectorAll(".fe_h").forEach(e => e.onchange = () => { const f = e.dataset.f; ff.hide = ff.hide.filter(x => x != f); if (!e.checked) ff.hide.push(f); sv("تغییر نمایش فیلد فرم"); });
    document.querySelectorAll(".fe_xd").forEach(b => b.onclick = () => { ff.x = ff.x.filter(x => x.id != b.dataset.id); sv("حذف زیرفیلد فرم"); });
    $("fe_na").onclick = () => {
      const l = $("fe_nl").value.trim();
      if (!l) return toast("⚠️ عنوان زیرفیلد را وارد کنید");
      ff.x.push({ id: "x" + Date.now().toString(36), l, p: $("fe_np").value });
      sv("افزودن زیرفیلد «" + l + "»");
    };
  }
}
/* ۲. اینفوگرافیک و داشبوردهای حرفه‌ای */
const igc = v => v >= 100 ? "var(--g)" : v >= 60 ? "var(--o)" : "var(--r)";
const ICL = ["#2563eb", "#7c3aed", "#0891b2", "#f59e0b", "#ec4899", "#64748b", "#16a34a"];

function ring(p, l, sub, c) {
  const v = Math.max(0, Math.min(150, p || 0)), r = 34, C = 2 * Math.PI * r;
  return '<div class="ring"><svg viewBox="0 0 88 88"><circle cx="44" cy="44" r="' + r + '" class="rb"/><circle cx="44" cy="44" r="' + r + '" class="rf" style="stroke:' + (c || igc(v)) + ';stroke-dasharray:' + C + ';stroke-dashoffset:' + (C * (1 - Math.min(v, 100) / 100)) + '"/><text x="44" y="49" text-anchor="middle">' + fa(Math.round(p || 0)) + '٪</text></svg><b>' + l + '</b><small>' + (sub || "") + '</small></div>';
}

function spark(a, c) {
  if (a.length < 2) return "";
  const w = 120, h = 36, mn = Math.min(...a), mx = Math.max(...a), sx = w / (a.length - 1), sy = v => mx == mn ? h / 2 : h - 3 - (v - mn) / (mx - mn) * (h - 6);
  const d = a.map((v, i) => (i ? "L" : "M") + (i * sx).toFixed(1) + " " + sy(v).toFixed(1)).join(""), k = c || "var(--ac)";
  return '<svg viewBox="0 0 ' + w + ' ' + h + '" class="sp" preserveAspectRatio="none"><path d="' + d + 'L' + w + ' ' + h + 'L0 ' + h + 'Z" fill="' + k + '" opacity=".13"/><path d="' + d + '" fill="none" stroke="' + k + '" stroke-width="2"/></svg>';
}

function tile(l, v, tr, a, c) {
  const up = tr == null ? "" : tr >= 0;
  return '<div class="tl"><span>' + l + '</span><b>' + fa(v) + '</b>' + (tr == null ? "" : '<i class="' + (up ? "pos" : "neg") + '">' + (up ? "▲" : "▼") + ' ' + fa(Math.abs(tr)) + '٪ نسبت به ۳ ماه قبل</i>') + spark(a, c) + '</div>';
}

function sbar(parts) {
  const T = sum(parts, p => Math.max(0, p[1])) || 1;
  return '<div class="sbar">' + parts.map((p, i) => '<div title="' + p[0] + '" style="width:' + (Math.max(0, p[1]) / T * 100) + '%;background:' + ICL[i % 7] + '"></div>').join("") + '</div><div class="leg">' + parts.map((p, i) => '<span><u style="background:' + ICL[i % 7] + '"></u>' + p[0] + ' ' + fa(p[1]) + '٪</span>').join("") + '</div>';
}

function hbars(L, fmt) {
  const mx = Math.max(...L.map(x => Math.abs(x[1])), 1);
  return L.map((x, i) => '<div class="hb"><span>' + esc(x[0]) + '</span><div><i style="width:' + (Math.abs(x[1]) / mx * 100) + '%;background:' + (x[1] < 0 ? "var(--r)" : ICL[i % 7]) + '"></i></div><b>' + (fmt ? fmt(x[1]) : fa(x[1])) + '</b></div>').join("");
}

function igPut(id, h) {
  const el = $(id);
  if (!el) return;
  el.querySelectorAll(":scope>.ig").forEach(x => x.remove());
  el.insertAdjacentHTML("afterbegin", '<div class="ig">' + h + '</div>');
}

function trd(R, k) {
  const a = R.slice(-3), b = R.slice(-6, -3), pb = sum(b, x => mv(x, k)) / (b.length || 1);
  return b.length && pb ? (sum(a, x => mv(x, k)) / a.length) / pb * 100 - 100 : null;
}

function band(X) {
  const w = 320, h = 90, a = X.lo.concat(X.hi), mn = Math.min(...a), mx = Math.max(...a), n = X.nom.length;
  const sx = i => n > 1 ? i * w / (n - 1) : w / 2, sy = v => mx == mn ? h / 2 : h - 6 - (v - mn) / (mx - mn) * (h - 12);
  const P = ar => ar.map((v, i) => sx(i).toFixed(1) + "," + sy(v).toFixed(1));
  return '<svg viewBox="0 0 ' + w + ' ' + h + '" style="width:100%;height:100px"><polygon points="' + P(X.hi).concat(P(X.lo).reverse()).join(" ") + '" fill="var(--ac)" opacity=".18"/><polyline points="' + P(X.nom).join(" ") + '" fill="none" stroke="var(--ac)" stroke-width="2.5"/></svg>';
}

function infog() {
  const c = mctx();
  if (!c) return;
  const { t, n, s, gm, nm, A, ok, R, tgS, X, h } = c, ser = k => R.slice(-12).map(r => mv(r, k)), hr = A.length ? A.filter(ok).length / A.length * 100 : 0;

  igPut("s0", '<div class="igr">' + ring(t.s / n / (tgS || 1) * 100, "تحقق تارگت فروش", "میانگین ماهانه") + ring(nm / (S.tN || 1) * 100, "حاشیه خالص به هدف", pc(nm)) + ring(t.np > 0 ? t.fcf / t.np * 100 : 0, "تبدیل سود به نقد", pc(t.np > 0 ? t.fcf / t.np * 100 : 0)) + ring(hr, "نسبت‌های مطلوب", fa(A.filter(ok).length) + " از " + fa(A.length)) + '</div><div class="igt">' + tile("فروش", t.s, trd(R, "s"), ser("s")) + tile("سود خالص", t.np, trd(R, "np"), ser("np"), "var(--g)") + tile("جریان نقد آزاد", t.fcf, trd(R, "fcf"), ser("fcf"), "var(--vi)") + '</div><div class="card"><h3>هر ۱۰۰ واحد فروش کجا می‌رود؟</h3>' + sbar([["خرید", t.p / s * 100], ["حقوق", t.sl / s * 100], ["بیمه", t.i / s * 100], ["اجاره", t.rt / s * 100], ["هزینه", t.e / s * 100], ["سایر", t.o / s * 100], ["سود خالص", t.np / s * 100]]) + '</div>');

  const lastS = X.nom[h - 1];
  igPut("s1", '<div class="igt"><div class="tl"><span>فروش ماه آخر افق (' + fa(h) + ' ماه)</span><b>' + fa(lastS) + '</b>' + spark(X.nom, "var(--ac)") + '</div><div class="tl"><span>مجموع سود خالص پیش‌بینی</span><b>' + fa(sum(X.np, x => x)) + '</b>' + spark(X.np, "var(--g)") + '</div><div class="tl"><span>مجموع جریان آزاد پیش‌بینی</span><b>' + fa(sum(X.fcf, x => x)) + '</b>' + spark(X.fcf, "var(--vi)") + '</div></div><div class="card"><h3>بازه ریسک فروش (بدبینانه تا خوش‌بینانه)</h3>' + band(X) + '<small>خط میانی: پیش‌بینی پایه · نوار روشن: بازه ریسک ' + fa(c.r0) + '٪</small></div>');

  igPut("s2", '<div class="igr">' + ring(hr, "سلامت نسبت‌ها", "پایه") + ring(c.B.length ? c.B.filter(ok).length / c.B.length * 100 : 0, "سلامت داینامیک", "تورم " + fa(c.i0) + "٪ · ریسک " + fa(c.r0) + "٪") + '</div><div class="hm">' + A.map(x => {
    const g = ok(x), v = isFinite(x[1]) ? x[1] : 0, f = x[4] ? (x[3] ? v / x[3] * 100 : 0) : (v > 0 ? x[3] / v * 100 : 100);
    return '<div class="ht ' + (g ? "" : "bad") + '"><small>' + esc(x[0]) + '</small><b>' + (isFinite(x[1]) ? fa(x[1]) + x[2] : "∞") + '</b><small>هدف ' + fa(x[3]) + x[2] + ' ' + (g ? "✅" : "⚠️") + '</small><div class="pbar"><div style="width:' + Math.max(4, Math.min(100, f)) + '%;background:' + (g ? "var(--g)" : "var(--r)") + '"></div></div></div>';
  }).join("") + '</div>');

  igPut("s4", '<div class="igr">' + (c.pls.map(p => ring(p.pg, "O: " + p.n, "KR: " + p.m)).join("") || '<div class="tip">برای هدف‌گذاری OKR یک اکشن‌پلن تعریف کنید.</div>') + '</div>');

  const tc = [["خرید", t.p], ["حقوق", t.sl], ["بیمه", t.i], ["اجاره", t.rt], ["هزینه", t.e], ["سایر", t.o]], tt = sum(tc, x => x[1]) || 1, ro = RU(), ks = R.map(ym);
  const top = DET.A.filter(a => !DET.A.some(b => b.c != a.c && b.c.startsWith(a.c + ".")) && rf(a.c) != "sales").map(a => [a.n, sum(ks, k => ro[a.c]?.[k] || 0) * c.K]).sort((a, b) => b[1] - a[1]).slice(0, 6);
  igPut("s5", '<div class="card"><h3>ساختار هزینه‌ها (سهم از کل)</h3>' + sbar(tc.map(x => [x[0], x[1] / tt * 100])) + '</div>' + (top.length ? '<div class="card"><h3>۶ حساب بزرگ کدینگ</h3>' + hbars(top) + '</div>' : ""));

  if (STN.pl) {
    const e = evalSt("pl", false, "c");
    igPut("s8", '<div class="card"><h3>پل سود: از فروش تا سود خالص</h3>' + hbars(e.rows.filter(r => r.v || !r.tp).map(r => [r.t, r.v])) + '</div>');
  }

  const st = mStr(c), vs = MR.vs || [];
  igPut("s9", '<div class="igr">' + ring(hr, "سلامت نسبت‌ها", fa(c.bad.length) + " مورد نیازمند توجه") + ring(st.sc, "امتیاز چک‌لیست", SB[st.bi][0]) + ring(vs.length ? vs.filter(v => v.st == "a").length / vs.length * 100 : 0, "گزارش‌های تأییدشده", fa(vs.filter(v => v.st == "p").length) + " در انتظار", ICL[1]) + '</div>');

  igPut("s12", '<div class="card"><h3>امتیاز شما: ' + fa(st.sc) + ' از ۱۰۰ — ' + SB[st.bi][0] + '</h3><div class="mtr">' + SB.map((b, i) => '<div class="' + (i == st.bi ? "on" : "") + '" title="' + b[0] + '" style="' + (i <= st.bi ? "background:" + igc(i * 10 + 10) + ";opacity:" + (i == st.bi ? 1 : .55) : "") + '"></div>').join("") + '</div><div class="leg"><span>۱ ← بحرانی</span><span style="margin-inline-start:auto">۱۰۰ ← عالی</span></div></div>');
}

const _all1 = all;
all = function () {
  _all1.apply(this, arguments);
  try { infog(); } catch (e) { console.warn(e); }
};
/* ۳. انتشار آنلاین با توکن GitHub + پیش‌نمایش زنده (بخش اول: توابع API) */
const GG = [
  ["D", "داده‌های ماهانه و فرم‌ها", ["D", "DX"], 1],
  ["S", "اطلاعات کسب‌وکار، تنظیمات و فهرست‌ها", ["P", "AP", "PL", "CFG", "CL", "DS"], 1],
  ["C", "کدینگ حسابداری", ["DET"], 0],
  ["T", "صورت‌های مالی و قالب‌ها", ["ST", "SX"], 0],
  ["M", "گزارش مدیریتی و تأییدها", ["MR"], 0],
  ["K", "چک‌لیست استراتژی", ["SC"], 0]
];
let GHB = false, GHR = null, pvT = 0;

const ghc = () => { try { return JSON.parse(localStorage.getItem("gh_cfg") || "{}"); } catch (e) { return {}; } };
const ghT = () => { try { return sessionStorage.getItem("gh_tok") || localStorage.getItem("gh_tok") || ""; } catch (e) { return ""; } };
const b64 = s => { let t = ""; new TextEncoder().encode(s).forEach(x => t += String.fromCharCode(x)); return btoa(t); };
const ub64 = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g, "")), c => c.charCodeAt(0)));

function snapPub() {
  const o = JSON.parse(snap());
  const inc = GHB ? [...document.querySelectorAll(".gg")].filter(x => x.checked).map(x => +x.dataset.i) : GG.map((g, i) => i);
  const keep = new Set(["v", ...inc.flatMap(i => GG[i][2])]);
  Object.keys(o).forEach(k => { if (!keep.has(k)) delete o[k]; });
  return o;
}

function ghCfgRead() {
  const c = {
    owner: $("gh_o").value.trim(),
    repo: $("gh_r").value.trim(),
    branch: $("gh_b").value.trim() || "main",
    path: $("gh_p").value.trim() || "data/data.json"
  };
  try {
    localStorage.setItem("gh_cfg", JSON.stringify(c));
    const t = $("gh_t").value.trim();
    if (t) {
      sessionStorage.setItem("gh_tok", t);
      if ($("gh_k").checked) localStorage.setItem("gh_tok", t);
      else localStorage.removeItem("gh_tok");
    }
  } catch (e) {}
  return c;
}

async function gh(path, opt) {
  const c = ghCfgRead(), tok = $("gh_t").value.trim() || ghT();
  if (!c.owner || !c.repo) throw new Error("نام کاربری و مخزن را وارد کنید");
  if (!tok) throw new Error("توکن GitHub را وارد کنید");

  const r = await fetch("https://github.com" + c.owner + "/" + c.repo + path, Object.assign({
    headers: {
      Authorization: "Bearer " + tok,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28"
    }
  }, opt || {}));

  if (!r.ok) {
    const m = {
      401: "توکن نامعتبر یا منقضی است",
      403: "توکن اجازه نوشتن ندارد (Contents: Read and write لازم است)",
      404: "مخزن، شاخه یا مسیر پیدا نشد",
      409: "تداخل نسخه؛ ابتدا «بارگذاری از مخزن» را بزنید",
      422: "درخواست نامعتبر (شاخه یا مسیر را بررسی کنید)"
    }[r.status] || ("خطای " + r.status);
    const e = new Error(m);
    e.status = r.status;
    throw e;
  }
  return r.json();
}

const ghMsg = (m, ok) => {
  $("gh_m").innerHTML = '<div class="tip" style="border-inline-start-color:' + (ok ? "var(--g)" : "var(--r)") + '">' + esc(m) + '</div>';
};
/* ۳. انتشار آنلاین با توکن GitHub + پیش‌نمایش زنده (بخش دوم: رابط کاربری) */
function ghBuild() {
  const c = ghc();
  GHB = true;
  let h = '<div class="tip"><b>مراحل ساخت توکن:</b> GitHub ← Settings ← Developer settings ← Personal access tokens ← <b>Fine-grained tokens</b> ← Generate new token. فقط همین مخزن را انتخاب کنید و در Repository permissions گزینه <b>Contents = Read and write</b> را بدهید. توکن فقط در مرورگر شما می‌ماند.</div>';
  h += '<div class="card"><h3>🔐 اتصال به مخزن</h3><div class="fl">';
  h += '<div><label>نام کاربری / سازمان</label><input id="gh_o" value="' + esc(c.owner || "") + '"></div>';
  h += '<div><label>نام مخزن</label><input id="gh_r" value="' + esc(c.repo || "") + '"></div>';
  h += '<div><label>شاخه</label><input id="gh_b" value="' + esc(c.branch || "main") + '"></div>';
  h += '<div><label>مسیر فایل داده</label><input id="gh_p" value="' + esc(c.path || "data/data.json") + '"></div>';
  h += '<div><label>توکن (Token)</label><input id="gh_t" type="password" autocomplete="off" placeholder="github_pat_…" value="' + esc(ghT()) + '"></div></div>';
  h += '<label><input type="checkbox" id="gh_k"' + (localStorage.getItem("gh_tok") ? " checked" : "") + '> توکن روی این دستگاه به خاطر سپرده شود</label>';
  h += '<div class="bar"><button class="btn" id="gh_test">🔌 تست اتصال</button><button class="btn" id="gh_load">⬇ بارگذاری از مخزن</button><button class="btn" id="gh_clr">🗑 پاک کردن توکن</button></div></div>';

  h += '<div class="card"><h3>📦 بخش‌هایی که منتشر می‌شود</h3><div class="bar">' +
    GG.map((g, i) => '<label><input type="checkbox" class="gg" data-i="' + i + '"' + (g[3] ? " checked disabled" : " checked") + '> ' + g[1] + '</label>').join("") +
    '</div><div class="tip">اطلاعات شرکا و مشتریان هرگز منتشر نمی‌شود و فقط در فایل محلی شما می‌ماند.</div><div id="gh_d" class="bar"></div></div>';

  h += '<div class="card"><h3>👁 پیش‌نمایش زنده (قبل از انتشار)</h3><div class="bar"><button class="btn" id="pv_m">📱 موبایل</button><button class="btn" id="pv_d">🖥 دسکتاپ</button><button class="btn" id="pv_r">↻ بازخوانی</button></div>';
  h += '<div style="text-align:center"><iframe id="gh_pv" style="width:100%;height:600px;border:1px solid var(--bd);border-radius:14px;background:#fff"></iframe></div></div>';

  h += '<div class="card"><h3>🚀 انتشار</h3><input id="gh_c" style="width:100%" value="به‌روزرسانی داده‌ها از پنل ادمین — ' + new Date().toLocaleDateString("fa-IR") + '">';
  h += '<div class="bar"><button class="btn p" id="gh_pub">🚀 انتشار روی GitHub</button></div><div id="gh_m"></div></div>';

  $("s13").innerHTML = h;

  $("gh_pv").src = "index.html?preview=1";
  $("gh_pv").onload = pvSend;
  $("pv_m").onclick = () => $("gh_pv").style.width = "390px";
  $("pv_d").onclick = () => $("gh_pv").style.width = "100%";
  $("pv_r").onclick = () => $("gh_pv").src = "index.html?preview=1";
  document.querySelectorAll(".gg").forEach(x => x.onchange = () => { ghDiff(); pvSend(); });

  $("gh_test").onclick = async () => {
    try {
      const r = await gh("");
      const ok = r.permissions && r.permissions.push;
      ghMsg("اتصال برقرار است: " + r.full_name + (ok ? " · دسترسی نوشتن ✓" : " · ⚠️ دسترسی نوشتن ندارید"), ok);
    } catch (e) { ghMsg(e.message, 0); }
  };

  $("gh_clr").onclick = () => {
    try { sessionStorage.removeItem("gh_tok"); localStorage.removeItem("gh_tok"); } catch (e) {}
    $("gh_t").value = "";
    ghMsg("توکن از این دستگاه پاک شد", 1);
  };

  $("gh_load").onclick = async () => {
    try {
      const c = ghCfgRead(), r = await gh("/contents/" + c.path + "?ref=" + encodeURIComponent(c.branch)), o = JSON.parse(ub64(r.content));
      GHR = o; ghDiff();
      ghMsg("فایل مخزن خوانده شد (" + fa(Math.round(r.size / 1024)) + " کیلوبایت). برای اعمال روی برنامه دکمه زیر را بزنید.", 1);
      $("gh_m").insertAdjacentHTML("beforeend", '<button class="btn" id="gh_ap">اعمال داده مخزن روی برنامه (جایگزین داده فعلی)</button>');
      $("gh_ap").onclick = () => { if (confirm("داده فعلی با داده مخزن جایگزین شود؟")) { applyRemote(o); toast("✅ اعمال شد"); } };
    } catch (e) { ghMsg(e.message, 0); }
  };

  $("gh_pub").onclick = async () => {
    try {
      const c = ghCfgRead(), o = snapPub();
      if (!(o.D && o.D.length) && !confirm("هیچ داده ماهانه‌ای وجود ندارد؛ باز هم منتشر شود؟")) return;
      if (!confirm("تغییرات روی شاخه «" + c.branch + "» منتشر شود؟ سایت عمومی در یکی دو دقیقه به‌روز می‌شود.")) return;
      let sha;
      try { sha = (await gh("/contents/" + c.path + "?ref=" + encodeURIComponent(c.branch))).sha; } catch (e) { if (e.status != 404) throw e; }
      const body = { message: $("gh_c").value || "update data", content: b64(JSON.stringify(o, null, 1)), branch: c.branch };
      if (sha) body.sha = sha;
      await gh("/contents/" + c.path, { method: "PUT", body: JSON.stringify(body) });
      GHR = o; ghDiff();
      ghMsg("✅ منتشر شد. تا یکی دو دقیقه دیگر در سایت عمومی دیده می‌شود.", 1);
      lg("انتشار روی GitHub: " + c.owner + "/" + c.repo);
    } catch (e) { ghMsg(e.message, 0); }
  };

  ghDiff();
}

function ghDiff() {
  const el = $("gh_d");
  if (!el) return;
  const o = snapPub();
  el.innerHTML = GHR ? GG.map(g => {
    const a = g[2].map(k => JSON.stringify(o[k] || null)).join();
    const b = g[2].map(k => JSON.stringify(GHR[k] || null)).join();
    return '<span class="chip" style="background:' + (a == b ? "var(--bd)" : "var(--o)") + ';color:' + (a == b ? "inherit" : "#111") + '">' + g[1] + ': ' + (a == b ? "بدون تغییر" : "تغییر کرده") + '</span>';
  }).join(" ") : '<span class="chip">برای دیدن تغییرات، «بارگذاری از مخزن» را بزنید</span>';
}

function pvSend() {
  const f = $("gh_pv");
  if (f && f.contentWindow) f.contentWindow.postMessage({ t: "bfa-prev", snap: snapPub() }, "*");
}

function pvQ() {
  clearTimeout(pvT);
  pvT = setTimeout(() => { if (GHB) { pvSend(); ghDiff(); } }, 400);
}

const _go1 = go;
go = function (i) { _go1(i); if (i == 13 && !GHB) ghBuild(); };
const _all2 = all;
all = function () { _all2.apply(this, arguments); pvQ(); };
const _fl1 = flush;
flush = function () { const r = _fl1.apply(this, arguments); pvQ(); return r; };
/* ۴. حالت اجرا: public یا admin + بارگذاری data/data.json + پیش‌نمایش زنده */
const MODE = window.APP_MODE || "public";
const ADM = MODE == "admin";
const PRV = new URLSearchParams(location.search).get("preview");

const _all0 = all;
all = function () {
  _all0.apply(this, arguments);
  modeUI();
};

function modeUI() {
  document.body.classList.toggle("pub", !ADM);
  document.querySelectorAll("#nav [data-t]").forEach(b => {
    const i = +b.dataset.t;
    if (!ADM && (i == 3 || i == 6 || i == 10 || i == 11 || i == 13)) {
      b.style.display = "none";
    }
  });
  if (ADM) {
    const h = $("hn");
    if (h && !/ادمین/.test(h.textContent)) h.textContent += " — پنل ادمین";
  }
}

if (PRV) {
  document.body.insertAdjacentHTML("afterbegin", '<div class="pvb">👁 پیش‌نمایش زنده — این تغییرات هنوز منتشر نشده است</div>');
}

function applyRemote(o) {
  window.__loaded = 1;
  apply(o);
  try { fil(); } catch (e) {}
  all();
}

if (!RID) {
  fetch("data/data.json?" + Date.now(), { cache: "no-store" })
    .then(r => r.ok ? r.json() : null)
    .then(o => { if (o && o.D && !window.__loaded) applyRemote(o); })
    .catch(() => {});
}

window.addEventListener("message", e => {
  const m = e.data;
  if (m && m.t == "bfa-prev" && m.snap) applyRemote(m.snap);
});

modeUI();

/* ۵. اجرای نخست پس از بارگذاری همه ماژول‌ها */
fil();
go(0);
lg("باز شدن برنامه");

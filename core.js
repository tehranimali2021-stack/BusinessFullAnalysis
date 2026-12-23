const SRC0 = "<!DOCTYPE html>" + document.documentElement.outerHTML;
const RID = /*@ID*/null/*@ID@*/;
const SQ0 = [
  ["حاشیه سود خالص نسبت به هدف چقدر رضایت‌بخش است؟", "nm"],
  ["تارگت فروش ماهانه چقدر محقق شده است؟", "sa"],
  ["نسبت خرید و بهای تمام‌شده چقدر کنترل شده است؟", "pu"],
  ["هزینه‌های ثابت (حقوق، اجاره، بیمه) چقدر مناسب است؟", "fx"],
  ["نقدینگی و جریان نقدی آزاد چقدر قوی است؟", "cf"],
  ["سیاست برداشت شرکا نسبت به سود چقدر متعادل است؟", "wd"],
  ["روند فروش چقدر پایدار و رو به رشد است؟", "tr"],
  ["حاشیه ایمنی نسبت به نقطه سربه‌سر چقدر است؟", "be"],
  ["چند درصد نسبت‌های مالی در محدوده هدف است؟", "rt"],
  ["برنامه‌های اکشن پلن (OKR) چقدر پیش رفته‌اند؟", "pl"]
];
const SAK = [
  ["", "دستی"],
  ["nm", "حاشیه خالص نسبت به هدف"],
  ["sa", "تحقق تارگت فروش"],
  ["pu", "نسبت خرید به فروش"],
  ["fx", "هزینه‌های ثابت"],
  ["cf", "جریان نقد آزاد"],
  ["wd", "سیاست برداشت"],
  ["tr", "روند فروش"],
  ["be", "حاشیه ایمنی سربه‌سر"],
  ["rt", "نسبت‌های در محدوده"],
  ["pl", "پیشرفت اکشن پلن (OKR)"]
];
const SB = [
  ["بحرانی", [["مهار فوری نقدینگی", "توقف هزینه‌های غیرضروری؛ برنامه نقدی ۱۳ هفته‌ای؛ مذاکره برای پرداخت اقساطی"], ["بازنگری ساختار هزینه", "حذف اقلام کم‌بازده؛ بازنگری قراردادهای ثابت؛ سقف ماهانه هر سرفصل"], ["بازطراحی مدل درآمد", "شناسایی محصول سودده؛ حذف محصول زیان‌ده؛ قیمت‌گذاری مجدد"]]],
  ["ضعیف", [["اصلاح حاشیه سود", "بازبینی قیمت فروش؛ کاهش بهای تمام‌شده؛ پایش هفتگی حاشیه"], ["کنترل برداشت‌ها", "سقف برداشت شرکا؛ ذخیره نقدینگی؛ برداشت مشروط به سود"], ["تمرکز بر فروش اصلی", "تعیین محصولات پرفروش؛ کمپین هدفمند؛ پیگیری هفتگی فروش"]]],
  ["شکننده", [["ثبات جریان نقد", "تسریع وصول مطالبات؛ تمدید زمان پرداخت‌ها؛ ذخیره دو ماهه"], ["کاهش وابستگی به یک منبع درآمد", "تنوع مشتری؛ کانال جدید؛ پایش تمرکز درآمد"], ["نظم مالی ماهانه", "بستن ماهانه حساب‌ها؛ گزارش مدیریتی ماهانه؛ بودجه‌بندی"]]],
  ["نیازمند اصلاح", [["بهینه‌سازی خرید", "مناقصه تأمین؛ خرید عمده؛ کنترل ضایعات"], ["افزایش بهره‌وری نیرو", "ارزیابی عملکرد؛ برنامه کاری هدفمند؛ آموزش"], ["اصلاح نسبت‌های خارج از هدف", "فهرست نسبت‌های ضعیف؛ مسئول هر نسبت؛ بازبینی ماهانه"]]],
  ["متوسط رو به پایین", [["رشد کنترل‌شده فروش", "هدف‌گذاری ماهانه؛ برنامه وفاداری؛ فروش مکمل"], ["ارتقای حاشیه ناخالص", "اصلاح ترکیب محصول؛ قیمت‌گذاری پلکانی؛ بسته‌بندی جدید"], ["مدیریت هزینه‌های ثابت", "بازنگری اجاره؛ قراردادهای بلندمدت؛ اشتراک منابع"]]],
  ["متوسط", [["تحکیم عملکرد", "حفظ نسبت‌های مطلوب؛ پایش شاخص‌ها؛ کنترل انحراف"], ["پیشبرد اکشن پلن (OKR)", "اقدام ماهانه برای هر شاخص؛ تعیین مسئول؛ بازبینی پیشرفت"], ["افزایش سود خالص", "کاهش سربار؛ افزایش فروش پرحاشیه؛ بهینه‌سازی خرید"]]],
  ["قابل قبول", [["سرمایه‌گذاری هدفمند", "ارزیابی بازده طرح؛ تخصیص بخشی از سود؛ سقف ریسک"], ["توسعه مشتریان", "برنامه جذب؛ بهبود تجربه مشتری؛ پایش نرخ بازگشت"], ["نقدینگی پایدار", "ذخیره سه‌ماهه؛ خط اعتباری آماده؛ پایش هفتگی"]]],
  ["خوب", [["مقیاس‌پذیری", "استانداردسازی فرآیندها؛ سیستم‌سازی؛ آماده‌سازی توسعه"], ["بهبود بازده سرمایه", "افزایش گردش؛ حذف دارایی راکد؛ پایش سود اقتصادی"], ["مدیریت ریسک", "سناریوی تورم و ریسک؛ بیمه؛ تنوع تأمین"]]],
  ["بسیار خوب", [["توسعه کانال یا شعبه", "مطالعه امکان‌سنجی؛ پایلوت؛ تعیین شاخص موفقیت"], ["نگهداشت نیروی کلیدی", "سیستم پاداش؛ مسیر رشد؛ آموزش"], ["سرمایه‌گذاری بلندمدت", "صندوق توسعه؛ بودجه تحقیق؛ مشارکت"]]],
  ["عالی", [["رهبری بازار", "نوآوری محصول؛ برندسازی؛ ورود به بازار هدف جدید"], ["توزیع سود پایدار", "سیاست برداشت پایدار؛ سهم توسعه؛ شفافیت برای شرکا"], ["پایداری و انتقال دانش", "مستندسازی؛ جانشین‌پروری؛ حاکمیت شرکتی"]]]
];
const mkProf = n => ({ n, q: SQ0.map(([t, a]) => ({ t, a })), v: Array(10).fill(""), b: SB.map(x => x[1].map(([t, a]) => ({ t, w: "", a: a.split("؛") }))) });
function scDef() { return { pr: [mkProf("پیش‌فرض")], cur: 0 }; }
let SC = scDef();
const STM = {};
let SXinit = false;
const sx0 = () => ({
  n: {
    cf: "صورت جریان وجوه نقد",
    cogs: "صورت بهای تمام‌شده کالای فروش‌رفته",
    pl: "صورت سود و زیان",
    bs: "صورت وضعیت مالی (ترازنامه) — افتتاحیه و اختتامیه",
    ocl: "صورت سود و زیان انباشته جامع",
    eq: "صورت تغییرات حقوق صاحبان سهام"
  },
  m: { bs: { k: "bal", b: "ta" }, eq: { k: "flow", b: "eqc" } }
});
const isBal = id => (STM[id] || {}).k == "bal";
const stBase = id => (STM[id] || {}).b || "s";
function SXa(x) {
  SXinit = true;
  const d = sx0(), n = (x && x.n) || d.n, m = (x && x.m) || d.m;
  Object.keys(STN).forEach(k => delete STN[k]);
  Object.keys(STM).forEach(k => delete STM[k]);
  Object.assign(STN, n);
  Object.assign(STM, m);
}
const curSt = () => STN[window.SS] ? window.SS : Object.keys(STN)[0];
const curSe = () => STN[window.SE] ? window.SE : Object.keys(STN)[0];
const stSn = () => Object.fromEntries(Object.entries(ST).filter(([k]) => STN[k]));
const MN = ["فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور", "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند"];
const F = ["sales", "exp", "oth", "pur", "sal", "ins", "rent", "w0", "w1", "w2", "w3", "w4", "w5"];
const FN = { sales: "درآمد (فروش)", exp: "هزینه", oth: "سرمایه‌گذاری/بدهی/سایر", pur: "خرید / بهای تمام‌شده", sal: "حقوق", ins: "بیمه", rent: "اجاره" };
let CFG = { name: "", industry: "", type: "", owner: "", partners: ["شریک ۱", "شریک ۲"] };
const FA = () => F.filter((f, i) => i < 7 || i - 7 < CFG.partners.length);
const FNf = f => f[0] == "w" ? "برداشت " + (CFG.partners[+f.slice(1)] || "") : FN[f];
const pad = r => [...r, ...Array(15 - r.length).fill(0)];

let D = (() => {
  const a = [];
  for (let m = 1; m <= 12; m++) {
    const s = Math.round(400 + 25 * m + 40 * Math.sin(m));
    a.push([1405, m, s, Math.round(s * .03), 5, Math.round(s * .36), 60, 6, 40, Math.round(s * .1), Math.round(s * .08), 0, 0, 0, 0]);
  }
  return a;
})();
const D0 = JSON.stringify(D);
const DEF = {
  inf: 35, risk: 8, cap: 2000, tS: 900, tP: 300, tF: 150, tG: 40, tN: 25,
  du: "IRT", cur: "IRT",
  cr: [
    { c: "IRT", n: "تومان", p: 1, sc: 1e6 },
    { c: "IRR", n: "ریال", p: .1, sc: 1e6 },
    { c: "USD", n: "دلار", p: 100000, sc: 1 },
    { c: "GOLD", n: "گرم طلا", p: 8000000, sc: 1 }
  ],
  rt: {}, kr: null, kf: null, kl: {}, kc: []
};
const cl = o => JSON.parse(JSON.stringify(o));
let P = [{ name: "پیش‌فرض", s: cl(DEF) }], AP = 0, S = P[0].s, PL = [], LOG = "", DH = null, dirty = false;
function norm() { P.forEach(p => { p.s = Object.assign(cl(DEF), p.s); }); S = P[AP].s; }
function sp() {}
const nowS = () => new Date().toLocaleString("fa-IR");
function lg(x) { LOG += nowS() + " — " + x + "\n"; }

function snap() {
  return JSON.stringify({
    v: 11, D, DX, P, AP, PL, CFG, DET, DS,
    ST: stSn(), SX: { n: STN, m: STM }, MR, CL, REG, SC,
    ID: RID ? { code: RID.code, name: RID.name, kind: RID.kind } : undefined
  }, null, 1);
}

function apply(o) {
  D = o.D || [];
  DX = o.DX || {};
  P = o.P || [{ name: "پیش‌فرض", s: cl(DEF) }];
  AP = o.AP || 0;
  PL = o.PL || [];
  SC = o.SC || scDef();
  REG = o.REG || [];
  CL = Object.assign(cl(CL0), o.CL || {});
  SXa(o.SX);
  ST = Object.assign(stDef(), o.ST || {});
  MR = Object.assign(cl(MR0), o.MR || {});
  DET = o.DET || { A: [], V: {} };
  DS = Object.assign(cl(DS0), o.DS || {});
  if (o.CFG) CFG = Object.assign({ name: "", industry: "", type: "", owner: "", partners: [] }, o.CFG);
  norm();
}

async function wf(n, x) { const f = await DH.getFileHandle(n, { create: true }), w = await f.createWritable(); await w.write(x); await w.close(); }
function stat() { const e = $("st"); if (e) e.textContent = DH ? (dirty ? "⏳ در حال ذخیره…" : "📁 " + DH.name + " ✓") : (dirty ? "⚠️ ذخیره‌نشده — «ذخیره فایل» را بزنید" : ""); }
async function flush(why) {
  if (why) lg(why);
  dirty = true; stat();
  if (!DH) return;
  try { await wf(FN0(), snap()); await wf("business-log.txt", LOG); dirty = false; stat(); } catch (e) { toast("⚠️ نوشتن در پوشه ممکن نشد؛ دوباره پوشه را انتخاب کنید"); }
}
async function pick() {
  if (!window.showDirectoryPicker) return toast("این مرورگر انتخاب پوشه را پشتیبانی نمی‌کند؛ از «ذخیره فایل» و «بارگذاری» استفاده کنید");
  try { DH = await showDirectoryPicker({ mode: "readwrite" }); } catch (e) { return; }
  try {
    const f = await (await DH.getFileHandle(FN0())).getFile();
    apply(JSON.parse(await f.text()));
    try { LOG = await (await (await DH.getFileHandle("business-log.txt")).getFile()).text(); } catch (e) {}
    lg("اتصال به پوشه و بارگذاری داده‌ها"); fil(); all();
  } catch (e) { lg("اتصال به پوشه جدید «" + DH.name + "»"); }
  await flush(); toast("✅ پوشه متصل شد: " + DH.name);
}
function fp() {
  $("fp").innerHTML = P.map((p, i) => '<option value="' + i + '">⚙️ ' + p.name + '</option>').join("");
  $("fp").value = AP;
  $("fc").innerHTML = S.cr.map(c => '<option value="' + c.c + '">💱 ' + c.n + '</option>').join("");
  $("fc").value = S.cur;
}
const $ = i => document.getElementById(i);
const fa = n => Number(n).toLocaleString("fa-IR", { maximumFractionDigits: 1 });
const pc = n => fa(n) + "٪";
const sum = (a, f) => a.reduce((s, r) => s + f(r), 0);
function cu() { return S.cr.find(c => c.c == S.cur) || S.cr[0]; }
function KK() { const c = cu(); return 1e6 * (S.du == "IRR" ? .1 : 1) / c.p / c.sc; }
function ul() { const c = cu(); return (c.sc > 1 ? "میلیون " : "") + c.n; }
function fc(){
  const A=rows().slice(-12),N=A.length,h=+(window.H||6);window.H=h;
  const FU=window.FU||"m",FHv=window.FHv||{m:h,d:90,y:1};FHv.m=h;window.FHv=FHv;
  const hm=FU=="m"?h:FU=="y"?12*FHv.y:Math.ceil(FHv.d/30)+1;
  const lr=k=>{
    const xs=A.map((_,i)=>i),ys=A.map(r=>r[k]),mx=sum(xs,x=>x)/N,my=sum(ys,y=>y)/N;
    const b=sum(xs,x=>(x-mx)*(ys[x]-my))/sum(xs,x=>(x-mx)**2||1e-9);
    return i=>my+b*(i-mx);
  };
  const fs=lr("s"),ratio=k=>sum(A,r=>r[k])/sum(A,r=>r.s),npR=ratio("np"),fR=ratio("fcf"),mi=S.inf/100/12,rk=S.risk/100;
  const last=A[N-1],PM=[],fx=sum(A,r=>r.sl+r.i+r.rt+r.e)/N,gm=sum(A,r=>r.gp)/sum(A,r=>r.s);
  let y=last.y,mo=last.mo;
  for(let j=1;j<=hm;j++){
    mo++;if(mo>12){mo=1;y++}
    const base=Math.max(0,fs(N-1+j)),infl=Math.pow(1+mi,j);
    const nom=base*infl*0.5+base*0.5,real=nom/infl;
    PM.push({y,mo,l:MN[mo-1]+" "+y,nom,real,np:nom*npR,fcf:nom*fR,lo:nom*(1-rk*Math.sqrt(j/3)),hi:nom*(1+rk*Math.sqrt(j/3)),fl:nom*fR*(1-rk),be:fx*Math.pow(1+mi,j)/(gm*(1-rk*j/12)),bs:fx/gm});
  }
  const P=fcu(PM,FU);
  $("s1").innerHTML=`<div class="bar"><span>واحد:</span><select id="fu"><option value="m">ماه</option><option value="d">روز</option><option value="y">سال</option></select><span>افق:</span><select id="hz">${FOPT[FU].map(x=>`<option>${x}</option>`).join("")}</select><span>${FUL[FU]} — بر پایه روند ۱۲ ماه اخیر</span></div>
  ${fcards(P)}
  <div class="card"><h3>پیش‌بینی فروش با بازه ریسک</h3><div class="cv"><canvas id="f1"></canvas></div></div>
  <div class="card"><h3>سود خالص و جریان نقدی آزاد پیش‌بینی‌شده</h3><div class="cv"><canvas id="f2"></canvas></div></div>
  <div class="card"><h3>⚖️ نقطه سربه‌سر داینامیک در افق پیش‌بینی</h3><div class="cv"><canvas id="f3"></canvas></div></div><div class="tip">فرض‌ها: نصف رشد اسمی از تورم می‌آید؛ بازه ریسک با گذشت زمان گسترده می‌شود. نرخ‌ها را در بخش مدیریت تغییر دهید.</div>`;
  const FG=(S.kf||FD).map(id=>FCAT.find(x=>x[0]==id)).filter(Boolean);
  $("s1").insertAdjacentHTML("beforeend",`<div class="card"><h3>📈 نمودار هر شاخص پیش‌بینی</h3><div class="two">${FG.map(c=>`<div><b>${S.kl[c[0]]||c[1]}</b><div class="cv" style="height:170px"><canvas id="fg_${c[0]}"></canvas></div></div>`).join("")}</div></div>`);
  FG.forEach((c,j)=>ch("fg_"+c[0],{type:c[0]=="f_below"?"bar":"line",data:{labels:P.map(p=>p.l),datasets:[{label:c[1],data:P.map(FS[c[0]]),borderColor:col[j%8],backgroundColor:col[j%8]+"55",tension:.3}]},options:{plugins:{legend:{display:false}}}}));
  $("fu").value=FU;$("hz").value=FHv[FU];
  $("fu").onchange=e=>{window.FU=e.target.value;fc()};
  $("hz").onchange=e=>{FHv[FU]=+e.target.value;if(FU=="m")window.H=+e.target.value;fc()};
  ch("f1",{type:"line",data:{labels:P.map(p=>p.l),datasets:[{label:"بدبینانه",data:P.map(p=>p.lo),borderColor:col[3],borderDash:[5,5]},{label:"پایه",data:P.map(p=>p.nom),borderColor:col[0]},{label:"خوش‌بینانه",data:P.map(p=>p.hi),borderColor:col[1],borderDash:[5,5]},{label:"قیمت ثابت",data:P.map(p=>p.real),borderColor:col[2]}]}});
  ch("f2",{type:"bar",data:{labels:P.map(p=>p.l),datasets:[{label:"سود خالص",data:P.map(p=>p.np),backgroundColor:col[1]},{label:"جریان آزاد",data:P.map(p=>p.fcf),backgroundColor:col[0]}]}});
  ch("f3",{type:"line",data:{labels:P.map(p=>p.l),datasets:[{label:"فروش پیش‌بینی",data:P.map(p=>p.nom),borderColor:col[0],tension:.3},{label:"سربه‌سر پایه",data:P.map(p=>p.bs),borderColor:col[1],borderDash:[5,5]},{label:"سربه‌سر داینامیک",data:P.map(p=>p.be),borderColor:col[3]}]}});
}
const crow = c => '<div class="cr fl" data-sc="' + c.sc + '" style="grid-column:1/-1"><input class="c" value="' + c.c + '" placeholder="کد"><input class="n" value="' + c.n + '" placeholder="نام"><input class="p" type="number" value="' + c.p + '" title="قیمت هر واحد به تومان"></div>';

const CUR = () => '<div style="grid-column:1/-1"><b>💱 واحد پول و نرخ ارز</b><br><small>مبالغ به میلیون واحد داده ورودی است. هر ردیف: کد / نام / قیمت هر واحد به تومان.</small></div><div><label>واحد داده‌های ورودی</label><select id="a_du"><option value="IRT"' + (S.du == "IRT" ? " selected" : "") + '>تومان</option><option value="IRR"' + (S.du == "IRR" ? " selected" : "") + '>ریال</option></select></div><div><label>ارز گزارش</label><select id="a_cur">' + S.cr.map(c => '<option value="' + c.c + '"' + (c.c == S.cur ? " selected" : "") + '>' + c.n + '</option>').join("") + '</select></div><div id="crt" style="grid-column:1/-1">' + S.cr.map(crow).join("") + '</div><div style="grid-column:1/-1"><button class="btn" id="acr">➕ افزودن ارز</button></div>';

const CAFE = () => '<div style="grid-column:1/-1"><b>🏢 اطلاعات کسب‌وکار (در سربرگ نمایش داده می‌شود)</b></div><div><label>نام کسب‌وکار</label><input id="cf_n" value="' + CFG.name + '"></div><div><label>صنعت</label><input id="cf_i" list="inds" value="' + CFG.industry + '" placeholder="مثلاً غذا و نوشیدنی"><datalist id="inds">' + CL.ind.map(x => '<option value="' + x + '">').join("") + '</datalist></div><div><label>نوع کسب‌وکار</label><select id="cf_t">' + [...new Set(["", ...CL.typ, CFG.type])].map(x => '<option' + (x == CFG.type ? " selected" : "") + '>' + x + '</option>').join("") + '</select></div><div><label>صاحب کسب‌وکار</label><input id="cf_o" value="' + CFG.owner + '"></div><div style="grid-column:1/-1"><label>شریک یا شرکا</label>' + CFG.partners.map((n, j) => '<div class="bar"><input class="pnm" value="' + n + '" placeholder="نام شریک">' + (j == CFG.partners.length - 1 ? '<button class="btn" id="cf_del">✕ حذف آخرین شریک</button>' : '') + '</div>').join("") + '</div><div style="grid-column:1/-1;display:flex;gap:6px;flex-wrap:wrap"><button class="btn" id="cf_add">➕ افزودن شریک (تا ۶)</button><button class="btn p" id="cf_sv">💾 ذخیره اطلاعات کسب‌وکار و شرکا</button></div>';

function adm() { adm0(); clEd(); }

function adm0() {
  const L = { inf: "نرخ تورم سالانه ٪", risk: "نرخ ریسک ٪", cap: "سرمایه به‌کار‌رفته (میلیون)", tS: "تارگت فروش ماهانه", tP: "تارگت سود خالص ماهانه", tF: "تارگت جریان آزاد ماهانه", tG: "هدف حاشیه ناخالص ٪", tN: "هدف حاشیه خالص ٪" };
  $("adm").innerHTML = CAFE() + '<div style="grid-column:1/-1"><label>مجموعه تنظیمات فعال</label><select id="ps" style="width:100%">' + P.map((p, i) => '<option value="' + i + '">' + p.name + '</option>').join("") + '</select></div><div style="grid-column:1/-1"><label>نام مجموعه</label><input id="pn" type="text" value="' + P[AP].name + '"></div>' + Object.keys(L).map(k => '<div><label>' + L[k] + '</label><input type="number" id="a_' + k + '" value="' + S[k] + '"></div>').join("") + CUR() + '<div style="grid-column:1/-1;display:flex;gap:6px;flex-wrap:wrap"><button class="btn p" id="sv">💾 ذخیره روی همین مجموعه</button><button class="btn" id="svn">➕ ذخیره به‌عنوان مجموعه جدید</button><button class="btn" id="dp">🗑 حذف مجموعه</button></div>';

  const rd = () => {
    const s = cl(S);
    Object.keys(L).forEach(k => s[k] = +$("a_" + k).value || 0);
    s.du = $("a_du").value; s.cur = $("a_cur").value;
    s.cr = [...document.querySelectorAll(".cr")].map(r => ({ c: r.querySelector(".c").value.trim() || "X", n: r.querySelector(".n").value.trim() || "ارز", p: +r.querySelector(".p").value || 1, sc: +r.dataset.sc }));
    if (!s.cr.some(c => c.c == s.cur)) s.cur = s.cr[0].c;
    return s;
  };
  $("acr").onclick = () => $("crt").insertAdjacentHTML("beforeend", crow({ c: "", n: "", p: 1, sc: 1 }));
  const rdc = () => ({ name: $("cf_n").value.trim(), industry: $("cf_i").value.trim(), type: $("cf_t").value, owner: $("cf_o").value.trim(), partners: [...document.querySelectorAll(".pnm")].map(e => e.value.trim()).filter(Boolean) });
  $("cf_add").onclick = () => { const c = rdc(); if (c.partners.length >= 6) return toast("⚠️ حداکثر ۶ شریک"); c.partners.push("شریک " + (c.partners.length + 1)); CFG = c; all(); };
  if ($("cf_del")) $("cf_del").onclick = () => { const c = rdc(); c.partners.pop(); CFG = c; all(); };
  $("cf_sv").onclick = () => { const c = rdc(); CFG = c; all(); toast("✅ ذخیره شد"); flush("ویرایش اطلاعات کسب‌وکار: " + (c.name || "-")); };
  $("ps").value = AP; $("ps").onchange = e => { AP = +e.target.value; S = P[AP].s; BI = BR = null; sp(); fp(); all(); toast("مجموعه فعال: " + P[AP].name); flush("تغییر مجموعه فعال به «" + P[AP].name + "»"); };
  $("sv").onclick = () => { P[AP].s = S = rd(); P[AP].name = $("pn").value.trim() || P[AP].name; BI = BR = null; sp(); fp(); all(); toast("✅ ذخیره شد: " + P[AP].name); flush("ذخیره تنظیمات مجموعه «" + P[AP].name + "»"); };
  $("svn").onclick = () => { const n = $("pn").value.trim(); if (!n || P.some(p => p.name == n)) return toast("⚠️ نام یکتا وارد کنید"); P.push({ name: n, s: rd() }); AP = P.length - 1; S = P[AP].s; BI = BR = null; sp(); fp(); all(); toast("✅ مجموعه جدید ساخته شد"); flush("ساخت مجموعه تنظیمات «" + P[AP].name + "»"); };
  $("dp").onclick = () => { if (P.length < 2) return toast("⚠️ حداقل یک مجموعه باید بماند"); P.splice(AP, 1); AP = 0; S = P[0].s; sp(); fp(); all(); toast("🗑 مجموعه حذف شد"); flush("حذف مجموعه تنظیمات"); };
  const lastR = D[D.length - 1] ||;
  $("nm").innerHTML = '<div><label>سال</label><input type="number" id="n_y" value="' + lastR[0] + '"></div><div><label>ماه (۱-۱۲)</label><input type="number" id="n_m" value="' + (lastR[1] % 12 + 1) + '"></div>' + FA().map(f => '<div><label>' + FNf(f) + '</label><input type="number" id="n_' + f + '" value="0"></div>').join("");

  $("addm").onclick = () => {
    const r = pad([+$("n_y").value, +$("n_m").value, ...FA().map(f => +$("n_" + f).value)]);
    if (!(r[0] > 1300 && r[1] >= 1 && r[1] <= 12)) return toast("⚠️ سال یا ماه نامعتبر است");
    const ex = D.some(x => x[0] == r[0] && x[1] == r[1]);
    D = D.filter(x => !(x[0] == r[0] && x[1] == r[1])); D.push(r); fil(); all();
    toast(ex ? "✅ ماه جایگزین شد" : "✅ ماه جدید ثبت شد");
    flush((ex ? "جایگزینی ماه " : "ثبت ماه جدید ") + r[0] + "/" + r[1]);
  };

  const sortedD = [...D].sort((a, b) => key(b.length ? { y: b[0], mo: b[1] } : 0) - key({ y: a[0], mo: a[1] }));
  $("dt").innerHTML = '<div class="bar"><span>' + fa(D.length) + ' ماه ثبت شده.</span><button class="btn" id="bx">⬇ دانلود اکسل</button><button class="btn" id="bt">📄 قالب خالی اکسل</button><label class="btn">⬆ آپلود اکسل<input type="file" id="up" accept=".xlsx,.xls,.csv" hidden></label><button class="btn" id="rst">↩ بازگردانی داده‌های نمونه</button><button class="btn" id="clr">🧹 حذف همه داده‌ها</button></div><table><tr><th>سال</th><th>ماه</th>' + FA().map(f => '<th>' + FNf(f) + '</th>').join("") + '<th></th></tr>' + sortedD.map(r => '<tr><td>' + r[0] + '</td><td>' + MN[r[1] - 1] + '</td>' + r.slice(2, 2 + FA().length).map(v => '<td>' + fa(v) + '</td>').join("") + '<td><button class="btn" data-d="' + r[0] + '-' + r[1] + '">🗑</button></td></tr>').join("") + '</table>';

  $("rst").onclick = () => { if (!confirm("داده‌های اولیه برگردانده شود؟")) return; D = JSON.parse(D0); fil(); all(); toast("↩ داده‌های اولیه بازگردانی شد"); flush("بازگردانی داده‌های اولیه"); };
  $("bx").onclick = dlx; $("up").onchange = upx;
  $("bt").onclick = () => { const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([["سال", "ماه", ...FA().map(FNf)], [1405, 1, ...FA().map(() => 0)]]), "داده"); save("business-template.xlsx", new Blob([XLSX.write(wb, { type: "array", bookType: "xlsx" })])); };
  $("clr").onclick = () => { if (!confirm("همه ماه‌های ثبت‌شده حذف شود؟")) return; D = []; fil(); all(); toast("🧹 همه داده‌ها حذف شد"); flush("حذف همه داده‌ها"); };
  document.querySelectorAll("[data-d]").forEach(b => b.onclick = () => { const [y, mo] = b.dataset.d.split("-").map(Number); D = D.filter(x => !(x[0] == y && x[1] == mo)); fil(); all(); toast("🗑 ماه حذف شد"); flush("حذف ماه " + y + "/" + mo); });
}
function fil() {
  const ys = [...new Set(D.map(r => r[0]))].sort(), cy = $("fy").value, cm = $("fm").value;
  $("fy").innerHTML = '<option value="0">همه سال‌ها</option>' + ys.map(y => '<option>' + y + '</option>').join("");
  $("fm").innerHTML = '<option value="0">همه ماه‌ها</option>' + MN.map((n, i) => '<option value="' + (i + 1) + '">' + n + '</option>').join("");
  if (cy) $("fy").value = cy; if (cm) $("fm").value = cm;
}

let BI = null, BR = null;
function beCalc(R, i, r) {
  const t = agg(R), n = R.length || 1, fx = (t.sl + t.i + t.rt + t.e) / n, gm = t.gp / t.s, g2 = gm * (1 - r / 100);
  return { base: fx / gm, adj: g2 > 0 ? fx * (1 + i / 100) / g2 : Infinity, avg: t.s / n };
}

function be() {
  const R = sel(); if (!R.length || !$("be")) return;
  const i = BI ?? S.inf, r = BR ?? S.risk, T = rows().filter(x => !+$("fy").value || x.y == +$("fy").value);
  $("be").innerHTML = '<div class="card"><h3>⚖️ تحلیل داینامیک (متغیر با تورم و ریسک): سربه‌سر، فروش، سود، جریان آزاد</h3>' + SL(i, r, "b") + '<div class="grid" id="bk"></div><div class="cv"><canvas id="cbe"></canvas></div><h3 style="margin:12px 0 4px">فروش، سود خالص، سود اقتصادی و جریان نقدی آزاد در سناریو (میانگین ماهانه)</h3><div class="grid" id="dk"></div><div class="two"><div class="cv"><canvas id="cdy"></canvas></div><div class="cv"><canvas id="cdm"></canvas></div></div><div class="tip">مدل سناریو: فروش و خرید × (۱−ریسک) × (۱+تورم)؛ سایر هزینه‌ها × (۱+تورم).</div></div>';

  const up = () => {
    BI = +$("bi").value; BR = +$("br").value; $("bi_v").textContent = fa(BI); $("br_v").textContent = fa(BR);
    const c = beCalc(R, BI, BR), sm = (1 - c.adj / c.avg) * 100, ad = isFinite(c.adj) ? c.adj : null, n = R.length, A = agg(R), B = agg(scn(R, BI, BR)), ST = scn(T, BI, BR);
    const M = [["s", "فروش"], ["np", "سود خالص"], ["ec", "سود اقتصادی"], ["fcf", "جریان نقدی آزاد"]];
    $("bk").innerHTML = kpi("سربه‌سر پایه", c.base, "بدون تورم و ریسک") + kpi("سربه‌سر داینامیک", c.adj, "با تورم و ریسک انتخابی", "neg") + kpi("میانگین فروش ماهانه", c.avg, "") + kpi("حاشیه ایمنی", sm, "٪ پس از تعدیل", sm >= 0 ? "pos" : "neg");
    $("dk").innerHTML = M.map(([k, l]) => { const b = A[k] / n, d = B[k] / n; return kpi(l + " (داینامیک)", d, "پایه " + fa(b) + " · تغییر " + (d >= b ? "+" : "") + fa(d - b), d >= 0 ? "pos" : "neg"); }).join("");
    ch("cbe", { type: "line", data: { labels: R.map(lbl), datasets: [{ label: "فروش", data: R.map(x => x.s), borderColor: col[0], tension: .3 }, { label: "سربه‌سر پایه", data: R.map(() => c.base), borderColor: col[1], borderDash: [5, 5] }, { label: "سربه‌سر داینامیک", data: R.map(() => ad), borderColor: col[3] }] } });
    ch("cdy", { type: "bar", data: { labels: M.map(x => x[1]), datasets: [{ label: "پایه", data: M.map(([k]) => A[k] / n), backgroundColor: col[0] }, { label: "داینامیک", data: M.map(([k]) => B[k] / n), backgroundColor: col[3] }] } });
    ch("cdm", { type: "line", data: { labels: T.map(lbl), datasets: M.map(([k, l], j) => ({ label: l + " (داینامیک)", data: ST.map(x => x[k]), borderColor: col[j], tension: .3 })).concat([{ label: "فروش پایه", data: T.map(x => x.s), borderColor: col[0], borderDash:, tension: .3 }]) } });
  };
  $("bi").oninput = $("br").oninput = up; up();
}
const PM = [["s", "درآمد (فروش)", 0], ["gp", "سود ناخالص", 0], ["np", "سود خالص", 0], ["ec", "سود اقتصادی", 0], ["fcf", "جریان نقدی آزاد", 0], ["wd", "جمع برداشت‌ها", 0], ["cost", "هزینه‌های کل", 0], ["gm", "حاشیه ناخالص ٪", 1], ["nm", "حاشیه خالص ٪", 1]];
function pv(r, id) { return id == "gm" ? (r.s ? r.gp / r.s * 100 : 0) : id == "nm" ? (r.s ? r.np / r.s * 100 : 0) : r[id]; }
function wavg(A, id, w, off) { const s = A.slice(Math.max(0, A.length - w - off), A.length - off); return s.length ? sum(s, r => pv(r, id)) / s.length : 0; }

function plans() {
  const A = rows(); if (!A.length) return;
  const K = KK(), W = window.CW || 3, L = A[A.length - 1], mi = r => r.y * 12 + r.mo, U = S.du == "IRR" ? "ریال" : "تومان";

  const card = (p, i) => {
    const pm = PM.find(x => x[0] == p.m), k = pm[2] ? 1 : K, u = pm[2] ? "٪" : "";
    const cur = wavg(A, p.m, W, 0), pr = wavg(A, p.m, W, W), ly = wavg(A, p.m, W, 12);
    const dl = (a, b) => b ? fa((a / b - 1) * 100) + "٪" : "—";
    const tg = p.t * k, bs = p.b * k, pg = tg != bs ? Math.max(0, Math.min(100, (cur - bs) / (tg - bs) * 100)) : 0;
    const revs = (p.rev || []).slice().reverse().map(r => '<div class="tip">' + r.d + ' — مقدار: ' + fa(r.v * k) + u + ' — ' + r.t + '</div>').join("");

    return '<div class="card"><h3>🎯 اکشن پلن (OKR): ' + p.n + ' — ' + pm[1] + '</h3><div class="grid">' +
      kpi("هدف تا " + p.mo + "/" + p.y, tg, "", "", u) +
      kpi("نقطه شروع", bs, p.cy + "/" + p.cm, "", u) +
      kpi("وضعیت فعلی (" + W + " ماه)", cur, "پیشرفت " + pc(pg), pg >= 100 ? "pos" : "", u) +
      kpi("دوره " + W + " ماهه قبل", pr, "تغییر " + dl(cur, pr), "", u) +
      kpi("همان دوره سال قبل", ly, "تغییر " + dl(cur, ly), "", u) +
      '</div><div class="pb"><div style="width:' + pg + '%"></div></div><div class="cv"><canvas id="pc' + i + '"></canvas></div>' +
      '<label>استراتژی و اقدامات کلیدی (Key Results)</label><textarea class="pst" data-i="' + i + '" rows="3" style="width:100%">' + (p.str || "") + '</textarea>' +
      '<div class="bar"><input class="rv" data-i="' + i + '" placeholder="یادداشت بازبینی…" style="flex:1">' +
      '<button class="btn" data-rv="' + i + '">ثبت بازبینی</button><button class="btn" data-pd="' + i + '">🗑 حذف</button></div>' + revs + '</div>';
  };

  $("s4").innerHTML = '<div class="card"><h3>➕ تعریف اکشن پلن (OKR) جدید</h3><div class="fl">' +
    '<div><label>عنوان هدف (Objective)</label><input id="pl_n"></div>' +
    '<div><label>شاخص کلیدی (Key Result)</label><select id="pl_m">' + PM.map(x => '<option value="' + x[0] + '">' + x[1] + '</option>').join("") + '</select></div>' +
    '<div><label>مقدار هدف (میلیون ' + U + ' یا ٪)</label><input type="number" id="pl_t"></div>' +
    '<div><label>سال هدف</label><input type="number" id="pl_y" value="' + L.y + '"></div>' +
    '<div><label>ماه هدف</label><input type="number" id="pl_mo" value="12"></div></div>' +
    '<label>استراتژی و برنامه اجرایی</label><textarea id="pl_s" rows="3" style="width:100%"></textarea>' +
    '<button class="btn p" id="pl_a" style="margin-top:8px">ثبت اکشن پلن</button></div>' +
    '<div class="bar"><span>مقایسه با دوره قبل:</span><select id="cw"><option>3</option><option>6</option><option>12</option></select><span>ماه</span></div>' +
    (PL.length ? PL.map(card).join("") : '<div class="tip">هنوز اکشن پلنی ثبت نشده است.</div>');

  $("cw").value = W; $("cw").onchange = e => { window.CW = +e.target.value; plans(); };
  $("pl_a").onclick = () => {
    const n = $("pl_n").value.trim(), m = $("pl_m").value, tg = parseFloat($("pl_t").value), y = +$("pl_y").value, mo = +$("pl_mo").value;
    if (!n || isNaN(tg) || !(mo >= 1 && mo <= 12)) return toast("⚠️ عنوان، مقدار هدف و ماه معتبر را وارد کنید");
    const pm = PM.find(x => x[0] == m);
    PL.push({ n, m, t: tg, y, mo, str: $("pl_s").value, b: wavg(A, m, 3, 0) / (pm[2] ? 1 : K), cy: L.y, cm: L.mo, rev: [] });
    flush("ثبت اکشن پلن جدید: " + n); plans(); toast("✅ ثبت شد");
  };
  document.querySelectorAll(".pst").forEach(e => e.onchange = () => { PL[+e.dataset.i].str = e.value; flush("ویرایش استراتژی «" + PL[+e.dataset.i].n + "»"); });
  document.querySelectorAll("[data-rv]").forEach(e => e.onclick = () => {
    const i = +e.dataset.rv, p = PL[i], pm = PM.find(x => x[0] == p.m), tx = document.querySelector('.rv[data-i="' + i + '"]').value.trim() || "—";
    p.rev.push({ d: nowS(), t: tx, v: wavg(A, p.m, W, 0) / (pm[2] ? 1 : K) });
    flush("بازبینی «" + p.n + "»: " + tx); plans();
  });
  document.querySelectorAll("[data-pd]").forEach(e => e.onclick = () => { const c = PL.splice(+e.dataset.pd, 1)[0]; flush("حذف اکشن پلن: " + c.n); plans(); });

  PL.forEach((p, i) => {
    const pm = PM.find(x => x[0] == p.m), k = pm[2] ? 1 : K, cm = p.cy * 12 + p.cm, dm = p.y * 12 + p.mo, tg = p.t * k, bs = p.b * k;
    let a = Math.min(cm, mi(L) - 11); const z = Math.max(dm, mi(L)); if (z - a > 60) a = z - 60;
    const X = []; for (let x = a; x <= z; x++) X.push(x);
    ch("pc" + i, {
      type: "line",
      data: {
        labels: X.map(x => { const y = Math.floor((x - 1) / 12); return MN[x - y * 12 - 1] + " " + y; }),
        datasets: [
          { label: "واقعی", data: X.map(x => { const r = A.find(q => mi(q) == x); return r ? pv(r, p.m) : null; }), borderColor: col[0], tension: .3 },
          { label: "مسیر هدف", data: X.map(x => x >= cm && x <= dm && dm > cm ? bs + (tg - bs) * (x - cm) / (dm - cm) : null), borderColor: col[2], borderDash: [5, 5] }
        ]
      }
    });
  });
}
const LV0 = ["گروه", "کل", "معین", "تفصیلی ۱", "تفصیلی ۲", "تفصیلی ۳", "تفصیلی ۴", "تفصیلی ۵", "تفصیلی ۶"];
const FK = F.slice(0, 7), SM = { sales: "s", exp: "e", oth: "o", pur: "p", sal: "sl", ins: "i", rent: "rt" };
const DS0 = { lv: LV0.slice(), dp: 9, tg: {}, ct: {} };
let DS = cl(DS0), DET = { A: [], V: {} }, DX = {};

function seedDET() {
  const A = [], V = {};
  FK.forEach((f, k) => {
    const c = String(k + 1), n = FN[f];
    A.push({ c, n, f }, { c: c + ".1", n: n + " — بخش اول" }, { c: c + ".1.1", n: n + " — بخش اول / الف" }, { c: c + ".1.2", n: n + " — بخش اول / ب" }, { c: c + ".2", n: n + " — بخش دوم" });
    D.forEach(r => {
      [[".1.1", .42], [".1.2", .18], [".2", .4]].forEach(([s, p]) => {
        (V[c + s] = V[c + s] || {})[r[0] + "-" + r[1]] = r[2 + k] * p;
      });
    });
  });
  return { A, V };
}
DET = seedDET();

const lvOf = c => c.split(".").length;
const rf = c => { const a = DET.A.find(x => x.c == c.split(".")[0]); return a && a.f || "exp"; };
const cmp = (a, b) => a.c.localeCompare(b.c, undefined, { numeric: true });
const ym = r => r.y + "-" + r.mo;

function RU() {
  const o = {};
  DET.A.forEach(a => o[a.c] = {});
  for (const c in DET.V) {
    const p = c.split(".");
    for (let i = 1; i <= p.length; i++) {
      const q = p.slice(0, i).join("."), t = o[q] = o[q] || {};
      for (const k in DET.V[c]) t[k] = (t[k] || 0) + DET.V[c][k];
    }
  }
  return o;
}

function lrf(ys, h, np) {
  const N = ys.length; if (!N) return Array(h).fill(0);
  const mx = (N - 1) / 2, my = sum(ys, y => y) / N;
  const b = ys.reduce((s, y, i) => s + (i - mx) * (y - my), 0) / (ys.reduce((s, y, i) => s + (i - mx) ** 2, 0) || 1e-9);
  const mi = S.inf / 100 / 12;
  return Array.from({ length: h }, (_, j) => {
    const v = my + b * (N + j - mx);
    if (np) return v;
    const base = Math.max(0, v), inf = Math.pow(1 + mi, j + 1);
    return base * inf * .5 + base * .5;
  });
}

function FCX() {
  const h = +(window.H || 6), A = rows().slice(-12), N = A.length, rk = S.risk / 100;
  if (!N) return null;
  const nom = lrf(A.map(r => r.s), h), ss = sum(A, r => r.s) || 1, nR = sum(A, r => r.np) / ss, fR = sum(A, r => r.fcf) / ss;
  let y = A[N - 1].y, mo = A[N - 1].mo;
  const L = nom.map(() => { mo++; if (mo > 12) { mo = 1; y++; } return MN[mo - 1] + " " + y; });
  return { h, A, nom, L, lo: nom.map((v, j) => v * (1 - rk * Math.sqrt((j + 1) / 3))), hi: nom.map((v, j) => v * (1 + rk * Math.sqrt((j + 1) / 3))), np: nom.map(v => v * nR), fcf: nom.map(v => v * fR) };
}
function det() {
  const el = $("s5"), R = sel();
  if (!DET.A.length || !R.length) { el.innerHTML = '<div class="tip">کدینگ یا داده‌ای برای بازه انتخابی نیست.</div>'; return; }

  const K = KK(), AL = rows(), X = FCX(), h = X.h, ro = RU(), ks = R.map(ym), AK = AL.slice(-12).map(ym);
  const T = agg(R), sales = T.s || 1, i0 = BI ?? S.inf, r0 = BR ?? S.risk;
  const dyS = (T.s * (1 - r0 / 100) * (1 + i0 / 100)) || 1, dy = f => (f == "sales" || f == "pur") ? (1 - r0 / 100) * (1 + i0 / 100) : 1 + i0 / 100;
  const tot = c => sum(ks, k => ro[c]?.[k] || 0) * K, sr = c => AK.map(k => (ro[c]?.[k] || 0) * K), fa2 = c => lrf(sr(c), h);
  const roots = DET.A.filter(a => lvOf(a.c) == 1).sort(cmp), pt = window.DP || "k";

  const FR = FK.map(f => {
    const rs = roots.filter(a => (a.f || "exp") == f);
    if (!rs.length) return null;
    const t = sum(rs, a => tot(a.c));
    return { f, t, st: T[SM[f]], fc: sum(rs, a => sum(fa2(a.c), x => x)), pc: t / sales * 100, dp: t * dy(f) / dyS * 100, n: DET.A.filter(a => rs.some(q => a.c == q.c || a.c.startsWith(q.c + "."))).length };
  }).filter(Boolean);

  const lv = DS.lv, dpth = DS.dp, fs = window.DF || "all", mm = !!window.DM;
  const L = DET.A.filter(a => lvOf(a.c) <= dpth && (fs == "all" || rf(a.c) == fs)).sort(cmp);
  const DC = window.DC && DET.A.some(a => a.c == window.DC) ? window.DC : (L[0] || DET.A[0]).c;

  const rowH = a => {
    const c = a.c, f = rf(c), t = tot(c), fv = fa2(c), tg = DS.tg[c], pd = t * dy(f) / dyS * 100, ok = tg == null ? null : (f == "sales" ? pd >= tg : pd <= tg);
    return '<tr><td style="text-align:start;padding-inline-start:' + ((lvOf(c) - 1) * 14 + 6) + 'px">' + c + ' — ' + a.n + '</td>' +
      '<td>' + (lv[lvOf(c) - 1] || "سطح " + lvOf(c)) + '</td><td>' + FNf(f) + '</td>' +
      (mm ? ks.map(k => '<td>' + fa((ro[c]?.[k] || 0) * K) + '</td>').join("") : "") +
      '<td>' + fa(t) + '</td><td>' + pc(t / sales * 100) + '</td><td>' + pc(pd) + '</td><td>' + fa(fv[0] || 0) + '</td><td>' + fa(fv[h - 1] || 0) + '</td>' +
      '<td>' + (tg == null ? "—" : pc(tg)) + '</td><td class="' + (ok == null ? "" : ok ? "pos" : "neg") + '">' + (ok == null ? "—" : ok ? "✅" : "⚠️") + '</td></tr>';
  };

  let html = '<div class="tip">🔗 متصل به «پیش‌بینی مالی» (افق ' + fa(h) + ' ماه) و «نسبت‌های مالی» (تورم ' + fa(i0) + '٪ و ریسک ' + fa(r0) + '٪). واحد: ' + ul() + '</div>';
  html += '<div class="bar"><button class="btn ' + (pt == "k" ? "p" : "") + '" id="dp_k">📊 بخش کلی</button><button class="btn ' + (pt == "j" ? "p" : "") + '" id="dp_j">🔍 بخش جزیی</button></div>';

  html += '<div id="pk" style="display:' + (pt == "k" ? "block" : "none") + '"><div class="grid">' +
    FR.map(x => kpi(FNf(x.f), x.t, pc(x.pc) + " از فروش · " + fa(x.n) + " حساب")).join("") +
    '</div><div class="card"><h3>✅ تطبیق کدینگ با صورت‌های مالی، نسبت‌ها و پیش‌بینی</h3><div class="tw"><table><tr><th>سرفصل</th><th>صورت مالی</th><th>جمع کدینگ</th><th>اختلاف</th><th>٪ فروش (پایه)</th><th>٪ فروش (داینامیک)</th><th>پیش‌بینی کل افق</th></tr>' +
    FR.map(x => {
      const d = x.t - x.st, ok = Math.abs(d) <= Math.abs(x.st) * .005 + 1e-6;
      return '<tr><td>' + FNf(x.f) + '</td><td>' + fa(x.st) + '</td><td>' + fa(x.t) + '</td><td class="' + (ok ? "pos" : "neg") + '">' + (ok ? "✅" : fa(d)) + '</td><td>' + pc(x.pc) + '</td><td>' + pc(x.dp) + '</td><td>' + fa(x.fc) + '</td></tr>';
    }).join("") +
    '</table></div></div><div class="two"><div class="card"><h3>صورت مالی در برابر جمع کدینگ</h3><div class="cv"><canvas id="dk1"></canvas></div></div><div class="card"><h3>سهم سرفصل‌های هزینه‌ای (کدینگ)</h3><div class="cv"><canvas id="dk2"></canvas></div></div></div></div>';

  html += '<div id="pj" style="display:' + (pt == "j" ? "block" : "none") + '"><div class="bar"><label>تا سطح</label><select id="dj_d">' +
    lv.map((n, i) => '<option value="' + (i + 1) + '"' + (dpth == i + 1 ? " selected" : "") + '>' + n + '</option>').join("") +
    '</select><select id="dj_f"><option value="all">همه سرفصل‌ها</option>' +
    FK.map(f => '<option value="' + f + '"' + (fs == f ? " selected" : "") + '>' + FN[f] + '</option>').join("") +
    '</select><label><input type="checkbox" id="dj_m"' + (mm ? " checked" : "") + '> ستون‌های ماهانه</label></div>';

  html += '<div class="card"><div class="tw"><table><tr><th>کد — عنوان</th><th>سطح</th><th>سرفصل</th>' +
    (mm ? R.map(r => '<th>' + lbl(r) + '</th>').join("") : "") +
    '<th>جمع بازه</th><th>٪ فروش</th><th>٪ داینامیک</th><th>پیش‌بینی ماه اول</th><th>پیش‌بینی ماه آخر</th><th>هدف ٪</th><th>وضعیت</th></tr>' +
    L.map(rowH).join("") + '</table></div></div>';

  html += '<div class="card"><h3>📈 روند و پیش‌بینی یک حساب</h3><select id="dj_c">' +
    DET.A.slice().sort(cmp).map(a => '<option value="' + a.c + '"' + (a.c == DC ? " selected" : "") + '>' + a.c + ' — ' + a.n + '</option>').join("") +
    '</select><div class="cv"><canvas id="dc"></canvas></div></div></div>';

  el.innerHTML = html;

  $("dp_k").onclick = () => { window.DP = "k"; det(); };
  $("dp_j").onclick = () => { window.DP = "j"; det(); };
  $("dj_d").onchange = e => { DS.dp = +e.target.value; flush("تغییر عمق نمایش کدینگ"); det(); };
  $("dj_f").onchange = e => { window.DF = e.target.value; det(); };
  $("dj_m").onchange = e => { window.DM = e.target.checked; det(); };
  $("dj_c").onchange = e => { window.DC = e.target.value; det(); };

  ch("dk1", { type: "bar", data: { labels: FR.map(x => FNf(x.f)), datasets: [{ label: "صورت مالی", data: FR.map(x => x.st), backgroundColor: col[0] }, { label: "جمع کدینگ", data: FR.map(x => x.t), backgroundColor: col[1] }] } });
  const cr = FR.filter(x => x.f != "sales");
  ch("dk2", { type: "doughnut", data: { labels: cr.map(x => FNf(x.f)), datasets: [{ data: cr.map(x => Math.max(0, x.t)), backgroundColor: col }] } });

  const Ta = AL.filter(r => !+$("fy").value || r.y == +$("fy").value), a1 = Ta.map(r => (ro[DC]?.[ym(r)] || 0) * K), fv = fa2(DC), lastv = a1.length ? a1[a1.length - 1] : null;
  ch("dc", { type: "line", data: { labels: Ta.map(lbl).concat(X.L), datasets: [{ label: "واقعی", data: a1.concat(Array(h).fill(null)), borderColor: col[0], tension: .3 }, { label: "پیش‌بینی", data: Array(Math.max(0, a1.length - 1)).fill(null).concat([lastv], fv), borderColor: col[2], borderDash:, tension: .3 }] } });
}
const dsave = m => { flush(m); all(); };
function dset() { dset0(); stEd(); }

function dset0() {
  const el = $("s6"), A = DET.A.slice().sort(cmp);
  let html = '<div class="card"><h3>🏷 نام سطوح کدینگ (گروه، کل، معین، تفصیلی ۱ تا ۶)</h3><div class="fl">' +
    DS.lv.map((n, i) => '<div><label>سطح ' + fa(i + 1) + '</label><input class="lvn" data-i="' + i + '" value="' + n + '"></div>').join("") +
    '<div><label>عمق پیش‌فرض نمایش</label><select id="dsd">' +
    DS.lv.map((n, i) => '<option value="' + (i + 1) + '"' + (DS.dp == i + 1 ? " selected" : "") + '>تا ' + n + '</option>').join("") +
    '</select></div></div><button class="btn p" id="dsv" style="margin-top:8px">💾 ذخیره</button></div>';

  html += '<div class="card"><h3>➕ افزودن حساب</h3><div class="tip">کد با نقطه ساخته می‌شود: «۱» سطح گروه، «۱.۲» کل، «۱.۲.۳» معین و … تا ۹ سطح.</div><div class="fl">' +
    '<div><label>کد (انگلیسی)</label><input id="ac_c" placeholder="1.2.3"></div>' +
    '<div><label>عنوان</label><input id="ac_n"></div>' +
    '<div><label>سرفصل صورت مالی (سطح ۱)</label><select id="ac_f">' +
    FK.map(f => '<option value="' + f + '">' + FN[f] + '</option>').join("") +
    '</select></div></div><button class="btn p" id="ac_a" style="margin-top:8px">ثبت حساب</button></div>';

  html += '<div class="card"><h3>💲 ثبت مبلغ ماهانه حساب</h3><div class="fl">' +
    '<div><label>حساب</label><select id="av_c">' +
    A.map(a => '<option value="' + a.c + '">' + a.c + ' — ' + a.n + '</option>').join("") +
    '</select></div>' +
    '<div><label>سال</label><input type="number" id="av_y" value="' + (D[D.length - 1] || [1405])[0] + '"></div>' +
    '<div><label>ماه</label><input type="number" id="av_m" value="1"></div>' +
    '<div><label>مبلغ (میلیون واحد داده ورودی)</label><input type="number" id="av_v"></div></div>' +
    '<button class="btn p" id="av_a" style="margin-top:8px">ثبت مبلغ</button></div>';

  html += '<div class="card"><h3>📊 اکسل کدینگ</h3><div class="bar">' +
    '<button class="btn" id="dx">⬇ دانلود کدینگ و مبالغ</button>' +
    '<button class="btn" id="dxt">📄 قالب خالی</button>' +
    '<label class="btn">⬆ آپلود اکسل<input type="file" id="dxu" accept=".xlsx,.xls,.csv" hidden></label>' +
    '<button class="btn" id="dxs">↩ نمونه کدینگ</button>' +
    '<button class="btn" id="dxc">🧹 حذف کدینگ</button></div></div>';

  html += '<div class="card"><h3>📋 حساب‌ها و هدف نسبت (٪ از فروش)</h3><div class="tw"><table>' +
    '<tr><th>کد</th><th>عنوان</th><th>سطح</th><th>سرفصل</th><th>هدف ٪</th><th></th></tr>' +
    A.map(a => '<tr><td>' + a.c + '</td><td><input class="an" data-c="' + a.c + '" value="' + a.n + '"></td>' +
      '<td>' + (DS.lv[lvOf(a.c) - 1] || "") + '</td>' +
      '<td>' + (lvOf(a.c) == 1 ? '<select class="af" data-c="' + a.c + '">' + FK.map(f => '<option value="' + f + '"' + ((a.f || "exp") == f ? " selected" : "") + '>' + FN[f] + '</option>').join("") + '</select>' : FNf(rf(a.c))) + '</td>' +
      '<td><input type="number" class="at" data-c="' + a.c + '" value="' + (DS.tg[a.c] ?? "") + '" style="width:80px"></td>' +
      '<td><button class="btn" data-ad="' + a.c + '">🗑</button></td></tr>').join("") +
    '</table></div></div>';

  el.innerHTML = html;

  document.querySelectorAll(".lvn").forEach(e => e.onchange = () => { DS.lv[+e.dataset.i] = e.value.trim() || DS.lv[+e.dataset.i]; dsave("تغییر نام سطح کدینگ"); });
  $("dsv").onclick = () => { DS.dp = +$("dsd").value; dsave("ذخیره تنظیمات گزارش با جزییات"); toast("✅ ذخیره شد"); };
  $("ac_a").onclick = () => {
    const c = $("ac_c").value.trim(), n = $("ac_n").value.trim();
    if (!/^[0-9A-Za-z]+(\.[0-9A-Za-z]+){0,8}$/.test(c) || !n) return toast("⚠️ کد و عنوان را درست وارد کنید");
    if (DET.A.some(a => a.c == c)) return toast("⚠️ این کد قبلاً ثبت شده");
    const p = c.split(".").slice(0, -1).join(".");
    if (p && !DET.A.some(a => a.c == p)) return toast("⚠️ ابتدا حساب والد «" + p + "» را ثبت کنید");
    const a = { c, n }; if (!p) a.f = $("ac_f").value; DET.A.push(a); dsave("افزودن حساب کدینگ " + c);
  };
  $("av_a").onclick = () => {
    const c = $("av_c").value, y = +$("av_y").value, mo = +$("av_m").value, v = parseFloat($("av_v").value);
    if (!c || !(y > 1300) || !(mo >= 1 && mo <= 12) || isNaN(v)) return toast("⚠️ اطلاعات را درست وارد کنید");
    (DET.V[c] = DET.V[c] || {})[y + "-" + mo] = v; dsave("ثبت مبلغ حساب " + c);
  };
  document.querySelectorAll(".an").forEach(e => e.onchange = () => { DET.A.find(a => a.c == e.dataset.c).n = e.value.trim() || e.dataset.c; dsave("تغییر عنوان حساب"); });
  document.querySelectorAll(".af").forEach(e => e.onchange = () => { DET.A.find(a => a.c == e.dataset.c).f = e.value; dsave("تغییر سرفصل حساب"); });
  document.querySelectorAll(".at").forEach(e => e.onchange = () => { if (e.value === "") delete DS.tg[e.dataset.c]; else DS.tg[e.dataset.c] = +e.value; dsave("تغییر هدف نسبت حساب"); });
  document.querySelectorAll("[data-ad]").forEach(b => b.onclick = () => {
    const c = b.dataset.ad; if (!confirm("حساب " + c + " حذف شود؟")) return;
    const q = x => x == c || x.startsWith(c + ".");
    DET.A = DET.A.filter(a => !q(a.c));
    Object.keys(DET.V).forEach(k => { if (q(k)) delete DET.V[k]; });
    dsave("حذف حساب " + c);
  });
  $("dxs").onclick = () => { DET = seedDET(); dsave("بازگردانی نمونه کدینگ"); };
  $("dxc").onclick = () => { if (!confirm("کل کدینگ حذف شود؟")) return; DET = { A: [], V: {} }; dsave("حذف کدینگ"); };
  $("dx").onclick = () => dxl(0);
  $("dxt").onclick = () => dxl(1);
  $("dxu").onchange = dup;
}
function dxl(t) {
  const r = [["کد", "نام", "آیتم صورت مالی", "سال", "ماه", "مبلغ"]];
  if (t) {
    r.push(["1", "فروش", "درآمد (فروش)", 1405, 1, 0], ["1.1", "فروش حضوری", "", 1405, 1, 0]);
  } else {
    DET.A.slice().sort(cmp).forEach(a => {
      const it = lvOf(a.c) == 1 ? FN[a.f || "exp"] : "", ks = Object.keys(DET.V[a.c] || {});
      if (!ks.length) r.push([a.c, a.n, it, "", "", ""]);
      else ks.forEach(k => { const [y, m] = k.split("-"); r.push([a.c, a.n, it, +y, +m, DET.V[a.c][k]]); });
    });
  }
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(r), "کدینگ");
  save(t ? "coding-template.xlsx" : "coding-data.xlsx", new Blob([XLSX.write(wb, { type: "array", bookType: "xlsx" })]));
}

async function dup(e) {
  const f = e.target.files[0]; e.target.value = ""; if (!f) return;
  try {
    const wb = XLSX.read(await f.arrayBuffer(), { raw: false });
    const a = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, raw: false }).slice(1).filter(r => r[0] != null && String(r[0]).trim() !== "");
    const rv = Object.fromEntries(FK.map(k => [FN[k], k]));
    let n = 0;
    a.forEach(r => {
      const c = String(r[0]).trim(), it = rv[String(r[2] || "").trim()];
      let x = DET.A.find(q => q.c == c);
      if (!x) { x = { c, n: String(r[1] || c) }; DET.A.push(x); } else if (r[1]) x.n = String(r[1]);
      if (lvOf(c) == 1 && (it || !x.f)) x.f = it || "exp";
      if (r[3] && r[4] && r[5] != null && r[5] !== "") {
        (DET.V[c] = DET.V[c] || {})[(+r[3]) + "-" + (+r[4])] = +String(r[5]).replace(/,/g, "") || 0;
        n++;
      }
    });
    dsave("آپلود اکسل کدینگ: " + n + " مبلغ");
    toast("✅ " + n + " مبلغ وارد شد");
  } catch (x) { toast("⚠️ فرمت فایل درست نیست"); }
}

const CTY = [["line", "خطی"], ["bar", "ستونی"], ["area", "ناحیه‌ای"], ["step", "پلکانی"], ["cum", "تجمعی"]];
function cfgT(t, labels, sets, stack) {
  const bar = t == "bar";
  const o = {
    type: bar ? "bar" : "line",
    data: {
      labels,
      datasets: sets.map((s, j) => ({
        label: s.l, data: s.d, borderColor: col[j % 8],
        backgroundColor: col[j % 8] + (bar ? "" : "33"),
        fill: t == "area" || t == "cum", stepped: t == "step",
        tension: t == "step" ? 0 : .3, borderDash: s.dash ? [5, 5] : []
      }))
    }
  };
  if (stack && bar) o.options = { scales: { x: { stacked: true }, y: { stacked: true } } };
  return o;
}
function chts() {
  const el = $("s7"), AL = rows(); if (!AL.length) return;
  const K = KK(), T = AL.filter(r => !+$("fy").value || r.y == +$("fy").value), R = sel(), X = FCX(), h = X.h, ro = RU(), lb = T.map(lbl);
  const i0 = BI ?? S.inf, r0 = BR ?? S.risk, tp = R.length ? agg(R) : null, be = R.length ? beCalc(R, i0, r0) : { base: 0, adj: 0 };
  const IND = [...CAT.map(c => ["k:" + c[0], c[1]]), ["k:gm", "حاشیه سود ناخالص ٪"], ["k:nm", "حاشیه سود خالص ٪"], ...DET.A.slice().sort(cmp).map(a => ["a:" + a.c, "حساب " + a.c + " — " + a.n])];
  const BS = Object.assign({ i: "k:s", t: "line", p: "both" }, window.BS || {});
  const getv = (id, r) => id.startsWith("a:") ? (ro[id.slice(2)]?.[ym(r)] || 0) * K : id == "k:avg" ? r.s : pv(r, id.slice(2));
  const sTx = T.map(r => getv(BS.i, r)), pctI = /k:(gm|nm)/.test(BS.i), fv = lrf(AL.slice(-12).map(r => getv(BS.i, r)), h, pctI);
  let act = sTx.slice(), fcs = fv.slice();
  if (BS.t == "cum") { let c = 0; act = act.map(v => c += v); fcs = fcs.map(v => c += v); }
  const ds = [];
  if (BS.p != "fc") ds.push({ l: "واقعی", d: act.concat(Array(h).fill(null)) });
  if (BS.p != "act") ds.push({ l: "پیش‌بینی", d: Array(Math.max(0, act.length - (BS.p == "fc" ? 0 : 1))).fill(null).concat(BS.p == "fc" ? [] : [act[act.length - 1]], fcs), dash: 1 });

  const M = [
    ["روند فروش، سود خالص و جریان آزاد", "line", t => cfgT(t, lb, [{ l: "فروش", d: T.map(r => r.s) }, { l: "سود خالص", d: T.map(r => r.np) }, { l: "جریان آزاد", d: T.map(r => r.fcf) }])],
    ["سود ناخالص، خالص و اقتصادی", "bar", t => cfgT(t, lb, [{ l: "ناخالص", d: T.map(r => r.gp) }, { l: "خالص", d: T.map(r => r.np) }, { l: "اقتصادی", d: T.map(r => r.ec) }])],
    ["ترکیب هزینه‌ها و برداشت‌ها (بازه انتخابی)", "fix", () => ({ type: "doughnut", data: { labels: ["خرید", "حقوق", "اجاره", "بیمه", "هزینه", "سایر", "برداشت‌ها"], datasets: [{ data: tp ? [tp.p, tp.sl, tp.rt, tp.i, tp.e, tp.o, tp.wd].map(v => Math.max(0, v)) : [], backgroundColor: col }] } })],
    ["برداشت شرکا", "bar", t => cfgT(t, lb, CFG.partners.map((n, j) => ({ l: n, d: T.map(r => r["w" + j]) })), 1)],
    ["مقایسه سالانه", "bar", t => { const ys = [...new Set(AL.map(r => r.y))]; return cfgT(t, ys.map(y => "سال " + y), [["فروش", "s"], ["سود خالص", "np"], ["جریان آزاد", "fcf"], ["برداشت", "wd"]].map(([l, k]) => ({ l, d: ys.map(y => sum(AL.filter(r => r.y == y), r => r[k])) }))); }],
    ["حاشیه سود ناخالص و خالص ٪", "line", t => cfgT(t, lb, [{ l: "ناخالص ٪", d: T.map(r => pv(r, "gm")) }, { l: "خالص ٪", d: T.map(r => pv(r, "nm")) }])],
    ["فروش و نقطه سربه‌سر پایه/داینامیک", "line", t => cfgT(t, lb, [{ l: "فروش", d: T.map(r => r.s) }, { l: "سربه‌سر پایه", d: T.map(() => be.base), dash: 1 }, { l: "سربه‌سر داینامیک", d: T.map(() => isFinite(be.adj) ? be.adj : null) }])],
    ["پیش‌بینی فروش با بازه ریسک", "line", t => { const A = X.A, n = A.length, pad = Array(Math.max(0, n - 1)).fill(null), last = A[n - 1].s; return cfgT(t, A.map(lbl).concat(X.L), [{ l: "واقعی", d: A.map(r => r.s).concat(Array(h).fill(null)) }, { l: "پایه", d: pad.concat([last], X.nom), dash: 1 }, { l: "بدبینانه", d: pad.concat([last], X.lo), dash: 1 }, { l: "خوش‌بینانه", d: pad.concat([last], X.hi), dash: 1 }]); }],
    ["سود خالص و جریان آزاد پیش‌بینی", "bar", t => cfgT(t, X.L, [{ l: "سود خالص", d: X.np }, { l: "جریان آزاد", d: X.fcf }])],
    ["۱۰ حساب بزرگ کدینگ (بازه انتخابی)", "fix", () => { const ks = R.map(ym), lf = DET.A.filter(a => !DET.A.some(b => b.c.startsWith(a.c + ".") && b.c != a.c) && rf(a.c) != "sales").map(a => [a.c + " — " + a.n, sum(ks, k => ro[a.c]?.[k] || 0) * K]).sort((a, b) => b[1] - a[1]).slice(0, 10); return { type: "bar", data: { labels: lf.map(x => x[0]), datasets: [{ label: "مبلغ", data: lf.map(x => x[1]), backgroundColor: col[0] }] }, options: { indexAxis: "y", plugins: { legend: { display: false } } } }; }]
  ];

  let html = '<div class="card"><h3>🎛 نمودار هر شاخص — شاخص و نوع نمودار را انتخاب کنید</h3><div class="bar">' +
    '<select id="b_i">' + IND.map(x => '<option value="' + x[0] + '"' + (x[0] == BS.i ? " selected" : "") + '>' + x[1] + '</option>').join("") + '</select>' +
    '<select id="b_t">' + CTY.map(x => '<option value="' + x[0] + '"' + (x[0] == BS.t ? " selected" : "") + '>' + x[1] + '</option>').join("") + '</select>' +
    '<select id="b_p"><option value="both"' + (BS.p == "both" ? " selected" : "") + '>واقعی + پیش‌بینی</option><option value="act"' + (BS.p == "act" ? " selected" : "") + '>فقط واقعی</option><option value="fc"' + (BS.p == "fc" ? " selected" : "") + '>فقط پیش‌بینی</option></select></div>' +
    '<div class="cv"><canvas id="bc"></canvas></div></div><h3>۱۰ نمودار اصلی</h3><div class="two">' +
    M.map((m, i) => '<div class="card"><div class="bar"><b>' + fa(i + 1) + '. ' + m[0] + '</b>' + (m[1] == "fix" ? "" : '<select class="mct" data-i="' + i + '">' + CTY.map(x => '<option value="' + x[0] + '"' + ((DS.ct[i] || m[1]) == x[0] ? " selected" : "") + '>' + x[1] + '</option>').join("") + '</select>') + '</div><div class="cv"><canvas id="mc' + i + '"></canvas></div></div>').join("") + '</div>';

  el.innerHTML = html;

  ["b_i", "b_t", "b_p"].forEach(k => $(k).onchange = () => { window.BS = { i: $("b_i").value, t: $("b_t").value, p: $("b_p").value }; chts(); });
  document.querySelectorAll(".mct").forEach(e => e.onchange = () => { DS.ct[+e.dataset.i] = e.value; flush("تغییر نوع نمودار اصلی " + (+e.dataset.i + 1)); chts(); });

  const bc = cfgT(BS.t, lb.concat(BS.p == "act" ? [] : X.L), ds);
  if (BS.p == "fc") bc.data.labels = X.L; else if (BS.p == "act") bc.data.labels = lb;
  bc.data.datasets.forEach(d => { if (BS.p == "act") d.data = d.data.slice(0, lb.length); if (BS.p == "fc") d.data = d.data.slice(0, h); });
  bc.data.datasets.forEach(d => d.label = (IND.find(x => x[0] == BS.i) || ["", ""])[1] + " — " + d.label);
  ch("bc", bc);
  M.forEach((m, i) => ch("mc" + i, m[2](DS.ct[i] || m[1])));
}
const STN = {
  cf: "صورت جریان وجوه نقد",
  cogs: "صورت بهای تمام‌شده کالای فروش‌رفته",
  pl: "صورت سود و زیان",
  bs: "صورت وضعیت مالی (ترازنامه) — افتتاحیه و اختتامیه",
  ocl: "صورت سود و زیان انباشته جامع",
  eq: "صورت تغییرات حقوق صاحبان سهام"
};
const LN = (t, r, tp) => ({ t, r, tp: tp || "" });

const stDef = () => ({
  cf: [
    LN("دریافت از فروش", "@s"), LN("پرداخت بابت خرید", "-@p"), LN("پرداخت حقوق", "-@sl"),
    LN("پرداخت بیمه", "-@i"), LN("پرداخت اجاره", "-@rt"), LN("پرداخت سایر هزینه‌ها", "-@e"),
    LN("جریان نقد عملیاتی", "", "s"), LN("سرمایه‌گذاری / بدهی / سایر", "-@o"),
    LN("برداشت شرکا", "-@wd"), LN("جریان نقد آزاد (خالص)", "", "t")
  ],
  cogs: [
    LN("موجودی کالای ابتدای دوره", ""), LN("خرید طی دوره", "@p"),
    LN("بهای کالای آماده فروش", "", "s"), LN("موجودی کالای پایان دوره (با علامت منفی)", ""),
    LN("بهای تمام‌شده کالای فروش‌رفته", "", "t")
  ],
  pl: [
    LN("درآمد فروش", "@s"), LN("بهای تمام‌شده", "-@p"), LN("سود ناخالص", "", "t"),
    LN("هزینه حقوق", "-@sl"), LN("هزینه بیمه", "-@i"), LN("هزینه اجاره", "-@rt"),
    LN("سایر هزینه‌های عملیاتی", "-@e"), LN("سود خالص", "", "t")
  ],
  bs: [
    LN("نقد و معادل نقد", "@cash"), LN("سرمایه‌گذاری و سایر دارایی‌ها", "@cumo"),
    LN("جمع دارایی‌ها", "", "s"), LN("بدهی‌ها (از کدینگ)", ""),
    LN("جمع بدهی‌ها", "", "s"), LN("سرمایه", "@cap"),
    LN("سود انباشته", "@cumnp,-@cumwd"), LN("جمع حقوق صاحبان سهام", "", "s")
  ],
  ocl: [
    LN("سود خالص دوره", "@np"), LN("اقلام تعدیلی جامع (اثر تورم و ریسک)", "@ec,-@np"),
    LN("سود و زیان جامع دوره", "", "s"), LN("سود انباشته تا پایان دوره", "@cumnp"),
    LN("برداشت‌های انباشته", "-@cumwd"), LN("مانده سود انباشته", "", "s")
  ],
  eq: [
    LN("مانده ابتدای دوره", "@eqo"), LN("سود خالص دوره", "@np"),
    LN("برداشت شرکا", "-@wd"), LN("مانده پایان دوره", "", "t")
  ]
});

const MR0 = { n: {}, req: "", hz: 6, cfo: "", sig: null, sname: "", sdate: "", lv: {}, vs: [] };
let ST = stDef(), MR = cl(MR0);

function evalSt(st, dyn, side) {
  const i = BI ?? S.inf, r = BR ?? S.risk, K = KK(), A = rows(), Z = dyn ? scn(A, i, r) : A, R = sel();
  const k0 = key(R[0]), k1 = key(R[R.length - 1]), ro = RU(), ks = R.map(ym);
  const fl = Z.filter(x => key(x) >= k0 && key(x) <= k1), cap = S.cap * K;
  const F1 = f => sum(fl, x => x[f]);
  const CU = (f, sd) => sum(Z.filter(x => sd == "o" ? key(x) < k0 : key(x) <= k1), x => x[f]);
  const fac = f => dyn ? ((f == "sales" || f == "pur") ? (1 - r / 100) : 1) * (1 + i / 100) : 1;

  const tk = n => {
    if (n == "cap") return cap;
    if (n == "cash") return cap + CU("fcf", side);
    if (n == "ta") return cap + CU("fcf", side) + CU("o", side);
    if (n == "eqo") return cap + CU("np", "o") - CU("wd", "o");
    if (n == "eqc") return cap + CU("np", "c") - CU("wd", "c");
    if (n.startsWith("cum")) return CU(n.slice(3), side);
    return F1(n);
  };

  const av = c => {
    if (isBal(st)) {
      const q = Object.keys(ro[c] || {}).map(z => {
        const [y, m] = z.split("-");
        return [+y * 100 + +m, z];
      }).filter(x => side == "o" ? x[0] < k0 : x[0] <= k1).sort((a, b) => b[0] - a[0]);
      return q.length ? ro[c][q[0][1]] * K * fac(rf(c)) : 0;
    }
    return sum(ks, q => ro[c]?.[q] || 0) * K * fac(rf(c));
  };

  const ev = ref => sum(String(ref || "").split(",").map(s => s.trim()).filter(Boolean), s => {
    const ng = s[0] == "-", x = ng ? s.slice(1).trim() : s, v = x[0] == "@" ? tk(x.slice(1)) : av(x);
    return ng ? -v : v;
  });

  let run = 0, sec = 0;
  const secs = [];
  const out = (ST[st] || []).map(l => {
    let v;
    if (l.tp == "t") v = run;
    else if (l.tp == "s") { v = sec; sec = 0; secs.push(v); }
    else { v = ev(l.r); run += v; sec += v; }
    return { t: l.t, tp: l.tp, v };
  });

  return { rows: out, base: tk(stBase(st)), chk: isBal(st) && secs.length > 1 ? secs[0] - sum(secs.slice(1), x => x) : null };
}
function stR() {
  const el = $("s8");
  if (!D.length || !sel().length) {
    el.innerHTML = '<div class="tip">داده‌ای برای بازه انتخابی نیست.</div>';
    return;
  }
  const st = curSt(), dyn = !!window.SD, i = BI ?? S.inf, r = BR ?? S.risk;

  el.innerHTML = '<div class="bar"><select id="ss">' +
    Object.keys(STN).map(k => '<option value="' + k + '"' + (k == st ? " selected" : "") + '>' + STN[k] + '</option>').join("") +
    '</select><select id="sm"><option value="m">💰 پولی</option><option value="r"' + (window.SM == "r" ? " selected" : "") + '>٪ نسبتی</option></select>' +
    '<label><input type="checkbox" id="sd"' + (dyn ? " checked" : "") + '> مقایسه با حالت داینامیک (تورم و ریسک)</label></div>' +
    '<div class="card">' + SL(i, r, "q") + '</div><div id="stb"></div>' +
    '<div class="tip">اقلام هر صورت را از «تنظیمات گزارش با جزییات» با کد حساب (کدینگ) یا شاخص‌های داخلی (مثل @s) تعریف کنید. در حالت نسبتی مبنا: فروش (ترازنامه: جمع دارایی‌ها، حقوق صاحبان سهام: مانده پایان دوره).</div>';

  $("ss").onchange = e => { window.SS = e.target.value; stR(); };
  $("sm").onchange = e => { window.SM = e.target.value; stR(); };
  $("sd").onchange = e => { window.SD = e.target.checked; stR(); };
  $("qi").oninput = $("qr").oninput = () => { BI = +$("qi").value; BR = +$("qr").value; stB(); };
  stB();
}

function stB() {
  const st = curSt(), dyn = !!window.SD, rt = window.SM == "r", bs = isBal(st);
  $("qi_v").textContent = fa(BI ?? S.inf);
  $("qr_v").textContent = fa(BR ?? S.risk);

  const cols = [];
  (dyn ? [0, 1] : [0]).forEach(d => {
    (bs ? ["o", "c"] : ["c"]).forEach(s => {
      cols.push({
        h: (bs ? (s == "o" ? "افتتاحیه" : "اختتامیه") : "مقدار") + (dyn ? (d ? " — داینامیک" : " — پایه") : ""),
        e: evalSt(st, !!d, s)
      });
    });
  });

  const f = (v, b) => rt ? (b ? pc(v / b * 100) : "—") : fa(v);

  let html = '<div class="card"><h3>' + STN[st] + ' <small>(' + (rt ? "نسبتی" : "پولی — " + ul()) + ')</small></h3><div class="tw"><table>';
  html += '<tr><th style="text-align:start">شرح</th>' + cols.map(c => '<th>' + c.h + '</th>').join("") + '</tr>';
  html += ST[st].map((l, j) => '<tr' + (l.tp ? ' style="font-weight:700;background:var(--bg)"' : '') + '><td style="text-align:start">' + l.t + '</td>' +
    cols.map(c => '<td class="' + (c.e.rows[j].v < 0 ? "neg" : "") + '">' + f(c.e.rows[j].v, c.e.base) + '</td>').join("") + '</tr>').join("");

  if (bs) {
    html += '<tr><td style="text-align:start">مغایرت ترازنامه (دارایی − بدهی − حقوق)</td>' +
      cols.map(c => '<td class="' + (Math.abs(c.e.chk || 0) < 1e-6 ? "pos" : "neg") + '">' +
        (c.e.chk == null ? "—" : Math.abs(c.e.chk) < 1e-6 ? "✅ تراز" : fa(c.e.chk)) + '</td>').join("") + '</tr>';
  }
  html += '</table></div></div><div class="card"><div class="cv"><canvas id="stc"></canvas></div></div>';

  $("stb").innerHTML = html;

  const ix = ST[st].map((l, j) => j);
  ch("stc", {
    type: "bar",
    data: {
      labels: ix.map(j => ST[st][j].t),
      datasets: cols.filter((c, j) => !bs || j % 2 == 1).map((c, j) => ({
        label: c.h,
        data: ix.map(j2 => rt && c.e.base ? c.e.rows[j2].v / c.e.base * 100 : c.e.rows[j2].v),
        backgroundColor: col[j % 8]
      }))
    }
  });
}
function stEd0() {
  const el = $("s6"), se = curSe(), ls = (ST[se] = ST[se] || []), A = DET.A.slice().sort(cmp);

  let html = '<div class="card"><h3>🧾 تعریف اقلام صورت‌های مالی (بر پایه کدینگ)</h3>' +
    '<div class="tip">در ستون «مرجع» کد حساب یا شاخص داخلی را با ویرگول بنویسید؛ علامت منفی قبل از آن مقدار را کم می‌کند. شاخص‌ها: @s فروش، @p خرید، @sl حقوق، @i بیمه، @rt اجاره، @e هزینه، @o سایر، @gp @np @ec @fcf @wd، تجمعی: @cumnp @cumwd @cumo @cumfcf، @cap سرمایه، @cash نقد. در ترازنامه، کد حساب = مانده پایان/ابتدای دوره. «جمع جاری» مجموع همه اقلام بالاتر و «جمع بخش» مجموع از جمع بخش قبلی است.</div>' +
    '<div class="bar"><select id="se">' +
    Object.keys(STN).map(k => '<option value="' + k + '"' + (k == se ? " selected" : "") + '>' + STN[k] + '</option>').join("") +
    '</select><button class="btn" id="se_a">➕ ردیف جدید</button><button class="btn" id="se_r">↩ پیش‌فرض این صورت</button></div>' +
    '<div class="tw"><table><tr><th>شرح</th><th>مرجع (کد/شاخص)</th><th>نوع</th><th></th></tr>' +
    ls.map((l, j) => '<tr><td><input class="sl_t" data-j="' + j + '" value="' + l.t + '"></td>' +
      '<td><input class="sl_r" data-j="' + j + '" value="' + l.r + '" ' + (l.tp ? "disabled" : "") + ' list="sl_dl" style="width:170px"></td>' +
      '<td><select class="sl_p" data-j="' + j + '"><option value="">عادی</option><option value="t"' + (l.tp == "t" ? " selected" : "") + '>جمع جاری</option><option value="s"' + (l.tp == "s" ? " selected" : "") + '>جمع بخش</option></select></td>' +
      '<td><button class="btn sl_u" data-j="' + j + '">↑</button><button class="btn sl_d" data-j="' + j + '">↓</button><button class="btn sl_x" data-j="' + j + '">🗑</button></td></tr>').join("") +
    '</table></div><datalist id="sl_dl">' + A.map(a => '<option value="' + a.c + '">' + a.n + '</option>').join("") + '</datalist>' +
    '<div class="bar"><b>افزودن سریع حساب به صورت:</b><select id="qa_c">' +
    A.map(a => '<option value="' + a.c + '">' + a.c + ' — ' + a.n + '</option>').join("") +
    '</select><select id="qa_g"><option value="">+</option><option value="-">−</option></select>' +
    '<button class="btn p" id="qa_a">افزودن به «' + STN[se] + '»</button></div></div>';

  el.insertAdjacentHTML("beforeend", html);

  const sv = m => dsave(m);
  $("se").onchange = e => { window.SE = e.target.value; dset(); };
  $("se_a").onclick = () => { ls.push(LN("ردیف جدید", "")); sv("افزودن ردیف صورت مالی"); };
  $("se_r").onclick = () => { ST[se] = stDef()[se] || []; sv("بازگردانی پیش‌فرض " + STN[se]); };

  const J = e => +e.dataset.j;
  document.querySelectorAll(".sl_t").forEach(e => e.onchange = () => { ls[J(e)].t = e.value; sv("تغییر عنوان ردیف صورت مالی"); });
  document.querySelectorAll(".sl_r").forEach(e => e.onchange = () => { ls[J(e)].r = e.value.trim(); sv("تغییر مرجع ردیف «" + ls[J(e)].t + "»"); });
  document.querySelectorAll(".sl_p").forEach(e => e.onchange = () => { ls[J(e)].tp = e.value; if (e.value) ls[J(e)].r = ""; sv("تغییر نوع ردیف"); });
  document.querySelectorAll(".sl_x").forEach(b => b.onclick = () => { ls.splice(J(b), 1); sv("حذف ردیف صورت مالی"); });
  document.querySelectorAll(".sl_u").forEach(b => b.onclick = () => { const j = J(b); if (j > 0) { [ls[j - 1], ls[j]] = [ls[j], ls[j - 1]]; sv("جابجایی ردیف"); } });
  document.querySelectorAll(".sl_d").forEach(b => b.onclick = () => { const j = J(b); if (j < ls.length - 1) { [ls[j + 1], ls[j]] = [ls[j], ls[j + 1]]; sv("جابجایی ردیف"); } });
  $("qa_a").onclick = () => { const c = $("qa_c").value, a = DET.A.find(x => x.c == c); ls.push(LN(a.n, $("qa_g").value + c)); sv("افزودن حساب " + c + " به " + STN[se]); };
}
/* ===== V03 ===== */
const CL0 = {
  ind: ["غذا و نوشیدنی", "خرده‌فروشی", "تولید و صنعت", "ساخت‌وساز", "فناوری و نرم‌افزار", "آموزش", "سلامت و درمان", "حمل‌ونقل و لجستیک", "تبلیغات و رسانه", "کشاورزی", "گردشگری و هتلداری", "خدمات مالی", "سایر"],
  typ: ["تولیدی", "خدماتی", "بازرگانی", "خرده‌فروشی", "استارتاپ", "پروژه‌ای", "فروشگاه اینترنتی", "سایر"]
};
let CL = cl(CL0);

function clUp() {
  const d = $("inds");
  if (d) d.innerHTML = CL.ind.map(x => '<option value="' + x + '">').join("");
  const t = $("cf_t");
  if (t) {
    const v = t.value;
    t.innerHTML = [...new Set(["", ...CL.typ, v])].map(x => '<option' + (x == v ? " selected" : "") + '>' + x + '</option>').join("");
  }
  [["ind", "clc_i"], ["typ", "clc_t"]].forEach(([k, id]) => {
    $(id).innerHTML = CL[k].map(x => '<span style="display:inline-flex;gap:4px;border:1px solid var(--bd);border-radius:12px;padding:2px 8px;margin:2px">' + x + '<a href="#" data-k="' + k + '" data-v="' + x + '" class="cld" style="text-decoration:none">✕</a></span>').join("");
  });
  document.querySelectorAll(".cld").forEach(a => a.onclick = e => {
    e.preventDefault();
    CL[a.dataset.k] = CL[a.dataset.k].filter(x => x != a.dataset.v);
    flush("حذف از فهرست تعریف‌شده: " + a.dataset.v);
    clUp();
  });
}

function clEd() {
  $("adm").insertAdjacentHTML("beforeend", '<div style="grid-column:1/-1"><b>🏷 تعریف فهرست صنعت و نوع کسب‌وکار</b><div class="bar"><input id="cl_i" placeholder="صنعت جدید"><button class="btn" id="cl_ia">➕ افزودن صنعت</button></div><div id="clc_i"></div><div class="bar"><input id="cl_t" placeholder="نوع کسب‌وکار جدید"><button class="btn" id="cl_ta">➕ افزودن نوع</button></div><div id="clc_t"></div></div>');
  const add = (k, id) => {
    const v = $(id).value.trim();
    if (!v || CL[k].includes(v)) return toast("⚠️ نام خالی یا تکراری است");
    CL[k].push(v);
    $(id).value = "";
    flush("افزودن به فهرست کسب‌وکار: " + v);
    clUp();
  };
  $("cl_ia").onclick = () => add("ind", "cl_i");
  $("cl_ta").onclick = () => add("typ", "cl_t");
  clUp();
}

const METR = [["s", "فروش"], ["gp", "سود ناخالص"], ["np", "سود خالص"], ["ec", "سود اقتصادی"], ["fcf", "جریان نقدی آزاد"], ["wd", "برداشت شرکا"], ["p", "خرید"], ["sl", "حقوق"], ["i", "بیمه"], ["rt", "اجاره"], ["e", "هزینه‌ها"], ["o", "سایر"], ["cost", "کل هزینه‌ها"], ["cap", "سرمایه به‌کار‌رفته"]];

function RLs(t, n) {
  S.rx = S.rx || [];
  S.rc = S.rc || [];
  const L = RLs0(t, n).map((x, i) => [x[0], x[1], x[2], x[3], x[4], "b" + i]).filter((x, i) => !S.rx.includes(i));
  const g = k => k == "cap" ? S.cap * KK() : (t[k] || 0);
  S.rc.forEach((c, j) => {
    const b = g(c.b);
    L.push([c.n, b ? g(c.a) / b * (c.u == "٪" ? 100 : 1) : Infinity, c.u, c.t, c.h, "c" + j]);
  });
  return L;
}

function rset(k, t, h) {
  if (k[0] == "b") S.rt[+k.slice(1)] = { t, h };
  else { const c = S.rc[+k.slice(1)]; c.t = t; c.h = h; }
}

function rform() {
  S.rx = S.rx || [];
  S.rc = S.rc || [];
  const mo = id => '<select id="' + id + '">' + METR.map(m => '<option value="' + m[0] + '">' + m[1] + '</option>').join("") + '</select>';
  $("rad").innerHTML = '<div class="bar"><b>➕ نسبت جدید:</b><input id="rn_n" placeholder="نام نسبت">' + mo("rn_a") + '<span>÷</span>' + mo("rn_b") + '<select id="rn_u"><option>٪</option><option value=" برابر">برابر</option></select><input type="number" id="rn_t" placeholder="هدف" style="width:80px"><select id="rn_h"><option value="1">≥</option><option value="0">≤</option></select><button class="btn p" id="rn_x">افزودن</button>' + (S.rx.length ? '<button class="btn" id="rn_r">↩ بازگرداندن ' + fa(S.rx.length) + ' نسبت حذف‌شده</button>' : '') + '</div>';
  $("rn_x").onclick = () => {
    const n = $("rn_n").value.trim(), t = parseFloat($("rn_t").value);
    if (!n || isNaN(t)) return toast("⚠️ نام و هدف نسبت را وارد کنید");
    S.rc.push({ n, a: $("rn_a").value, b: $("rn_b").value, u: $("rn_u").value, t, h: +$("rn_h").value });
    flush("افزودن نسبت مالی «" + n + "»");
    all();
  };
  if ($("rn_r")) $("rn_r").onclick = () => { S.rx = []; flush("بازگرداندن نسبت‌های حذف‌شده"); all(); };
  $("rtb").onclick = e => {
    const b = e.target.closest(".rdel");
    if (!b) return;
    const k = b.dataset.k;
    if (k[0] == "b") S.rx.push(+k.slice(1));
    else S.rc.splice(+k.slice(1), 1);
    flush("حذف نسبت مالی " + k);
    all();
  };
}

const FOPT = { m:, d:, y: [1, 2, 3] }, FUL = { m: "ماه", d: "روز", y: "سال" };
const JL = y => [1, 5, 9, 13, 17, 22, 26, 30].includes(y % 33), DIM = (y, m) => m <= 6 ? 31 : m <= 11 ? 30 : (JL(y) ? 30 : 29), FK2 = ["nom", "real", "np", "fcf", "lo", "hi", "fl", "be", "bs"];

function fcu(PM, u) {
  if (u == "m") return PM;
  if (u == "y") {
    const g = {};
    PM.forEach(p => { const q = g[p.y] = g[p.y] || { y: p.y, n: 0 }; q.n++; FK2.forEach(k => q[k] = (q[k] || 0) + p[k]); });
    return Object.values(g).map(q => ({ ...q, l: "سال " + q.y + (q.n < 12 ? " (" + fa(q.n) + " ماه)" : "") }));
  }
  const out = [];
  for (const p of PM) {
    const dm = DIM(p.y, p.mo);
    for (let d = 1; d <= dm && out.length < window.FHv.d; d++) {
      const q = { l: fa(d) + " " + MN[p.mo - 1] + " " + p.y };
      FK2.forEach(k => q[k] = p[k] / dm);
      out.push(q);
    }
  }
  return out;
}

function sepAll() { document.querySelectorAll('input[type="number"]').forEach(sepOne); }
function sepOne(x) {
  let s = x.nextElementSibling;
  if (!s || !s.classList.contains("sepv")) { s = document.createElement("small"); s.className = "sepv"; x.after(s); }
  const v = +x.value;
  s.textContent = x.value !== "" && Math.abs(v) >= 1000 && !(Number.isInteger(v) && v >= 1300 && v <= 1500) ? "= " + fa(v) : "";
}
document.addEventListener("input", e => { if (e.target && e.target.type == "number") sepOne(e.target); });
if (window.Chart && Chart.defaults) Chart.defaults.locale = "fa-IR";
/* ===== V04: ارسال نسخه اختصاصی، دریافت پشتیبان، گزارش افراد و مشتریان ===== */
let REG = [];
const FN0 = () => RID ? "business-" + RID.code + ".json" : "business-data.json";
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

if (RID && RID.base) { apply(Object.assign({}, RID.base, { D: [] })); try { fil(); } catch (e) {} }

function hdrID() {
  if (!RID) return;
  const h = $("hi");
  h.textContent = "📨 " + (RID.kind == "customer" ? "مشتری" : "همکار") + ": " + RID.name + " — کد " + RID.code + (h.textContent ? "  ·  " + h.textContent : "");
  h.style.fontWeight = 700;
  document.title = RID.name + " — Business Full Analysis";
  const T = RID.tabs || null;
  document.querySelectorAll("#nav [data-t]").forEach(b => {
    const i = +b.dataset.t;
    b.style.display = (i >= 10 || (T && !T.includes(i))) ? "none" : "";
  });
  if (T && !T.includes(cur)) { go(T[0]); return; }
}

function mkCopy(r) {
  let b = JSON.parse(snap());
  ["REG", "MR", "ID"].forEach(k => delete b[k]);
  b.D = [];
  b.DET = { A: DET.A, V: {} };
  if (r.kind == "customer") b.CFG = Object.assign({}, b.CFG, { name: "", owner: r.name });
  if (r.sendCfg === false) b = null;
  const js = JSON.stringify({ code: r.code, name: r.name, kind: r.kind, role: r.role || "", tabs: r.tabs || PRE.all, base: b }).replace(/</g, "\\u003c");
  return SRC0.replace(new RegExp("/\\*@ID\\*/[\\s\\S]*?/\\*@ID@\\*/"), () => "/*@ID*/" + js + "/*@ID@*/").replace(/<title>[^<]*<\/title>/, () => "<title>" + esc(r.name) + " — Business Full Analysis</title>");
}

function dlCopy(r) {
  save("Business-" + r.code + "-" + r.name.replace(/[\s\\\/:*?"<>|]+/g, "_") + ".html", new Blob([mkCopy(r)], { type: "text/html" }));
}

function newCode(k) {
  let c;
  do c = (k == "customer" ? "C-" : "P-") + Math.random().toString(36).slice(2, 6).toUpperCase();
  while (REG.some(r => r.code == c));
  return c;
}

async function rimp(files) {
  let n = 0;
  for (const f of files) {
    try {
      const o = JSON.parse(await f.text());
      if (!o.D || !o.P) throw 0;
      const id = o.ID || {}, code = id.code || "X-" + f.name;
      let r = REG.find(x => x.code == code);
      if (!r) { r = { code, name: id.name || f.name.replace(/\.json$/i, ""), kind: id.kind || "person", role: "", created: nowS(), ext: 1 }; REG.push(r); }
      const s = (o.P[o.AP || 0] || o.P[0]).s || {}, fc = (s.du == "IRR" ? .1 : 1) / (S.du == "IRR" ? .1 : 1);
      r.got = { at: nowS(), file: f.name, partners: (o.CFG && o.CFG.partners) || [], D: o.D.map(x => x.map((v, i) => i >= 2 ? (+v || 0) * fc : v)) };
      n++;
    } catch (e) { toast("⚠️ فایل نامعتبر: " + f.name); }
  }
  flush("دریافت " + n + " فایل پشتیبان از گیرندگان");
  rg();
  prf();
  toast("✅ " + n + " فایل دریافت شد");
}

function rg() {
  const el = $("s10");
  if (RID) { el.innerHTML = ""; return; }
  let html = '<div class="tip">برای هر همکار یا مشتری یک نسخه اختصاصی از برنامه (فایل HTML جدا) بسازید و بفرستید. نام گیرنده در سربرگ آن نسخه نوشته می‌شود و فایل پشتیبانش با کد او شناخته می‌شود. وقتی فایل پشتیبان (business-کد.json) را فرستاد، همین‌جا وارد کنید.</div>';
  html += '<div class="card"><h3>➕ گیرنده جدید</h3><div class="fl"><div><label>نام و نام خانوادگی / نام مشتری</label><input id="rg_n"></div><div><label>نوع</label><select id="rg_k"><option value="person">همکار (فرد شرکت)</option><option value="customer">مشتری</option></select></div><div><label>سمت یا توضیح (اختیاری)</label><input id="rg_r"></div></div><b>بخش‌هایی که برای این گیرنده فرستاده شود:</b>' + tpk("nt", window.NT || PRE.all) + '<label><input type="checkbox" id="nt_c"' + (window.NC === false ? "" : " checked") + '> تنظیمات، اهداف و کدینگ من همراه نسخه فرستاده شود</label><br><button class="btn p" id="rg_a" style="margin-top:8px">ساخت کد و دانلود نسخه اختصاصی</button></div>';
  html += recd() + '<div class="card"><h3>📋 گیرندگان (' + fa(REG.length) + ')</h3><div class="tw"><table><tr><th>نام</th><th>نوع</th><th>کد</th><th>بخش‌های ارسالی</th><th>وضعیت</th><th></th></tr>';
  html += REG.map((r, j) => '<tr><td>' + esc(r.name) + (r.role ? ' <small>(' + esc(r.role) + ')</small>' : '') + '</td><td>' + (r.kind == "customer" ? "مشتری" : "همکار") + '</td><td><b>' + esc(r.code) + '</b></td><td>' + (r.ext ? "—" : fa((r.tabs || PRE.all).length) + " بخش") + '</td><td>' + (r.got ? "✅ دریافت: " + r.got.at + " (" + fa(r.got.D.length) + " ماه)" : "⏳ منتظر فایل") + '</td><td>' + (r.ext ? "" : '<button class="btn rg_d" data-j="' + j + '">⬇ نسخه</button><button class="btn rg_t" data-j="' + j + '">🧩 بخش‌ها</button>') + '<button class="btn rg_x" data-j="' + j + '">🗑</button></td></tr>').join("") || '<tr><td colspan="6">هنوز گیرنده‌ای ثبت نشده</td></tr>';
  html += '</table></div></div><div class="card"><h3>📥 دریافت فایل پشتیبان گیرندگان</h3><label class="btn">⬆ انتخاب یک یا چند فایل<input type="file" id="rg_f" accept=".json" multiple hidden></label><div class="tip">فایل هر نفر، داده‌های قبلی همان نفر را جایگزین می‌کند. گزارش‌ها در تب «گزارش عملکرد افراد شرکت و مشتریان» است.</div></div>';

  el.innerHTML = html;

  $("rg_a").onclick = () => {
    const n = $("rg_n").value.trim();
    if (!n) return toast("⚠️ نام گیرنده را وارد کنید");
    const k = $("rg_k").value, r = { code: newCode(k), name: n, kind: k, role: $("rg_r").value.trim(), created: nowS(), tabs: tgt("nt"), sendCfg: $("nt_c").checked };
    REG.push(r);
    flush("ثبت گیرنده «" + n + "» با کد " + r.code);
    dlCopy(r);
    rg();
    prf();
  };
  document.querySelectorAll(".rg_d").forEach(b => b.onclick = () => dlCopy(REG[+b.dataset.j]));
  document.querySelectorAll(".rg_x").forEach(b => b.onclick = () => {
    const r = REG[+b.dataset.j];
    if (!confirm("«" + r.name + "» و داده‌های دریافتی‌اش حذف شود؟")) return;
    REG.splice(+b.dataset.j, 1);
    flush("حذف گیرنده " + r.code);
    rg();
    prf();
  });
  tpBind("nt");
  $("nt_c").onchange = e => { window.NC = e.target.checked; };
  document.querySelectorAll(".rg_t").forEach(b => b.onclick = () => { window.RE = +b.dataset.j; rg(); });
  if (window.RE != null && REG[window.RE]) {
    tpBind("te");
    $("te_x").onclick = () => { window.RE = null; rg(); };
    const sv = d => {
      const r = REG[window.RE];
      r.tabs = tgt("te");
      flush("تغییر بخش‌های ارسالی برای " + r.code);
      if (d) dlCopy(r);
      window.RE = null;
      rg();
      toast("✅ ذخیره شد");
    };
    $("te_s").onclick = () => sv(0);
    $("te_d").onclick = () => sv(1);
  }
  $("rg_f").onchange = e => { const f = [...e.target.files]; e.target.value = ""; rimp(f); };
}
function wd2(r, f) {
  const D0 = D, C0 = CFG;
  D = r.got.D;
  CFG = Object.assign({}, CFG, { partners: r.got.partners });
  try { return f(); } finally { D = D0; CFG = C0; }
}

function perf(r) {
  if (!r.got) return null;
  return wd2(r, () => {
    const R = sel();
    if (!R.length) return null;
    const t = agg(R), n = R.length, K = KK(), A = RLs(t, n), ok = x => x[4] ? x[1] >= x[3] : x[1] <= x[3];
    const a = (v, g) => g ? Math.max(0, Math.min(150, v / g * 100)) : 0;
    const as = a(t.s / n, S.tS * K), ap = a(t.np / n, S.tP * K), af = a(t.fcf / n, S.tF * K);
    const h3 = R.slice(-3), p3 = R.slice(-6, -3), ps = sum(p3, x => x.s) / (p3.length || 1);
    const tr = p3.length && ps ? (sum(h3, x => x.s) / h3.length) / ps * 100 - 100 : null;
    return { n, t, gm: t.gp / (t.s || 1) * 100, nm: t.np / (t.s || 1) * 100, as, ap, af, score: (as + ap + af) / 3, okc: A.filter(ok).length, tot: A.length, tr, A: A.map(x => [...x.slice(0, 5), ok(x)]), ser: R.map(x => [ym(x), x.s]), last: lbl(R[R.length - 1]) };
  });
}

function prf() {
  const el = $("s11");
  if (RID) { el.innerHTML = ""; return; }
  const pq = window.PQ || "p", kind = pq == "p" ? "person" : "customer", L = REG.filter(r => r.kind == kind), G = L.map(r => ({ r, p: perf(r) })), Ok = G.filter(x => x.p);
  const bind = () => { $("pq_p").onclick = () => { window.PQ = "p"; prf(); }; $("pq_c").onclick = () => { window.PQ = "c"; prf(); }; };
  const head = '<div class="bar"><button class="btn ' + (pq == "p" ? "p" : "") + '" id="pq_p">🧑‍💼 گزارش عملکرد افراد</button><button class="btn ' + (pq == "c" ? "p" : "") + '" id="pq_c">🏪 گزارش مشتریان</button></div>';

  if (!Ok.length) {
    el.innerHTML = head + '<div class="tip">' + (L.length ? "هنوز فایل پشتیبانی از " + fa(L.length) + " گیرنده دریافت نشده یا برای بازه انتخابی داده‌ای ندارند." : "گیرنده‌ای از این نوع ثبت نشده. از تب «ارسال و دریافت» شروع کنید.") + '</div>';
    bind();
    return;
  }

  Ok.sort((a, b) => pq == "p" ? b.p.score - a.p.score : b.p.t.s - a.p.t.s);
  const TS = sum(Ok, x => x.p.t.s), sc = x => x.p.score, hl = s => s >= 70 ? "🟢" : s >= 40 ? "🟡" : "🔴";
  const D1 = window.PD && Ok.some(x => x.r.code == window.PD) ? window.PD : Ok[0].r.code, sel1 = Ok.find(x => x.r.code == D1), miss = G.filter(x => !x.p).map(x => esc(x.r.name));
  const best = Ok[0], worst = Ok[Ok.length - 1], tr = x => x.p.tr == null ? "—" : '<span class="' + (x.p.tr >= 0 ? "pos" : "neg") + '">' + fa(x.p.tr) + '٪</span>';

  const rowsH = Ok.map((x, j) => pq == "p"
    ? '<tr><td>' + fa(j + 1) + '</td><td style="text-align:start">' + esc(x.r.name) + '</td><td>' + esc(x.r.code) + '</td><td>' + fa(x.p.n) + '</td><td>' + fa(x.p.t.s) + '</td><td>' + pc(x.p.t.s / (TS || 1) * 100) + '</td><td>' + fa(x.p.t.np) + '</td><td>' + pc(x.p.nm) + '</td><td>' + pc(x.p.as) + '</td><td>' + pc(x.p.ap) + '</td><td><b>' + hl(sc(x)) + ' ' + fa(sc(x)) + '</b></td><td>' + tr(x) + '</td><td>' + fa(x.p.okc) + '/' + fa(x.p.tot) + '</td></tr>'
    : '<tr><td style="text-align:start">' + esc(x.r.name) + '</td><td>' + esc(x.r.code) + '</td><td>' + x.r.got.at + '</td><td>' + fa(x.p.n) + '</td><td>' + fa(x.p.t.s) + '</td><td>' + pc(x.p.gm) + '</td><td>' + pc(x.p.nm) + '</td><td>' + fa(x.p.okc) + '/' + fa(x.p.tot) + '</td><td>' + tr(x) + '</td><td>' + hl(sc(x)) + '</td></tr>'
  ).join("");

  let html = head + '<div class="grid">' + kpi(pq == "p" ? "افراد با گزارش" : "مشتریان با گزارش", Ok.length, "از " + fa(L.length) + " نفر") + kpi("جمع فروش", TS, ul()) + kpi("جمع سود خالص", sum(Ok, x => x.p.t.np), ul()) + kpi("میانگین امتیاز عملکرد", sum(Ok, sc) / Ok.length, "از ۱۵۰") + '</div>';
  html += '<div class="tip">' + (pq == "p" ? "بهترین عملکرد: " + esc(best.r.name) + " با امتیاز " + fa(sc(best)) + " و ضعیف‌ترین: " + esc(worst.r.name) + " با " + fa(sc(worst)) + "." : "بیشترین فروش: " + esc(best.r.name) + " (" + fa(best.p.t.s) + " " + ul() + "). سلامت: 🟢 امتیاز ≥۷۰، 🟡 ≥۴۰، 🔴 کمتر.") + (miss.length ? "<br>⏳ بدون فایل یا داده: " + miss.join("، ") : "") + '</div>';
  html += '<div class="card"><div class="tw"><table><tr>' + (pq == "p" ? '<th>رتبه</th><th>نام</th><th>کد</th><th>ماه</th><th>فروش</th><th>سهم</th><th>سود خالص</th><th>حاشیه خالص</th><th>تحقق فروش</th><th>تحقق سود</th><th>امتیاز</th><th>روند ۳ماهه</th><th>نسبت‌های مطلوب</th>' : '<th>مشتری</th><th>کد</th><th>تاریخ دریافت</th><th>ماه</th><th>فروش</th><th>حاشیه ناخالص</th><th>حاشیه خالص</th><th>نسبت‌های مطلوب</th><th>روند ۳ماهه</th><th>سلامت</th>') + '</tr>' + rowsH + '</table></div></div>';
  html += '<div class="two"><div class="card"><h3>' + (pq == "p" ? "امتیاز عملکرد" : "حاشیه سود خالص ٪") + '</h3><div class="cv"><canvas id="pf1"></canvas></div></div><div class="card"><h3>' + (pq == "p" ? "سهم از فروش" : "فروش هر مشتری") + '</h3><div class="cv"><canvas id="pf2"></canvas></div></div></div>';
  html += '<div class="card"><h3>روند ماهانه فروش</h3><div class="cv"><canvas id="pf3"></canvas></div></div>';
  html += '<div class="card"><h3>🔎 جزییات نسبت‌های مالی</h3><select id="pd">' + Ok.map(x => '<option value="' + esc(x.r.code) + '"' + (x.r.code == D1 ? " selected" : "") + '>' + esc(x.r.name) + ' — ' + esc(x.r.code) + '</option>').join("") + '</select><div class="tw"><table><tr><th>شاخص</th><th>مقدار</th><th>هدف</th><th>وضعیت</th></tr>' + sel1.p.A.map(x => '<tr><td>' + x[0] + '</td><td>' + (isFinite(x[1]) ? fa(x[1]) + x[2] : "∞") + '</td><td>' + fa(x[3]) + x[2] + '</td><td class="' + (x[5] ? "pos" : "neg") + '">' + (x[5] ? "✅" : "⚠️") + '</td></tr>').join("") + '</table></div></div>';

  el.innerHTML = html;
  bind();
  $("pd").onchange = e => { window.PD = e.target.value; prf(); };

  ch("pf1", { type: "bar", data: { labels: Ok.map(x => x.r.name), datasets: [{ label: pq == "p" ? "امتیاز" : "حاشیه خالص ٪", data: Ok.map(x => pq == "p" ? sc(x) : x.p.nm), backgroundColor: col[0] }] }, options: { plugins: { legend: { display: false } } } });
  ch("pf2", { type: pq == "p" ? "doughnut" : "bar", data: { labels: Ok.map(x => x.r.name), datasets: [{ label: "فروش", data: Ok.map(x => x.p.t.s), backgroundColor: pq == "p" ? col : col[1] }] }, options: pq == "p" ? {} : { plugins: { legend: { display: false } } } });
  const ks = [...new Set(Ok.flatMap(x => x.p.ser.map(s => s[0])))].sort((a, b) => { const [p, q] = a.split("-"), [u, v] = b.split("-"); return p * 100 + +q - (u * 100 + +v); });
  ch("pf3", { type: "line", data: { labels: ks.map(k => { const [y, m] = k.split("-"); return MN[m - 1] + " " + y; }), datasets: Ok.slice(0, 8).map((x, j) => { const m = Object.fromEntries(x.p.ser); return { label: x.r.name, data: ks.map(k => m[k] ?? null), borderColor: col[j % 8], tension: .3 }; }) } });
}

/* ===== V05: انتخاب بخش‌های ارسالی ===== */
const PRE = { all:, min:, rep: [0, 1, 2, 3, 5, 7, 8, 9] };
const tpk = (p, sel) => '<div class="fl" style="gap:2px 12px">' + tabs.slice(0, 10).map((t, i) => '<label style="display:flex;gap:4px;align-items:center"><input type="checkbox" class="' + p + '" data-i="' + i + '"' + (sel.includes(i) || i == 3 ? " checked" : "") + (i == 3 ? " disabled" : "") + '> ' + t + '</label>').join("") + '</div><div class="bar"><button class="btn ' + p + '_pr" data-v="all">همه بخش‌ها</button><button class="btn ' + p + '_pr" data-v="min">فقط ثبت داده</button><button class="btn ' + p + '_pr" data-v="rep">ثبت داده + گزارش‌ها</button><small>«مدیریت» همیشه هست تا گیرنده بتواند داده وارد و فایل پشتیبان ذخیره کند.</small></div>';
const tgt = p => [...document.querySelectorAll("." + p)].filter(x => x.checked).map(x => +x.dataset.i);
function tpBind(p) {
  document.querySelectorAll("." + p).forEach(x => x.onchange = () => { if (p == "nt") window.NT = tgt("nt"); });
  document.querySelectorAll("." + p + "_pr").forEach(b => b.onclick = () => {
    const s = PRE[b.dataset.v];
    document.querySelectorAll("." + p).forEach(x => x.checked = s.includes(+x.dataset.i) || +x.dataset.i == 3);
    if (p == "nt") window.NT = tgt("nt");
  });
}
function recd() {
  const r = REG[window.RE];
  if (window.RE == null || !r) return "";
  return '<div class="card"><h3>🧩 بخش‌های ارسالی برای «' + esc(r.name) + '»</h3>' + tpk("te", r.tabs || PRE.all) + '<div class="bar"><button class="btn p" id="te_s">💾 ذخیره</button><button class="btn p" id="te_d">💾 ذخیره و دانلود نسخه جدید</button><button class="btn" id="te_x">انصراف</button></div></div>';
}
/* ===== V07 ===== */
let tv = "auto";
try { tv = localStorage.getItem("th") || "auto"; } catch (e) {}

function thm(v) {
  tv = v;
  try { localStorage.setItem("th", v); } catch (e) {}
  const r = document.documentElement;
  if (v == "auto") r.removeAttribute("data-theme");
  else r.setAttribute("data-theme", v);
  $("th").textContent = v == "dark" ? "🌙 تیره" : v == "light" ? "☀️ روشن" : "🌓 خودکار";
  const g = n => getComputedStyle(r).getPropertyValue(n).trim();
  if (window.Chart && Chart.defaults) {
    Chart.defaults.color = g("--tx");
    Chart.defaults.borderColor = g("--bd");
  }
}

$("th").onclick = () => { thm(tv == "auto" ? "light" : tv == "light" ? "dark" : "auto"); all(); };
thm(tv);
try {
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    if (tv == "auto") { thm("auto"); all(); }
  });
} catch (e) {}

const clp = x => Math.round(Math.max(0, Math.min(10, x)));
const on = (q, f) => document.querySelectorAll(q).forEach(f);

function mctx() {
  const R = sel();
  if (!D.length || !R.length) return null;
  const K = KK(), t = agg(R), n = R.length, s = t.s || 1, X = FCX(), h = X.h;
  const A = RLs(t, n), i0 = BI ?? S.inf, r0 = BR ?? S.risk, B = RLs(agg(scn(R, i0, r0)), n);
  const ok = x => x[4] ? x[1] >= x[3] : x[1] <= x[3];
  const gm = t.gp / s * 100, nm = t.np / s * 100;
  const sA = sum(X.nom, x => x) / h, sL = sum(X.A, r => r.s) / X.A.length, gr = sL ? (sA / sL - 1) * 100 : 0;
  const tgS = S.tS * K, be = beCalc(R, i0, r0);
  const pls = PL.map(p => {
    const pm = PM.find(x => x[0] == p.m);
    if (!pm) return null;
    const k = pm[2] ? 1 : K, cu = wavg(rows(), p.m, 3, 0), tg = p.t * k, bs = p.b * k;
    return { n: p.n, m: pm[1], pg: tg != bs ? Math.max(0, Math.min(100, (cu - bs) / (tg - bs) * 100)) : 0 };
  }).filter(Boolean);
  return { R, K, t, n, s, X, h, A, B, i0, r0, ok, gm, nm, sA, sL, gr, tgS, be, pls, bad: A.filter(x => !ok(x)), badD: B.filter(x => !ok(x)) };
}

function scAuto(k, c) {
  const { t, n, s, nm, A, ok, R, be } = c, np = t.np;
  switch (k) {
    case "nm": return clp(nm / (S.tN || 1) * 10);
    case "sa": return clp(t.s / n / (c.tgS || 1) * 10);
    case "pu": return clp(10 - (t.p / s * 100 - 30) / 4);
    case "fx": return clp(10 - ((t.sl + t.i + t.rt) / s * 100 - 25) / 4);
    case "cf": return np > 0 ? clp(t.fcf / np * 10) : 0;
    case "wd": return np > 0 ? clp(10 - (t.wd / np * 100 - 50) / 5) : 0;
    case "tr": {
      const a = R.slice(-3), b = R.slice(-6, -3), pb = sum(b, x => x.s) / (b.length || 1);
      return b.length && pb ? clp(5 + ((sum(a, x => x.s) / a.length) / pb * 100 - 100) / 4) : 5;
    }
    case "be": { const av = t.s / n; return av ? clp((av - be.base) / av * 100 / 3) : 0; }
    case "rt": return A.length ? clp(A.filter(ok).length / A.length * 10) : 5;
    case "pl": return c.pls.length ? clp(sum(c.pls, p => p.pg) / c.pls.length / 10) : 5;
  }
  return 0;
}

function mStr(c) {
  const p = SC.pr[SC.cur] || SC.pr[0];
  const v = p.v.map(x => x === "" || x == null ? null : +x);
  const an = v.filter(x => x != null).length, au = an == 0;
  const a = p.q.map((q, i) => au ? (q.a ? scAuto(q.a, c) : 0) : (v[i] || 0));
  const sc = sum(a, x => x), bi = sc <= 0 ? 0 : Math.min(9, Math.ceil(sc / 10) - 1), L = [];
  [bi, bi - 1, bi + 1, bi - 2, bi + 2].forEach(k => {
    if (k >= 0 && k < 10) p.b[k].forEach(s => { if (L.length < 3) L.push({ ...s, bd: k }); });
  });
  return { p, sc, au, an, bi, L: L.slice(0, 3) };
}
function scr() {
  const el = $("s12");
  if (RID) { el.innerHTML = ""; return; }
  const c = mctx(), p = SC.pr[SC.cur] || (SC.cur = 0, SC.pr[0]), r = c ? mStr(c) : null;

  let html = '<div class="tip">۱۰ سؤال را پاسخ دهید (هر کدام ۰ تا ۱۰). جمع امتیاز (۰ تا ۱۰۰) تعیین می‌کند کدام ردیف نمره و استراتژی‌هایش در بخش «۳ استراتژی» گزارش مشاور مالی نمایش داده شود.</div>';
  html += '<div class="bar"><label>پروفایل (شخص):</label><select id="sc_p">' +
    SC.pr.map((x, i) => '<option value="' + i + '"' + (i == SC.cur ? " selected" : "") + '>' + esc(x.n) + '</option>').join("") +
    '</select><input id="sc_n" value="' + esc(p.n) + '" style="width:150px"><button class="btn" id="sc_a">➕ پروفایل جدید</button><button class="btn" id="sc_d">🗑 حذف پروفایل</button></div>';

  html += '<div class="card"><h3>🧪 چک‌لیست ۱۰ سؤالی — ' + esc(p.n) + '</h3><div class="bar"><button class="btn p" id="sc_ai">🤖 تکمیل هوشمند از داده‌ها</button><button class="btn" id="sc_c">پاک کردن پاسخ‌ها</button></div>';
  html += '<div class="tw"><table><tr><th>#</th><th>سؤال (قابل ویرایش)</th><th>منبع پیشنهاد هوشمند</th><th>پیشنهاد</th><th>امتیاز ۰–۱۰</th></tr>' +
    p.q.map((q, i) => '<tr><td>' + fa(i + 1) + '</td><td><input class="sq_t" data-q="' + i + '" value="' + esc(q.t) + '" style="width:100%;min-width:240px"></td>' +
      '<td><select class="sq_a" data-q="' + i + '">' + SAK.map(([k, l]) => '<option value="' + k + '"' + (q.a == k ? " selected" : "") + '>' + l + '</option>').join("") + '</select></td>' +
      '<td>' + (c && q.a ? fa(scAuto(q.a, c)) : "—") + '</td>' +
      '<td><input type="number" min="0" max="10" class="sq_v" data-q="' + i + '" value="' + p.v[i] + '" style="width:70px"></td></tr>').join("") +
    '</table></div>' + (r ? '<div class="grid">' + kpi("امتیاز کل", r.sc, "از ۱۰۰ " + (r.au ? "(خودکار)" : "")) + kpi("ردیف نمره", r.bi * 10 + 1, "تا " + fa(r.bi * 10 + 10) + " — " + SB[r.bi][0]) + '</div>' : '') + '</div>';

  html += '<div class="card"><h3>📊 ۱۰ ردیف نمره و استراتژی‌ها</h3>' +
    p.b.map((L, b) => '<div class="tip"' + (r && r.bi == b ? ' style="border-inline-start-color:var(--g)"' : '') + '><b>امتیاز ' + fa(b * 10 + 1) + ' تا ' + fa(b * 10 + 10) + ' — ' + SB[b][0] + '</b> ' + (r && r.bi == b ? "← ردیف فعلی" : "") +
      L.map((s, j) => '<div class="fl" style="margin:6px 0"><input class="sb_t" data-b="' + b + '" data-j="' + j + '" value="' + esc(s.t) + '" placeholder="عنوان استراتژی"><input class="sb_w" data-b="' + b + '" data-j="' + j + '" value="' + esc(s.w || "") + '" placeholder="دلیل / توضیح"><input class="sb_a" data-b="' + b + '" data-j="' + j + '" value="' + esc(s.a.join("؛ ")) + '" placeholder="اقدام‌ها با ؛ جدا شود"><button class="btn sb_x" data-b="' + b + '" data-j="' + j + '">🗑</button></div>').join("") +
      '<button class="btn sb_n" data-b="' + b + '">➕ استراتژی برای این ردیف</button></div>').join("") + '</div>';

  el.innerHTML = html;

  const sv = m => flush(m), re = m => { flush(m); scr(); mgmt(); };
  $("sc_p").onchange = e => { SC.cur = +e.target.value; scr(); mgmt(); };
  $("sc_n").onchange = e => { p.n = e.target.value.trim() || p.n; re("تغییر نام پروفایل چک‌لیست"); };
  $("sc_a").onclick = () => { SC.pr.push(mkProf("پروفایل " + fa(SC.pr.length + 1))); SC.cur = SC.pr.length - 1; re("افزودن پروفایل چک‌لیست"); };
  $("sc_d").onclick = () => { if (SC.pr.length < 2) return toast("⚠️ حداقل یک پروفایل لازم است"); if (!confirm("پروفایل «" + p.n + "» حذف شود؟")) return; SC.pr.splice(SC.cur, 1); SC.cur = 0; re("حذف پروفایل چک‌لیست"); };
  $("sc_ai").onclick = () => { if (!c) return toast("⚠️ داده‌ای نیست"); p.q.forEach((q, i) => { if (q.a) p.v[i] = scAuto(q.a, c); }); re("تکمیل هوشمند چک‌لیست"); };
  $("sc_c").onclick = () => { p.v = Array(10).fill(""); re("پاک کردن پاسخ‌های چک‌لیست"); };
  on(".sq_t", e => e.onchange = () => { p.q[+e.dataset.q].t = e.value; sv("ویرایش سؤال چک‌لیست"); });
  on(".sq_a", e => e.onchange = () => { p.q[+e.dataset.q].a = e.value; re("تغییر منبع هوشمند سؤال"); });
  on(".sq_v", e => e.onchange = () => { p.v[+e.dataset.q] = e.value === "" ? "" : Math.max(0, Math.min(10, +e.value)); re("ثبت پاسخ چک‌لیست"); });
  const S2 = e => p.b[+e.dataset.b][+e.dataset.j];
  on(".sb_t", e => e.onchange = () => { S2(e).t = e.value; re("ویرایش استراتژی"); });
  on(".sb_w", e => e.onchange = () => { S2(e).w = e.value; re("ویرایش استراتژی"); });
  on(".sb_a", e => e.onchange = () => { S2(e).a = e.value.split(/[؛;]/).map(x => x.trim()).filter(Boolean); re("ویرایش اقدام‌های استراتژی"); });
  on(".sb_x", b => b.onclick = () => { p.b[+b.dataset.b].splice(+b.dataset.j, 1); re("حذف استراتژی"); });
  on(".sb_n", b => b.onclick = () => { p.b[+b.dataset.b].push({ t: "استراتژی جدید", w: "", a: [] }); re("افزودن استراتژی"); });
}
/* گزارش مدیریتی سه‌سطحی */
const MK = [["s", "فروش"], ["gp", "سود ناخالص"], ["np", "سود خالص"], ["ec", "سود اقتصادی"], ["fcf", "جریان نقدی آزاد"], ["wd", "برداشت شرکا"], ["p", "خرید"], ["sl", "حقوق"], ["rt", "اجاره"], ["e", "هزینه‌ها"], ["gm", "حاشیه ناخالص ٪"], ["nm", "حاشیه خالص ٪"]];
const isP = k => k == "gm" || k == "nm";
const mv = (r, k) => isP(k) ? pv(r, k) : (r[k] || 0);
const MKL = { acc: "سرپرست حسابداری", cfo: "مدیر مالی", con: "مشاور مالی", apr: "تأیید هیئت مدیره / صاحب کسب‌وکار" };
const VS = { p: "⏳ منتظر تأیید", a: "✅ تأیید شد", r: "⛔ رد شد", m: "✏️ نیازمند اصلاح" };

const mB = (ty, ti, c, k) => ({ ty, ti, c: c || {}, k: k || "", t: null });
const mBK = lv => lv == "acc"
  ? [mB("txt", "کیفیت و کامل بودن داده‌ها", {}, "data"), mB("st", "صورت سود و زیان", { s: "pl", r: "m" }), mB("acc", "بزرگ‌ترین اقلام هزینه (کدینگ)", { n: 8 }), mB("chart", "روند فروش و سود خالص", { m: ["s", "np"], t: "bar", p: "act" })]
  : lv == "cfo"
    ? [mB("txt", "عملکرد مالی دوره", {}, "perf"), mB("kpi", "شاخص‌های کلیدی", { m: ["s", "gp", "np", "fcf", "nm"] }), mB("st", "صورت جریان وجوه نقد", { s: "cf", r: "m" }), mB("rat", "نسبت‌های مالی مرتبط", { f: "all" }), mB("chart", "روند سود و جریان نقد", { m: ["np", "fcf"], t: "line", p: "act" })]
    : [mB("txt", "تحلیل نسبت‌های مالی", {}, "ratio"), mB("rat", "نسبت‌های نیازمند توجه", { f: "bad" }), mB("txt", "پیش‌بینی مالی آینده", {}, "fc"), mB("chart", "پیش‌بینی فروش و سود", { m: ["s", "np"], t: "line", p: "both" }), mB("strat", "۳ استراتژی مؤثر", {})];

const mrl = lv => { MR.lv = MR.lv || {}; MR.vs = MR.vs || []; return MR.lv[lv] || (MR.lv[lv] = { author: "", b: mBK(lv) }); };

function mTx(k, c) {
  const { R, n, t, s, X, h, A, B, i0, r0, gm, nm, sA, gr, tgS, bad, badD } = c, o = [];
  if (k == "data") {
    const al = rows(), f = al[0], l = al[al.length - 1], ex = (l.y - f.y) * 12 + l.mo - f.mo + 1;
    o.push("داده‌های ثبت‌شده " + fa(al.length) + " ماه از " + lbl(f) + " تا " + lbl(l) + " است" + (ex > al.length ? " و " + fa(ex - al.length) + " ماه در این بازه ثبت نشده" : " و ماه‌ها بدون وقفه است") + "؛ بازه گزارش " + fa(n) + " ماه می‌باشد.");
    if (DET.A.length) {
      const ro = RU(), ks = R.map(ym), rs = DET.A.filter(a => lvOf(a.c) == 1), bd = [];
      FK.forEach(f2 => {
        const q = rs.filter(a => (a.f || "exp") == f2);
        if (!q.length) return;
        const d = sum(q, a => sum(ks, k2 => ro[a.c]?.[k2] || 0)) * c.K - t[SM[f2]];
        if (Math.abs(d) > Math.abs(t[SM[f2]]) * .005 + 1e-6) bd.push(FN[f2]);
      });
      o.push(bd.length ? "کدینگ با صورت مالی در این سرفصل‌ها مغایرت دارد: " + bd.join("، ") + "." : "جمع کدینگ با صورت‌های مالی همه سرفصل‌ها منطبق است.");
    } else o.push("کدینگ حسابداری هنوز تعریف نشده است.");
    const e = STN.bs ? evalSt("bs", false, "c") : null;
    if (e) o.push(e.chk == null || Math.abs(e.chk) < 1e-6 ? "ترازنامه تراز است." : "ترازنامه " + fa(e.chk) + " " + ul() + " مغایرت دارد.");
  } else if (k == "perf") {
    o.push("در بازه " + lbl(R[0]) + " تا " + lbl(R[n - 1]) + " فروش " + fa(t.s) + " " + ul() + "، سود ناخالص " + fa(t.gp) + " (" + pc(gm) + ")، سود خالص " + fa(t.np) + " (" + pc(nm) + ") و جریان نقدی آزاد " + fa(t.fcf) + " بوده و برداشت شرکا " + pc(t.wd / s * 100) + " فروش است.", nm >= S.tN ? "حاشیه خالص از هدف " + pc(S.tN) + " بالاتر است." : "حاشیه خالص " + fa(S.tN - nm) + " درصد کمتر از هدف " + pc(S.tN) + " است.", ...ins(t, R));
  } else if (k == "fc") {
    o.push("در افق " + fa(h) + " ماه، میانگین فروش ماهانه " + fa(sA) + " (" + (gr >= 0 ? "رشد " : "افت ") + pc(Math.abs(gr)) + " نسبت به میانگین اخیر)، مجموع سود خالص " + fa(sum(X.np, x => x)) + " و جریان آزاد " + fa(sum(X.fcf, x => x)) + " پیش‌بینی می‌شود.", sA >= tgS ? "میانگین پیش‌بینی از تارگت ماهانه (" + fa(tgS) + ") بالاتر است." : "میانگین پیش‌بینی " + fa(tgS - sA) + " کمتر از تارگت ماهانه (" + fa(tgS) + ") است.");
    if (MR.req) o.push("درخواست صاحب کسب‌وکار: «" + MR.req + "»");
  } else if (k == "ratio") {
    o.push("از " + fa(A.length) + " نسبت مالی، " + fa(A.length - bad.length) + " مورد در حالت پایه و " + fa(B.length - badD.length) + " مورد در حالت داینامیک (تورم " + fa(i0) + "٪، ریسک " + fa(r0) + "٪) به هدف رسیده‌اند.");
    if (badD.length) o.push("نیازمند توجه: " + badD.slice(0, 5).map(x => x[0] + " " + fa(x[1]) + x[2]).join("؛ ") + ".");
  }
  return o.join("\n");
}

function mTop(c, n) {
  const ro = RU(), ks = c.R.map(ym);
  const L = DET.A.filter(a => !DET.A.some(b => b.c != a.c && b.c.startsWith(a.c + ".")) && rf(a.c) != "sales").map(a => [a.c + " — " + a.n, sum(ks, k => ro[a.c]?.[k] || 0) * c.K]).sort((a, b) => b[1] - a[1]).slice(0, n || 8);
  return L.length ? '<div class="tw"><table><tr><th style="text-align:start">حساب</th><th>مبلغ</th><th>٪ فروش</th></tr>' + L.map(x => '<tr><td style="text-align:start">' + esc(x[0]) + '</td><td>' + fa(x[1]) + '</td><td>' + pc(x[1] / c.s * 100) + '</td></tr>').join("") + '</table></div>' : '<div class="tip">کدینگی تعریف نشده است.</div>';
}

function mChart(id, b, c) {
  const m = b.c.m && b.c.m.length ? b.c.m : ["s"], R = c.R, AL = rows().slice(-12), h = c.h, fb = b.c.p == "both", lb = R.map(lbl), sets = [];
  m.forEach(k => {
    const nm = MK.find(x => x[0] == k)[1], a = R.map(r => mv(r, k));
    sets.push({ l: nm, d: a.concat(fb ? Array(h).fill(null) : []) });
    if (fb) sets.push({ l: nm + " (پیش‌بینی)", d: Array(Math.max(0, a.length - 1)).fill(null).concat([a[a.length - 1]], lrf(AL.map(r => mv(r, k)), h, isP(k))), dash: 1 });
  });
  ch(id, cfgT(b.c.t || "line", fb ? lb.concat(c.X.L) : lb, sets));
}
function mBlk(b, i, lv, c, ed) {
  const cf = b.c, id = "mbc_" + lv + "_" + i;
  const o2 = (f, ops) => '<select class="mb_c" data-i="' + i + '" data-f="' + f + '">' + ops.map(([v, l]) => '<option value="' + v + '"' + (cf[f] == v ? " selected" : "") + '>' + l + '</option>').join("") + '</select>';
  const mk = '<span>شاخص‌ها:</span>' + MK.map(([k, l]) => '<label><input type="checkbox" class="mb_m" data-i="' + i + '" data-v="' + k + '"' + ((cf.m || []).includes(k) ? " checked" : "") + '> ' + l + '</label>').join(" ");
  let body = "", cfg = "";

  if (b.ty == "txt") {
    const v = b.t != null ? b.t : mTx(b.k, c);
    body = '<textarea class="mb_tx" data-i="' + i + '" rows="' + Math.max(4, Math.ceil(v.length / 80) + v.split("\n").length) + '" style="width:100%">' + esc(v) + '</textarea>';
    cfg = '<select class="mb_k" data-i="' + i + '">' + [["data", "متن خودکار: کیفیت داده"], ["perf", "متن خودکار: عملکرد"], ["fc", "متن خودکار: پیش‌بینی"], ["ratio", "متن خودکار: نسبت‌ها"], ["", "متن آزاد"]].map(([v2, l]) => '<option value="' + v2 + '"' + (b.k == v2 ? " selected" : "") + '>' + l + '</option>').join("") + '</select><button class="btn mb_rs" data-i="' + i + '">↩ بازتولید متن خودکار</button>';
  } else if (b.ty == "kpi") {
    body = '<div class="grid">' + (cf.m || []).map(k => { const l = MK.find(x => x[0] == k)[1]; return isP(k) ? kpi(l, k == "gm" ? c.gm : c.nm, "", "", "٪") : kpi(l, c.t[k] || 0, ul()); }).join("") + '</div>';
    cfg = mk;
  } else if (b.ty == "st") {
    const sk = STN[cf.s] ? cf.s : Object.keys(STN)[0], e = evalSt(sk, false, "c"), e0 = isBal(sk) ? evalSt(sk, false, "o") : null, rt = cf.r == "r", f = (v, bs) => rt ? (bs ? pc(v / bs * 100) : "—") : fa(v);
    body = '<div class="tw"><table><tr><th style="text-align:start">' + STN[sk] + '</th>' + (e0 ? "<th>افتتاحیه</th>" : "") + '<th>' + (e0 ? "اختتامیه" : "مقدار") + '</th></tr>' + e.rows.map((r, j) => '<tr' + (r.tp ? ' style="font-weight:700"' : '') + '><td style="text-align:start">' + esc(r.t) + '</td>' + (e0 ? '<td>' + f(e0.rows[j].v, e0.base) + '</td>' : '') + '<td class="' + (r.v < 0 ? "neg" : "") + '">' + f(r.v, e.base) + '</td></tr>').join("") + '</table></div>';
    cfg = o2("s", Object.entries(STN)) + o2("r", [["m", "پولی"], ["r", "نسبتی"]]);
  } else if (b.ty == "rat") {
    const L = c.A.map((x, j) => [x, c.B[j]]).filter(([x, y]) => cf.f != "bad" || !c.ok(x) || !c.ok(y));
    body = L.length ? '<div class="tw"><table><tr><th style="text-align:start">نسبت</th><th>پایه</th><th>داینامیک</th><th>هدف</th><th>وضعیت</th></tr>' + L.map(([x, y]) => '<tr><td style="text-align:start">' + esc(x[0]) + '</td><td>' + (isFinite(x[1]) ? fa(x[1]) + x[2] : "∞") + '</td><td>' + (isFinite(y[1]) ? fa(y[1]) + y[2] : "∞") + '</td><td>' + fa(x[3]) + x[2] + '</td><td>' + (c.ok(x) ? "✅" : "⚠️") + ' / ' + (c.ok(y) ? "✅" : "⚠️") + '</td></tr>').join("") + '</table></div>' : '<div class="tip">همه نسبت‌ها در محدوده هدف است ✅</div>';
    cfg = o2("f", [["all", "همه نسبت‌ها"], ["bad", "فقط نیازمند توجه"]]);
  } else if (b.ty == "chart") {
    body = '<div class="cv"><canvas id="' + id + '"></canvas></div>';
    cfg = mk + o2("t", [["line", "خطی"], ["bar", "ستونی"], ["area", "ناحیه‌ای"], ["step", "پلکانی"]]) + o2("p", [["act", "فقط واقعی"], ["both", "واقعی + پیش‌بینی"]]);
  } else if (b.ty == "acc") {
    body = mTop(c, cf.n || 8);
    cfg = o2("n", [[5, "۵ مورد"], [8, "۸ مورد"], [12, "۱۲ مورد"]]);
  } else if (b.ty == "strat") {
    const r = mStr(c);
    body = '<div class="tip">پروفایل چک‌لیست: <b>' + esc(r.p.n) + '</b> — امتیاز ' + fa(r.sc) + ' از ۱۰۰ (' + (r.au ? "محاسبه خودکار از داده‌ها" : fa(r.an) + " پاسخ ثبت‌شده") + ') — ردیف ' + fa(r.bi * 10 + 1) + ' تا ' + fa(r.bi * 10 + 10) + ': ' + SB[r.bi][0] + ' <button class="btn ed go12">🧪 ویرایش چک‌لیست</button></div>' +
      r.L.map((x, j) => '<div class="tip"><b>' + fa(j + 1) + '. ' + esc(x.t) + '</b>' + (x.bd != r.bi ? ' <small>(از ردیف ' + SB[x.bd][0] + ')</small>' : '') + '<br>' + esc(x.w || "متناسب با سطح «" + SB[x.bd][0] + "»") + '<ul>' + x.a.map(a => '<li>' + esc(a) + '</li>').join("") + '</ul></div>').join("");
  }

  let hdr = ed
    ? '<div class="bar ed"><input class="mb_t" data-i="' + i + '" value="' + esc(b.ti) + '" style="min-width:55%"><button class="btn mb_u" data-i="' + i + '">↑</button><button class="btn mb_d" data-i="' + i + '">↓</button><button class="btn mb_x" data-i="' + i + '">🗑</button></div>'
    : '<h3>' + esc(b.ti) + '</h3>';

  return '<div class="card">' + hdr + (ed && cfg ? '<div class="bar ed">' + cfg + '</div>' : '') + body + '</div>';
}

function mSnap() {
  const c = $("mrb").cloneNode(true);
  c.querySelectorAll("canvas").forEach(cv => {
    const o = document.getElementById(cv.id), t = document.createElement("canvas");
    t.width = o.width; t.height = o.height;
    const g = t.getContext("2d");
    g.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--card").trim() || "#fff";
    g.fillRect(0, 0, t.width, t.height);
    g.drawImage(o, 0, 0);
    const im = document.createElement("img");
    im.src = t.toDataURL("image/png");
    im.style.maxWidth = "100%";
    cv.replaceWith(im);
  });
  c.querySelectorAll("textarea").forEach(t => {
    const d = document.createElement("div");
    d.style.whiteSpace = "pre-wrap";
    d.textContent = t.value;
    t.replaceWith(d);
  });
  c.querySelectorAll(".ed,select,input,button").forEach(x => x.remove());
  return c.innerHTML;
}
function mgmt() {
  const el = $("s9"), c = mctx(), lv = window.MV || "con";
  if (!c) { el.innerHTML = '<div class="tip">داده‌ای برای بازه انتخابی نیست.</div>'; return; }

  const head = '<div class="bar">' + Object.keys(MKL).map(k => '<button class="btn ' + (k == lv ? "p" : "") + '" data-mv="' + k + '">' + { acc: "🧮", cfo: "💼", con: "🧠", apr: "✅" }[k] + ' ' + MKL[k] + '</button>').join("") + '</div>';
  const bh = () => on("[data-mv]", b => b.onclick = () => { window.MV = b.dataset.mv; mgmt(); });

  if (lv == "apr") { el.innerHTML = head + aprH(); bh(); aprB(); return; }

  const g = mrl(lv), ed = !!window.ME, lv0 = MR.vs[MR.vs.length - 1];
  let html = head + '<div class="card"><h3>📝 گزارش مدیریتی — ' + MKL[lv] + '</h3><small>' + esc(CFG.name || "کسب‌وکار") + ' · دوره ' + lbl(c.R[0]) + ' تا ' + lbl(c.R[c.n - 1]) + ' · ' + nowS() + ' · واحد: ' + ul() + '</small>';
  html += '<div class="bar"><label>تنظیم‌کننده:</label><input id="mr_a" value="' + esc(g.author) + '" placeholder="نام و سمت"><label><input type="checkbox" id="mr_e"' + (ed ? " checked" : "") + '> ✏️ حالت شخصی‌سازی</label>' + (lv == "con" ? '<button class="btn p" id="mr_v">📌 ثبت نسخه نهایی برای تأیید</button>' : '') + '</div>';
  if (lv == "con") {
    html += '<div class="bar"><label>درخواست صاحب کسب‌وکار:</label><input id="mr_q" value="' + esc(MR.req) + '" style="min-width:55%"><select id="mr_h"><option>3</option><option>6</option><option>12</option></select><span>ماه</span></div>';
    if (lv0) html += '<div class="tip">آخرین نسخه ثبت‌شده (' + lv0.at + '): ' + VS[lv0.st] + (lv0.by ? " — " + esc(lv0.by) : "") + '</div>';
  }
  html += '</div><div id="mrb">' + g.b.map((b, i) => mBlk(b, i, lv, c, ed)).join("") + '</div>';
  if (ed) {
    html += '<div class="bar ed"><select id="mr_ty">' + [["txt", "متن تحلیلی"], ["kpi", "کارت شاخص‌ها"], ["st", "صورت مالی"], ["rat", "جدول نسبت‌ها"], ["chart", "نمودار"], ["acc", "اقلام برتر کدینگ"], ["strat", "۳ استراتژی"]].map(([v, l]) => '<option value="' + v + '">' + l + '</option>').join("") + '</select><button class="btn p" id="mr_add">➕ افزودن بخش</button><button class="btn" id="mr_rst">↩ بازگشت به چیدمان پیش‌فرض</button></div>';
  }

  el.innerHTML = html;
  bh();
  g.b.forEach((b, i) => { if (b.ty == "chart") mChart("mbc_" + lv + "_" + i, b, c); });

  const sv = m => flush(m), rd = m => { flush(m); mgmt(); }, B_ = e => g.b[+e.dataset.i];
  $("mr_a").onchange = e => { g.author = e.target.value; sv("نام تنظیم‌کننده گزارش"); };
  $("mr_e").onchange = e => { window.ME = e.target.checked; mgmt(); };
  if ($("mr_q")) {
    $("mr_q").onchange = e => { MR.req = e.target.value; rd("ثبت درخواست صاحب کسب‌وکار"); };
    $("mr_h").value = c.h;
    $("mr_h").onchange = e => { window.H = +e.target.value; MR.hz = +e.target.value; flush("تغییر افق گزارش"); all(); };
  }
  if ($("mr_v")) $("mr_v").onclick = () => {
    if (!confirm("نسخه فعلی گزارش مشاور مالی برای تأیید ثبت شود؟")) return;
    MR.vs.push({ id: Date.now().toString(36), at: nowS(), author: g.author, pr: lbl(c.R[0]) + " تا " + lbl(c.R[c.n - 1]), html: mSnap(), st: "p", by: "", role: "", note: "", sig: null, dat: "" });
    flush("ثبت نسخه نهایی گزارش مشاور مالی");
    window.MV = "apr";
    mgmt();
    toast("✅ نسخه ثبت شد");
  };

  on(".mb_t", e => e.onchange = () => { B_(e).ti = e.value; sv("تغییر عنوان بخش گزارش"); });
  on(".mb_tx", e => e.onchange = () => { B_(e).t = e.value; sv("ویرایش متن گزارش"); });
  on(".mb_rs", e => e.onclick = () => { B_(e).t = null; rd("بازتولید متن خودکار"); });
  on(".mb_k", e => e.onchange = () => { B_(e).k = e.value; B_(e).t = e.value ? null : ""; rd("تغییر نوع متن"); });
  on(".mb_c", e => e.onchange = () => { B_(e).c[e.dataset.f] = isNaN(+e.value) || e.value === "" ? e.value : +e.value; rd("تنظیم بخش گزارش"); });
  on(".mb_m", e => e.onchange = () => { const b = B_(e), m = b.c.m || (b.c.m = []), v = e.dataset.v, j = m.indexOf(v); if (j < 0) m.push(v); else m.splice(j, 1); rd("تنظیم شاخص‌های بخش"); });
  on(".mb_u", e => e.onclick = () => { const i = +e.dataset.i; if (i > 0) { [g.b[i - 1], g.b[i]] = [g.b[i], g.b[i - 1]]; rd("جابجایی بخش"); } });
  on(".mb_d", e => e.onclick = () => { const i = +e.dataset.i; if (i < g.b.length - 1) { [g.b[i + 1], g.b[i]] = [g.b[i], g.b[i + 1]]; rd("جابجایی بخش"); } });
  on(".mb_x", e => e.onclick = () => { g.b.splice(+e.dataset.i, 1); rd("حذف بخش گزارش"); });
  on(".go12", e => e.onclick = () => go(12));

  if ($("mr_add")) {
    $("mr_add").onclick = () => {
      const t = $("mr_ty").value;
      const D2 = { txt: mB("txt", "متن جدید", {}, ""), kpi: mB("kpi", "شاخص‌ها", { m: ["s", "np"] }), st: mB("st", "صورت مالی", { s: "pl", r: "m" }), rat: mB("rat", "نسبت‌های مالی", { f: "all" }), chart: mB("chart", "نمودار", { m: ["s"], t: "line", p: "act" }), acc: mB("acc", "اقلام برتر کدینگ", { n: 8 }), strat: mB("strat", "۳ استراتژی مؤثر", {}) };
      if (t == "txt") D2.txt.t = "";
      g.b.push(D2[t]);
      rd("افزودن بخش به گزارش");
    };
    $("mr_rst").onclick = () => { if (confirm("چیدمان به پیش‌فرض برگردد؟")) { g.b = mBK(lv); rd("بازگشت چیدمان پیش‌فرض"); } };
  }
}

function aprH() {
  const L = MR.vs.slice().reverse();
  let html = '<div class="tip">گزارش‌های نهایی مشاور مالی اینجا برای تصمیم هیئت مدیره یا صاحب کسب‌وکار می‌آید و با امضای دیجیتال تأیید یا رد می‌شود.</div>';
  html += L.map(v => '<div class="card"><h3>گزارش مشاور مالی — ' + esc(v.pr) + ' <small>(ثبت: ' + v.at + (v.author ? " · " + esc(v.author) : "") + ')</small></h3>' +
    '<div class="tip">' + VS[v.st] + (v.st != "p" ? " — " + esc(v.by) + " (" + esc(v.role) + ") · " + v.dat + (v.note ? "<br>" + esc(v.note) : "") : "") + '</div>' +
    '<details><summary>📄 مشاهده گزارش ثبت‌شده</summary>' + v.html + '</details>' +
    (v.st == "p"
      ? '<div class="fl" style="margin-top:8px"><div><label>تصمیم</label><select class="ap_d" data-id="' + v.id + '"><option value="a">✅ تأیید</option><option value="m">✏️ نیازمند اصلاح</option><option value="r">⛔ رد</option></select></div><div><label>نام تأییدکننده</label><input class="ap_n" data-id="' + v.id + '"></div><div><label>سمت</label><select class="ap_r" data-id="' + v.id + '"><option>هیئت مدیره</option><option>صاحب کسب‌وکار</option></select></div></div><label>توضیح</label><textarea class="ap_c" data-id="' + v.id + '" rows="2" style="width:100%"></textarea><canvas id="sg_' + v.id + '" style="width:100%;max-width:340px;height:130px;border:1px dashed var(--mut);border-radius:8px;background:#fff;touch-action:none;display:block;margin:8px 0"></canvas><div class="bar"><button class="btn p ap_s" data-id="' + v.id + '">ثبت تصمیم و امضا</button><button class="btn ap_k" data-id="' + v.id + '">پاک کردن امضا</button><button class="btn ap_x" data-id="' + v.id + '">🗑 حذف نسخه</button></div>'
      : (v.sig ? '<img src="' + v.sig + '" style="max-width:300px;background:#fff;border:1px solid var(--bd);border-radius:8px">' : '') + '<div class="bar"><button class="btn ap_o" data-id="' + v.id + '">↩ بازگشایی تصمیم</button></div>') +
    '</div>').join("") || '<div class="tip">هنوز نسخه‌ای ثبت نشده است.</div>';
  return html;
}

function spad(cv) {
  const c = cv.getContext("2d");
  cv.width = cv.clientWidth || 300;
  cv.height = 130;
  c.fillStyle = "#fff";
  c.fillRect(0, 0, cv.width, 130);
  c.lineWidth = 2;
  c.lineCap = "round";
  c.strokeStyle = "#000";
  let dr = false, any = false;
  const pt = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  cv.onpointerdown = e => { dr = any = true; c.beginPath(); c.moveTo(...pt(e)); cv.setPointerCapture(e.pointerId); };
  cv.onpointermove = e => { if (dr) { c.lineTo(...pt(e)); c.stroke(); } };
  cv.onpointerup = () => dr = false;
  return { clear() { c.fillRect(0, 0, cv.width, 130); any = false; }, any: () => any, url: () => cv.toDataURL("image/png") };
}

function aprB() {
  const pd = {}, V = id => MR.vs.find(v => v.id == id), q = (cl, id) => document.querySelector("." + cl + '[data-id="' + id + '"]');
  MR.vs.forEach(v => { if (v.st == "p" && $("sg_" + v.id)) pd[v.id] = spad($("sg_" + v.id)); });
  on(".ap_k", b => b.onclick = () => pd[b.dataset.id].clear());
  on(".ap_x", b => b.onclick = () => { if (!confirm("این نسخه حذف شود؟")) return; MR.vs = MR.vs.filter(v => v.id != b.dataset.id); flush("حذف نسخه گزارش مشاور"); mgmt(); });
  on(".ap_o", b => b.onclick = () => { const v = V(b.dataset.id); v.st = "p"; v.sig = null; v.by = ""; flush("بازگشایی تصمیم گزارش مشاور"); mgmt(); });
  on(".ap_s", b => b.onclick = () => {
    const id = b.dataset.id, v = V(id), n = q("ap_n", id).value.trim();
    if (!n || !pd[id].any()) return toast("⚠️ نام و امضا را کامل کنید");
    v.st = q("ap_d", id).value; v.by = n; v.role = q("ap_r", id).value; v.note = q("ap_c", id).value; v.sig = pd[id].url(); v.dat = nowS();
    flush("تصمیم " + VS[v.st] + " برای گزارش مشاور — " + n);
    mgmt();
    toast("✅ تصمیم ثبت شد");
  });
}
/* ===== V08: تعریف صورت‌های مالی و قالب‌ها ===== */
if (!SXinit) SXa(null);

function stEd() {
  stEd0();
  stMg();
  tpMg();
}

const BASES = [["s", "فروش"], ["ta", "جمع دارایی‌ها"], ["eqc", "مانده حقوق صاحبان سهام"], ["gp", "سود ناخالص"], ["np", "سود خالص"]];
const nid = () => "u" + Date.now().toString(36) + Math.random().toString(36).slice(2, 4);

function stMg() {
  const el = $("s6"), se = curSe(), m = STM[se] || { k: "flow", b: "s" };

  let html = '<div class="card"><h3>🧾 تعریف و ویرایش خود صورت‌های مالی</h3>';
  html += '<div class="tip">صورتی که در «اقلام صورت‌های مالی» بالا انتخاب کرده‌اید (' + esc(STN[se]) + ') را اینجا تغییر نام، نوع، مبنا، ترتیب، کپی یا حذف کنید یا صورت جدید بسازید. «جریانی» اقلام را برای بازه انتخابی جمع می‌زند؛ «ترازی» مانده افتتاحیه و اختتامیه نشان می‌دهد.</div>';
  html += '<div class="bar"><label>نام:</label><input id="sm_n" value="' + esc(STN[se]) + '" style="min-width:40%">';
  html += '<label>نوع:</label><select id="sm_k"><option value="flow"' + (m.k != "bal" ? " selected" : "") + '>جریانی (دوره‌ای)</option><option value="bal"' + (m.k == "bal" ? " selected" : "") + '>ترازی (افتتاحیه/اختتامیه)</option></select>';
  html += '<label>مبنای نسبت:</label><select id="sm_b">' + BASES.map(([v, l]) => '<option value="' + v + '"' + ((m.b || "s") == v ? " selected" : "") + '>' + l + '</option>').join("") + '</select></div>';
  html += '<div class="bar"><button class="btn p" id="sm_s">💾 اعمال</button><button class="btn" id="sm_c">⧉ کپی</button><button class="btn" id="sm_u">↑ بالا</button><button class="btn" id="sm_d">↓ پایین</button><button class="btn" id="sm_x">🗑 حذف صورت</button></div>';
  html += '<div class="bar"><b>➕ صورت جدید:</b><input id="sn_n" placeholder="نام صورت"><select id="sn_k"><option value="flow">جریانی</option><option value="bal">ترازی</option></select><button class="btn p" id="sn_a">ایجاد</button></div></div>';

  el.insertAdjacentHTML("beforeend", html);

  const ds = m2 => { flush(m2); all(); };

  $("sm_s").onclick = () => {
    STN[se] = $("sm_n").value.trim() || STN[se];
    STM[se] = { k: $("sm_k").value, b: $("sm_b").value };
    ds("ویرایش صورت مالی «" + STN[se] + "»");
  };

  $("sm_c").onclick = () => {
    const id = nid();
    STN[id] = STN[se] + " (کپی)";
    STM[id] = { ...m };
    ST[id] = JSON.parse(JSON.stringify(ST[se] || []));
    window.SE = id;
    ds("کپی صورت مالی");
  };

  const mvv = d => {
    const ks = Object.keys(STN), i = ks.indexOf(se), j = i + d;
    if (j < 0 || j >= ks.length) return;
    [ks[i], ks[j]] = [ks[j], ks[i]];
    const n = { ...STN };
    ks.forEach(k => delete STN[k]);
    ks.forEach(k => STN[k] = n[k]);
    ds("جابجایی صورت مالی");
  };

  $("sm_u").onclick = () => mvv(-1);
  $("sm_d").onclick = () => mvv(1);

  $("sm_x").onclick = () => {
    if (Object.keys(STN).length < 2) return toast("⚠️ حداقل یک صورت لازم است");
    if (!confirm("صورت «" + STN[se] + "» حذف شود؟")) return;
    delete STN[se];
    delete STM[se];
    delete ST[se];
    window.SE = window.SS = undefined;
    ds("حذف صورت مالی");
  };

  $("sn_a").onclick = () => {
    const n = $("sn_n").value.trim();
    if (!n) return toast("⚠️ نام صورت را وارد کنید");
    const id = nid(), k = $("sn_k").value;
    STN[id] = n;
    STM[id] = { k, b: k == "bal" ? "ta" : "s" };
    ST[id] = [LN("ردیف اول", "")];
    window.SE = window.SS = id;
    ds("ایجاد صورت مالی «" + n + "»");
  };
}
function tpMg() {
  const el = $("s6");
  let html = '<div class="card"><h3>📦 قالب‌های صورت‌های مالی (ذخیره روی حافظه گوشی)</h3>';
  html += '<div class="tip">برای اینکه فایل برنامه سنگین نشود، قالب‌ها را به‌صورت فایل JSON ذخیره کنید و هر وقت لازم شد فراخوانی کنید؛ فقط مجموعه فعال داخل برنامه می‌ماند.</div>';
  html += '<div class="bar"><input id="tp_n" placeholder="نام قالب" value="' + esc(window.TPN || "") + '"><button class="btn p" id="tp_s">💾 ذخیره مجموعه فعلی به‌عنوان قالب (JSON)</button></div>';
  html += '<div class="bar"><label class="btn">⬆ فراخوانی قالب (جایگزین صورت‌های فعلی)<input type="file" id="tp_r" accept=".json" hidden></label><label class="btn">⬆ فراخوانی قالب (افزودن به صورت‌های فعلی)<input type="file" id="tp_a" accept=".json" hidden></label></div>';
  html += '<div class="bar"><b>قالب‌های آماده:</b><button class="btn tp_p" data-k="all">کامل (۶ صورت)</button><button class="btn tp_p" data-k="simple">ساده (سود و زیان + جریان نقد)</button><button class="btn tp_p" data-k="mfg">تولیدی (بهای تمام‌شده، سود و زیان، جریان نقد، ترازنامه)</button></div></div>';

  el.insertAdjacentHTML("beforeend", html);

  $("tp_n").onchange = e => { window.TPN = e.target.value; };

  $("tp_s").onclick = async () => {
    const nm = ($("tp_n").value.trim() || "قالب");
    const o = { kind: "bfa-st-template", v: 1, name: nm, at: nowS(), n: { ...STN }, m: { ...STM }, st: stSn() };
    const js = JSON.stringify(o, null, 1);
    const fn = "bfa-template-" + (nm.replace(/[^A-Za-z0-9]+/g, "_").replace(/^_|_$/g, "") || "tpl") + "-" + Date.now().toString(36) + ".json";
    lg("ذخیره قالب صورت‌های مالی «" + nm + "»");
    if (DH) {
      try { await wf(fn, js); return toast("✅ در پوشه ذخیره شد: " + fn); } catch (e) {}
    }
    save(fn, new Blob([js], { type: "application/json" }));
  };

  const ld = async (f, add) => {
    if (!f) return;
    try {
      const o = JSON.parse(await f.text());
      if (o.kind != "bfa-st-template" || !o.n || !o.st) throw 0;
      if (!add) {
        if (!confirm("صورت‌های مالی فعلی با قالب «" + o.name + "» جایگزین شود؟")) return;
        SXa({ n: o.n, m: o.m || {} });
        ST = {};
        Object.keys(STN).forEach(k => ST[k] = o.st[k] || []);
      } else {
        Object.keys(o.n).forEach(k => {
          const id = STN[k] ? nid() : k;
          STN[id] = Object.values(STN).includes(o.n[k]) ? o.n[k] + " (قالب)" : o.n[k];
          STM[id] = (o.m && o.m[k]) || { k: "flow", b: "s" };
          ST[id] = o.st[k] || [];
        });
      }
      window.SE = window.SS = undefined;
      flush("فراخوانی قالب صورت‌های مالی «" + o.name + "»");
      all();
      toast("✅ قالب فراخوانی شد");
    } catch (e) {
      toast("⚠️ فایل قالب معتبر نیست");
    }
  };

  $("tp_r").onchange = e => { const f = e.target.files[0]; e.target.value = ""; ld(f, 0); };
  $("tp_a").onchange = e => { const f = e.target.files[0]; e.target.value = ""; ld(f, 1); };

  on(".tp_p", b => b.onclick = () => {
    if (!confirm("صورت‌های مالی فعلی با این قالب آماده جایگزین شود؟")) return;
    const d = sx0(), D0 = stDef();
    const ids = { all: Object.keys(d.n), simple: ["pl", "cf"], mfg: ["cogs", "pl", "cf", "bs"] }[b.dataset.k];
    const pk = o => Object.fromEntries(ids.filter(k => o[k]).map(k => [k, o[k]]));
    SXa({ n: pk(d.n), m: pk(d.m) });
    ST = pk(D0);
    window.SE = window.SS = undefined;
    flush("بارگذاری قالب آماده صورت‌های مالی");
    all();
  });
}
function all() {
  buildCAT();
  const nm = CFG.name || "کسب‌وکار شما";
  $("hn").textContent = nm + " — تحلیل مالی";
  document.title = nm + " — Business Full Analysis";
  $("hi").textContent = [["صنعت", CFG.industry], ["نوع کسب‌وکار", CFG.type], ["صاحب کسب‌وکار", CFG.owner], ["شرکا", CFG.partners.join("، ")]].filter(x => x[1]).map(x => x[0] + ": " + x[1]).join("  ·  ");
  fp();
  $("ul").textContent = "همه مبالغ به «" + ul() + "»";

  if (!D.length) {
    ["s0", "s1", "s2", "s4", "s5", "s7", "s8", "s9"].forEach(i => $(i).innerHTML = '<div class="tip">هنوز داده‌ای ثبت نشده است. از تب مدیریت ← داده‌های ثبت‌شده، ماه جدید را ثبت کنید یا فایل اکسل را آپلود کنید.</div>');
    adm(); dset(); scr(); rg(); prf(); hdrID();
    return;
  }

  rep(); be(); ratios(); fc(); adm(); plans(); bindP(); det(); dset(); chts(); stR(); mgmt(); scr(); rg(); prf(); hdrID(); sepAll();
}

const tabs = [
  "📊 گزارش تحلیلی",
  "🔮 پیش‌بینی مالی آینده",
  "📐 نسبت‌های مالی",
  "⚙️ مدیریت",
  "🎯 اکشن پلن (OKR)",
  "📑 گزارش تحلیلی با جزییات بیشتر",
  "🗂 تنظیمات گزارش با جزییات",
  "📈 نمودارها",
  "🧾 صورت‌های مالی",
  "📝 گزارش مدیریتی",
  "📨 ارسال و دریافت",
  "👥 گزارش عملکرد افراد شرکت و مشتریان",
  "🧪 چک‌لیست استراتژی",
  "🚀 انتشار در GitHub"
];

$("nav").innerHTML = tabs.map((t, i) => '<button data-t="' + i + '">' + t + '</button>').join("") + '<button class="btn" id="bp" style="margin-inline-start:auto">🖨 چاپ / PDF این صفحه</button>';

let cur = 0;
function go(i) {
  cur = i;
  document.querySelectorAll("section").forEach((s, j) => s.classList.toggle("on", i == j));
  document.querySelectorAll("nav button").forEach((b, j) => b.classList.toggle("on", i == j));
  $("flt").style.display = (i == 3 || i == 4 || i == 6 || i == 10 || i == 12 || i == 13) ? "none" : "flex";
  if (i != 3 && i != 13) all();
}

document.querySelectorAll("nav button[data-t]").forEach(b => b.onclick = () => go(+b.dataset.t));
$("fy").onchange = $("fm").onchange = all;

function toast(t) {
  const e = $("toast");
  e.textContent = t;
  e.style.display = "block";
  clearTimeout(window._t);
  window._t = setTimeout(() => e.style.display = "none", 2800);
}
async function save(name, blob) {
  try {
    let d = null;
    try { d = typeof claude !== "undefined" ? await claude.use("downloads") : null; } catch (x) {}
    if (d) {
      await d.save({ filename: name, data: blob });
    } else {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
    toast("✅ فایل آماده شد");
  } catch (e) {
    toast("⚠️ ذخیره فایل انجام نشد");
  }
}

const dlx = () => {
  const wb = XLSX.utils.book_new(), H = ["سال", "ماه", ...FA().map(FNf)];
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([H, ...D.map(r => r.slice(0, 2 + FA().length))]), "داده");
  const R = rows().map(r => [r.y, r.mo, r.s, r.gp, r.np, r.ec, r.fcf, r.wd, ...CFG.partners.map((_, j) => r["w" + j])]);
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([["سال", "ماه", "درآمد", "سود ناخالص", "سود خالص", "سود اقتصادی", "جریان آزاد", "جمع برداشت شرکا", ...CFG.partners], ...R]), "تحلیل");
  save("business-data.xlsx", new Blob([XLSX.write(wb, { type: "array", bookType: "xlsx" })]));
};

$("bp").onclick = () => {
  const t = document.title;
  document.title = tabs[cur].replace(/^\S+\s/, "") + " - " + (CFG.name || "کسب‌وکار");
  try { window.print(); } catch (e) { toast("برای PDF از چاپ مرورگر استفاده کنید"); }
  document.title = t;
};

const upx = async e => {
  const f = e.target.files[0];
  e.target.value = "";
  if (!f) return;
  try {
    const wb = XLSX.read(await f.arrayBuffer());
    const a = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1 }).slice(1).filter(r => r[0] && r[1]).map(r => pad([+r[0], +r[1], ...FA().map((_, i) => +r[i + 2] || 0)]));
    if (!a.length) throw 0;
    a.forEach(r => {
      D = D.filter(x => !(x[0] == r[0] && x[1] == r[1]));
      D.push(r);
    });
    fil();
    all();
    toast("✅ " + a.length + " ماه وارد شد");
    flush("آپلود اکسل: " + a.length + " ماه — " + f.name);
  } catch (x) {
    toast("⚠️ فرمت فایل درست نیست؛ ابتدا اکسل را دانلود و همان ستون‌ها را رعایت کنید");
  }
};

$("pf").onclick = pick;
$("fc").onchange = e => {
  S.cur = e.target.value;
  flush("تغییر ارز گزارش به «" + cu().n + "»");
  all();
};

$("sf").onclick = async () => {
  lg("ذخیره دستی فایل داده");
  if (!DH && window.showDirectoryPicker) {
    await pick();
    if (!DH) return;
  }
  if (DH) {
    await flush();
    if (!dirty) toast("✅ روی فایل‌های پوشه «" + DH.name + "» ذخیره شد");
    return;
  }
  save(FN0(), new Blob([snap()], { type: "application/json" }));
  save("business-log.txt", new Blob([LOG], { type: "text/plain" }));
  dirty = false;
  stat();
};

$("lf").onchange = async e => {
  const f = e.target.files[0];
  e.target.value = "";
  if (!f) return;
  try {
    const x = await f.text();
    if (/\.txt$/i.test(f.name)) {
      LOG = x;
      return toast("✅ لاگ بارگذاری شد");
    }
    const J = JSON.parse(x);
    if (J.ID && !RID) return toast("⚠️ این فایل پشتیبان یک گیرنده است؛ از تب «ارسال و دریافت» وارد کنید");
    apply(J);
    lg("بارگذاری فایل داده «" + f.name + "»");
    fil();
    all();
    flush();
    toast("✅ داده‌ها بارگذاری شد");
  } catch (z) {
    toast("⚠️ فایل نامعتبر است");
  }
};

fp();
$("fp").onchange = e => {
  AP = +e.target.value;
  S = P[AP].s;
  BI = BR = null;
  sp();
  all();
  toast("اعمال شد: " + P[AP].name);
  flush("تغییر مجموعه فعال به «" + P[AP].name + "»");
};

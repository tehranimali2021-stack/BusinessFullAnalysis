/* حالت اجرا: public (فایل اصلی) یا admin (صفحه ادمین) + بارگذاری data.json + پیش‌نمایش */
const MODE=window.APP_MODE||"public",ADM=MODE=="admin",PRV=new URLSearchParams(location.search).get("preview");
const _all0=all;all=function(){_all0.apply(this,arguments);modeUI()};
function modeUI(){document.body.classList.toggle("pub",!ADM);document.querySelectorAll("#nav [data-t]").forEach(b=>{const i=+b.dataset.t;if(!ADM&&(i==10||i==11||i==13))b.style.display="none"});if(ADM){const h=$("hn");if(h&&!/ادمین/.test(h.textContent))h.textContent+=" — پنل ادمین"}}
if(PRV)document.body.insertAdjacentHTML("afterbegin",'<div class="pvb">👁 پیش‌نمایش زنده — این تغییرات هنوز منتشر نشده است</div>');
function applyRemote(o){window.__loaded=1;apply(o);try{fil()}catch(e){}all()}
if(!RID)fetch("data/data.json?"+Date.now(),{cache:"no-store"}).then(r=>r.ok?r.json():null).then(o=>{if(o&&o.D&&!window.__loaded)applyRemote(o)}).catch(()=>{});
window.addEventListener("message",e=>{const m=e.data;if(m&&m.t=="bfa-prev"&&m.snap)applyRemote(m.snap)});
modeUI();

const KEY="my-next-steps-v1",$=document.getElementById("app");
let S={ck:{},f:{},notes:[]},canSave=true;
try{S=Object.assign(S,JSON.parse(localStorage.getItem(KEY)||"{}"))}catch(e){canSave=false}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));canSave=true}catch(e){if(canSave)alert("This phone isn't saving your changes. Make sure you aren't in private browsing.");canSave=false}}
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const items=s=>s.b.filter(b=>!b.monthly).flatMap(b=>b.c||[]);
const count=s=>items(s).filter(i=>S.ck[i[0]]).length;
const field=(k,l,type="text",x="")=>`<label class="f">${esc(l)}<input type="${type}" data-f="${k}" value="${esc(S.f[k])}" autocomplete="off" ${x}></label>`;
const area=(k,l)=>`<label class="f">${esc(l)}<textarea data-f="${k}">${esc(S.f[k])}</textarea></label>`;
const check=i=>`<label class="ck"><input type="checkbox" data-c="${i[0]}" ${S.ck[i[0]]?"checked":""}><span>${i[1]}</span></label>`;
const bar=(a,b)=>`<div class="bar" role="img" aria-label="${a} of ${b} done"><i style="width:${b?a/b*100:0}%"></i></div>`;
function home(){const all=STEPS.reduce((n,s)=>n+items(s).length,0),d=STEPS.reduce((n,s)=>n+count(s),0),nx=STEPS.findIndex(s=>count(s)<items(s).length);
return `<h1>My Next Steps</h1><p>One small job a day. Some days, none is fine.</p><p class="n">${d} of ${all} done</p>${bar(d,all)}
${nx>=0?`<a class="btn" href="#step${nx+1}">${d?"Continue with":"Start with"} Step ${nx+1}</a>`:`<p class="total">You've done every step.</p>`}
<ul class="steps">${STEPS.map((s,i)=>{const c=count(s),t=items(s).length;return `<li><a href="#step${i+1}"><b>${i+1}</b><span>${s.t}<small>${c===t?"Done":c+" of "+t+" done"} · ${s.who}</small></span></a></li>`}).join("")}</ul>
<div class="box"><p><b>Three rules that keep you safe</b></p><ol><li><b>Don't sign anything</b> until your helper or lawyer has read it.</li><li><b>Don't move, spend or give away</b> the insurance money until the lawyer says it's okay.</li><li><b>Don't let anyone rush you.</b> You can always say, "I need to talk to my family first."</li></ol></div>
<h3>The plan</h3><p>You have run your home from end to end for years. You already have the skills for much of this.</p><ul class="plain"><li>You <b>keep your house</b>.</li><li>You move to the <b>family farm</b>.</li><li>The house is <b>rented out</b> for steady income.</li><li>The <b>life insurance money</b> is kept safe, with some set aside for a roof.</li><li>Your <b>benefits and health care are protected</b> first.</li></ul>
<div class="box"><p><b>If it ever feels like too much,</b> stop and call your helper or your care team. You can also call or text 988 at any hour, for free.</p><a class="btn" href="tel:988">Call 988</a><a class="btn alt" href="sms:988">Text 988</a><p>In an emergency, call <a href="tel:911">911</a>.</p></div>
<button class="btn alt" data-a="share">Share my progress</button><p class="sm">This shares only how many boxes are checked. It never includes your notes, money or contacts.</p>
<p class="sm">What you check and type is saved only on this phone. Deleting the app may erase it. This is a planning guide, not legal, tax, medical or investment advice. Confirm rules and phone numbers when you call.</p>`}
function step(n){const s=STEPS[n-1];return `<a class="back" href="#home">‹ All steps</a><p class="n">STEP ${n}</p><h2>${s.t}</h2><p id="cnt" class="sm"></p><p>${s.nowhy?"":"<b>Why:</b> "}${s.why}</p>
${s.b.map(b=>(b.h?`<h3>${b.h}</h3>`:"")+(b.p?`<p>${b.p}</p>`:"")+(b.calls||[]).map(c=>`<div class="call">${esc(c[0])}<br><a href="tel:+1${c[1].replace(/\D/g,"")}">Call ${c[1]}</a><br><span class="sm">${c[2]}</span></div>`).join("")+(b.c||[]).map(check).join("")+(b.f||[]).map(f=>area(...f)).join("")+(b.box?`<div class="box"><p>${b.box}</p></div>`:"")+(b.monthly?`<button class="btn alt" data-a="month">Start a new month</button>`:"")).join("")}
<div class="box"><p><b>Done when:</b> ${s.done}</p></div>${n<8?`<a class="btn" href="#step${n+1}">Next: Step ${n+1}</a>`:""}<a class="btn alt" href="#home">All steps</a>`}
const num=k=>parseFloat(String(S.f[k]||"").replace(/[^0-9.-]/g,""))||0;
const usd=n=>(n<0?"-":"")+"$"+Math.abs(n).toLocaleString("en-US",{maximumFractionDigits:2});
function money(){const m=(k,l)=>field(k,l,"text",'inputmode="decimal" placeholder="$"');return `<h2>My money</h2><p>You know these numbers best. Having them in one place helps the lawyer, the advisor and your family.</p><div class="box"><p><b>Don't type</b> account numbers, passwords or Social Security numbers here.</p></div>
<h3>My month after the move</h3>${m("inBen","Social Security and other benefits")}${m("inRent","Rent left over after all house costs")}${m("inOth","Other income")}${m("outLive","My living costs at the farm")}<p class="total" id="tot" aria-live="polite"></p>
<h3>Bills</h3>${BILLS.map((b,i)=>`<fieldset><legend>${b}</legend><div class="two">${m("b"+i+"a","Amount")}${field("b"+i+"d","Due date")}</div>${field("b"+i+"h","How it's paid")}</fieldset>`).join("")}`}
function people(){return `<h2>My people</h2><p>Add a number, then tap Call.</p>${PEOPLE.map((p,i)=>`<fieldset><legend>${p}</legend>${field("p"+i+"n","Name")}${field("p"+i+"t","Phone","tel")}<a class="btn alt" id="call${i}" hidden>Call</a></fieldset>`).join("")}`}
function notes(){return `<h2>Call notes</h2><p>Write down who you talked to, what they said, and what's next. <b>Don't type</b> account or Social Security numbers.</p><button class="btn" data-a="add">Add a note</button>${S.notes.map(n=>`<fieldset><legend>Call</legend><label class="f">Date<input type="date" data-n="${n.id}" data-k="d" value="${esc(n.d)}"></label><label class="f">Who I talked to<input type="text" data-n="${n.id}" data-k="w" value="${esc(n.w)}" autocomplete="off"></label><label class="f">What they said, and what's next<textarea data-n="${n.id}" data-k="t">${esc(n.t)}</textarea></label><button class="btn alt" data-a="del" data-id="${n.id}">Delete this note</button></fieldset>`).join("")||"<p>No notes yet.</p>"}`}
function live(){const r=location.hash.slice(1),m=r.match(/^step([1-8])$/);
if(m){const s=STEPS[m[1]-1];document.getElementById("cnt").textContent=`${count(s)} of ${items(s).length} done`}
const t=document.getElementById("tot");if(t){const i=num("inBen")+num("inRent")+num("inOth");t.innerHTML=`Coming in: ${usd(i)}<br>Left over: ${usd(i-num("outLive"))}`}
PEOPLE.forEach((p,i)=>{const a=document.getElementById("call"+i);if(a){const d=String(S.f["p"+i+"t"]||"").replace(/[^\d+]/g,"");a.hidden=d.length<3;a.href="tel:"+d;a.textContent="Call "+(S.f["p"+i+"n"]||p)}})}
function draw(top=true){const r=location.hash.slice(1)||"home",m=r.match(/^step([1-8])$/),v={money,people,notes}[r];
$.innerHTML=m?step(+m[1]):v?v():home();live();
document.querySelectorAll("nav a").forEach(a=>{const h=a.hash.slice(1);(h===r||(h==="home"&&!v))?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")});
if(top){scrollTo(0,0);$.focus({preventScroll:true})}}
$.addEventListener("input",e=>{const d=e.target.dataset;if(d.c)S.ck[d.c]=e.target.checked;else if(d.f)S.f[d.f]=e.target.value;else if(d.n){const n=S.notes.find(x=>x.id===d.n);if(n)n[d.k]=e.target.value}else return;save();live()});
$.addEventListener("click",async e=>{const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a;
if(a==="add"){const t=new Date(),d=new Date(t-t.getTimezoneOffset()*6e4).toISOString().slice(0,10);S.notes.unshift({id:String(Date.now()),d,w:"",t:""});save();draw(false)}
if(a==="del"&&confirm("Delete this note?")){S.notes=S.notes.filter(n=>n.id!==b.dataset.id);save();draw(false)}
if(a==="month"&&confirm("Clear the monthly boxes and start a new month?")){["m1","m2","m3","m4","m5"].forEach(k=>delete S.ck[k]);save();draw(false)}
if(a==="share"){const text="My Next Steps\n"+STEPS.map((s,i)=>`Step ${i+1}: ${s.t} (${count(s)} of ${items(s).length})`).join("\n");
if(navigator.share){try{await navigator.share({text})}catch(x){}}else{try{await navigator.clipboard.writeText(text);b.textContent="Copied. Paste it in a message"}catch(x){alert(text)}}}});
addEventListener("hashchange",()=>draw());draw();
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
if("serviceWorker" in navigator&&location.protocol==="https:")navigator.serviceWorker.register("sw.js");

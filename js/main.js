const CFG={wa:"2340000000000",address:"Owerri, Imo State, Nigeria",phone:"+234 000 000 0000",hours:"Opening hours to be added"};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
$$("[data-c]").forEach(e=>e.textContent=CFG[e.dataset.c]);
$$(".tel").forEach(a=>a.href="tel:"+CFG.phone.replace(/\s/g,""));
$$(".yr").forEach(e=>e.textContent=new Date().getFullYear());
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.15});
$$(".rv").forEach(e=>io.observe(e));
function wa(text,out){const u=`https://wa.me/${CFG.wa}?text=${encodeURIComponent(text)}`;out.innerHTML=`Message ready. <a href="${u}" target="_blank" rel="noopener">Open WhatsApp</a> to send it.`;open(u,"_blank","noopener")}
const rf=$("#rsv");if(rf){rf.elements.d.min=new Date().toISOString().slice(0,10);
rf.onsubmit=e=>{e.preventDefault();const f=new FormData(rf);wa(`Hello De Manager's Court, I would like to reserve a table.\nName: ${f.get("n")}\nDate: ${f.get("d")}\nTime: ${f.get("t")}\nGuests: ${f.get("g")}\nNotes: ${f.get("m")||"None"}`,$("#rs"))}}
const cf=$("#cf");if(cf)cf.onsubmit=e=>{e.preventDefault();const f=new FormData(cf);wa(`Hello De Manager's Court, this is ${f.get("n")}.\n${f.get("m")}`,$("#cs"))};
const home=document.documentElement.classList.contains("home"),t=new Promise(r=>setTimeout(r,home?1800:700)),l=document.readyState==="complete"?Promise.resolve():new Promise(r=>addEventListener("load",r));
Promise.race([Promise.all([t,l]),new Promise(r=>setTimeout(r,4000))]).then(()=>{$("#ld").classList.add("off");document.body.classList.add("ready")});

const sl=$(".slides");if(sl){const S=[...sl.children],n=S.length,ds=$$(".dots button"),hr=$(".hero");let i=0,tm,x0;
const show=k=>{i=(k+n)%n;sl.style.transform=`translateX(-${i*100}%)`;ds.forEach((d,j)=>d.classList.toggle("on",j===i));S.forEach((s,j)=>s.classList.toggle("on",j===i))};
const play=()=>{clearInterval(tm);if(!matchMedia("(prefers-reduced-motion:reduce)").matches)tm=setInterval(()=>show(i+1),6500)};
ds.forEach((d,j)=>d.onclick=()=>{show(j);play()});$("#pv").onclick=()=>{show(i-1);play()};$("#nx").onclick=()=>{show(i+1);play()};
hr.onmouseenter=()=>clearInterval(tm);hr.onmouseleave=play;
hr.ontouchstart=e=>x0=e.touches[0].clientX;hr.ontouchend=e=>{const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50){show(i+(dx<0?1:-1));play()}};show(0);play()}
const qr=$("#qr");if(qr){qr.elements.d.min=new Date().toISOString().slice(0,10);qr.onsubmit=e=>{e.preventDefault();const f=new FormData(qr);wa(`Hello De Manager's Court, I would like to reserve a table for ${f.get("g")} on ${f.get("d")} at ${f.get("t")}.`,$("#qs"))}}

if($(".ig")){const q=$("#q"),cs=$$(".chips button"),its=$$(".mi"),em=$("#em");
const run=()=>{const s=q.value.trim().toLowerCase(),on=cs.filter(b=>b.getAttribute("aria-pressed")==="true").map(b=>b.dataset.t);let n=0;
its.forEach(e=>{const ok=(!s||e.textContent.toLowerCase().includes(s))&&on.every(t=>e.dataset.t.split(" ").includes(t));e.hidden=!ok;if(ok)n++});em.hidden=n>0};
q.oninput=run;cs.forEach(b=>b.onclick=()=>{b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")!=="true");run()})}

const mb=$(".hb");if(mb){const set=o=>{document.body.classList.toggle("nopen",o);mb.setAttribute("aria-expanded",o);mb.setAttribute("aria-label",o?"Close menu":"Open menu");document.body.style.overflow=o?"hidden":""};
mb.onclick=()=>set(!document.body.classList.contains("nopen"));$(".bk").onclick=()=>set(false);$$("#nav a").forEach(a=>a.addEventListener("click",()=>set(false)));
addEventListener("keydown",e=>e.key==="Escape"&&set(false));matchMedia("(min-width:901px)").onchange=e=>e.matches&&set(false)}

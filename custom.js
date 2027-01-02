// Menu order, themes, logo-based app look, and white photo background.
(() => {
/* 1. menu: most used first */
const nav=document.querySelector("nav");
[["add","নতুন ভর্তি"],["pay","টাকা জমা"],["list","শিক্ষার্থী খুঁজুন"],["res","রেজাল্ট দিন"],["idc","আইডি কার্ড"],["serial","শ্রেণির তালিকা"],["arch","পুরোনো ফলাফল"],["more","হিসাব ও সেটিংস"]].forEach(([t,n])=>{const b=nav.querySelector('[data-t="'+t+'"]');if(b){b.textContent=n;nav.append(b)}});
const nb=el("button","🎨 ডিজাইন ও থিম",nav);nb.dataset.t="design";nb.style.gridColumn="1 / -1";nb.onclick=()=>tab("design");
const sec=document.createElement("section");sec.id="design";sec.hidden=true;document.querySelector("main footer").before(sec);

/* 2. themes. Defaults are the original colours */
const DEF=["#0b4d36","#1a7a55","#d8b45a"];
const PRE={"আসল সবুজ":DEF,"নীল":["#123a6b","#2563a8","#d8b45a"],"মেরুন":["#6b1528","#a3324a","#d8b45a"],"বেগুনি":["#3f1f66","#6b3fa0","#d9b86a"],"ফিরোজা":["#075056","#0e7c86","#e0b04a"],"কালচে":["#1f2933","#46586a","#c9a24b"]};
const css=[...document.querySelectorAll("style")];
css.forEach(st=>{st.textContent=st.textContent.replace(/([^{}]+)\{([^{}]*)\}/g,(m,sel,body)=>{const p=/\.(idc|idb|ids|pg|cpg|ph|bh|br|sign)\b/.test(sel)?"d":"t";return sel+"{"+body.replace(/#0b4d36/gi,"var(--"+p+"1,#0b4d36)").replace(/#1a7a55/gi,"var(--"+p+"2,#1a7a55)").replace(/#d8b45a/gi,"var(--"+p+"3,#d8b45a)")+"}"})});
const sheet=el("style","",document.head);
const mix=(h,w,k)=>"#"+[1,3,5].map(i=>Math.round(parseInt(h.substr(i,2),16)*(1-k)+w*k).toString(16).padStart(2,"0")).join("");
let fromLogo=null;
function applyTheme(){const th=d.theme||{},app=th.app||fromLogo,doc=th.doc;let c="";
 if(app){const[a,b,g]=app;c+=`:root{--t1:${a};--t2:${b};--t3:${g}}:root:not([data-theme=dark]){--brand:${a};--gold:${g}}@media(prefers-color-scheme:dark){:root:not([data-theme=light]){--brand:${mix(a,255,.55)}}}:root[data-theme=dark]{--brand:${mix(a,255,.55)}}`}
 if(doc){const[a,b,g]=doc;c+=`.idc,.pg,.cpg,.ids{--d1:${a};--d2:${b};--d3:${g}}.idc b,.idc .idnm,.pg h1,.pg h2,.ph b{color:${a}}`}
 if(th.flat)c+=`.idc>.g1,.idc>.g2,.idc>.g3,.idc>.g4{border-radius:0}.idb>.bh{border-radius:0}`;
 sheet.textContent=c}

/* colours and app icon taken from the institution's own logo */
const logo=d.inst&&d.inst.logo;
const load=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src});
async function useLogo(){if(!logo)return;const im=await load(logo);
 const c=document.createElement("canvas");c.width=c.height=48;const g=c.getContext("2d");g.drawImage(im,0,0,48,48);const p=g.getImageData(0,0,48,48).data,bins={};
 for(let i=0;i<p.length;i+=4){const[r,gr,b,a]=p.slice(i,i+4),mx=Math.max(r,gr,b),mn=Math.min(r,gr,b);if(a<200||mx-mn<40||mx<40)continue;const k=(r>>5)+","+(gr>>5)+","+(b>>5);const x=bins[k]=bins[k]||[0,0,0,0];x[0]++;x[1]+=r;x[2]+=gr;x[3]+=b}
 const best=Object.values(bins).sort((a,b)=>b[0]-a[0])[0];
 if(best){let h="#"+[1,2,3].map(i=>Math.round(best[i]/best[0]).toString(16).padStart(2,"0")).join("");const lum=x=>.3*parseInt(x.substr(1,2),16)+.59*parseInt(x.substr(3,2),16)+.11*parseInt(x.substr(5,2),16);while(lum(h)>75)h=mix(h,0,.1);fromLogo=[h,mix(h,255,.18),"#d8b45a"];applyTheme()}
 const icon=n=>{const k=document.createElement("canvas");k.width=k.height=n;const x=k.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,n,n);const s=n*.8/Math.max(im.width,im.height);x.drawImage(im,(n-im.width*s)/2,(n-im.height*s)/2,im.width*s,im.height*s);return k.toDataURL("image/png")};
 const small=icon(192),big=icon(512),color=(fromLogo||DEF)[0],base=new URL("./",location.href).href;
 const man={id:base,name:d.inst.name,short_name:d.inst.name.slice(0,14),start_url:base,scope:base,display:"standalone",background_color:"#f7f8f3",theme_color:color,icons:[{src:small,sizes:"192x192",type:"image/png"},{src:big,sizes:"512x512",type:"image/png"}]};
 const link=document.querySelector('link[rel=manifest]');if(link)link.href=URL.createObjectURL(new Blob([JSON.stringify(man)],{type:"application/manifest+json"}));
 document.querySelectorAll('link[rel=icon]').forEach(l=>l.href=small);const at=el("link","",document.head);at.rel="apple-touch-icon";at.href=small;
 const m=document.querySelector('meta[name=theme-color]');if(m)m.content=color}

/* design page */
const keep=(k,v)=>{d.theme=Object.assign({},d.theme,{[k]:v});if(!v)delete d.theme[k];try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}applyTheme();draw();idRender();say("ডিজাইন সেভ হয়েছে")};
function group(title,key){el("h2",title,sec);const box=el("div","",sec);box.style.cssText="display:grid;grid-template-columns:1fr 1fr;gap:6px";
 Object.entries(PRE).forEach(([n,c],i)=>{const b=el("button",n,box);b.type="button";b.style.borderLeft="14px solid "+c[0];const cur=d.theme&&d.theme[key];if(i?String(cur)===String(c):!cur)b.className="on";b.onclick=()=>keep(key,i?c:null)});
 const l=el("label","নিজের পছন্দের রং",sec),inp=el("input","",l);inp.type="color";inp.value=((d.theme&&d.theme[key])||DEF)[0];inp.style.height="44px";inp.onchange=()=>keep(key,[inp.value,mix(inp.value,255,.18),DEF[2]])}
function draw(){sec.textContent="";group("📱 অ্যাপের রং","app");group("🆔 আইডি কার্ড ও ডকুমেন্টের রং","doc");
 el("h2","কার্ডের নকশা",sec);[["ঢেউ (আসল)",null],["সোজা",1]].forEach(([n,v])=>{const b=el("button",n,sec);b.type="button";if(!!(d.theme&&d.theme.flat)===!!v)b.className="on";b.onclick=()=>keep("flat",v)})}
draw();applyTheme();useLogo().catch(()=>{});
let last=JSON.stringify(d.theme);setInterval(()=>{const now=JSON.stringify(d.theme);if(now!==last){last=now;applyTheme();draw()}},1500);

/* 3. white background for student photos (runs on the phone; the photo is not sent anywhere) */
const MP="https://cdn.jsdelivr.net/npm/@mediapipe/selfie_segmentation@0.1.1675465747/";
let seg=null,done=null;
function engine(){return seg||(seg=new Promise((ok,no)=>{const s=document.createElement("script");s.src=MP+"selfie_segmentation.js";s.crossOrigin="anonymous";s.onload=async()=>{try{const m=new SelfieSegmentation({locateFile:f=>MP+f});m.setOptions({modelSelection:0});m.onResults(r=>done&&done(r));await m.initialize();ok(m)}catch(e){no(e)}};s.onerror=no;document.head.append(s)}).catch(e=>{seg=null;throw e}))}
async function whiten(url){const m=await engine(),im=await load(url);
 const r=await new Promise((ok,no)=>{done=ok;setTimeout(no,20000);m.send({image:im}).catch(no)});
 const c=document.createElement("canvas");c.width=im.width;c.height=im.height;const g=c.getContext("2d");
 g.filter="blur(1px)";g.drawImage(r.segmentationMask,0,0,c.width,c.height);g.filter="none";
 g.globalCompositeOperation="source-in";g.drawImage(im,0,0);
 g.globalCompositeOperation="destination-over";g.fillStyle="#fff";g.fillRect(0,0,c.width,c.height);
 return c.toDataURL("image/jpeg",.85)}
const show=u=>{photo=u;$("pv").src=u;$("pv").hidden=false};
const undo=document.createElement("button");undo.type="button";undo.textContent="আসল ছবি রাখুন";undo.hidden=true;$("pv").after(undo);
let job=0;
$("photo").onchange=async e=>{const f=e.target.files[0];undo.hidden=true;if(!f)return;const me=++job;let orig;
 try{orig=await shrink(f);show(orig)}catch(x){return say("ছবি পড়া যায়নি, অন্য ছবি দিন।")}
 $("save").disabled=true;say("ছবির পেছনটা সাদা করা হচ্ছে...");
 try{const w=await whiten(orig);if(me===job&&photo===orig){show(w);undo.hidden=false;undo.onclick=()=>{show(orig);undo.hidden=true};say("পেছনটা সাদা হয়েছে")}}
 catch(x){say("পেছন সাদা করা যায়নি, আসল ছবি রাখা হলো। প্রথমবার ইন্টারনেট লাগে।")}
 if(me===job)$("save").disabled=false};
document.querySelectorAll("nav button").forEach(b=>b.addEventListener("click",()=>{if(b.dataset.t!=="add")undo.hidden=true}));
})();

// Menu order, themes and white photo background. The app icon is fixed.
(() => {
/* 1. menu: most used first */
const nav=document.querySelector("nav");
[["add","নতুন ভর্তি"],["pay","টাকা জমা"],["list","শিক্ষার্থী খুঁজুন"],["res","রেজাল্ট দিন"],["idc","আইডি কার্ড"],["serial","শ্রেণির তালিকা"],["arch","পুরোনো ফলাফল"],["more","হিসাব ও সেটিংস"]].forEach(([t,n])=>{const b=nav.querySelector('[data-t="'+t+'"]');if(b){b.textContent=n;nav.append(b)}});
const nb=el("button","🎨 ডিজাইন ও থিম",nav);nb.dataset.t="design";nb.style.gridColumn="1 / -1";nb.onclick=()=>{tab("design");draw()};
const sec=document.createElement("section");sec.id="design";sec.hidden=true;document.querySelector("main footer").before(sec);

/* 2. themes. Defaults are the original colours */
const DEF=["#0b4d36","#1a7a55","#d8b45a"];
const PRE={"আসল সবুজ":DEF,"নীল":["#123a6b","#2563a8","#d8b45a"],"মেরুন":["#6b1528","#a3324a","#d8b45a"],"বেগুনি":["#3f1f66","#6b3fa0","#d9b86a"],"ফিরোজা":["#075056","#0e7c86","#e0b04a"],"কালচে":["#1f2933","#46586a","#c9a24b"]};
const css=[...document.querySelectorAll("style")];
css.forEach(st=>{st.textContent=st.textContent.replace(/([^{}]+)\{([^{}]*)\}/g,(m,sel,body)=>{const p=/\.(idc|idb|ids|pg|cpg|ph|bh|br|sign)\b/.test(sel)?"d":"t";return sel+"{"+body.replace(/#0b4d36/gi,"var(--"+p+"1,#0b4d36)").replace(/#1a7a55/gi,"var(--"+p+"2,#1a7a55)").replace(/#d8b45a/gi,"var(--"+p+"3,#d8b45a)")+"}"})});
const sheet=el("style","",document.head);
const mix=(h,w,k)=>"#"+[1,3,5].map(i=>Math.round(parseInt(h.substr(i,2),16)*(1-k)+w*k).toString(16).padStart(2,"0")).join("");
/* 7 ID card designs, front and back. 0 is the original */
const D1="var(--d1,#0b4d36)",D2="var(--d2,#1a7a55)",D3="var(--d3,#d8b45a)";
const NAMES=["ঢেউ (আসল)","সোজা","তির্যক","পাশের দাগ","ফ্রেম","গম্বুজ","আধুনিক"];
const plain=`html .idb>.bh{background:#fff;color:${D1};border-radius:0}html .bh b,html .bh span{color:${D1}}`;
const LOOK=["",
`html .idc>.g1,html .idc>.g2,html .idc>.g3,html .idc>.g4{border-radius:0}html .idb>.bh{border-radius:0}`,
`html .idc>.g1,html .idc>.g2,html .idc>.g3,html .idc>.g4{border-radius:0;transform:rotate(-8deg)}html .idb>.bh{border-radius:0 0 100% 0/0 0 45px 0}`,
`html .idc{border-left:12px solid ${D1}}html .idc>.g1,html .idc>.g2{display:none}html .idc>.g3,html .idc>.g4{border-radius:0}html .idc>.g3{top:280px}html .idc>.g4{top:284px}${plain}html .idb>.bh{border-bottom:3px solid ${D3}}`,
`html .idc{border:6px double ${D1}}html .idc>.g1,html .idc>.g2,html .idc>.g3{display:none}html .idc>.g4{top:284px;border-radius:0}${plain}html .idb>.bh{border-bottom:4px double ${D1}}`,
`html .idc>.g1{top:-60px;height:208px;border-radius:0 0 50% 50%}html .idc>.g2{top:-64px;height:206px;border-radius:0 0 50% 50%}html .idh b,html .idh i{color:#fff}html .idb>.bh{height:100px;border-radius:0 0 50% 50%/0 0 48px 48px}`,
`html .idc>.g1{top:7px;height:3px;border-radius:0}html .idc>.g2{top:0;height:7px;border-radius:0;background:${D1}}html .idc>.g3{display:none}html .idc>.g4{left:14px;width:174px;top:292px;height:44px;border-radius:14px}${plain}html .idb>.bh{border-top:8px solid ${D1};border-bottom:1px solid ${D3}}`];
const cardNo=()=>{const t=d.theme||{};return t.card!==undefined?t.card:t.flat?1:0};
const BGS={"আসল":null,"আকাশি":"#e6f2fb","হালকা সবুজ":"#e8f5ec","গোলাপি":"#fcecf1","ক্রিম":"#fbf3df","ল্যাভেন্ডার":"#f0eafa","ধূসর":"#e9edf0","কালো":"#101418"};
function bgCss(bg,app){if(!bg)return"";const dark=.3*parseInt(bg.substr(1,2),16)+.59*parseInt(bg.substr(3,2),16)+.11*parseInt(bg.substr(5,2),16)<128,a=(app||DEF)[0];
 const v=dark?{ink:"#e6f1ea",soft:"#aab8b1",line:"#3a4a42",card:mix(bg,255,.08),brand:mix(a,255,.55),on:"#08150e",warn:"#ff9b91"}:{ink:"#17261f",soft:"#56675d",line:"#d9d3b8",card:"#ffffff",brand:a,on:"#fff8e1",warn:"#a8322a"};
 return`html:root{--bg:${bg}!important;color-scheme:${dark?"dark":"light"}!important;${Object.entries(v).map(([k,x])=>`--${k}:${x}!important`).join(";")}}`}
function applyTheme(){const th=d.theme||{},app=th.app,doc=th.doc;let c="";
 if(app){const[a,b,g]=app;c+=`:root{--t1:${a};--t2:${b};--t3:${g}}:root:not([data-theme=dark]){--brand:${a};--gold:${g}}@media(prefers-color-scheme:dark){:root:not([data-theme=light]){--brand:${mix(a,255,.55)}}}:root[data-theme=dark]{--brand:${mix(a,255,.55)}}`}
 if(doc){const[a,b,g]=doc;c+=`.idc,.pg,.cpg,.ids{--d1:${a};--d2:${b};--d3:${g}}.idc b,.idc .idnm,.pg h1,.pg h2,.ph b{color:${a}}`}
 c+=LOOK[cardNo()]+bgCss(th.bg,app);
 sheet.textContent=c}

/* design page */
const keep=(k,v)=>{d.theme=Object.assign({},d.theme,{[k]:v});if(!v)delete d.theme[k];try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}applyTheme();draw();idRender();say("ডিজাইন সেভ হয়েছে")};
function group(title,key){el("h2",title,sec);const box=el("div","",sec);box.style.cssText="display:grid;grid-template-columns:1fr 1fr;gap:6px";
 Object.entries(PRE).forEach(([n,c],i)=>{const b=el("button",n,box);b.type="button";b.style.borderLeft="14px solid "+c[0];const cur=d.theme&&d.theme[key];if(i?String(cur)===String(c):!cur)b.className="on";b.onclick=()=>keep(key,i?c:null)});
 const l=el("label","নিজের পছন্দের রং",sec),inp=el("input","",l);inp.type="color";inp.value=((d.theme&&d.theme[key])||DEF)[0];inp.style.height="44px";inp.onchange=()=>keep(key,[inp.value,mix(inp.value,255,.18),DEF[2]])}
function draw(){sec.textContent="";
 el("h2","🖼️ অ্যাপের ব্যাকগ্রাউন্ড",sec);const box=el("div","",sec);box.style.cssText="display:grid;grid-template-columns:1fr 1fr;gap:6px";const bg=d.theme&&d.theme.bg;
 Object.entries(BGS).forEach(([n,c])=>{const b=el("button",n,box);b.type="button";if(c)b.style.borderLeft="14px solid "+c;if((bg||null)===c)b.className="on";b.onclick=()=>keep("bg",c)});
 const l=el("label","নিজের পছন্দের ব্যাকগ্রাউন্ড",sec),inp=el("input","",l);inp.type="color";inp.value=bg||"#f7f8f3";inp.style.height="44px";inp.onchange=()=>keep("bg",inp.value);
 group("📱 অ্যাপের রং","app");group("🆔 আইডি কার্ড ও ডকুমেন্টের রং","doc");
 el("h2","আইডি কার্ডের নকশা (৭টি)",sec);const g2=el("div","",sec);g2.style.cssText="display:grid;grid-template-columns:1fr 1fr;gap:6px";
 NAMES.forEach((n,i)=>{const b=el("button",(i+1).toLocaleString("bn-BD")+". "+n,g2);b.type="button";if(cardNo()===i)b.className="on";b.onclick=()=>keep("card",i)});
 el("p","সামনে ও পিছনে:",sec);const pv=el("div","",sec);pv.id="cardpv";pv.style.cssText="display:flex;gap:8px;justify-content:center;zoom:.8";
 pv.append(idCard(d.s[0]||{no:100,name:"শিক্ষার্থীর নাম",cls:"প্রথম",roll:"1"}),idBack())}
draw();applyTheme();
let last=JSON.stringify(d.theme);setInterval(()=>{const now=JSON.stringify(d.theme);if(now!==last){last=now;applyTheme();draw()}},1500);

/* 3. white background for student photos (runs on the phone; the photo is not sent anywhere) */
const load=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src});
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

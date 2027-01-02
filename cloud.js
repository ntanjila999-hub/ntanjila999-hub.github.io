// Login, online sync (Firebase) and per-account institution details.
(() => {
const DEF={name:"আশরাফিয়া জমিরীয়া মাদ্রাসা",addr:"এস আলম ভবন, বন্দরটিলা, চট্টগ্রাম",head:"মাওলানা রফিকুল ইসলাম",phone:"01826472085"};
const OWNER="madrasah-owner",NEW="madrasah-new";
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const put=(k,v)=>localStorage.setItem(k,v);
const save=()=>{try{put(KEY,JSON.stringify(d))}catch(e){say("ফোনে জায়গা নেই, সেভ হয়নি।")}};

/* institution details */
function brand(){const n=d.inst;if(!n)return;
 const yr=String(n.year||(n.name===DEF.name?"2022":"")).replace(/[0-9]/g,c=>"০১২৩৪৫৬৭৮৯"[c]),since=yr?"স্থাপিত: "+yr+" ইং":"";
 const map=[["প্রধান শিক্ষক: ",null],[DEF.name,n.name],["Ashrafia Jamiria Madrasah",n.en||(n.name===DEF.name?"Ashrafia Jamiria Madrasah":"")],[DEF.addr+" | স্থাপিত: ২০২২ ইং",n.addr+(since?" | "+since:"")],["স্থাপিত: ২০২২ ইং",since],[DEF.addr,n.addr],["মাওলানা মোঃ রফিকুল ইসলাম",n.head],["📞 ০১৮২৬৪৭২০৮৫","📞 "+n.phone]].filter(x=>x[1]!==null);
 const fix=root=>{if(root.nodeType===3){let t=root.nodeValue;map.forEach(([a,b])=>t=t.split(a).join(b));if(t!==root.nodeValue)root.nodeValue=t;return}
  if(root.nodeType!==1||root.tagName==="SCRIPT"||root.tagName==="STYLE")return;
  if(n.logo){if(root.tagName==="IMG"&&root.getAttribute("src")===LOGO)root.src=n.logo;if(root.style&&root.style.backgroundImage.includes(LOGO.slice(0,80)))root.style.backgroundImage="url("+n.logo+")"}
  [...root.childNodes].forEach(fix)};
 fix(document.body);document.title=n.name;
 new MutationObserver(m=>m.forEach(r=>r.addedNodes.forEach(fix))).observe(document.body,{childList:true,subtree:true})}

const sec=$("pinchange").closest("section");
const H=el("div","",sec);
el("h2","🏫 প্রতিষ্ঠানের তথ্য",H);
const cur=d.inst||DEF;
const field=(k,t)=>{const l=el("label",t,H),i=el("input","",l);i.value=cur[k]||"";return i};
const F={name:field("name","নাম (বাংলা)"),en:field("en","Name (English, আইডি কার্ডের জন্য)"),addr:field("addr","ঠিকানা"),head:field("head","প্রধান শিক্ষকের নাম"),phone:field("phone","মোবাইল"),year:field("year","স্থাপিত সাল (যেমন ২০২২)")};F.year.inputMode="numeric";if(!F.year.value&&cur.name===DEF.name)F.year.value="২০২২";
const L=el("input","",el("label","লোগো",H));L.type="file";L.accept="image/*";L.id="instlogo";
const B=el("button","প্রতিষ্ঠানের তথ্য সেভ করুন",H);B.type="button";B.id="instsave";B.className="main";
let newLogo=d.inst&&d.inst.logo||"";
L.onchange=async()=>{const f=L.files[0];if(!f)return;const im=new Image();im.src=URL.createObjectURL(f);await im.decode();const k=Math.min(1,360/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=im.width*k;c.height=im.height*k;c.getContext("2d").drawImage(im,0,0,c.width,c.height);newLogo=c.toDataURL("image/png");say("লোগো বাছাই হয়েছে, সেভ চাপুন")};
B.onclick=async()=>{const n={};for(const k in F)n[k]=F[k].value.trim();if(!n.name)return say("প্রতিষ্ঠানের নাম লিখুন।");if(newLogo)n.logo=newLogo;d.inst=n;save();await push();location.reload()};

/* account status */
const A=el("div","",sec);el("h2","☁️ অনলাইন অ্যাকাউন্ট",A);
const status=el("p","সংযোগ নেই",A);
const out=el("button","লগইন",A);out.type="button";out.id="logout";

let push=async()=>{};
if(typeof firebase==="undefined"){status.textContent="অনলাইন অংশ লোড হয়নি। ইন্টারনেট চালু করে অ্যাপ আবার খুলুন।";out.hidden=true;brand();if(!get(IN))block();return}
firebase.initializeApp({apiKey:"AIzaSyD9zMwZeVUeWo-uHWA6JldQjtkC5uWhVfw",authDomain:"madrasah-app-19633.firebaseapp.com",projectId:"madrasah-app-19633",storageBucket:"madrasah-app-19633.firebasestorage.app",messagingSenderId:"301334999488",appId:"1:301334999488:web:279783c6a2831d5fa9d825"});
const auth=firebase.auth(),db=firebase.firestore();
db.enablePersistence().catch(()=>{});
brand();

/* one online document per record, so two phones do not overwrite each other's entries */
const COL=["s","p","r","meta"],META=["director","sign","inst","lastNo","theme"];
const rid=x=>encodeURIComponent(x.sid+"|"+x.exam+"|"+x.y);
const idOf={s:x=>String(x.id),p:x=>String(x.id),r:rid};
const flat=()=>{const m=new Map();["s","p","r"].forEach(c=>(d[c]||[]).forEach(x=>m.set(c+"/"+idOf[c](x),JSON.stringify(x))));META.forEach(k=>{if(d[k]!==undefined)m.set("meta/"+k,JSON.stringify(d[k]))});return m};

function contact(C){el("p","অ্যাকাউন্টের জন্য যোগাযোগ করুন:",C);const a=el("a","📞 01782287435",C);a.href="tel:01782287435";a.style.cssText="display:block;text-align:center;font-weight:700;font-size:1.2rem"}
const IN="madrasah-in";
function block(){const G=document.createElement("div");G.className="gate login";G.style.zIndex=60;const C=el("div","",G);C.className="card";el("h2","☁️ লগইন প্রয়োজন",C);el("p","প্রথমবার ইন্টারনেট চালু করে অ্যাপ আবার খুলুন।",C);contact(C);document.body.append(G);document.querySelector("main").inert=true}
function login(){if(document.querySelector(".gate.login"))return;
 const G=document.createElement("div");G.className="gate login";G.style.zIndex=60;const C=el("div","",G);C.className="card";el("h2","☁️ অ্যাকাউন্টে লগইন",C);
 const E=el("input","",C);E.type="email";E.placeholder="ইমেইল";const P=el("input","",C);P.type="password";P.placeholder="পাসওয়ার্ড";
 const msg=el("p","",C);msg.className="owe";
 const why=e=>({"auth/email-already-in-use":"এই ইমেইলে আগেই অ্যাকাউন্ট আছে, লগইন করুন।","auth/weak-password":"পাসওয়ার্ড অন্তত ৬ অক্ষরের দিন।","auth/invalid-email":"ইমেইল ঠিক নেই।","auth/network-request-failed":"ইন্টারনেট সংযোগ নেই।"}[e.code]||"ইমেইল বা পাসওয়ার্ড ঠিক নেই।");
 const btn=(t,f,main)=>{const b=el("button",t,C);if(main)b.className="main";b.onclick=async()=>{msg.textContent="";try{await f()}catch(e){msg.textContent=why(e)}}};
 btn("লগইন",()=>auth.signInWithEmailAndPassword(E.value.trim(),P.value),true);
 btn("পাসওয়ার্ড ভুলে গেছি",async()=>{await auth.sendPasswordResetEmail(E.value.trim());msg.textContent="ইমেইলে লিংক পাঠানো হয়েছে।"});
 contact(C);
 document.body.append(G);document.querySelector("main").inert=true}

const EMPTY=()=>({s:[],p:[],r:[]});
function claim(uid){const owner=get(OWNER),isNew=get(NEW);
 if(owner===uid)return true;
 const has=d.s.length||d.p.length;
 if(!owner&&has){if(confirm("এই ফোনে আগের "+d.s.length+" জন শিক্ষার্থীর তথ্য আছে। এই অ্যাকাউন্টে তুলবেন? বাতিল চাপলে লগআউট হবে, তথ্য যেমন আছে থাকবে।")){put(OWNER,uid);return true}localStorage.removeItem(NEW);firebase.auth().signOut();return false}
 if(!owner&&!isNew&&!has){put(OWNER,uid);return true}
 // another account: keep the old data aside and load this account's own
 put(KEY+"-"+(owner||"local"),JSON.stringify(d));
 const mine=get(KEY+"-"+uid);const next=mine?JSON.parse(mine):EMPTY();
 if(isNew&&!mine)next.inst={name:"আপনার প্রতিষ্ঠানের নাম",addr:"",head:"",phone:""};
 put(KEY,JSON.stringify(next));put(OWNER,uid);localStorage.removeItem(NEW);location.reload();return false}

auth.onAuthStateChanged(user=>{
 out.textContent=user?"লগআউট":"লগইন";out.dataset.in=user?"1":"";if(user)out.dataset.uid=user.uid;
 if(!user){localStorage.removeItem(IN);status.textContent="লগইন নেই।";login();return}
 put(IN,"1");
 document.querySelectorAll(".gate.login").forEach(g=>g.remove());if(!document.querySelector(".gate"))document.querySelector("main").inert=false;
 if(!claim(user.uid))return;
 localStorage.removeItem(NEW);
 const root=db.collection("users").doc(user.uid),FLAG="madrasah-synced-"+user.uid;
 let shadow=get(FLAG)?flat():new Map(),ready=!!get(FLAG),failed=false;
 const show=()=>status.textContent=user.email+(failed?" | ⚠️ অনলাইনে সেভ হচ্ছে না":navigator.onLine?" | অনলাইনে যুক্ত":" | অফলাইন, পরে পাঠানো হবে");
 const bad=()=>{failed=true;show();say("⚠️ অনলাইনে সেভ হয়নি।")};
 push=async()=>{if(!ready)return;const now=flat(),jobs=[];
  const ref=k=>{const[c,id]=k.split("/");return root.collection(c).doc(id)};
  now.forEach((j,k)=>{if(shadow.get(k)!==j)jobs.push(ref(k).set({j}).catch(bad))});
  shadow.forEach((j,k)=>{if(!now.has(k))jobs.push(ref(k).delete().catch(bad))});
  shadow=now;
  if(navigator.onLine)await Promise.race([Promise.all(jobs),new Promise(r=>setTimeout(r,4000))])};
 const apply=(c,ch)=>{const id=ch.doc.id;
  if(c==="meta"){if(ch.type==="removed")delete d[id];else d[id]=JSON.parse(ch.doc.data().j);return}
  const i=d[c].findIndex(x=>idOf[c](x)===id);
  if(ch.type==="removed"){if(i>=0)d[c].splice(i,1);return}
  const x=JSON.parse(ch.doc.data().j);if(i>=0)d[c][i]=x;else d[c].push(x)};
 const first=new Set();
 COL.forEach(c=>root.collection(c).onSnapshot({includeMetadataChanges:true},snap=>{
  push();
  let changed=false;
  snap.docChanges().forEach(ch=>{if(ch.doc.metadata.hasPendingWrites)return;
   const k=c+"/"+ch.doc.id,j=ch.type==="removed"?undefined:ch.doc.data().j;
   if(flat().get(k)===j){shadow.set(k,j);return}
   apply(c,ch);changed=true;const now=flat().get(k);if(now===undefined)shadow.delete(k);else shadow.set(k,now)});
  if(changed){d.p.sort((a,b)=>(a.rcpt||0)-(b.rcpt||0));d.rcpt=d.p.reduce((n,p)=>Math.max(n,p.rcpt||0),d.rcpt||0);save();render();showSign();$("director").value=d.director||""}
  if(!snap.metadata.fromCache)first.add(c);
  // first time on this phone: upload what the account does not have yet
  if(!ready&&first.size===COL.length){ready=true;put(FLAG,"1");
   // a brand-new account starts with blank institution details
   if(!d.inst&&!d.s.length&&!d.p.length){d.inst={name:"আপনার প্রতিষ্ঠানের নাম",addr:"",head:"",phone:""};save();push().then(()=>location.reload())}else push()}
  show()},bad));
 setInterval(push,1500);
 addEventListener("online",show);addEventListener("offline",show);
 document.addEventListener("visibilitychange",()=>{if(document.hidden)push()});
 show()});

out.onclick=async()=>{if(!out.dataset.in)return login();if(!confirm("লগআউট করবেন?"))return;await push();if(auth.currentUser||out.dataset.uid)localStorage.removeItem("madrasah-synced-"+out.dataset.uid);await auth.signOut()};
})();

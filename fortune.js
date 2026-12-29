/* PURU Café — original mascot fortune and browser-local demonstration coupons. */
const fortuneCharacters=[
 {id:"classic",name:"PURU",flavor:"原味布丁",symbol:"好運",color:"#eebf70",ink:"#85512f",filter:"none",accessory:"✦",sweet:"經典焦糖布丁",msg:"好運正在ㄉㄨㄞㄉㄨㄞ地向你靠近！今天，勇敢踏出一小步吧。",offer:"NT$20 OFF",benefit:"經典焦糖布丁折抵 NT$20"},
 {id:"berry",name:"BERRY PURU",flavor:"莓果",symbol:"人緣",color:"#f6afc5",ink:"#a14b68",filter:"sepia(.42) saturate(2.2) hue-rotate(286deg)",accessory:"♡",sweet:"莓果氣泡飲",msg:"把你的可愛分享給世界，意想不到的溫暖會回到你身邊。",offer:"90% PRICE",benefit:"莓果氣泡飲 9 折"},
 {id:"matcha",name:"MATCHA PURU",flavor:"抹茶",symbol:"平靜",color:"#adbf8a",ink:"#526b3d",filter:"sepia(.65) saturate(1.55) hue-rotate(30deg)",accessory:"❧",sweet:"抹茶拿鐵",msg:"慢一點也很好。留一杯抹茶的時間給自己，聽聽心裡的聲音。",offer:"NT$20 OFF",benefit:"抹茶拿鐵折抵 NT$20"},
 {id:"choco",name:"CHOCO PURU",flavor:"巧克力",symbol:"勇氣",color:"#cb9c86",ink:"#674034",filter:"sepia(.9) saturate(1.8) brightness(.67)",accessory:"✷",sweet:"熔岩布朗尼",msg:"像布朗尼一樣，外表堅定，內心柔軟。你比想像中更勇敢。",offer:"NT$15 OFF",benefit:"熔岩布朗尼折抵 NT$15"},
 {id:"milky",name:"MILKY PURU",flavor:"鮮奶茶",symbol:"療癒",color:"#e5c7ae",ink:"#856143",filter:"sepia(.47) saturate(1.2) brightness(.96)",accessory:"☕",sweet:"鮮奶茶",msg:"今天不必事事完美，喝一杯甜甜的奶茶，給努力的自己一個擁抱。",offer:"NT$15 OFF",benefit:"鮮奶茶折抵 NT$15"},
 {id:"gold",name:"GOLDEN PURU",flavor:"金皇冠・隱藏版",symbol:"驚喜",color:"#f3d269",ink:"#8b6418",filter:"sepia(.95) saturate(2.6) brightness(1.06)",accessory:"★",sweet:"巴斯克蛋糕",msg:"閃閃發光的你，今天值得一個特別的驚喜！",offer:"80% PRICE",benefit:"任選單件甜點 8 折"}
];
const FORTUNE_KEY="puru-fortune-demo-v1";
let fortuneMemory=[];
function fortuneDay(date=new Date()){
 const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Taipei",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(date);
 const get=x=>parts.find(p=>p.type===x).value;return get("year")+"-"+get("month")+"-"+get("day");
}
function fortuneExpiry(day){return fortuneDay(new Date(new Date(day+"T00:00:00+08:00").getTime()+6*86400000))}
function fortuneLoad(){
 try{const x=localStorage.getItem(FORTUNE_KEY);if(x!==null){const p=JSON.parse(x);if(Array.isArray(p))fortuneMemory=p.filter(r=>r&&fortuneCharacters.some(c=>c.id===r.character)&&/^\d{4}-\d{2}-\d{2}$/.test(r.day)&&/^PURU-[0-9A-F]{12}$/.test(r.code)).map(r=>({day:r.day,character:r.character,code:r.code,opened:r.opened===true,used:r.used===true}));}}catch{}
 return fortuneMemory;
}
function fortuneSave(records){fortuneMemory=records;try{localStorage.setItem(FORTUNE_KEY,JSON.stringify(records))}catch{}}
function fortunePick(n=Math.random()){const weights=[.24,.20,.20,.17,.15,.04];let sum=0;for(let i=0;i<weights.length;i++){sum+=weights[i];if(n<sum)return fortuneCharacters[i]}return fortuneCharacters.at(-1)}
function fortuneCode(){const b=new Uint8Array(6);crypto.getRandomValues(b);return "PURU-"+Array.from(b,x=>x.toString(16).padStart(2,"0")).join("").toUpperCase()}
function fortuneLatest(records,day=fortuneDay()){return [...records].reverse().find(r=>r.day===day)||null}
function fortuneIssue(day=fortuneDay(),repeat=false){
 const records=fortuneLoad(), existing=fortuneLatest(records,day);if(existing&&(!repeat||!existing.opened))return existing;
 const record={day,character:fortunePick().id,code:fortuneCode(),opened:false,used:false};
 fortuneSave([...records,record]);return record;
}
function fortuneStatus(r,day=fortuneDay()){return r.used?"used":day>fortuneExpiry(r.day)?"expired":"active"}
function fortuneMarkUsed(code,day=fortuneDay()){
 const records=fortuneLoad(),record=records.find(r=>r.code===code);
 if(!record||!record.opened||fortuneStatus(record,day)!=="active")return false;
 record.used=true;fortuneSave(records);return true;
}
function fortuneCharacter(r){return fortuneCharacters.find(c=>c.id===r.character)}
function fortunePortrait(c,extra=""){return '<div class="fortune-portrait '+extra+'" style="--fc:'+c.color+';--fi:'+c.ink+';--mascot-filter:'+c.filter+'"><img src="assets/mascot.png" alt="'+c.name+' 布丁小店長"><span aria-hidden="true" class="fortune-charm">'+c.accessory+'</span></div>'}
function fortunePage(){
 return '<div class="fortune-page">'+pageHero("LUCKY CAPSULE.","幸運扭蛋室","轉一轉，把今天的小幸運ㄉㄨㄞ出來。每顆扭蛋藏著一位 PURU 和一張專屬優惠券。")+'<section class="fortune-hero" id="fortuneTop"><div class="fortune-intro"><p class="fortune-kicker">PURU’S LUCKY CAPSULE</p><h2>今天會遇見哪一位 PURU？</h2><div id="fortuneResult" class="fortune-result" aria-live="polite"></div></div><div class="fortune-machine-scene"><div class="fortune-backdrop-type" aria-hidden="true">LUCKY!</div><div id="fortuneMachine" class="fortune-machine"><div class="machine-cap"><span>✦ PURU CAFÉ ✦</span></div><div class="machine-globe" aria-hidden="true"><div class="globe-glass"></div><div class="machine-rod"></div><div class="machine-balls">'+fortuneCharacters.map((c,i)=>'<span class="machine-ball ball-'+i+'" style="--ball:'+c.color+'"><i>✦</i></span>').join("")+'<span class="machine-ball ball-6" style="--ball:#f2c2b1"><i>♡</i></span><span class="machine-ball ball-7" style="--ball:#ddca86"><i>✦</i></span></div><span class="globe-label">PURU CAFÉ</span></div><div class="machine-body"><div class="machine-plaque"><span>LUCKY<br>CAPSULE</span><button type="button" id="fortuneKnob" class="fortune-knob" aria-label="轉動扭蛋旋鈕抽今日幸運 PURU"><span class="knob-disc"></span><span class="knob-grip"></span></button><span>TURN<br>ME!</span></div><div class="machine-slot"><div aria-hidden="true" class="slot-inner"></div><button id="fortuneCapsule" class="fortune-capsule" type="button" aria-label="打開幸運扭蛋" hidden><span class="capsule-top"><i>✦</i></span><span class="capsule-bottom"></span></button></div><span class="machine-base-brand">A LITTLE JIGGLE, A LOT OF JOY.</span></div><div class="machine-foot"></div></div><p id="fortuneMachineHint" class="machine-hint" aria-live="polite">點一下旋鈕，扭出今日小幸運！</p></div></section><section class="fortune-collection"><header class="fortune-section-head"><div><p class="fortune-kicker">THE LUCKY COLLECTION</p><h2>我的幸運 PURU</h2></div><p id="collectionCount"></p></header><div id="fortuneCollection" class="fortune-collect-grid"></div></section><section class="fortune-wallet" id="fortuneWallet"><header class="fortune-section-head"><div><p class="fortune-kicker">MY SWEET TICKETS</p><h2>我的優惠券</h2></div><p>抽中後即可出示，免等候開獎。</p></header><div id="fortuneTickets" class="fortune-tickets"></div><p class="fortune-disclaimer">目前為網站展示版：開放不限次數免費重抽；有效期 7 天與優惠金額皆為示範規則。收藏及票券只儲存在此瀏覽器；尚未連接真實門市、付款或優惠核銷系統，不能作為實際折抵憑證。</p></section></div>';
}
function fortuneTicket(r){
 const c=fortuneCharacter(r),status=fortuneStatus(r),statusLabel={active:"可出示（展示）",used:"已模擬核銷",expired:"已過期"}[status];
 return '<article class="fortune-ticket '+status+'" style="--fc:'+c.color+';--fi:'+c.ink+'"><div class="ticket-main"><span class="ticket-brand">PURU CAFÉ · DEMO COUPON</span><strong>'+c.offer+'</strong><h3>'+c.benefit+'</h3><p>有效至 '+fortuneExpiry(r.day)+'</p><span class="ticket-code">'+r.code+'</span></div><div class="ticket-stub"><span class="ticket-status">'+statusLabel+'</span><span aria-hidden="true" class="ticket-star">✦</span>'+(status==="active"?'<button type="button" data-ticket="'+r.code+'">出示優惠券</button>':'')+'</div></article>';
}
function renderFortuneCollection(root){
 const records=fortuneLoad().filter(r=>r.opened),all=new Set(records.map(r=>r.character));
 root.querySelector("#collectionCount").textContent="已收藏 "+all.size+" / "+fortuneCharacters.length;
 root.querySelector("#fortuneCollection").innerHTML=fortuneCharacters.map(c=>'<article class="fortune-collect-card '+(all.has(c.id)?"collected":"locked")+'" style="--fc:'+c.color+';--fi:'+c.ink+'">'+fortunePortrait(c)+(all.has(c.id)?'<span class="fortune-collected">已收藏</span>':'<span class="fortune-collected">尚未解鎖</span>')+'<h3>'+c.name+'</h3><p>'+c.flavor+' · '+c.symbol+'</p></article>').join("");
 root.querySelector("#fortuneTickets").innerHTML=records.length?[...records].reverse().map(fortuneTicket).join(""):'<div class="fortune-wallet-empty"><span aria-hidden="true">✧</span><p>幸運券正在扭蛋裡等你。</p><a href="#fortuneTop" data-fortune-scroll>去抽幸運扭蛋</a></div>';
}
function openFortuneTicket(code,root){
 const r=fortuneLoad().find(r=>r.code===code&&r.opened);if(!r)return;
 const c=fortuneCharacter(r);
 dialog.classList.remove("recipe-dialog","physical-reader");currentRecipe=null;releaseVideo();
 const active=fortuneStatus(r)==="active";
 dialogContent.innerHTML='<div class="fortune-redeem" style="--fc:'+c.color+';--fi:'+c.ink+'"><p class="fortune-kicker">PURU CAFÉ · COUPON DEMO</p><h2>'+c.benefit+'</h2>'+fortunePortrait(c)+'<p>展示優惠券 · '+(active?'可立即出示':'目前不可使用')+'</p><div class="redeem-code" tabindex="0">'+r.code+'</div><p>有效至 '+fortuneExpiry(r.day)+'</p><p class="redeem-caption">此券僅供網站功能示範，並非真實商家票券。</p>'+(active?'<button type="button" id="fortuneRedeem" class="cta">模擬店員核銷</button>':'<p class="redeem-finished">'+(r.used?'已模擬核銷，不可重複使用。':'優惠券已過期。')+'</p>')+'</div>';
 showModal();
 dialogContent.querySelector("#fortuneRedeem")?.addEventListener("click",()=>{
   if(!fortuneMarkUsed(code)){toast("票券目前不可使用");return}
   sound("door");if(root.isConnected)root.fortuneSync?.();openFortuneTicket(code,root);toast("示範票券已核銷");
 });
}
function mountFortune(){
 const root=document.querySelector(".fortune-page");if(!root)return;
 const machine=root.querySelector("#fortuneMachine"),knob=root.querySelector("#fortuneKnob"),capsule=root.querySelector("#fortuneCapsule"),hint=root.querySelector("#fortuneMachineHint"),result=root.querySelector("#fortuneResult");
 let phase="ready",record=null;
 const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
 function sync(){
   if(phase==="turning"||phase==="opening")return;
   record=fortuneLatest(fortuneLoad());
   machine.classList.remove("machine-turning","machine-opening","machine-issued");
   if(!record){
     phase="ready";knob.disabled=false;capsule.hidden=true;hint.textContent="點一下旋鈕，扭出今日小幸運！";
     result.innerHTML='<div class="fortune-note"><span class="fortune-mini-star">✦</span><div><strong>今天的小幸運，等你來扭！</strong><p>展示版免費不限次數，收集 6 種甜點守護精靈。</p></div></div><button type="button" class="fortune-start" data-fortune-draw>ㄉㄨㄞ一下，試試今日手氣！</button>';
   }else if(!record.opened){
     phase="capsule";knob.disabled=true;capsule.hidden=false;machine.classList.add("machine-issued");
     hint.textContent="扭蛋出來囉！點開它看看是誰。";
     result.innerHTML='<div class="fortune-note"><span class="fortune-mini-star">✦</span><div><strong>今天的幸運已經來了！</strong><p>打開扭蛋，就能獲得吉祥物與優惠券。</p></div></div><button class="fortune-start" type="button" data-fortune-open>打開我的幸運扭蛋</button>';
   }else{
     phase="revealed";knob.disabled=false;capsule.hidden=true;hint.textContent="還想試試手氣？再轉一次旋鈕吧！";
     const c=fortuneCharacter(record);
     result.innerHTML='<div class="fortune-reveal" style="--fc:'+c.color+';--fi:'+c.ink+'"><div class="reveal-visual">'+fortunePortrait(c,"revealed-portrait")+'<span class="reveal-label">'+(c.id==="gold"?"隱藏版！":"今日幸運吉祥物")+'</span></div><div class="reveal-copy"><span>今日幸運・'+c.symbol+'</span><h3>'+c.name+'</h3><p>'+c.msg+'</p><p class="lucky-sweet">幸運甜點／'+c.sweet+'</p><div class="reveal-offer"><b>'+c.benefit+'</b><small>立即出示・展示券</small></div>'+(fortuneStatus(record)==="active"?'<button class="fortune-start" type="button" data-ticket="'+record.code+'">出示我的優惠券</button>':'<p class="redeem-finished">優惠券已'+(record.used?'模擬核銷':'過期')+'</p>')+'<div class="fortune-repeat-wrap"><button type="button" class="fortune-repeat" data-fortune-draw>再ㄉㄨㄞ一次！</button><small>測試版・免費不限次數重抽</small></div></div></div>';
   }
   renderFortuneCollection(root);
 }
 function draw(){
   if(phase!=="ready"&&phase!=="revealed"){return;}
   const latest=fortuneLatest(fortuneLoad());if(latest&&!latest.opened){sync();return;}
   record=fortuneIssue(fortuneDay(),true);phase="turning";knob.disabled=true;result.querySelector("[data-fortune-draw]")?.setAttribute("disabled","");
   machine.classList.add("machine-turning");hint.textContent="ㄉㄨㄞ、ㄉㄨㄞ，幸運正在路上……";sound("door");
   setTimeout(()=>{if(root.isConnected){phase="capsule";sync();capsule.focus({preventScroll:true})}},reduced?0:1650);
 }
 function open(){
   if(phase!=="capsule"||!record)return;phase="opening";machine.classList.add("machine-opening");capsule.disabled=true;result.querySelector("[data-fortune-open]")?.setAttribute("disabled","");sound("door");
   setTimeout(()=>{
     const records=fortuneLoad(),saved=records.find(r=>r.code===record.code);if(saved){saved.opened=true;fortuneSave(records);}
     if(root.isConnected){phase="revealed";capsule.disabled=false;sync();result.querySelector("[data-ticket]")?.focus({preventScroll:true});}
   },reduced?0:720);
 }
 root.fortuneSync=sync;knob.onclick=draw;capsule.onclick=open;
 root.addEventListener("click",e=>{
   if(e.target.closest("[data-fortune-draw]"))draw();
   if(e.target.closest("[data-fortune-open]"))open();
   const ticket=e.target.closest("[data-ticket]");if(ticket)openFortuneTicket(ticket.dataset.ticket,root);
   if(e.target.closest("[data-fortune-scroll]")){e.preventDefault();root.querySelector("#fortuneTop").scrollIntoView({behavior:reduced?"instant":"smooth"});}
 });
 sync();
}

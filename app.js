const app=document.querySelector('#app'),dialog=document.querySelector('#detail'),dialogContent=document.querySelector('#dialogContent');
const greetings={zh:"歡迎光臨 PURU Café！",en:"Welcome to PURU Café!",ja:"PURU Café へようこそ！",ko:"PURU Café에 오신 것을 환영합니다!"};
const entryHints={zh:"戳戳我，一起ㄉㄨㄞ進咖啡廳！",en:"Tap me and jiggle on in!",ja:"ぷるん♪ タップしてお店へ！",ko:"톡톡! 나를 눌러 카페로!"};
let greeting=siteLanguage,filter="全部",query="",menuFilter="全部",currentRecipe=null,page=0,portion=1,checked=new Set(),videoUrl=null,videoToken=0,toastTimer,soundOn=true,selectedBook=recipes[0].id,readerFlipping=false,readerMobile=false;
let favorites=new Set();try{favorites=new Set(JSON.parse(localStorage.getItem("puru-favorites")||"[]"))}catch{}
function toast(m){const el=document.querySelector('#toast');el.textContent=m;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2500)}
function sound(type="tap"){
 if(!soundOn)return;
 try {
 const ac=new (window.AudioContext||window.webkitAudioContext)(); const t=ac.currentTime;
 if(type==="page"){
  // Original textured paper rustle: layered noise, shaped by a gentle sweep.
  const len=Math.floor(ac.sampleRate*.56),buf=ac.createBuffer(1,len,ac.sampleRate),d=buf.getChannelData(0);let last=0;
  for(let i=0;i<len;i++){let u=i/len,white=Math.random()*2-1;last=.72*last+.28*white;let env=Math.sin(Math.PI*u)**.75;let grain=.7+.3*Math.sin(i*.023)*Math.sin(i*.0019);d[i]=(white*.30+last*.7)*env*grain;}
  const src=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();src.buffer=buf;f.type="bandpass";f.frequency.setValueAtTime(1300,t);f.frequency.exponentialRampToValueAtTime(3000,t+.23);f.frequency.exponentialRampToValueAtTime(1050,t+.55);f.Q.value=.6;g.gain.setValueAtTime(.19,t);g.gain.exponentialRampToValueAtTime(.003,t+.56);src.connect(f).connect(g).connect(ac.destination);src.start(t);
 }else{
 const notes=type==="door"?[659,784,1047]:[520,660];notes.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain();o.type="sine";o.frequency.value=f;g.gain.setValueAtTime(0,t+i*.075);g.gain.linearRampToValueAtTime(.045,t+i*.075+.015);g.gain.exponentialRampToValueAtTime(.001,t+i*.075+.22);o.connect(g).connect(ac.destination);o.start(t+i*.075);o.stop(t+i*.075+.24)})
 }setTimeout(()=>ac.close().catch(()=>{}),850)
 }catch{}
}
function syncSound(){document.querySelector('#sound span').textContent=soundOn?'ON':'OFF';document.querySelector('#sound').setAttribute('aria-label',soundOn?'關閉音效':'開啟音效');const b=document.querySelector('#welcomeSound');if(b){b.textContent=soundOn?'♪ SOUND ON':'♪ SOUND OFF';b.setAttribute('aria-pressed',soundOn)}}
function toggleSound(){soundOn=!soundOn;syncSound();if(soundOn)sound("door");toast(soundOn?'音效已開啟':'音效已關閉')}
document.querySelector('#sound').onclick=toggleSound;syncSound();
document.querySelector('#mobileNav').onclick=()=>document.querySelector('.topbar nav').classList.toggle('open');
function photo(n,label="",extra=""){if(n>=12){let i=n-12;return '<div role="img" aria-label="'+label+'" class="photo beverage-photo '+extra+'" style="--x:'+(i%3)*50+'%;--y:'+Math.floor(i/3)*100+'%"></div>'}return '<div role="img" aria-label="'+label+'" class="photo '+extra+'" style="--x:'+(n%4)*100/3+'%;--y:'+Math.floor(n/4)*50+'%"></div>'}
function productImage(p){return p.img?'<img src="'+p.img+'" alt="'+p.name+'商品概念圖">':photo(p.photo,p.name)}
function updateFav(){document.querySelector('#savedCount').textContent=favorites.size;document.querySelectorAll('[data-fav]').forEach(b=>{let yes=favorites.has(b.dataset.fav);b.textContent=yes?'♥':'♡';b.setAttribute('aria-pressed',yes);b.setAttribute('aria-label',yes?'取消收藏':'收藏食譜')})}
function toggleFav(id){favorites.has(id)?favorites.delete(id):favorites.add(id);try{localStorage.setItem("puru-favorites",JSON.stringify([...favorites]))}catch{}updateFav();toast(favorites.has(id)?'已加入我的甜點收藏':'已移除收藏')}
const clothColors=['#9e6538','#9b4455','#5e392c','#647153','#52664c','#a27638','#a4476d','#696080','#946e3e','#ae5360'];
function clothColor(r){return clothColors[recipes.indexOf(r)]||'#9b526b'}
function bookCover(r){return '<span class="mini-brand">PURU CAFÉ</span><div class="cover-rule"> </div><h3>'+r.en+'</h3><span class="cover-cn">'+r.name+'</span>'+photo(r.photo,r.name)+'<span class="cover-foot">THE HOME RECIPE COLLECTION</span>'}
function bookModel(r,spot=false){return '<div tabindex="0" role="button" aria-label="拖曳旋轉或按 Enter 開啟 '+r.name+'，左右鍵旋轉" class="book-object cloth-book'+(spot?' spotlight-book':'')+'" data-book="'+r.id+'" style="--book:'+clothColor(r)+'"><div class="cover">'+bookCover(r)+'</div><div class="back"><div><span class="mini-brand">PURU CAFÉ</span><div class="back-rule"></div><h3>'+r.en+'</h3><p>'+r.desc+'</p><span class="cover-cn">在家動手做</span></div></div><div class="spine"><span class="spine-brand">PURU</span><span class="spine-name">'+r.en+'</span><span class="spine-mark">✦</span></div><div class="paper-side"></div><div class="paper-top"></div><div class="paper-bottom"></div></div>'}
function productCard(p){return '<button class="product-card" data-product="'+menu.indexOf(p)+'"><div class="photo-frame">'+productImage(p)+'</div><div class="kind">'+p.cat+'</div><h3>'+p.name+'</h3><p>'+p.en+'</p><p>'+p.desc+'</p><span class="shop-price">NT$ '+p.price+'</span></button>'}
function pageHero(a,b,p){return '<section class="page-hero"><h1>'+a+'<small>'+b+'</small></h1><p>'+p+'</p></section>'}
function headerSection(a,b,p="",link=""){return '<div class="section-head"><h2>'+a+'<span>'+b+'</span></h2>'+(link?'<a class="cta secondary" href="'+link+'">'+p+'</a>':p?'<p>'+p+'</p>':'')+'</div>'}
function home(){return '<section class="welcome-only"><div class="welcome-tools"><div class="welcome-tabs" aria-label="選擇歡迎語言"><button type="button" data-lang="zh" class="on">中文</button><button type="button" data-lang="en">EN</button><button type="button" data-lang="ja">日本語</button><button type="button" data-lang="ko">한국어</button></div><div class="welcome-audio"><button id="welcomeMusic" data-music type="button">♫ MUSIC OFF</button><button id="welcomeSound" type="button">♪ SOUND ON</button></div></div><div class="welcome-scene"><div class="welcome-type"><div class="eyebrow" id="hello">'+greetings[greeting]+'</div><h1>PURU <i>Café.</i></h1><p>ㄉㄨㄞ一下，甜蜜一整天。</p></div><div class="welcome-art"><div class="welcome-ring"></div><button class="mascot-button" id="mascot" aria-label="點擊 PURU ㄉㄨㄞ一下進入咖啡廳"><img id="mascotImg" src="assets/mascot.png" alt="頭戴黑皇冠手持大湯匙的白色布丁小店長 PURU"><span class="mascot-entry-hint" id="entryHint">'+entryHints[greeting]+'</span></button></div></div><div class="welcome-marquee"><div class="marquee-window"><div class="marquee-track"><div class="marquee-group"><span>PURU PURU!</span><span class="marquee-star">✦</span><span>ㄉㄨㄞ一下，甜蜜一整天。</span><span class="marquee-star">✦</span><span>A LITTLE JIGGLE, A LOT OF JOY.</span><span class="marquee-star">✦</span><span>MADE WITH LOVE.</span><span class="marquee-star">✦</span></div><div class="marquee-group" aria-hidden="true"><span>PURU PURU!</span><span class="marquee-star">✦</span><span>ㄉㄨㄞ一下，甜蜜一整天。</span><span class="marquee-star">✦</span><span>A LITTLE JIGGLE, A LOT OF JOY.</span><span class="marquee-star">✦</span><span>MADE WITH LOVE.</span><span class="marquee-star">✦</span></div></div></div><button id="pauseWelcomeMarquee" type="button" aria-label="暫停跑馬燈" aria-pressed="false">Ⅱ</button></div></section>'}
function about(){return pageHero("HELLO, PURU.","認識布丁小店長","從一顆活潑ㄉㄨㄞㄉㄨㄞ的布丁，開始我們的甜點冒險。")+'<section class="section brand-story"><div class="photo-frame"><img class="story-img" src="assets/logo.webp" alt="原始 PURU PUDDING 品牌識別"></div><div class="feature-text"><div class="eyebrow">MEET OUR LITTLE MANAGER</div><h2>THIS IS<br>PURU!</h2><h3>一位超級活潑的布丁小店長。</h3><p>因為創辦人 Annie 特別喜歡吃布丁，也喜歡布丁柔軟、有活力的搖晃模樣，於是創造了 PURU。</p><p>牠戴著小皇冠、手拿大湯匙，最喜歡探索新甜點、招待客人和分享食譜。PURU 希望每個人都能在生活中找到一點甜甜的幸福。</p><ul class="spec"><li><b>原型</b><span>手工布丁</span></li><li><b>個性</b><span>活潑、好奇、喜歡冒險</span></li><li><b>代表動作</b><span>ㄉㄨㄞㄉㄨㄞ地跳躍</span></li><li><b>口頭禪</b><span>Puru Puru!</span></li></ul></div></section><section class="section pink split-top"><div class="section-head"><h2>HI, I’M ANNIE.<span>創辦人的故事</span></h2></div><div class="intro-grid"><div><h3 style="font-size:30px;margin-bottom:16px">甜點，不一定要完美。</h3><p>我是 Annie，一位喜歡甜點、創造與探索生活的人。對我來說，烘焙是開心的實驗：從挑選食材、研究配方，到等待甜點成形，過程中的每一份驚喜都值得收藏。</p><p style="margin-top:15px">我希望透過 PURU Café，把喜歡的食譜分享出去，讓大家也能在家創造自己的甜蜜時光。</p><a class="cta" href="#recipes">開始烘焙</a></div><div class="photo-frame founder-portrait"><img src="assets/founder-annie.jpeg" alt="PURU Café 創辦人 Annie 在咖啡廳的生活照" width="1152" height="1536" loading="lazy"></div></div></section><section class="section"><div class="columns"><div><h3>SHARE.</h3><p>把喜歡的味道與食譜分享給大家。</p></div><div><h3>EXPLORE.</h3><p>勇敢嘗試新的甜點與可能性。</p></div><div><h3>ENJOY.</h3><p>享受親手完成的小小幸福。</p></div></div></section>'}
function recipePage(){return '<div class="library-page">'+pageHero("THE RECIPE LIBRARY.","公開食譜","每一道甜點，都是一本能帶回家的食譜。滑動立體書架選書，再旋轉、翻開你喜歡的一冊。")+'<section class="library-hero" id="libraryTop"><div class="library-intro"><div class="eyebrow">BAKE WITH PURU</div><h2>挑一本喜歡的甜點書。</h2><div class="library-finder" id="recipeFilters"><label for="recipeCategory">食譜分類</label><select id="recipeCategory">'+["全部","布丁","餅乾","巧克力","蛋糕","烘焙","季節限定"].map(c=>'<option value="'+c+'"'+(filter===c?' selected':'')+'>'+c+'</option>').join("")+'</select><label for="recipeSearch">搜尋食譜</label><input type="search" id="recipeSearch" placeholder="輸入甜點名稱"></div><p class="library-note">居家烘焙示範配方，非店內正式商品配方。圖片為甜點示意。</p></div><div class="library-display" id="libraryDisplay"></div></section></div>'}
function matchingRecipes(){const q=query.toLowerCase().trim();return recipes.filter(r=>(filter==="全部"||r.cat===filter)&&(!q||(r.name+" "+r.en+" "+translated(r.name)).toLowerCase().includes(q)))}
function renderSpotlight(list=matchingRecipes()){
 const display=document.querySelector('#libraryDisplay');if(!display)return;
 if(display.flowObserver){display.flowObserver.disconnect();display.flowObserver=null}
 if(!list.length){display.innerHTML='<p class="empty">找不到符合的食譜</p>';return}
 let i=list.findIndex(r=>r.id===selectedBook);if(i<0)i=0;selectedBook=list[i].id;
 display.innerHTML='<div class="display-label"><span>THE RECIPE COLLECTION</span><span id="flowCounter"></span></div><p class="flow-instruction">滑動或滾動選書 · 點選中央書本翻閱</p><div class="coverflow-track" id="bookFlow" tabindex="0" aria-label="食譜立體滑動書架，左右鍵切換書籍">'+list.map((r,j)=>'<div class="flow-slot" data-flow-index="'+j+'">'+bookModel(r,true)+'</div>').join('')+'</div><div class="flow-slider"><input id="bookSlider" type="range" min="0" max="'+(list.length-1)+'" value="'+i+'" step="1" aria-label="滑動選擇食譜書"></div><div class="view-controls"><button data-view="front" class="on" aria-label="查看封面">封面</button><button data-view="spine" aria-label="查看書脊">書脊</button><button data-view="back" aria-label="查看封底">封底</button><button data-view="free" aria-pressed="false" aria-label="自由旋轉書本">自由旋轉</button></div><p class="flow-mode-hint" id="flowModeHint">選好書後，也可以查看書脊與封底。</p><div class="display-bottom"><button class="display-prev" id="prevBook" aria-label="上一冊">上一冊</button><div aria-live="polite"><h3 id="activeBookTitle"></h3><p id="activeBookMeta"></p><button class="cta library-open" id="activeBookOpen">打開食譜</button></div><button class="display-prev" id="nextBook" aria-label="下一冊">下一冊</button></div>';
 const track=display.querySelector('#bookFlow'),slots=[...track.querySelectorAll('.flow-slot')],slider=display.querySelector('#bookSlider'),views=[...display.querySelectorAll('[data-view]')],prev=display.querySelector('#prevBook'),next=display.querySelector('#nextBook');
 let view='front',yaw=0,pitch=4,raf=0,drag=null,suppressClick=false,wheelSum=0,wheelStamp=0,lastWheelStep=0,scrollTimer=0,desiredIndex=i;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function center(j){return slots[j].offsetLeft+slots[j].offsetWidth/2-track.clientWidth/2}
 function selectedUpdate(j){
   const changed=j!==i;i=j;selectedBook=list[i].id;
   if(changed){view='front';yaw=0;pitch=4;syncView()}
   display.querySelector('#flowCounter').textContent=String(i+1).padStart(2,'0')+' / '+String(list.length).padStart(2,'0');
   display.querySelector('#activeBookTitle').textContent=list[i].name;
   display.querySelector('#activeBookMeta').textContent=list[i].level+' · '+list[i].time;
   display.querySelector('#activeBookOpen').dataset.recipe=list[i].id;
   slider.value=i;slider.disabled=list.length===1;prev.disabled=i===0;next.disabled=i===list.length-1;
   slots.forEach((slot,j)=>{const b=slot.querySelector('.book-object');slot.classList.toggle('is-active',j===i);b.tabIndex=j===i?0:-1;b.setAttribute('aria-label',j===i?'開啟食譜 '+list[j].name+'，按左右鍵選書':'選擇食譜 '+list[j].name);if(j===i)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});
 }
 function syncView(){views.forEach(b=>{b.classList.toggle('on',b.dataset.view===view);if(b.dataset.view==='free')b.setAttribute('aria-pressed',view==='free')});track.classList.toggle('free-mode',view==='free');display.querySelector('#flowModeHint').textContent=view==='free'?'拖曳中央書本自由旋轉；再滑動旁邊的書即可選書。':'選好書後，也可以查看書脊與封底。'}
 function paint(force=false){
   if(!track.isConnected)return;
   const mid=track.scrollLeft+track.clientWidth/2;
   let best=0,dist=Infinity;slots.forEach((slot,j)=>{let d=Math.abs(mid-(slot.offsetLeft+slot.offsetWidth/2));if(d<dist){dist=d;best=j}});
   if(best!==i||force)selectedUpdate(best);
   slots.forEach((slot,j)=>{let d=(slot.offsetLeft+slot.offsetWidth/2-mid)/Math.max(1,slot.offsetWidth+14);d=Math.max(-3,Math.min(3,d));
    const b=slot.querySelector('.book-object'),isActive=j===i,away=Math.abs(d),scale=1-Math.min(.31,away*.16),baseYaw=Math.max(-44,Math.min(44,-d*33));
    slot.style.setProperty('--flow-scale',scale);slot.style.setProperty('--flow-light',String(Math.max(.55,1-away*.14)));slot.style.zIndex=String(12-Math.round(away*3));
    const rY=isActive?((view==='front'?baseYaw:view==='spine'?90:view==='back'?180:yaw)):baseYaw;
    const rX=isActive&&view==='free'?pitch:4;b.style.transform='rotateY('+rY+'deg) rotateX('+rX+'deg)';
   });
 }
 function schedule(){if(!raf)raf=requestAnimationFrame(()=>{raf=0;paint()})}
 function go(j,behavior=reduced?'instant':'smooth'){
   desiredIndex=Math.max(0,Math.min(list.length-1,j));view='front';yaw=0;pitch=4;syncView();track.scrollTo({left:center(desiredIndex),behavior});if(behavior==='instant')paint(true);
 }
 function resize(){if(!track.isConnected)return;const keep=i;track.style.setProperty('--flow-card',Math.min(260,Math.max(156,track.clientWidth*.4))+'px');go(keep,'instant')}
 selectedUpdate(i);syncView();resize();display.flowObserver=new ResizeObserver(()=>resize());display.flowObserver.observe(track);
 track.addEventListener('scroll',()=>{schedule();clearTimeout(scrollTimer);scrollTimer=setTimeout(()=>{desiredIndex=i},160)},{passive:true});
 views.forEach(b=>b.onclick=()=>{view=b.dataset.view;if(view==='free'){yaw=0;pitch=4}syncView();paint()});
 prev.onclick=()=>go(i-1);next.onclick=()=>go(i+1);slider.oninput=()=>go(Number(slider.value),'instant');
 track.addEventListener('wheel',e=>{
   if(e.ctrlKey||e.metaKey||list.length<2)return;
   const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;if(!d)return;
   const direction=d>0?1:-1;let target=desiredIndex;
   if((target<=0&&direction<0)||(target>=list.length-1&&direction>0)){wheelSum=0;return;}
   e.preventDefault();let t=performance.now();if(t-wheelStamp>190||Math.sign(wheelSum)!==direction)wheelSum=0;wheelStamp=t;wheelSum+=d*(e.deltaMode===1?22:e.deltaMode===2?150:1);
   if(Math.abs(wheelSum)>=34&&t-lastWheelStep>235){wheelSum=0;lastWheelStep=t;go(target+direction)}
 },{passive:false});
 track.addEventListener('pointerdown',e=>{
   if(e.button!==0&&e.pointerType==='mouse')return;
   const slot=e.target.closest('.flow-slot'),j=slot?Number(slot.dataset.flowIndex):-1;
   const turn=view==='free'&&j===i&&!!e.target.closest('.book-object');
   if(!turn&&e.pointerType!=='mouse')return; // Native touch scroll for the bookshelf.
   drag={id:e.pointerId,x:e.clientX,y:e.clientY,startLeft:track.scrollLeft,yaw,pitch,j,turn,moved:false};
   if(turn){track.setPointerCapture(e.pointerId);track.classList.add('turning-book');e.preventDefault()}
 });
 track.addEventListener('pointermove',e=>{
   if(!drag||e.pointerId!==drag.id)return;let dx=e.clientX-drag.x,dy=e.clientY-drag.y;
   if(!drag.moved&&Math.abs(dx)+Math.abs(dy)>7){drag.moved=true;track.setPointerCapture(e.pointerId);track.classList.add('flow-dragging')}
   if(!drag.moved)return;e.preventDefault();
   if(drag.turn){yaw=drag.yaw+dx*1.3;pitch=Math.max(-36,Math.min(36,drag.pitch-dy*.42));paint()}else{track.scrollLeft=drag.startLeft-dx;schedule()}
 });
 function endDrag(e,cancelled=false){
   if(!drag||e.pointerId!==drag.id)return;const d=drag;drag=null;track.classList.remove('flow-dragging','turning-book');
   if(d.moved){suppressClick=true;setTimeout(()=>suppressClick=false,220);if(!d.turn){paint();go(i)}}
   else if(d.turn&&!cancelled){suppressClick=true;setTimeout(()=>suppressClick=false,220);openRecipe(list[i].id)}
 }
 track.addEventListener('pointerup',e=>endDrag(e));track.addEventListener('pointercancel',e=>endDrag(e,true));
 track.addEventListener('click',e=>{if(suppressClick){e.preventDefault();return}const slot=e.target.closest('.flow-slot');if(!slot)return;const j=Number(slot.dataset.flowIndex);if(j!==i)go(j);else openRecipe(list[i].id)});
 track.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();if(view==='free'&&e.target.closest('.book-object')){yaw+=e.key==='ArrowRight'?45:-45;paint()}else go(i+(e.key==='ArrowRight'?1:-1))}else if(e.key==='Enter'||e.key===' '){e.preventDefault();openRecipe(list[i].id)}else if(e.key==='Home'||e.key==='End'){e.preventDefault();go(e.key==='Home'?0:list.length-1)}});
}

function renderRecipes(){renderSpotlight(matchingRecipes());updateFav()}
function inspectBook(id){selectedBook=id;renderSpotlight();document.querySelector('#libraryTop')?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth",block:"start"});document.querySelector('.flow-slot.is-active .spotlight-book')?.focus({preventScroll:true})}
const merchandise=[
 {id:'plush',name:'PURU 絨毛吊飾',en:'Plush Charm',desc:'奶油白短絨毛、黑色立體皇冠、大湯匙與銀色吊環。',spec:'約 10–12 cm｜短絨毛與金屬配件（概念）',price:290,image:'plush'},
 {id:'acrylic',name:'PURU 壓克力吊飾',en:'Acrylic Keyring',desc:'透明粉紅壓克力與白色角色輪廓，掛上包包就能帶 PURU 一起冒險。',spec:'約 6 cm｜透明壓克力、銀色扣環（概念）',price:150,image:0},
 {id:'tote',name:'PURU 帆布袋',en:'Canvas Tote',desc:'奶油色帆布搭配粉紅提把，讓日常收納充滿甜蜜。',spec:'約 34 × 36 cm｜棉帆布（概念）',price:450,image:1},
 {id:'mug',name:'PURU 咖啡杯',en:'Ceramic Mug',desc:'奶油白杯身、粉色把手與角色印刷，為每天的咖啡時光加點快樂。',spec:'約 300 ml｜陶瓷（概念）',price:330,image:2},
 {id:'stickers',name:'PURU 角色貼紙組',en:'Sticker Collection',desc:'布丁小店長的可愛身影，收錄皇冠、湯匙及原創角色圖案。',spec:'約 A6｜霧面貼紙（概念）',price:85,image:3}
];
function merchPhoto(m){return m.image==='plush'?'<img src="assets/plush.png" alt="'+m.name+'商品概念圖">':'<div class="merch-photo" role="img" aria-label="'+m.name+'商品概念圖" style="--mx:'+m.image%2*100+'%;--my:'+Math.floor(m.image/2)*100+'%"></div>'}
let merchSelected='plush';
function goods(){return pageHero("PURU GOODS.","周邊商品","把布丁小店長帶在身邊，讓日常也有一點甜。")+'<section class="section merch-showcase" id="merchShowcase"><div id="merchView"></div><div class="merch-collection"><div class="section-head"><h2>THE<br>COLLECTION.<span>角色收藏系列</span></h2></div><div class="merch-grid">'+merchandise.map(m=>'<button class="merch-card" data-merch="'+m.id+'" aria-label="展示 '+m.name+'"><div class="photo-frame">'+merchPhoto(m)+'</div><h3>'+m.name+'</h3><p>'+m.en+'</p><span class="shop-price">NT$ '+m.price+'</span><span>360° 查看商品</span></button>').join("")+'</div><p class="notice">原創商品概念圖與八方向旋轉視圖。價格為品牌擬定售價，尚未正式販售。</p></div></section>'}
function renderMerch(id=merchSelected){
 merchSelected=id;const m=merchandise.find(x=>x.id===id)||merchandise[0],el=document.querySelector('#merchView');if(!el)return;
 if(window.merchRenderer)window.merchRenderer.destroy();
 el.innerHTML='<div class="merch-detail"><div class="merch-stage photo-turntable"><div class="turntable-picture" id="merchTurntable" tabindex="0" role="slider" aria-label="'+m.name+' 360 度商品視角" aria-valuemin="0" aria-valuemax="315" aria-valuenow="0" aria-valuetext="正面"><div class="turntable-image" role="img" aria-label="'+m.name+' 正面"></div><div class="turntable-loading" aria-live="polite">載入商品視角…</div><div class="turntable-badge">360° VIEW</div></div><div class="turntable-caption"><span id="merchAngleName">正面</span><span id="merchAngleValue">0°</span></div><div class="turntable-range"><input id="merchAngle" type="range" min="0" max="315" step="45" value="0" aria-label="旋轉角度"></div><p class="merch-hint">左右拖曳旋轉 · 滑桿或方向鍵切換 8 個角度</p><div class="merch-controls"><button data-rotate="-1">向左旋轉</button><button id="merchReset">正面</button><button data-rotate="1">向右旋轉</button><button id="merchAuto" aria-pressed="false">自動旋轉</button></div></div><div class="merch-info"><div class="eyebrow">'+m.en+'</div><h2>'+m.name+'</h2><p>'+m.desc+'</p><p class="footnote">'+m.spec+'</p><p class="shop-price merch-price">NT$ '+m.price+'</p><h3 class="reference-title">原商品設計</h3><div class="merch-reference">'+merchPhoto(m)+'</div><p class="footnote">旋轉視角依原圖重製，以八個攝影風格角度呈現材質及輪廓。未有實物照片的背面為推估示意，並非可輸出的精確 3D 網格模型。</p></div></div>';
 const stage=el.querySelector('#merchTurntable'),img=stage.querySelector('.turntable-image'),status=stage.querySelector('.turntable-loading'),angleInput=el.querySelector('#merchAngle'),auto=el.querySelector('#merchAuto');let index=0,timer=0,drag=null,destroyed=false;
 const names=['正面','右前方','右側','右後方','背面','左後方','左側','左前方'];
 function draw(k){if(destroyed)return;index=(k%8+8)%8;img.style.backgroundPosition=(index%4)*100/3+'% '+Math.floor(index/4)*100+'%';const name=names[index],deg=index*45;stage.setAttribute('aria-valuenow',deg);stage.setAttribute('aria-valuetext',name+' '+deg+' 度');img.setAttribute('aria-label',m.name+' '+name);el.querySelector('#merchAngleName').textContent=name;el.querySelector('#merchAngleValue').textContent=deg+'°';angleInput.value=deg}
 function stop(){if(timer){clearInterval(timer);timer=0}auto.setAttribute('aria-pressed','false');auto.textContent='自動旋轉'}
 function step(d){stop();draw(index+d)}
 auto.onclick=()=>{if(timer)stop();else{auto.setAttribute('aria-pressed','true');auto.textContent='暫停旋轉';draw(index+1);timer=setInterval(()=>draw(index+1),210)}}
 el.querySelectorAll('[data-rotate]').forEach(b=>b.onclick=()=>step(Number(b.dataset.rotate)));
 el.querySelector('#merchReset').onclick=()=>{stop();draw(0)};
 angleInput.oninput=()=>{stop();draw(Number(angleInput.value)/45)};
 stage.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();stop();draw(e.key==='Home'?0:e.key==='End'?7:index+(e.key==='ArrowRight'?1:-1))}});
 stage.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;stop();drag={id:e.pointerId,x:e.clientX,y:e.clientY,i:index,active:false};});
 stage.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.active&&Math.abs(dx)>8&&Math.abs(dx)>Math.abs(dy)){drag.active=true;stage.setPointerCapture(e.pointerId);stage.classList.add('rotating')}if(drag.active){e.preventDefault();draw(drag.i+Math.round(dx/36))}});
 const end=e=>{if(drag?.id===e.pointerId){drag=null;stage.classList.remove('rotating')}};stage.addEventListener('pointerup',end);stage.addEventListener('pointercancel',end);stage.addEventListener('lostpointercapture',end);
 const source='assets/turntable-'+m.id+'.png',atlas=new Image();
 atlas.onload=()=>{if(destroyed)return;img.style.backgroundImage='url("'+source+'")';status.hidden=true;stage.classList.add('loaded');draw(0)};
 atlas.onerror=()=>{if(destroyed)return;status.textContent='旋轉圖載入失敗，請參見右方原商品圖。';stage.classList.add('load-failed');el.querySelectorAll('.merch-controls button,.turntable-range input').forEach(b=>b.disabled=true)};
 atlas.src=source;
 window.merchRenderer={destroy(){destroyed=true;stop();atlas.onload=null;atlas.onerror=null},rotate:step,reset(){stop();draw(0)}};
 document.querySelectorAll('[data-merch]').forEach(b=>b.classList.toggle('active',b.dataset.merch===id))
}

function menuPage(){return pageHero("SWEET SHOP.","商品販售","招牌布丁、焦糖布丁拿鐵、鮮萃咖啡粒、氣泡飲與手作蛋糕。把甜蜜帶入日常。")+'<section class="section"><div class="intro-grid"><div class="photo-frame"><img src="assets/coffee.png" alt="PURU 造型鮮萃咖啡粒的原創粉紅精裝禮盒概念圖"></div><div class="feature-text"><div class="eyebrow">PURU COFFEE BITES</div><h2>BREW<br>THE JOY.</h2><h3>布丁造型鮮萃咖啡粒</h3><p>把 PURU 的布丁輪廓融入咖啡粒與粉紅禮盒，規劃為沖泡型咖啡商品，讓早晨的第一杯咖啡也能充滿驚喜。</p><p class="footnote">10 入精裝盒 · NT$ 450｜商品開發提案，實際沖泡規格待確認。</p><button class="cta" data-product="2">查看商品概念</button></div></div></section><section class="section pink split-top"><div class="section-head"><h2>OUR MENU.<span>甜點與飲品全系列</span></h2></div><div class="filters" id="menuFilters">'+["全部","招牌布丁","咖啡","飲品","蛋糕","烘焙甜點"].map(c=>'<button data-menu-filter="'+c+'" class="'+(menuFilter===c?'on':'')+'">'+c+'</button>').join("")+'</div><p class="notice">價格參考 CAMA Café 價位帶擬定，以新台幣計價；尚未正式販售。</p><div class="product-grid" id="menuGrid"></div></section>'}
function renderMenu(){let grid=document.querySelector('#menuGrid');if(grid)grid.innerHTML=menu.filter(p=>menuFilter==="全部"||p.cat===menuFilter).map(productCard).join("")}
function route(){let id=location.hash.slice(1)||"home";if(!["home","about","recipes","fortune","goods","menu"].includes(id))id="home";dialog.open&&dialog.close();document.querySelector('#libraryDisplay')?.flowObserver?.disconnect();if(window.merchRenderer){window.merchRenderer.destroy();window.merchRenderer=null}document.body.classList.toggle("welcome-route",id==="home");document.body.classList.toggle("library-route",id==="recipes");document.querySelectorAll('[data-link]').forEach(a=>a.classList.toggle('active',a.dataset.link===id));document.querySelector('.topbar nav').classList.remove('open');app.innerHTML=({home,about,recipes:recipePage,fortune:fortunePage,goods,menu:menuPage})[id]();if(id==="recipes"){const search=document.querySelector('#recipeSearch');search.value=query;renderRecipes();search.oninput=e=>{query=e.target.value;renderRecipes()};document.querySelector('#recipeCategory').onchange=e=>{filter=e.target.value;renderRecipes()}}else if(id==="fortune"){mountFortune()}else if(id==="menu"){renderMenu()}else if(id==="goods"){renderMerch()}else if(id==="home"){let m=document.querySelector('#mascot'),i=document.querySelector('#mascotImg');i.onerror=()=>{if(i.getAttribute('src')!=="assets/logo.webp"){m.classList.add('mascot-fallback');i.src="assets/logo.webp"}};let entering=false;const enter=e=>{e?.preventDefault();if(entering)return;entering=true;document.querySelector('#entryHint').textContent={zh:'ㄉㄨㄞ～出發囉！',en:'Jiggle, let’s go!',ja:'ぷるん、出発！',ko:'출발!' }[greeting];const scene=document.querySelector('.welcome-only');i.classList.remove('jiggle');void i.offsetWidth;i.classList.add('jiggle');document.querySelector('#hello').textContent={zh:"Puru Puru！準備進店囉！",en:"Puru Puru! Let's go!",ja:"ぷるぷる！",ko:"푸루푸루!"}[greeting];sound("door");const next=()=>{if(!scene.isConnected)return;scene.classList.add('welcome-leaving');setTimeout(()=>{if(scene.isConnected)location.hash='about'},matchMedia('(prefers-reduced-motion: reduce)').matches?0:210)};if(matchMedia('(prefers-reduced-motion: reduce)').matches)next();else{let done=false;const finish=()=>{if(done)return;done=true;next()};i.addEventListener('animationend',finish,{once:true});setTimeout(finish,960)}};m.onclick=enter;document.querySelector('#welcomeSound').onclick=toggleSound;const pause=document.querySelector('#pauseWelcomeMarquee');pause.onclick=()=>{let stop=pause.getAttribute('aria-pressed')!=='true';pause.setAttribute('aria-pressed',stop);pause.setAttribute('aria-label',stop?'播放跑馬燈':'暫停跑馬燈');pause.textContent=stop?'▶':'Ⅱ';document.querySelector('.marquee-track').classList.toggle('marquee-stop',stop)};syncSound();document.querySelectorAll('[data-lang]').forEach(b=>{b.classList.toggle('on',b.dataset.lang===greeting);b.onclick=()=>{greeting=b.dataset.lang;setSiteLanguage(greeting);document.querySelector('#hello').textContent=greetings[greeting];document.querySelector('#entryHint').textContent=entryHints[greeting];document.querySelectorAll('[data-lang]').forEach(x=>x.classList.toggle('on',x===b))}})}bindBooks(app);updateFav();syncSiteControls();localizePage();window.scrollTo({top:0,behavior:"instant"})}
function bindBooks(root){root.querySelectorAll('.book-object').forEach(el=>{
 if(el.dataset.bound||el.closest('.coverflow-track'))return;el.dataset.bound="1";let down=false,sx=0,sy=0,rx=5,ry=el.classList.contains('spotlight-book')?-22:-16,moved=false;
 const draw=()=>el.style.transform='rotateY('+ry+'deg) rotateX('+rx+'deg)';
 draw();
 el.setBookView=view=>{rx=5;ry=view==='spine'?90:view==='back'?180:0;draw()};
 el.onpointerdown=e=>{if(e.button!==0&&e.pointerType==="mouse")return;down=true;sx=e.clientX;sy=e.clientY;moved=false;el.setPointerCapture(e.pointerId);el.style.transition='none'};
 el.onpointermove=e=>{if(!down)return;let dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)+Math.abs(dy)>7)moved=true;el.style.transform='rotateY('+(ry+dx*1.25)+'deg) rotateX('+Math.max(-35,Math.min(35,rx-dy*.36))+'deg)'};
 el.onpointerup=e=>{if(!down)return;down=false;el.style.transition='transform .5s cubic-bezier(.22,.8,.23,1)';ry=(ry+(e.clientX-sx)*1.25)%360;rx=Math.max(-35,Math.min(35,rx-(e.clientY-sy)*.36));if(!moved)openRecipe(el.dataset.book);else draw()};
 el.onpointercancel=()=>{down=false;el.style.transition='';draw()};
 el.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openRecipe(el.dataset.book)}else if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();ry+=e.key==="ArrowLeft"?-45:45;draw()}};
})}
function safeClose(){if(dialog.open)dialog.close()}
document.querySelector('#close').onclick=safeClose;
dialog.addEventListener('click',e=>{if(e.target===dialog)safeClose()});
dialog.addEventListener('close',()=>{currentRecipe=null;readerFlipping=false;dialog.classList.remove('recipe-dialog','physical-reader');releaseVideo()});
function releaseVideo(){videoToken++;if(videoUrl){URL.revokeObjectURL(videoUrl);videoUrl=null}}
function showModal(){if(!dialog.open)dialog.showModal();dialog.scrollTop=0}
const FACE_COUNT=8;
function readerPageCount(){return readerMobile?FACE_COUNT:FACE_COUNT/2}
function openRecipe(id){
 const r=recipes.find(x=>x.id===id);if(!r)return;
 releaseVideo();currentRecipe=r;page=0;portion=1;checked=new Set();readerFlipping=false;readerMobile=matchMedia('(max-width:600px)').matches;
 dialog.classList.add('recipe-dialog','physical-reader');
 const animate=!matchMedia('(prefers-reduced-motion: reduce)').matches;
 dialogContent.innerHTML='<div class="book-toolbar"><div class="book-toolbar-title"><h2>'+r.name+'</h2><p>'+r.en+'</p></div><div class="book-tools"><button id="printRecipe" type="button">列印食譜</button><button data-fav="'+r.id+'" aria-label="收藏食譜" type="button">♡</button><button id="readerSound" aria-label="切換翻頁音效" type="button">♪ '+(soundOn?'音效開啟':'音效關閉')+'</button></div></div><div class="physical-book-wrap"><p class="paper-instruction">點左邊紙頁往回翻 · 點右邊紙頁往後翻</p><div class="reader-shell physical-shell" style="--book:'+clothColor(r)+'"><div class="reader physical-spread" id="physicalSpread" aria-label="食譜書頁"></div>'+(animate?'<div class="opening-cover" aria-hidden="true"><div class="opening-front">'+bookCover(r)+'</div><div class="opening-back"></div></div>':'')+'</div><div class="book-folio-status" id="bookFolioStatus" aria-live="polite"></div></div>';
 document.querySelector('#printRecipe').onclick=printRecipe;
 document.querySelector('#readerSound').onclick=()=>{toggleSound();document.querySelector('#readerSound').textContent='♪ '+(soundOn?'音效開啟':'音效關閉')};
 showModal();renderPage();updateFav();sound("page");
 const shell=document.querySelector('.physical-shell'),cover=shell.querySelector('.opening-cover');
 if(cover){readerFlipping=true;shell.classList.add('book-lifting');const finish=()=>{if(cover.isConnected){cover.remove();shell.classList.remove('book-lifting');readerFlipping=false}};cover.addEventListener('animationend',finish,{once:true});setTimeout(finish,1400)}
 const spread=document.querySelector('#physicalSpread');
 let touchStart=null,skipClickUntil=0,pointerStart=null;
 const interactive=e=>!!e.target.closest('a,button,input,label,textarea,select,video,audio,.video-panel');
 function clickDirection(e){
  if(interactive(e)||performance.now()<skipClickUntil||readerFlipping)return;
  if(pointerStart&&Math.hypot(e.clientX-pointerStart.x,e.clientY-pointerStart.y)>12)return;
  if((window.getSelection()?.toString()||'').trim())return;
  const leaf=e.target.closest('.physical-page');if(!leaf)return;
  let dir;if(readerMobile){const rect=leaf.getBoundingClientRect();dir=e.clientX-rect.left<rect.width/2?-1:1}else dir=leaf.dataset.side==='left'?-1:1;
  setPage(page+dir);
 }
 spread.addEventListener('pointerdown',e=>{pointerStart={x:e.clientX,y:e.clientY}});
 spread.addEventListener('click',clickDirection);
 spread.addEventListener('touchstart',e=>{if(interactive(e))return;const t=e.changedTouches[0];touchStart={x:t.clientX,y:t.clientY}},{passive:true});
 spread.addEventListener('touchend',e=>{if(!touchStart)return;const t=e.changedTouches[0],dx=t.clientX-touchStart.x,dy=t.clientY-touchStart.y;touchStart=null;if(interactive(e))return;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.35){skipClickUntil=performance.now()+400;setPage(page+(dx<0?1:-1))}},{passive:true});
 spread.addEventListener('touchcancel',()=>touchStart=null,{passive:true});
 spread.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('physical-page')){e.preventDefault();setPage(page+(e.target.dataset.side==='left'?-1:1))}});
}
function formatAmount(n){return Math.round(n*100)/100}
function ingredientsHtml(r,a,b){
 return '<ul class="ingredients">'+r.ing.slice(a,b).map((item,j)=>{const i=a+j;return '<li><label><input type="checkbox" data-check="'+i+'" '+(checked.has(i)?'checked':'')+'><span>'+item[0]+'</span><strong>'+formatAmount(item[1]*portion)+' '+item[2]+'</strong></label></li>'}).join("")+'</ul>';
}
function faceHtml(r,face){
 const mid=Math.ceil(r.ing.length/2),stepMid=Math.ceil(r.steps.length/2);
 const eyebrow='<div class="paper-kicker">PURU CAFÉ · HOME RECIPE</div>';
 switch(face){
  case 0:return '<div class="title-face"><div class="paper-kicker">THE HOME RECIPE COLLECTION</div><div class="paper-ornament"></div><h3>'+r.en+'</h3><p class="title-cn">'+r.name+'</p>'+photo(r.photo,r.name)+'<div class="paper-ornament"></div><p class="paper-edition">BAKE WITH PURU</p></div>';
  case 1:return eyebrow+'<h3>食譜介紹</h3><p class="intro-description">'+r.desc+'</p><dl class="recipe-facts"><div><dt>製作時間</dt><dd>'+r.time+'</dd></div><div><dt>難易度</dt><dd>'+r.level+'</dd></div><div><dt>食譜份量</dt><dd>約 '+formatAmount(r.serv*portion)+' 份</dd></div></dl><p>準備好材料與器具，跟著 PURU 在家動手做吧！</p><p class="footnote">本食譜為居家示範配方，尚未經 PURU Café 實作驗證。</p>';
  case 2:return eyebrow+'<h3>食材清單</h3><div class="portion"><b>份量：'+formatAmount(r.serv*portion)+' 份</b><button id="less" aria-label="減少份量">−</button><button id="more" aria-label="增加份量">＋</button></div><p class="paper-small">準備完成的食材可以打勾。</p>'+ingredientsHtml(r,0,mid);
  case 3:return eyebrow+'<h3>食材清單（續）</h3><p class="paper-small">目前份量：'+formatAmount(r.serv*portion)+' 份</p>'+ingredientsHtml(r,mid,r.ing.length)+'<p class="paper-small">備齊食材後，翻頁開始製作。</p>';
  case 4:return eyebrow+'<h3>製作步驟</h3><ol class="recipe-steps" start="1">'+r.steps.slice(0,stepMid).map(t=>'<li>'+t+'</li>').join("")+'</ol>';
  case 5:return eyebrow+'<h3>製作步驟（續）</h3><ol class="recipe-steps" start="'+(stepMid+1)+'">'+r.steps.slice(stepMid).map(t=>'<li>'+t+'</li>').join("")+'</ol><p class="paper-small">完成囉！享受親手製作的甜點。</p>';
  case 6:return eyebrow+'<h3>PURU 小技巧</h3><div class="recipe-note"><h4>成功技巧</h4><p>'+r.tip+'</p></div><div class="recipe-note"><h4>保存方式</h4><p>'+r.keep+'</p></div>';
  default:return eyebrow+'<h3>教學影片</h3><div class="video-panel"><div id="videoArea"><p>教學影片準備中</p></div><label for="videoUpload">匯入自己的教學影片（MP4）</label><input id="videoUpload" type="file" accept="video/mp4,.mp4"><p class="footnote">只有自己拍攝或取得授權的影片才能匯入。影片保存在此瀏覽器，不會上傳到網站伺服器。完成匯入後即可播放與下載。</p></div>';
 }
}
function paperMarkup(r,face,side){
 const canTurn=readerMobile?(page>0||page<readerPageCount()-1):side==='left'?page>0:page<readerPageCount()-1;
 const label=readerMobile?'單頁食譜，點擊左半部往回翻，右半部往後翻':side==='left'?(canTurn?'左頁，點擊往回翻':'左頁，已到書首'):(canTurn?'右頁，點擊往後翻':'右頁，已到書末');
 return '<section class="page-paper physical-page '+side+'-page'+(canTurn?' can-turn':'')+'" data-side="'+side+'" tabindex="0" role="group" aria-label="'+label+'"><div class="paper-body">'+faceHtml(r,face)+'</div><div class="physical-folio"><span>PURU CAFÉ</span><span>'+String(face+1).padStart(2,'0')+'</span></div></section>';
}
function renderPage(){
 const r=currentRecipe,spread=document.querySelector('#physicalSpread');if(!r||!spread)return;
 spread.classList.toggle('portrait-reader',readerMobile);
 const shell=spread.closest('.physical-shell');shell.classList.toggle('portrait-shell',readerMobile);
 spread.innerHTML=readerMobile?paperMarkup(r,page,'single'):paperMarkup(r,page*2,'left')+paperMarkup(r,page*2+1,'right');
 document.querySelector('.paper-instruction').textContent=readerMobile?'點紙頁左半部往回翻 · 點右半部往後翻':'點左邊紙頁往回翻 · 點右邊紙頁往後翻';
 const status=document.querySelector('#bookFolioStatus');status.textContent=readerMobile?(page+1)+' / '+FACE_COUNT:'第 '+(page*2+1)+'–'+(page*2+2)+' 頁 / 共 '+FACE_COUNT+' 頁';
 const less=spread.querySelector('#less'),more=spread.querySelector('#more');
 if(less)less.onclick=()=>{portion=Math.max(.5,portion-.5);renderPage()};
 if(more)more.onclick=()=>{portion=Math.min(5,portion+.5);renderPage()};
 spread.querySelectorAll('[data-check]').forEach(x=>x.onchange=()=>{let n=Number(x.dataset.check);x.checked?checked.add(n):checked.delete(n)});
 const upload=spread.querySelector('#videoUpload');
 if(upload){let tok=++videoToken;loadVideo(r.id).then(file=>{if(videoToken===tok&&currentRecipe?.id===r.id&&document.querySelector('#videoArea')&&file)displayVideo(file)}).catch(()=>{});
  upload.onchange=async e=>{let file=e.target.files[0];if(!file)return;if(!file.name.toLowerCase().endsWith('.mp4')&&file.type!=='video/mp4'){toast('請選擇 MP4 影片');return}const token=videoToken;try{await putVideo(r.id,file);toast('影片已儲存於這個瀏覽器')}catch{toast('影片可播放，但瀏覽器儲存失敗')}if(token===videoToken&&currentRecipe?.id===r.id&&document.querySelector('#videoArea'))displayVideo(file)};
 }
 updateFav();
}
function clonePaper(source){
 const c=source.cloneNode(true);c.removeAttribute('tabindex');c.removeAttribute('role');c.removeAttribute('aria-label');c.removeAttribute('data-side');c.setAttribute('aria-hidden','true');c.inert=true;
 c.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));c.querySelectorAll('[for]').forEach(el=>el.removeAttribute('for'));c.querySelectorAll('[tabindex]').forEach(el=>el.removeAttribute('tabindex'));
 c.querySelectorAll('input').forEach(el=>{el.disabled=true});c.querySelectorAll('button').forEach(el=>el.disabled=true);
 c.querySelectorAll('video,audio').forEach(el=>{const box=document.createElement('div');box.className='turn-media-placeholder';box.textContent='教學影片';el.replaceWith(box)});
 return c;
}
function setPage(n){
 if(n<0||n>=readerPageCount()||n===page||readerFlipping||!currentRecipe)return;
 const spread=document.querySelector('#physicalSpread'),shell=spread?.closest('.physical-shell');if(!spread||!shell)return;
 const forward=n>page,animate=!matchMedia('(prefers-reduced-motion: reduce)').matches;
 const oldPages=[...spread.querySelectorAll('.physical-page')],oldHeight=spread.getBoundingClientRect().height;
 const oldTurn=animate?clonePaper(readerMobile?oldPages[0]:oldPages[forward?1:0]):null;
 const oldStay=animate&&!readerMobile?clonePaper(oldPages[forward?0:1]):null;
 releaseVideo();page=n;renderPage();sound("page");
 if(!animate)return;
 const newPages=[...spread.querySelectorAll('.physical-page')],newTurn=clonePaper(readerMobile?newPages[0]:newPages[forward?0:1]);
 readerFlipping=true;
 const leaf=document.createElement('div');leaf.className='turning-leaf physical-leaf '+(forward?'forward':'backward')+(readerMobile?' portrait-leaf':'');leaf.setAttribute('aria-hidden','true');leaf.inert=true;
 const front=document.createElement('div'),back=document.createElement('div');front.className='leaf-front';back.className='leaf-back';
 if(forward||readerMobile){front.append(oldTurn);back.append(newTurn)}else{front.append(newTurn);back.append(oldTurn)}
 leaf.append(front,back);
 let hold=null;
 if(oldStay){hold=document.createElement('div');hold.className='held-leaf '+(forward?'held-left':'held-right');hold.setAttribute('aria-hidden','true');hold.inert=true;hold.append(oldStay);shell.append(hold)}
 shell.append(leaf);shell.classList.add('is-turning');
 // Freeze the visible paper size while the content-bearing leaf is moving.
 spread.style.minHeight=Math.max(oldHeight,spread.getBoundingClientRect().height)+'px';
 const finish=()=>{if(!leaf.isConnected)return;leaf.remove();hold?.remove();shell.classList.remove('is-turning');spread.style.minHeight='';readerFlipping=false};
 if(!readerMobile){curlPaper(leaf,forward,finish)}else{leaf.addEventListener('animationend',finish,{once:true});setTimeout(finish,1050);}
}
window.addEventListener('resize',()=>{
 if(!dialog.open||!currentRecipe||readerFlipping)return;
 const mobile=matchMedia('(max-width:600px)').matches;if(mobile===readerMobile)return;
 releaseVideo();page=mobile?page*2:Math.floor(page/2);readerMobile=mobile;renderPage()
});

function openDB(){return new Promise((res,rej)=>{const q=indexedDB.open('puru-video-db',1);q.onupgradeneeded=()=>q.result.createObjectStore('videos');q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)})}
async function loadVideo(id){let db=await openDB();return new Promise((res,rej)=>{let q=db.transaction('videos').objectStore('videos').get(id);q.onsuccess=()=>{res(q.result);db.close()};q.onerror=()=>{rej(q.error);db.close()}})}
async function putVideo(id,file){let db=await openDB();return new Promise((res,rej)=>{let t=db.transaction('videos','readwrite');t.objectStore('videos').put(file,id);t.oncomplete=()=>{db.close();res()};t.onerror=()=>{db.close();rej(t.error)}})}
async function deleteVideo(id){let db=await openDB();return new Promise((res,rej)=>{let t=db.transaction('videos','readwrite');t.objectStore('videos').delete(id);t.oncomplete=()=>{db.close();res()};t.onerror=()=>{db.close();rej(t.error)}})}
function displayVideo(file){let el=document.querySelector('#videoArea');if(!el)return;if(videoUrl)URL.revokeObjectURL(videoUrl);videoUrl=URL.createObjectURL(file);el.innerHTML='<video controls preload="metadata" playsinline></video><div><a id="downloadVideo">下載 MP4</a> <button id="removeVideo">移除影片</button></div>';el.querySelector('video').src=videoUrl;const a=el.querySelector('#downloadVideo');a.href=videoUrl;a.download=file.name||currentRecipe.id+'.mp4';el.querySelector('#removeVideo').onclick=async()=>{let id=currentRecipe.id;try{await deleteVideo(id);releaseVideo();renderPage();toast('已移除本機影片')}catch{toast('無法移除影片')}}}
function printRecipe(){const r=currentRecipe;if(!r)return;const p=document.createElement('div');p.className='print-layout';p.innerHTML='<h1>PURU CAFÉ. — '+r.name+'</h1><p>'+r.en+' · '+r.time+' · '+formatAmount(r.serv*portion)+' 份</p><h2>食材</h2><ul>'+r.ing.map(i=>'<li>'+i[0]+'　'+formatAmount(i[1]*portion)+' '+i[2]+'</li>').join("")+'</ul><h2>製作步驟</h2><ol>'+r.steps.map(s=>'<li>'+s+'</li>').join("")+'</ol><h2>PURU 小技巧</h2><p>'+r.tip+'</p><h2>保存方式</h2><p>'+r.keep+'</p><p>居家示範配方，尚未經 PURU Café 實作驗證。</p>';document.body.appendChild(p);localizePage();window.print();p.remove()}
function openProduct(n){let p=menu[n];if(!p)return;dialog.classList.remove('recipe-dialog','physical-reader');currentRecipe=null;releaseVideo();dialogContent.innerHTML='<div class="modal-head"><h2>'+p.name+'</h2><p>'+p.en+' · 商品概念</p></div><div class="product-detail"><div class="photo-frame">'+productImage(p)+'</div><div><h3>'+p.name+'</h3><p>'+p.desc+'</p><p>'+p.notes+'</p><p class="shop-price"><b>NT$ '+p.price+'</b></p><p class="footnote">品牌擬定售價，尚未正式販售。</p>'+(p.recipe?'<button class="cta" data-recipe="'+p.recipe+'">在家動手做</button>':'')+'</div></div>';showModal();sound()}
document.querySelector('#saved').onclick=()=>{dialog.classList.remove('recipe-dialog','physical-reader');currentRecipe=null;releaseVideo();dialogContent.innerHTML='<div class="modal-head"><h2>我的甜點收藏</h2><p>收藏喜歡的食譜，隨時回來動手做。</p></div><div class="saved-list">'+(favorites.size?recipes.filter(r=>favorites.has(r.id)).map(r=>'<button data-recipe="'+r.id+'">'+r.name+' · '+r.en+'</button>').join(""):'<p>還沒有收藏的食譜。</p><a class="cta" href="#recipes" id="savedGo">探索食譜</a>')+'</div>';showModal();document.querySelector('#savedGo')?.addEventListener('click',()=>dialog.close())};
document.addEventListener('click',e=>{let b=e.target.closest('[data-fav],[data-recipe],[data-product],[data-filter],[data-menu-filter],[data-inspect],[data-merch]');if(!b)return;if(b.dataset.inspect)inspectBook(b.dataset.inspect);if(b.dataset.merch){renderMerch(b.dataset.merch);document.querySelector('#merchShowcase').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}if(b.dataset.fav)toggleFav(b.dataset.fav);if(b.dataset.recipe)openRecipe(b.dataset.recipe);if(b.dataset.product!==undefined)openProduct(Number(b.dataset.product));if(b.dataset.filter){filter=b.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('on',x===b));renderRecipes()}if(b.dataset.menuFilter){menuFilter=b.dataset.menuFilter;document.querySelectorAll('[data-menu-filter]').forEach(x=>x.classList.toggle('on',x===b));renderMenu()}if(b.dataset.page!==undefined)setPage(Number(b.dataset.page))});
document.addEventListener('keydown',e=>{if(!dialog.open||!currentRecipe||['INPUT','TEXTAREA','VIDEO'].includes(document.activeElement?.tagName))return;if(e.key==='ArrowRight'){e.preventDefault();setPage(page+1)}else if(e.key==='ArrowLeft'){e.preventDefault();setPage(page-1)}});
window.addEventListener('hashchange',route);route();

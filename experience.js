const musicEl=document.getElementById('cafeMusic');
let musicWanted=false;try{musicWanted=localStorage.getItem('puru-music')==='on'}catch{}
musicEl.volume=.32;
function syncSiteControls(){
 document.querySelectorAll('[data-music]').forEach(b=>{const on=!musicEl.paused;b.textContent=on?'♫ MUSIC ON':'♫ MUSIC OFF';b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'關閉背景音樂':'開啟背景音樂');b.title=on?'Music on':'Music off'});
 const select=document.getElementById('siteLanguage');if(select)select.value=siteLanguage;
 document.querySelectorAll('[data-lang]').forEach(b=>{b.classList.toggle('on',b.dataset.lang===siteLanguage);b.setAttribute('aria-pressed',b.dataset.lang===siteLanguage)});
}
function tryMusic(){if(musicWanted&&musicEl.paused)musicEl.play().catch(()=>syncSiteControls())}
document.addEventListener('click',e=>{if(e.target.closest('[data-music]')){musicWanted=!musicWanted||musicEl.paused;if(musicWanted)tryMusic();else musicEl.pause();try{localStorage.setItem('puru-music',musicWanted?'on':'off')}catch{}syncSiteControls()}else if(musicWanted)tryMusic()});
musicEl.addEventListener('play',syncSiteControls);musicEl.addEventListener('pause',syncSiteControls);musicEl.addEventListener('error',()=>{musicWanted=false;syncSiteControls()});
document.getElementById('siteLanguage').addEventListener('change',e=>{setSiteLanguage(e.target.value);if(typeof greeting!=='undefined')greeting=siteLanguage});
function curlPaper(leaf,forward,finish){
 const front=leaf.querySelector('.leaf-front .physical-page'),back=leaf.querySelector('.leaf-back .physical-page');
 const W=leaf.clientWidth,H=leaf.clientHeight;if(!W||!H||!front||!back){finish();return}
 // A sheet is represented by adjacent tangent strips on a continuously bent surface.
 // Front and reverse each retain the original printed page, clipped per slice.
 localizePage();const N=18,D=W/N,segments=[];
 leaf.classList.add('curl-leaf');
 for(let k=0;k<N;k++){
  const seg=document.createElement('div');seg.className='curl-strip';seg.style.width=(D+.48)+'px';
  for(const [src,isBack] of [[front,false],[back,true]]){
   const face=document.createElement('div');face.className='curl-face'+(isBack?' back-face':'');
   const clone=clonePaper(src);clone.style.width=W+'px';clone.style.left=-(isBack?(N-1-k)*D:k*D)+'px';clone.style.height=H+'px';face.append(clone);seg.append(face);
  }
  leaf.append(seg);segments.push(seg);
 }
 const start=performance.now(),duration=880;
 function frame(now){
   if(!leaf.isConnected)return;
   const raw=Math.min(1,(now-start)/duration),p=forward?raw:1-raw;
   const eased=p*p*(3-2*p),bend=Math.sin(Math.PI*p)*1.12;
   let x=0,z=0;
   for(let k=0;k<N;k++){
    const v=(k+.5)/N,theta=-Math.PI*eased-bend*(v-.45);
    const seg=segments[k];
    seg.style.transform='translate3d('+x.toFixed(2)+'px,0,'+z.toFixed(2)+'px) rotateY('+theta+'rad)';
    seg.style.setProperty('--shade',String((.14+Math.abs(Math.sin(theta))*.6)*Math.sin(Math.PI*p)));
    x+=Math.cos(theta)*D;z-=Math.sin(theta)*D;
   }
   if(raw<1)requestAnimationFrame(frame);else finish();
 }
 requestAnimationFrame(frame);
}

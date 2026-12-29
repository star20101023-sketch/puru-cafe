/* Lightweight, original WebGL concept models. No external models or dependencies. */
(function(){
const PI=Math.PI, TAU=2*PI;
const sub=(a,b)=>a.map((v,i)=>v-b[i]), add=(a,b)=>a.map((v,i)=>v+b[i]), mul=(a,k)=>a.map(v=>v*k), dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], norm=a=>{let len=Math.hypot(...a)||1;return mul(a,1/len)};
const C={ivory:[.98,.94,.86],white:[1,.98,.94],pink:[.91,.38,.59],lightPink:[1,.65,.77],black:[.065,.055,.06],metal:[.70,.72,.73],gold:[.83,.69,.35],coffee:[.22,.09,.04]};
function createMerch3D(canvas,id){
 let gl=null;try{gl=canvas.getContext('webgl',{antialias:true,alpha:true,preserveDrawingBuffer:false})}catch{} const software=!gl,ctx2=software?canvas.getContext('2d'):null;if(software&&!ctx2)return null;
 const vert='attribute vec3 aP; attribute vec3 aN; attribute vec2 aUV; uniform float uYaw,uPitch,uScale,uAspect; varying vec3 vN; varying vec2 vUV; vec3 rotate(vec3 p){float c=cos(uYaw),s=sin(uYaw);vec3 q=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);float a=cos(uPitch),b=sin(uPitch);return vec3(q.x,a*q.y-b*q.z,b*q.y+a*q.z);} void main(){vec3 p=rotate(aP);vN=rotate(aN);vUV=aUV;gl_Position=vec4(p.x*uScale/uAspect,p.y*uScale,-p.z*0.14,1.0);}';
 const frag='precision mediump float; varying vec3 vN; varying vec2 vUV; uniform vec3 uColor;uniform sampler2D uTexture;uniform float uUseTex,uGloss;void main(){vec3 n=normalize(vN);vec3 l=normalize(vec3(-.55,.8,.9));float diff=max(dot(n,l),0.);float rim=max(dot(n,normalize(vec3(.6,.2,-.7))),0.);float shine=pow(max(dot(n,normalize(l+vec3(0.,0.,1.))),0.),24.);vec4 t=texture2D(uTexture,vUV);vec3 base=mix(uColor,t.rgb,uUseTex);gl_FragColor=vec4(base*(.48+.49*diff+.11*rim)+vec3(shine*uGloss*.37),1.);}';
 function shader(type,str){let sh=gl.createShader(type);gl.shaderSource(sh,str);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS)){gl.deleteShader(sh);return null}return sh}
 let vs,fs,prog,attr={},uni={};if(!software){vs=shader(gl.VERTEX_SHADER,vert);fs=shader(gl.FRAGMENT_SHADER,frag);if(!vs||!fs)return null;
 prog=gl.createProgram();gl.attachShader(prog,vs);gl.attachShader(prog,fs);gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))return null;
 gl.useProgram(prog);for(let k of ['aP','aN','aUV'])attr[k]=gl.getAttribLocation(prog,k);for(let k of ['uYaw','uPitch','uScale','uAspect','uColor','uTexture','uUseTex','uGloss'])uni[k]=gl.getUniformLocation(prog,k);
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clearColor(0,0,0,0);}
 const meshes=[];let disposed=false,raf=0,yaw=-.36,pitch=.12,targetYaw=yaw,scale=.39,defaultTexture=software?null:gl.createTexture();if(!software){
 gl.bindTexture(gl.TEXTURE_2D,defaultTexture);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([255,255,255,255]));}
 function mesh(data,color,gloss=.15,texture=null){if(software){meshes.push({data:new Float32Array(data),color,gloss,texture});return meshes.at(-1)}let buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);meshes.push({buf,n:data.length/8,color,gloss,texture});return meshes.at(-1)}
 function v(out,p,n,uv=[0,0]){out.push(...p,...n,...uv)}
 function quad(out,p0,p1,p2,p3,n,uv=[[0,0],[1,0],[1,1],[0,1]]){v(out,p0,n,uv[0]);v(out,p1,n,uv[1]);v(out,p2,n,uv[2]);v(out,p0,n,uv[0]);v(out,p2,n,uv[2]);v(out,p3,n,uv[3])}
 function box(center,size,col,gloss=.1,frontTex=null){let [x,y,z]=center,[a,b,c]=size.map(n=>n/2),out=[];let L=x-a,R=x+a,B=y-b,T=y+b,F=z+c,K=z-c;
 let fp=[[L,B,F],[R,B,F],[R,T,F],[L,T,F]];
 if(frontTex){let f=[];quad(f,...fp,[0,0,1]);mesh(f,col,gloss,frontTex)}else quad(out,...fp,[0,0,1]);
 quad(out,[R,B,K],[L,B,K],[L,T,K],[R,T,K],[0,0,-1]);
 quad(out,[R,B,F],[R,B,K],[R,T,K],[R,T,F],[1,0,0]);quad(out,[L,B,K],[L,B,F],[L,T,F],[L,T,K],[-1,0,0]);quad(out,[L,T,F],[R,T,F],[R,T,K],[L,T,K],[0,1,0]);quad(out,[L,B,K],[R,B,K],[R,B,F],[L,B,F],[0,-1,0]);mesh(out,col,gloss)}
 function ellipsoid(center,rad,col,gloss=.16){let out=[],rt=software?14:30,rs=software?9:18;function point(t,p){let n=[Math.sin(p)*Math.cos(t),Math.cos(p),Math.sin(p)*Math.sin(t)],q=add(center,n.map((v,i)=>v*rad[i]));return[q,norm(n.map((v,i)=>v/rad[i]))]}
 for(let i=0;i<rs;i++)for(let j=0;j<rt;j++){let a=point(TAU*j/rt,PI*i/rs),b=point(TAU*(j+1)/rt,PI*i/rs),c=point(TAU*(j+1)/rt,PI*(i+1)/rs),d=point(TAU*j/rt,PI*(i+1)/rs);for(let q of [a,b,c,a,c,d])v(out,q[0],q[1]);}mesh(out,col,gloss)}
 function cylinder(center,rBottom,rTop,h,col,gloss=.14,texture=null,flutes=0,caps=true,zRatio=1){let out=[],cap=[],N=software?28:72;function pt(theta,top){let r=(top?rTop:rBottom)*(1+flutes*Math.cos(12*theta));return [center[0]+Math.sin(theta)*r,center[1]+(top?h/2:-h/2),center[2]+Math.cos(theta)*r*zRatio]}function normal(theta){return norm([Math.sin(theta),(rBottom-rTop)/h,Math.cos(theta)/zRatio])}
 for(let j=0;j<N;j++){let a=-PI+TAU*j/N,b=-PI+TAU*(j+1)/N,p0=pt(a,false),p1=pt(b,false),p2=pt(b,true),p3=pt(a,true),n0=normal(a),n1=normal(b),u=j/N,U=(j+1)/N;v(out,p0,n0,[u,0]);v(out,p1,n1,[U,0]);v(out,p2,n1,[U,1]);v(out,p0,n0,[u,0]);v(out,p2,n1,[U,1]);v(out,p3,n0,[u,1]);if(caps){v(cap,[center[0],center[1]+h/2,center[2]],[0,1,0]);v(cap,p3,[0,1,0]);v(cap,p2,[0,1,0]);v(cap,[center[0],center[1]-h/2,center[2]],[0,-1,0]);v(cap,p1,[0,-1,0]);v(cap,p0,[0,-1,0]);}}
 mesh(out,col,gloss,texture);if(cap.length)mesh(cap,col,gloss)}
 function rod(a,b,r,col,gloss=.1){const axis=norm(sub(b,a)),base=norm(cross(axis,Math.abs(axis[1])>.95?[1,0,0]:[0,1,0])),base2=norm(cross(axis,base));let out=[],N=software?10:18;
 for(let j=0;j<N;j++){let t=j*TAU/N,u=(j+1)*TAU/N,n0=add(mul(base,Math.cos(t)),mul(base2,Math.sin(t))),n1=add(mul(base,Math.cos(u)),mul(base2,Math.sin(u))),p0=add(a,mul(n0,r)),p1=add(a,mul(n1,r)),p2=add(b,mul(n1,r)),p3=add(b,mul(n0,r));for(let q of [[p0,n0],[p1,n1],[p2,n1],[p0,n0],[p2,n1],[p3,n0]])v(out,q[0],q[1]);}mesh(out,col,gloss)}
 function torus(center,R,r,col,gloss=.3,plane='xy'){let out=[],N=software?28:60,M=software?8:14;function pt(t,p){let a=[Math.cos(t),Math.sin(t),0],b=[0,0,1],q=add(mul(a,R+r*Math.cos(p)),mul(b,r*Math.sin(p))),n=add(mul(a,Math.cos(p)),mul(b,Math.sin(p)));if(plane==='xz'){q=[q[0],q[2],q[1]];n=[n[0],n[2],n[1]]}return [add(center,q),n]}
 for(let i=0;i<N;i++)for(let j=0;j<M;j++){let a=pt(TAU*i/N,TAU*j/M),b=pt(TAU*(i+1)/N,TAU*j/M),c=pt(TAU*(i+1)/N,TAU*(j+1)/M),d=pt(TAU*i/N,TAU*(j+1)/M);for(let q of [a,b,c,a,c,d])v(out,q[0],q[1]);}mesh(out,col,gloss)}
 function arch(z,color){const pts=[];for(let i=0;i<=(software?12:20);i++){let a=PI*i/(software?12:20);pts.push([.65*Math.cos(a),.78+1.05*Math.sin(a),z])}for(let i=0;i<pts.length-1;i++)rod(pts[i],pts[i+1],.085,color);for(let p of pts)ellipsoid(p,[.09,.09,.09],color)}
 function texture(painter){let tex=software?null:gl.createTexture(),c=document.createElement('canvas');c.width=1024;c.height=512;let ctx=c.getContext('2d');function upload(img){if(disposed)return;painter(ctx,c,img);if(software){draw();return}gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.generateMipmap(gl.TEXTURE_2D);draw()}
 painter(ctx,c,null);if(software){let img=new Image();img.onload=()=>upload(img);img.src='assets/mascot.png';return c}gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);let img=new Image();img.onload=()=>upload(img);img.src='assets/mascot.png';return tex}
 function printTexture(mode){return texture((ctx,c,img)=>{let w=c.width,h=c.height;ctx.fillStyle=mode==='sticker'?'#f3a0be':'#f6ecda';ctx.fillRect(0,0,w,h);if(mode==='sticker'){ctx.fillStyle='#2c211d';ctx.font='bold 51px Arial';ctx.textAlign='center';ctx.fillText('PURU CAFÉ',w/2,72);if(img){for(let i=0;i<6;i++){let x=90+(i%3)*315,y=100+Math.floor(i/3)*200;ctx.save();ctx.translate(x+100,y+85);ctx.rotate((i%3-1)*.12);ctx.fillStyle='#fff0e2';ctx.beginPath();ctx.roundRect(-100,-85,200,174,28);ctx.fill();ctx.drawImage(img,-80,-78,160,156);ctx.restore()}}}else if(mode==='mug'){ctx.fillStyle='#e8a2b9';ctx.beginPath();ctx.ellipse(w/2,h/2-12,100,132,0,0,TAU);ctx.fill();if(img)ctx.drawImage(img,w/2-75,h/2-95,150,150);ctx.fillStyle='#231b16';ctx.font='bold 24px Arial';ctx.textAlign='center';ctx.fillText('PURU CAFÉ',w/2,h/2+78)}else{ctx.fillStyle='#e9a0bd';ctx.beginPath();ctx.ellipse(w/2,h/2-18,152,150,0,0,TAU);ctx.fill();if(img)ctx.drawImage(img,w/2-132,h/2-150,264,264);ctx.fillStyle='#2a211c';ctx.textAlign='center';ctx.font='bold 50px Arial';ctx.fillText('PURU CAFÉ',w/2,h-42)}})}
 function mascot(flat=false){const Z=flat?.14:1,W=flat?C.lightPink:C.ivory;let Y=-.19;
 cylinder([0,Y,0],.98,.66,1.20,W,.13,null,.055,true,Z);ellipsoid([0,Y+.60,0],[.66,.16,.66*Z],W);ellipsoid([0,Y-.56,0],[.98,.18,.97*Z],W);
 // arms, hands, stepping legs and spoon
 let rr=flat?.12:.17;rod([-.72,Y+.1,0],[-1.18,Y+.50,0],rr,W);ellipsoid([-1.18,Y+.5,0],[.19,.21,.2*Z],W);rod([.76,Y+.08,0],[1.15,Y+.10,.04*Z],rr,W);ellipsoid([1.18,Y+.08,.04*Z],[.20,.18,.2*Z],W);
 rod([-.48,Y-.54,0],[-.72,Y-1.06,.05*Z],rr,W);ellipsoid([-.85,Y-1.10,.19*Z],[.33,.2,.29*Z],W);rod([.49,Y-.52,0],[.81,Y-1.04,0],rr,W);ellipsoid([.91,Y-1.06,.14*Z],[.33,.2,.29*Z],W);
 rod([-1.31,Y+.33,0],[-1.51,Y+1.28,0],.095,C.white);ellipsoid([-1.55,Y+1.42,0],[.26,.39,.105*Z],C.white,.25);
 cylinder([.28,Y+.80,0],.42,.43,.19,C.black,.25,null,0,true,Z);for(let i=-1;i<=1;i++){let x=.28+i*.30,y=Y+1.09+(i===0?.14:0);rod([x,Y+.81,0],[x+i*.07,y,0],.105,C.black,.25);ellipsoid([x+i*.07,y,0],[.14,.14,.14*Z],C.black,.25)}
 torus([.25,Y+1.70,0],.33,.04,C.metal,.9);
 }
 if(id==='mug'){
  scale=.43;cylinder([-.22,-.05,0],.83,.89,1.65,C.ivory,.65,printTexture('mug'),0,false);
  cylinder([-.22,-.86,0],.83,.83,.09,C.ivory,.45);
  torus([-.22,.775,0],.875,.048,C.ivory,.65,'xz');
  cylinder([-.22,.63,0],.80,.80,.03,C.coffee,.68);
  torus([.84,-.02,0],.49,.115,C.pink,.62);
 }else if(id==='tote'){
  scale=.40;box([0,-.23,0],[2.0,1.95,.52],C.ivory,.08,printTexture('tote'));box([0,-1.23,0],[2.0,.12,.57],C.ivory,.08);arch(.19,C.pink);arch(-.19,C.pink);
 }else if(id==='stickers'){
  scale=.40;box([0,0,0],[2.15,2.75,.07],C.lightPink,.13,printTexture('sticker'));box([0,0,-.05],[2.12,2.72,.027],C.ivory,.1);
 }else if(id==='acrylic'){
  scale=.39;mascot(true);
 }else{
  scale=.39;mascot(false)
 }
 function drawSoftware(){
   const w=canvas.width,h=canvas.height,f=h*scale/2,cx=w/2,cy=h/2;
   const cyaw=Math.cos(yaw),syaw=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
   function rot(x,y,z){let a=cyaw*x+syaw*z,b=-syaw*x+cyaw*z;return [a,cp*y-sp*b,sp*y+cp*b]}
   const light=norm([-.55,.8,.9]),rim=norm([.6,.2,-.7]),faces=[];
   for(const m of meshes){const d=m.data;for(let i=0;i<d.length;i+=24){
     const n=norm(rot((d[i+3]+d[i+11]+d[i+19])/3,(d[i+4]+d[i+12]+d[i+20])/3,(d[i+5]+d[i+13]+d[i+21])/3));
     if(n[2]<-.06)continue;
     const a=rot(d[i],d[i+1],d[i+2]),b=rot(d[i+8],d[i+9],d[i+10]),c=rot(d[i+16],d[i+17],d[i+18]);
     const shade=.51+.48*Math.max(0,dot(n,light))+.08*Math.max(0,dot(n,rim));
     faces.push({z:(a[2]+b[2]+c[2])/3,p:[a,b,c].map(v=>[cx+v[0]*f,cy-v[1]*f]),shade,m,uv:m.texture?[[d[i+6],d[i+7]],[d[i+14],d[i+15]],[d[i+22],d[i+23]]]:null});
   }}
   faces.sort((a,b)=>a.z-b.z);ctx2.setTransform(1,0,0,1,0,0);ctx2.clearRect(0,0,w,h);ctx2.lineJoin='round';
   for(const face of faces){const [a,b,c]=face.p,{m,shade}=face;
    ctx2.beginPath();ctx2.moveTo(...a);ctx2.lineTo(...b);ctx2.lineTo(...c);ctx2.closePath();
    const color='rgb('+m.color.map(v=>Math.round(Math.min(1,v*shade)*255)).join(',')+')';
    ctx2.fillStyle=color;ctx2.strokeStyle=color;ctx2.lineWidth=.9;ctx2.fill();ctx2.stroke();
    if(m.texture&&face.uv){ // Affine texture mapping for visible surface triangles.
      const tex=m.texture,uv=face.uv.map(p=>[p[0]*tex.width,(1-p[1])*tex.height]),[u,v,t]=uv;
      const du=v[0]-u[0],dv=v[1]-u[1],eu=t[0]-u[0],ev=t[1]-u[1],det=du*ev-dv*eu;
      if(Math.abs(det)>.001){let dx=b[0]-a[0],dy=b[1]-a[1],ex=c[0]-a[0],ey=c[1]-a[1],A=(dx*ev-ex*dv)/det,B=(dy*ev-ey*dv)/det,C=(ex*du-dx*eu)/det,D=(ey*du-dy*eu)/det;
       ctx2.save();ctx2.clip();ctx2.setTransform(A,B,C,D,a[0]-A*u[0]-C*u[1],a[1]-B*u[0]-D*u[1]);ctx2.drawImage(tex,0,0);ctx2.setTransform(1,0,0,1,0,0);if(shade<1){ctx2.fillStyle='rgba(0,0,0,'+(1-shade)*.55+')';ctx2.fillRect(0,0,w,h)}ctx2.restore();
      }
    }
   }
 }
 function draw(){if(disposed)return;if(software){drawSoftware();return}gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(prog);gl.uniform1f(uni.uYaw,yaw);gl.uniform1f(uni.uPitch,pitch);gl.uniform1f(uni.uScale,scale);gl.uniform1f(uni.uAspect,canvas.width/canvas.height||1);gl.uniform1i(uni.uTexture,0);gl.activeTexture(gl.TEXTURE0);
 for(let m of meshes){gl.bindBuffer(gl.ARRAY_BUFFER,m.buf);gl.enableVertexAttribArray(attr.aP);gl.enableVertexAttribArray(attr.aN);gl.enableVertexAttribArray(attr.aUV);gl.vertexAttribPointer(attr.aP,3,gl.FLOAT,false,32,0);gl.vertexAttribPointer(attr.aN,3,gl.FLOAT,false,32,12);gl.vertexAttribPointer(attr.aUV,2,gl.FLOAT,false,32,24);gl.uniform3fv(uni.uColor,m.color);gl.uniform1f(uni.uGloss,m.gloss);gl.uniform1f(uni.uUseTex,m.texture?1:0);gl.bindTexture(gl.TEXTURE_2D,m.texture||defaultTexture);gl.drawArrays(gl.TRIANGLES,0,m.n)}}
 function resize(){if(disposed)return;let d=Math.min(devicePixelRatio||1,software?1.5:2),r=canvas.getBoundingClientRect();canvas.width=Math.max(1,Math.round(r.width*d));canvas.height=Math.max(1,Math.round(r.height*d));draw()}
 function animate(){cancelAnimationFrame(raf);function step(){if(disposed)return;let delta=targetYaw-yaw;yaw+=delta*.2;draw();if(Math.abs(delta)>.005)raf=requestAnimationFrame(step);else{yaw=targetYaw;draw()}}if(matchMedia('(prefers-reduced-motion: reduce)').matches){yaw=targetYaw;draw()}else step()}
 let last=null;canvas.addEventListener('pointerdown',e=>{if(e.button!==0&&e.pointerType==='mouse')return;cancelAnimationFrame(raf);last=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)});canvas.addEventListener('pointermove',e=>{if(!last)return;yaw+=(e.clientX-last[0])*.014;targetYaw=yaw;pitch=Math.max(-.65,Math.min(.65,pitch+(e.clientY-last[1])*.009));last=[e.clientX,e.clientY];draw()});canvas.addEventListener('pointerup',()=>last=null);canvas.addEventListener('pointercancel',()=>last=null);
 const rotate=d=>{targetYaw=yaw+d*PI/4;animate()},reset=()=>{targetYaw=0;pitch=.10;animate()};canvas.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();rotate(e.key==='ArrowLeft'?-1:1)}if(e.key==='Home'){e.preventDefault();reset()}});
 const observer=new ResizeObserver(resize);observer.observe(canvas);resize();
 return {rotate,reset,destroy(){disposed=true;observer.disconnect();cancelAnimationFrame(raf);if(software)return;for(let m of meshes)gl.deleteBuffer(m.buf);for(let tex of new Set(meshes.map(m=>m.texture).filter(Boolean)))gl.deleteTexture(tex);gl.deleteTexture(defaultTexture);gl.deleteProgram(prog);gl.deleteShader(vs);gl.deleteShader(fs)}}
}
window.createMerch3D=(canvas,id)=>{try{return createMerch3D(canvas,id)}catch(error){console.warn('3D model unavailable',error);return null}}
})();

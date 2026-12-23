const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const U=n=>(window.IMG||{})[n]||`img/${n}.${n==='logo'?'png':'jpg'}`;$$('[data-i]').forEach(e=>e.src=U(e.dataset.i));
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const C=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),R=(p,a,b)=>C((p-a)/(b-a)),S=t=>t*t*(3-2*t),L=(a,b,t)=>a+(b-a)*t,X=(a,b,t)=>a*Math.pow(b/a,t);
const film=$('.film'),st=$('.stage'),shade=$('.shade'),says=$$('.say'),days=$$('.days button'),bar=$('.bar'),foot=$('.foot'),feed=$('.feed'),crowd=$('.crowd'),ci=$('.crowd img'),cut=$('#cut'),cx=cut.getContext('2d'),glyph=$$('.glyph rect'),fb=$('.fb');
const AR=2048/1152,D={x:.4723,y:.3839,w:.0546,h:.3276},NIGHT='#110e0d';
let W=0,H=0,dpr=1,nar=false,P=0,tgt=0,mx=0,my=0,tx=0,ty=0;
/* ---------- WebGL: photographs with real depth ---------- */
const FS=`#version 300 es
precision highp float;precision highp sampler2D;out vec4 o;
uniform vec2 R,par,rpar,mpar;uniform float T,rise,lit,opn,door,dol,rdol,wHouse,wRoom,wModel,tA,tY,spotK,nar,px,ex;
uniform vec4 hr,rr,mr;uniform vec3 spot;
uniform sampler2D grey,dusk,open_,room,model,maps,modeld,cloud,title;
const vec4 D=vec4(.4723,.3839,.0546,.3276);const vec3 N=vec3(.067,.055,.051);
vec4 S(sampler2D t,vec2 q,float w){float out_=max(max(-q.y,q.y-1.),max(-q.x,q.x-1.));float l=max(0.,log2(2048./w))+smoothstep(0.,.05,out_)*6.5;return textureLod(t,clamp(q,.002,.998),l);}
vec2 warp(sampler2D m,int c,vec2 uv,vec2 p,float dl,vec2 ce,float f){vec2 q=uv;for(int i=0;i<5;i++){float d=textureLod(m,clamp(q,0.,1.),1.)[c];q=uv+(p+(ce-uv)*dl)*(d-f);}return q;}
vec2 clo(float sc,float y0,float dr){vec2 u=vec2(gl_FragCoord.x/(R.y*1.78*sc)+dr,1.-(gl_FragCoord.y/R.y-y0)/sc);float l=u.y>1.?1.:u.y<.4?0.:textureLod(cloud,vec2(u.x,min(u.y,.99)),0.).r;float a=smoothstep(.03,.42,l);if(u.y>.8)a=max(a,smoothstep(.8,1.,u.y));return vec2(a,u.y>1.?.9:mix(l,.9,smoothstep(.85,1.,u.y)));}
void cl(inout vec3 c,vec2 k,float a){c=mix(c,mix(vec3(.66,.74,.82),vec3(1.,.995,.985),smoothstep(.1,.85,k.y)),k.x*a);}
vec3 roomC(vec2 p){vec2 q=warp(maps,2,(p-rr.xy)/rr.zw,rpar,rdol,vec2(.5,.52),.34);return S(room,q,rr.z).rgb;}
void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec3 col=N;
 if(wHouse>0.){vec2 uv=(p-hr.xy)/hr.zw;vec2 q=warp(maps,0,uv,par,dol,D.xy+D.zw*.5,.3);
  vec3 g=S(grey,q,hr.z).rgb,d=S(dusk,q,hr.z).rgb;float m=0.;
  vec3 lm[5];lm[0]=vec3(.5,.55,0.);lm[1]=vec3(.284,.62,.16);lm[2]=vec3(.716,.62,.26);lm[3]=vec3(.284,.445,.36);lm[4]=vec3(.716,.445,.46);
  for(int i=0;i<5;i++){float r=smoothstep(lm[i].z,lm[i].z+.3,lit)*.1;float e=length((q-lm[i].xy)*vec2(1.,.5625));m=max(m,1.-smoothstep(r*.5,r+.0001,e));}
  float all=smoothstep(.55,1.,lit);m=max(m*step(.001,lit),all);
  vec3 ph=mix(g,d,m);if(opn>0.)ph=mix(ph,S(open_,q,hr.z).rgb,opn);
  float y=p.y/R.y;vec3 sky=mix(vec3(.45,.63,.79),vec3(.90,.945,.965),smoothstep(-.05,.78,y));
  cl(sky,clo(1.15,-.02+.16*rise,T*.004+.13),.75);cl(sky,clo(.8,.38-.1*(1.-rise),T*.006+.6),.42);
  vec4 t=texture(title,vec2(p.x/R.x,(p.y-tY)/R.y));sky=mix(sky,t.rgb/max(t.a,.001),t.a*tA);
  float fg=textureLod(maps,clamp(q,0.,1.),max(0.,log2(2048./hr.z))).g;
  float edge=smoothstep(0.,max(.001,.30*rise+nar*.12),q.y);fg*=edge;
  col=mix(sky,ph,max(fg,all));
  vec3 b=max(textureLod(dusk,clamp(q,0.,1.),5.5).rgb-vec3(.42,.36,.3),0.);col+=b*m*vec3(1.2,.85,.5)*.55*(1.-opn*.5);
  if(q.y>1.)col=mix(col,N,smoothstep(1.,1.3,q.y)*max(all,.55));
  vec2 e=(q-D.xy)/D.zw;
  if(door>.001&&e.x>0.&&e.x<1.&&e.y>0.&&e.y<1.){float th=door*1.32,c=cos(th),s=sin(th),k=.42;float u=e.x/max(c-e.x*k*s,.0001);float v=(e.y-.5)*(1.+k*u*s)+.5;
   bool leaf=c-e.x*k*s>0.&&u<1.&&v>0.&&v<1.;
   if(leaf)col=S(dusk,D.xy+vec2(u,v)*D.zw,hr.z).rgb*(1.-.5*door)+vec3(.10,.055,.02)*door*u;
   else{col=roomC(p);float sh=u>1.?smoothstep(1.,1.25,u):1.;col*=mix(.55,1.,sh)*mix(.7,1.,smoothstep(.0,.9,door));}}
  if(rise>.001){cl(col,clo(1.25,-1.02+.98*rise,T*.009+.2),1.);cl(col,clo(.95,-1.0+.76*rise,-T*.013+.7),1.);}
 }
 if(wRoom>0.)col=mix(col,roomC(p),wRoom);
 if(wModel>0.){vec2 uv=(p-mr.xy)/mr.zw;vec2 q=warp(modeld,0,uv,mpar,.0,vec2(.5),.55);vec3 c=S(model,q,mr.z).rgb;
  float e=length((q-spot.xy)*vec2(1.,.72));c*=mix(1.,.76+.62*(1.-smoothstep(spot.z*.45,spot.z*1.5,e)),spotK);
  vec2 f=smoothstep(vec2(0.),vec2(.12),q)*smoothstep(vec2(0.),vec2(.12),1.-q);c=mix(c,mix(N,c,f.x*f.y),nar);col=mix(col,c,wModel);}
 vec2 v=gl_FragCoord.xy/R-.5;col*=1.-dot(v,v)*.42*(1.-rise);
 float gn=fract(sin(dot(gl_FragCoord.xy+fract(T)*61.,vec2(12.9898,78.233)))*43758.5453);col+=(gn-.5)*.022;
 o=vec4(col*ex,1.);}`;
const cv=$('#gl'),gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});let G={},ready=false,prog;
const NAMES=['grey','dusk','open_','room','model','maps','modeld','cloud','title'];
function sh(t,s){const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x}
function up(i,src,mip=true){gl.activeTexture(gl.TEXTURE0+i);const n=NAMES[i],w=gl.CLAMP_TO_EDGE;if(!G.t[i])G.t[i]=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,G.t[i]);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n==='title');gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,n==='cloud'?gl.MIRRORED_REPEAT:w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);if(mip)gl.generateMipmap(gl.TEXTURE_2D)}
async function initGL(){if(!gl)throw Error('no webgl2');prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));gl.useProgram(prog);
 gl.bindVertexArray(gl.createVertexArray());G={t:[],u:{}};const n=gl.getProgramParameter(prog,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(prog,i).name;G.u[a]=gl.getUniformLocation(prog,a)}
 NAMES.forEach((n,i)=>gl.uniform1i(G.u[n],i));
 await Promise.all(NAMES.slice(0,8).map(async(n,i)=>{const im=new Image();im.src=U(n.replace('_',''));await im.decode();up(i,im)}));await document.fonts.load('500 40px Host');await document.fonts.load('italic 40px Inst');ready=true;size()}
const u1=(n,...v)=>G.u[n]&&gl['uniform'+v.length+'f'](G.u[n],...v);
/* ---------- sizes, title and cut-out letters ---------- */
let hole=null;
function drawTitle(){const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;const x=c.getContext('2d'),k=cv.width/W;x.scale(k,k);x.fillStyle='#15202c';x.textAlign='center';const f=nar?W*.158:Math.min(W*.118,H*.215);x.letterSpacing=-f*.05+'px';x.font=`500 ${f}px Host`;const y=nar?H*.27:H*.305;x.fillText('You just got',W/2,y);x.fillStyle='#d84c00';x.letterSpacing=-f*.028+'px';x.font=`italic 400 ${f*1.1}px Inst`;x.fillText('the listing.',W/2,y+f*.94);up(8,c,false)}
function letters(){const f=nar?W*.34:Math.min(W*.315,H*.72),c=document.createElement('canvas');c.width=W;c.height=Math.ceil(f);const x=c.getContext('2d');x.font=`800 ${f}px Host`;x.letterSpacing=-f*.05+'px';x.textAlign='center';x.fillText('HOME',W/2,f*.86);
 const y=Math.round(f*.62),d=x.getImageData(0,y,W,1).data;let best=null,s=-1;for(let i=0;i<=W;i++){const on=i<W&&d[i*4+3]>128;if(on&&s<0)s=i;if(!on&&s>=0){const w=i-s,m=s+w/2,sc=Math.abs(m-W*.5)/W-w/W;if(w>f*.08&&(!best||sc<best.sc))best={m,w,sc};s=-1}}
 hole={f,x:best.m,w:best.w,y:y-f*.86}}
function size(){W=st.clientWidth;H=st.clientHeight;nar=W/H<.95;st.classList.toggle('narrow',nar);dpr=Math.min(devicePixelRatio||1,Math.sqrt(2.6e6/(W*H)),2);cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);const k=Math.min(devicePixelRatio||1,1.5);cut.width=W*k;cut.height=H*k;cut.k=k;if(ready){gl.viewport(0,0,cv.width,cv.height);drawTitle()}letters();ringSize()}
/* ---------- the feed ---------- */
const I={heart:'<path d="M12 20.5S3 15.2 3 8.9A4.9 4.9 0 0 1 12 6.3a4.9 4.9 0 0 1 9 2.6c0 6.3-9 11.6-9 11.6z"/>',talk:'<path d="M20.7 17.2A9.4 9.4 0 1 0 17.1 20.7L21.5 21.5z"/>',send:'<path d="M21.5 3 2.5 9l8 4.5zM21.5 3l-6 18.5-5-8z"/>',save:'<path d="M19 21l-7-6.5L5 21V3h14z"/>',cam:'<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/>',bed:'<path d="M3 18v-6h18v6M3 15h18M5 12V7h14v5M9 12V9.5h6V12"/>',tub:'<path d="M2.5 12h19v2a5 5 0 0 1-5 5h-9a5 5 0 0 1-5-5zM6 12V5.5a2 2 0 0 1 4 0M7 19v2M17 19v2"/>',area:'<path d="M4 9V4h5M20 15v5h-5M4 4l16 16"/>',note:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>'},ic=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const B=(cls,top,html)=>`<div class="${cls}" style="top:${top}%">${html}</div>`,PRICE='$3,298,000',SPEC=`<span>${ic('bed')}5 bed</span><span>${ic('tub')}6 bath</span><span>${ic('area')}4,850 sq ft</span>`;
const BURN={
 kitchen:B('box',13,'<span>Just listed</span><span>and wait for the kitchen</span>')+B('price low',57,PRICE)+B('spec low',67,SPEC),
 bed:B('huge',13,'5<small>bedrooms</small>')+B('sub',38,'This one gets the sunrise'),
 pool:B('tag',12.5,'FOR SALE')+B('price',21.5,PRICE)+B('spec',32,SPEC),
 agent:B('tag',11.5,'FOR SALE')+B('price low',62.5,PRICE)+B('spec low',72.5,SPEC),
 bath:B('huge',13,'6<small>bathrooms</small>')+B('sub',38,'Good luck leaving this one'),
 drone:B('tag',11.5,'FOR SALE')+B('price',20.5,'Waterfront')+B('sub',30.5,'4,850 sq ft with a pool'),
 open:B('tag',11.5,'OPEN HOUSE')+B('price',20.5,'Saturday')+B('sub',30.5,'2 to 4 pm. Come see it.')};
const CARDS=[['kitchen','Just listed: 5 bed, 6 bath','1,204','86'],['bed','Would you ever get up?','2,310','142'],['pool','Friday nights, sorted','4,872','305'],['agent','Come in, let me show you around','3,946','251'],['bath','Tag someone who needs this','2,785','198'],['drone','That view comes with it','6,120','417'],['open','See you Saturday, 2 to 4','1,968','173']],ring=$('.ring');
const screen=([n,t,l,c])=>`<div class="burn">${BURN[n]}</div><div class="ui"><div class="top"><span>Reels</span>${ic('cam')}</div><div class="who"><div><img class="av" src="${U('agent')}" alt="">yourname.realtor<b>Follow</b></div><p>${t}</p><p class="aud">${ic('note')}Original audio</p></div><div class="rail"><div class="hrt">${[0,1,2,3].map(i=>`<u style="--d:${i*.16}s;--x:${[-7,5,-3,8][i]}cqw">${ic('heart')}</u>`).join('')}${ic('heart')}<span>${l}</span></div><div>${ic('talk')}${c}</div><div>${ic('send')}Share</div><div>${ic('save')}</div><img class="disc" src="${U('agent')}" alt=""></div><em></em></div>`;
ring.innerHTML=CARDS.map(c=>`<div class="card"><img class="shot" src="${U(c[0])}" alt="">${screen(c)}</div>`).join('');CARDS.forEach(([n])=>{const g=document.createElement('div');g.className='glow';g.style.backgroundImage=`url(${U(n)})`;feed.insertBefore(g,ring)});
const cards=$$('.card'),uis=$$('.card .ui'),likes=[],feedH=$('.feedsay h2');let nearNow=-1;const glows=$$('.glow'),count=$('.count');let ch=0,cw=0;
function ringSize(){ch=nar?Math.min(H*.56,W*1.24):H*.73;cw=ch*9/16;cards.forEach(c=>c.style.cssText+=`width:${cw}px;height:${ch}px;margin:${-ch/2}px 0 0 ${-cw/2}px`);const pad=parseFloat(getComputedStyle(feedH.parentNode).left)||30;feedH.style.fontSize=nar?'':Math.min(W*.066,112,(W/2-cw/2-pad*1.75)/5.05)+'px'}
cards.forEach((c,i)=>c.onclick=()=>{if(i===nearNow)c.classList.toggle('liked');else glide(at(.745+.127*Math.min(5.99,i+.05)/6),1100)});
/* ---------- rooms ---------- */
const ROOMS=[['Kitchen',.331,.40,.075],['Dining',.408,.40,.06],['Great room',.5,.385,.085],['Study',.592,.325,.06],['Bedroom',.695,.365,.07]],pinBox=$('.pins');pinBox.innerHTML=ROOMS.map(r=>`<button class="pin">${r[0]}</button>`).join('');const pins=$$('.pin');let pick=-1,sx=.5,sy=.39,sr=.08;
pins.forEach((b,i)=>{b.onpointerenter=b.onfocus=b.onclick=()=>pick=i;b.onpointerleave=b.onblur=()=>pick=-1});
/* ---------- one frame of the story ---------- */
const V=(e,on)=>e.style.visibility=on?'visible':'hidden';
function frame(T){const p=P,amb=still?0:1;
 const rise=.76*(1-S(R(p,0,.085))),lit=R(p,.095,.165),z=still?(p>.29?1:0):S(R(p,.205,.375)),op=still?z:S(R(p,.245,.325));
 let bw,bh;if(nar){bw=W*2.3;bh=bw/AR}else{bw=Math.max(W,H*AR)*1.07;bh=bw/AR}
 const bx=(W-bw)/2,by0=nar?H*.40-bh*.5:(H-bh)*.5,by=by0+rise*H*(nar?.2:.47),sat=p>.86;
 const dw=D.w*bw,dh=D.h*bh,cX=bx+(D.x+D.w/2)*bw,cY=by+(D.y+D.h/2)*bh,zmax=Math.max(W/dw,H/dh)*1.14,q=sat?0:z,s=X(1,zmax,q)*(1+(sat?.035*R(p,.93,1):.05*R(p,.08,.205)));
 const ox=L(cX,W/2,q),oy=L(cY,H/2,q),hx=ox-(cX-bx)*s,hy=oy-(cY-by)*s;
 const rk=Math.min(1,Math.max(dh*s/H,dw*s/W)*1.05)*(1+.07*S(R(p,.375,.5))),rw=Math.max(W,H*AR)*1.09*rk,rh=rw/AR;
 const wR=z>=1&&p<.56?1:0,wM=S(R(p,.497,.522))*(p<.86?1:0),wH=(z<1||sat)?1:0;
 // which room is lit
 const auto=Math.floor(R(p,.635,.71)*5),r=ROOMS[pick>=0?pick:C(auto,0,4)],sk=S(R(p,.622,.64));sx+=(r[1]-sx)*.09;sy+=(r[2]-sy)*.09;sr+=(r[3]-sr)*.09;
 const mw=nar?W*1.75:Math.max(W,H*AR)*L(1.14,.93,S(R(p,.55,.64))),mh=mw/AR,mX=(W-mw)/2+(nar?0:W*.13*S(R(p,.56,.64))),mY=nar?H*.60-mh*.5:(H-mh)*.5+H*.03;
 pinBox.classList.toggle('on',p>.628&&p<.712);pins.forEach((b,i)=>{b.style.left=mX+ROOMS[i][1]*mw+'px';b.style.top=mY+(nar?(i%2?.12:.19):.165)*mh+'px';b.classList.toggle('on',(pick>=0?pick:auto)===i)});
 if(ready){const k=cv.width/W,put=(n,a,b,c,d)=>u1(n,a*k,b*k,c*k,d*k);u1('R',cv.width,cv.height);u1('T',amb*T);u1('rise',rise);u1('lit',sat?1:lit);u1('opn',sat?1:0);u1('door',sat?0:op);u1('dol',amb*.42*S(R(p,.2,.36))*(sat?0:1)+(sat?.05*R(p,.93,1):0));u1('rdol',amb*(.34*(1-S(R(p,.27,.43)))+.12*R(p,.4,.5)));
  put('hr',hx,hy,bw*s,bh*s);put('rr',W/2-rw/2+(1-z)*(ox-W/2),H/2-rh/2+(1-z)*(oy-H/2),rw,rh);put('mr',mX,mY,mw,mh);
  u1('par',mx*.03/Math.max(1,s*.5),my*.016/Math.max(1,s*.5));u1('rpar',mx*.045,my*.022);u1('mpar',mx*.05+(1-S(R(p,.52,.66)))*.03,my*.03);
  u1('wHouse',wH);u1('wRoom',wR);u1('wModel',wM);u1('tA',1-S(R(p,.062,.09)));u1('tY',k*H*.05*(1-rise));u1('spot',sx,sy,sr);u1('spotK',sk*(1-S(R(p,.712,.73))));u1('nar',nar?1:S(R(p,.56,.62))*(p<.86?1:0));u1('ex',1-.75*S(R(p,.70,.735))*(p<.86?1:0));if(!(p>.755&&p<.86))gl.drawArrays(gl.TRIANGLES,0,3)}
 else if(st.closest('.nogl'))fb.src=fb.dataset.n!==(fb.dataset.n=p<.12?'grey':p<.33?'dusk':p<.51?'room':p<.86?'model':'open')?U(fb.dataset.n):fb.src;
 // letters
 const lo=p>.462&&p<.605;cut.hidden=!lo;if(lo){const a=S(R(p,.465,.505)),b=R(p,.515,.6),k=cut.k,Z=still?(b>.3?60:1):X(1,Math.max(W/hole.w,H/(hole.f*.3))*1.5,b*b*(3-2*b)),top=H*(1-a)*1.02;cx.setTransform(k,0,0,k,0,0);cx.globalCompositeOperation='source-over';cx.clearRect(0,0,W,H);cx.fillStyle=NIGHT;cx.fillRect(0,top,W,H+2);cx.globalCompositeOperation='destination-out';
  const zt=S(R(b,0,.55)),bl=H/2+hole.f*.35,X0=L(hole.x,W/2,zt),Y0=L(bl+hole.y,H/2,zt);cx.translate(X0,Y0+top);cx.scale(Z,Z*(nar?2.2:1));cx.translate(-hole.x,-(bl+hole.y));cx.font=`800 ${hole.f}px Host`;cx.letterSpacing=-hole.f*.05+'px';cx.textAlign='center';cx.fillStyle='#000';cx.fillText('HOME',W/2,bl)}
 // feed
 const fo=S(R(p,.705,.742)),fOn=p>.705&&p<.935;V(feed,fOn);if(fOn){feed.style.opacity=fo;ring.style.opacity=1-R(p,.888,.9);const f=R(p,.745,.872)*(CARDS.length-1),base=Math.floor(f),fr=f-base,pos=base+S(C((fr-.18)/.64)),near=Math.round(pos);
  cards.forEach((c,i)=>{const d=i-pos+(1-fo)*1.6,a=Math.abs(d),x=Math.sign(d)*Math.pow(a,.92)*(nar?cw*.98:W*.268);c.style.transform=`translate3d(${x}px,${a*a*10}px,${-a*210}px) rotateY(${C(-d*46,-82,82)+mx*7*(1-C(a))}deg) rotateX(${-my*5*(1-C(a))}deg)`;c.style.opacity=C(2.7-a);c.style.visibility=a>2.7?'hidden':'inherit';const uo=d>0?C(1.5-a*.5):C(1-a*2.2);uis[i].style.opacity=uo;c.style.setProperty('--c',uo);if((a<.3)!==c.classList.contains('live')){c.classList.toggle('live');clearTimeout(likes[i]);if(a<.3)likes[i]=setTimeout(()=>c.classList.add('liked'),900);else c.classList.remove('liked')}c.style.setProperty('--dk',C(a*.42,0,.6));c.style.setProperty('--w',i<near?1:i===near?C(fr+(f>near?.5:-.5)+.0):0);c.firstElementChild.style.transform=`translateX(${C(-d,-1,1)*9}%) scale(${1.035+.035*Math.sin(amb*T*.45+i*1.7)})`});
  nearNow=near;glows.forEach((g,i)=>g.style.opacity=i===near?1:0);const t=`${near+1}/${CARDS.length}`;if(count.textContent!==t)count.textContent=t}
 count.classList.toggle('on',p>.745&&p<.88);$('.sample').classList.toggle('on',p>.745&&p<.88);
 const g=S(R(p,.882,.94)),cOn=p>.88&&p<.945;V(crowd,cOn);if(cOn){const x=W/2-cw/2,y=H*(innerWidth<=820?.58:.51)-ch/2,k=1-g;crowd.style.clipPath=`inset(${y*k}px ${x*k}px ${(H-y-ch)*k}px ${x*k}px round ${22*k}px)`;crowd.style.opacity=S(R(p,.88,.886))*(p>.94?1-R(p,.94,.945):1);ci.style.cssText=`left:${hx}px;top:${hy}px;width:${bw*s}px;height:${bh*s}px`}
 shade.style.opacity=(p>.71&&p<.88)?0:Math.max(S(R(p,.11,.15))*(1-.0*z)*(1-S(R(p,.5,.52))),.55*S(R(p,.6,.63))*(nar?0:1),S(R(p,.93,.96)));
 says.forEach(e=>e.classList.toggle('on',p>=+e.dataset.a&&p<+e.dataset.b));$('.start').classList.toggle('off',p>.03);
 const m=[0,.1,.375,.72,.885,1.001];days.forEach((b,i)=>{b.style.setProperty('--f',R(p,m[i],m[i+1]));b.classList.toggle('on',p>=m[i]&&p<m[i+1])});const now=m.findIndex((v,i)=>p<m[i+1]);glyph.forEach((r,i)=>r.classList.toggle('lit',i<4?i<now:p>.3));
 foot.classList.toggle('ink',p<.105&&!nar||p<.03);
}
let last=0;const end=$('.end'),endImg=$('.end>img'),word=$('.word'),pack=$('.pack'),plansEl=$('.plans'),launchEl=$('.launch'),chatEl=$('.chat'),ctas=[$('.go'),$('.deal .side')];
function tick(t){requestAnimationFrame(tick);const dt=Math.min(.05,(t-last)/1000||0);last=t;const y=scrollY,len=film.offsetHeight-H;tgt=C((y-film.offsetTop)/len);P=still?tgt:P+(tgt-P)*(1-Math.exp(-dt*6.5));if(Math.abs(P-tgt)<1e-5)P=tgt;mx+=(tx-mx)*(1-Math.exp(-dt*3.5));my+=(ty-my)*(1-Math.exp(-dt*3.5));
 if(y<film.offsetTop+film.offsetHeight)frame(t/1000);
 const er=end.getBoundingClientRect();if(er.top<H&&!still){const k=R(H-er.top,0,er.height);endImg.style.transform=`translateY(${(k-.5)*16}%)`;word.style.transform=`translateY(${(1-S(R(k,.55,1)))*60}%)`}
 const pr=pack.getBoundingClientRect();if(pr.top<H&&pr.bottom>0)fan(t/1000);
 const lr=plansEl.getBoundingClientRect();bar.classList.toggle('ink',y<len*.08||pr.top<50&&pr.bottom>50||lr.top<50&&lr.bottom>50);launchEl.classList.toggle('in',lr.top<H*.5&&chatEl.hidden&&!ctas.some(e=>{const q=e.getBoundingClientRect();return q.bottom>H-96&&q.top<H-8}))}
addEventListener('resize',size);if(!still&&matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1},{passive:true});
let ly=0;addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-ly)>6){bar.classList.toggle('up',y>ly&&y>film.offsetHeight-H*.5);ly=y}},{passive:true});
/* ---------- moving through it ---------- */
let run=0;const play=$('.play'),lab=$('.play span'),ico=$('.play path'),set=on=>{lab.textContent=on?'Pause':'Play the story';play.setAttribute('aria-label',lab.textContent);ico.setAttribute('d',on?'M1 0H4V12H1zM8 0H11V12H8z':'M2 0 12 6 2 12z')},stop=()=>{if(run){cancelAnimationFrame(run);run=0;set(false)}};
['wheel','touchstart','keydown'].forEach(e=>addEventListener(e,stop,{passive:true}));const at=p=>film.offsetTop+(film.offsetHeight-H)*p;
function glide(b,ms,ease=S){stop();const a=scrollY;if(still)return scrollTo(0,b);let s=0;const go=t=>{s=s||t;const k=C((t-s)/ms);scrollTo(0,L(a,b,ease(k)));if(k<1)run=requestAnimationFrame(go);else{run=0;set(false)}};run=requestAnimationFrame(go)}
$('.lights').onclick=()=>glide(at(.175),5200);days.forEach(b=>b.onclick=()=>glide(at(+b.dataset.p),2200));$$('[data-go]').forEach(b=>b.onclick=()=>glide(b.dataset.go==='film'?0:$('#'+b.dataset.go).offsetTop,1800));
play.onclick=()=>{if(run)return stop();const f=P>.97?0:P;if(!f)scrollTo(0,0);setTimeout(()=>{glide(at(1),42000*(1-f),t=>t);set(true)},60)};
/* ---------- listing prices ----------
 One place to edit prices. Each row: photos, floor plan, video tour, First Look, Full Story. */
const TYPES=['Condo','Townhouse','Detached house'];
const PRICES=[[130,75,125,165,265],[140,85,125,195,295],[150,99,150,225,335]];
const BIG={type:2,extra:30,on:[1,1,0,1,1]};let big=false; // detached houses over 5,000 sq ft: everything but video
const SERVICES=[['Photos','Inside and out, ready for MLS in 24 hours'],['Floor plan','Measured, with room sizes and square footage'],['Video tour','A cinematic walkthrough and vertical cuts'],['First Look','Photos and a floor plan',[0,1]],['Full Story','Photos, floor plan, video tour and drone',[0,1,2,3]]];
const TICK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.500l5.500 5.500L20 6.500"/></svg>';
const OI=['<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/>','<path d="M3 4h18v16H3zM3 12h7M14 12h7M14 4v4M10 20v-4"/>','<path d="M3 6h12v12H3zM15 11l6-4v10l-6-4z"/>','<path d="M9 10h6v5H9zM9 10 5.500 7M15 10l3.500-3M9 15l-3 3M15 15l3 3M2.500 7h6M15.500 7h6M12 15v2"/>'].map(p=>`<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`);
$('.ones').innerHTML=SERVICES.map(([a,b,m],i)=>`<button class="one${m?' bun':''}" aria-pressed="false">${m?`<small class="mix">${m.map(k=>OI[k]).join('+')}</small>`:OI[i]}<u>${TICK}</u><strong>${a}</strong><span>${b}</span><em><small>from<b></b></small>${m?'<mark></mark>':''}</em></button>`).join('');
let type=0,picked=[4],reel='';const ones=$$('.one'),usd=n=>'$'+n.toLocaleString('en-CA'),calm=matchMedia('(prefers-reduced-motion:reduce)');
const isBig=()=>big&&type===BIG.type,row=()=>PRICES[type].map((v,i)=>v+(isBig()&&BIG.on[i]?BIG.extra:0)),cost=l=>l.reduce((a,i)=>a+row()[i],0),home=()=>TYPES[type]+(isBig()?' over 5,000 sq ft':'');
const WEB={month:25,min:2};let web=false;
const sum=()=>{const x=[web&&`a branded website at ${usd(WEB.month)} a month for at least ${WEB.min} months`,reel].filter(Boolean);$('.sum').textContent=(picked.length?`${home()}: ${picked.map(i=>SERVICES[i][0]).join(' + ')}, from ${usd(cost(picked))}`:`${home()}: pick a service or a bundle above`)+(x.length?`, plus ${x.join(' and ')}`:'')+'.';$('.gsum').textContent=`${home()}: ${picked.length?picked.map(i=>SERVICES[i][0]).join(' + '):'nothing picked yet'}${web?' + Branded website':''}`;$('.gtot').textContent=[picked.length&&`from ${usd(cost(picked))}`,web&&`${usd(WEB.month)} a month`].filter(Boolean).join(' + ')||'Pick a service or a bundle'};
$('.webadd').onclick=e=>{web=!web;const b=e.currentTarget;b.setAttribute('aria-pressed',web);b.textContent=web?'Added. Remove':'Add website';$('.web').classList.toggle('on',web);sum()};
function roll(b,to){const from=b.v;b.v=to;if(from===undefined||from===to||calm.matches){b.textContent=usd(to);return}const t0=performance.now(),f=t=>{if(b.v!==to)return;const k=Math.min(1,Math.max(0,(t-t0)/600));b.textContent=usd(Math.round(from+(to-from)*(1-(1-k)**3)));k<1&&requestAnimationFrame(f)};requestAnimationFrame(f)}
function hint(){const [,,,look,full]=row(),k=picked.join(),c=cost(picked);
 if(k==='0,1'&&c>look)return `Take First Look instead: the same two for ${usd(look)}. You save ${usd(c-look)}.`;
 if(k==='0,1,2'&&c>full)return `Take Full Story instead: all three plus drone for ${usd(full)}. You save ${usd(c-full)}.`;
 if(k==='0,2')return `${usd(full-c)} more gets you Full Story, with a floor plan and drone too.`;
 return ''}
function plans(){const O=row(),dt=type===BIG.type;$('.how').hidden=dt;$('.over').hidden=!dt;$('.over').setAttribute('aria-pressed',big);$('.types').style.setProperty('--k',type);$$('.types button').forEach((b,i)=>b.setAttribute('aria-pressed',i===type));
 ones.forEach((b,i)=>{b.setAttribute('aria-pressed',picked.includes(i));roll($('b',b),O[i])});
 [[3,O[0]+O[1]],[4,O[0]+O[1]+O[2]]].forEach(([i,apart])=>{const m=$('mark',ones[i]),d=apart-O[i];m.hidden=d<=0;m.textContent=`Save ${usd(d)}`});
 $('.tip').textContent=hint();sum()}
$('.over b').textContent=usd(BIG.extra);$('.over').onclick=()=>{big=!big;plans()};
$$('.types button').forEach((b,i)=>b.onclick=()=>{type=i;plans()});
ones.forEach((b,i)=>b.onclick=()=>{picked=picked.includes(i)?picked.filter(x=>x!==i):i>2?[i]:[...picked.filter(x=>x<3),i].sort();plans()});plans();
/* ---------- monthly reels ---------- */
const FAN=[['agent'],['drone'],['kitchen'],['pool'],['couple'],['bed'],['bath'],['room','50% 50%'],['open','50% 60%'],['dusk','50% 50%'],['model','50% 50%'],['room','12% 60%'],['dusk','22% 50%'],['open','84% 60%'],['model','28% 50%']],fanEl=$('.fan');fanEl.innerHTML=FAN.map(([n,o])=>`<div><img src="${U(n)}" alt=""${o?` style="object-position:${o}"`:''}>${BURN[n]&&!o?`<div class="burn">${BURN[n]}</div>`:''}</div>`).join('');const fc=$$('.fan>div');
let N=0,val=0,rf=0,rad=1500;
function fan(t){const w=nar?112:Math.min(168,W*.108);fanEl.style.setProperty('--w',w+'px');rad=nar?760:2400;fanEl.style.setProperty('--r',rad+'px');if(!N)return;const step=Math.min((w*1.09/rad)*57.3,(2*Math.asin(Math.min(.95,W/2/rad))*57.3+1)/N),sway=still?0:Math.sin(t*.25)*step*.45;fanEl.style.transform=`rotate(${sway*.35+mx*.6}deg)`;fanEl.style.transformOrigin=`50% ${rad}px`;
 fc.forEach((c,i)=>{const on=i<N,k=i%2?-(i+1)/2:i/2,a=on?(k+(N%2?0:.5))*step:0;const v=a.toFixed(2)+'deg';if(c.v!==v+on){c.v=v+on;c.style.setProperty('--a',v);c.style.setProperty('--s',on?1:.6);c.style.setProperty('--o',on?1:0);c.style.zIndex=20-Math.round(Math.abs(k));c.style.transitionDelay=on?i*28+'ms':'0ms'}})}
const tot=$('.tot span');function reels(b){const n=+b.dataset.n,e=+b.dataset.e,to=n*e,sv=n*80-to;N=n;$$('.slide button').forEach((x,i)=>{x.setAttribute('aria-pressed',x===b);if(x===b)$('.slide').style.setProperty('--k',i)});$('.per').textContent=`$${e} a reel.`+(sv?` You save $${sv} a month.`:' An easy place to start.');
 cancelAnimationFrame(rf);const a=val;let s=0;const go=t=>{s=s||t;const k=still?1:C((t-s)/900);val=Math.round(L(a,to,1-Math.pow(1-k,4)));tot.textContent='$'+val;if(k<1)rf=requestAnimationFrame(go)};rf=requestAnimationFrame(go);if(reel)reel=`${n} reels a month for $${to}`;sum()}
$$('.slide button').forEach(b=>b.onclick=()=>reels(b));$('.add').onclick=e=>{const b=$('.slide [aria-pressed=true]');reel=reel?'':`${b.dataset.n} reels a month for $${b.dataset.n*b.dataset.e}`;e.currentTarget.textContent=reel?'Added. Remove':'Add these reels';sum()};
new IntersectionObserver((x,o)=>{if(x.some(e=>e.isIntersecting)){o.disconnect();reels($('.slide [data-n="10"]'))}},{threshold:.25}).observe(fanEl);
$('.ask form').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),n=$('.note');n.textContent='Your booking is ready to send.';n.append(waLink('form',[['Address',f.get('address')],['Name',f.get('name')],['Phone',f.get('phone')]]))};
/* ---------- chat ----------
 Messages go to the site's chat function (Claude) with site:'globalforce'; its rules and prices live in
 netlify/functions/chat.js, so change prices there AND in PRICES above. Bookings open in WhatsApp.
 WA = Vik's WhatsApp number, digits only with country code. */
const WA='17788627827';
const waLink=(who,rows)=>{const a=document.createElement('a'),x=[['Booking request',''],...(who==='chat'?[]:[['Home',home()],['Services',picked.map(i=>SERVICES[i][0]).join(' + ')||'Not chosen yet'],['Price',picked.length?'from '+usd(cost(picked)):''],['Add-on',web?`Branded website, ${usd(WEB.month)} a month`:''],['Reels',reel]]),...rows].filter(([k,v])=>v||k==='Booking request');a.className='wa';a.target='_blank';a.rel='noopener';a.textContent='Send on WhatsApp';a.href=`https://wa.me/${WA}?text=${encodeURIComponent('Royal LePage Global Force x Vibe Studio\n'+x.map(([k,v])=>v?`${k}: ${v}`:k).join('\n'))}`;return a};
const chat=$('.chat'),logEl=$('.ch-log'),opts=$('.ch-opts'),box=$('.chat form input');let msgs=[],quoteOn=false,busy=0,back=null;
const say=(t,me)=>{const p=document.createElement('p');p.textContent=t;if(me)p.className='me';logEl.append(p);logEl.scrollTop=logEl.scrollHeight};
const offer=l=>{opts.innerHTML='';l.forEach(t=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>hear(t);opts.append(b)});logEl.scrollTop=logEl.scrollHeight};
const SVC=SERVICES.map(s=>s[0].toLowerCase());
const showWa=rows=>{offer(['Start again']);opts.prepend(waLink('chat',rows));logEl.scrollTop=logEl.scrollHeight};
function booked(l){const T=v=>typeof v==='string'?v.trim():'',list=(Array.isArray(l.services)?l.services:[]).map(T).filter(Boolean),t=TYPES.indexOf(T(l.home)),idx=list.map(s=>SVC.indexOf(s.toLowerCase())).filter(i=>i>=0),n=+l.reels,rl=$(`.slide [data-n="${n}"]`);
 if(t>=0){type=t;big=l.over5000===true&&t===BIG.type;if(idx.length)picked=[...new Set(idx)].sort();plans()}
 const price=l.quote===true?'Custom quote please':t>=0&&idx.length?'from '+usd(cost([...new Set(idx)])):'';
 showWa([['Home',t>=0?home():''],['Services',list.join(' + ')],['Price',price],['Add-on',l.website===true?`Branded website, ${usd(WEB.month)} a month`:''],['Reels',rl?`${n} reels a month for ${usd(n*rl.dataset.e)}`:''],['Address',T(l.address)],['Name',T(l.name)],['Phone',T(l.phone)],['Timing',T(l.timing)],['Notes',T(l.notes)]])}
const mine=()=>[['Notes',msgs.filter(m=>m.role==='user').map(m=>m.content).join(' / ').slice(0,900)]];
async function hear(t){t=t.trim();if(!t||busy)return;if(t==='Start again')return fresh(quoteOn);const run=busy=Date.now();say(t,true);box.value='';offer([]);msgs.push({role:'user',content:t});const dots=document.createElement('p');dots.textContent='...';logEl.append(dots);logEl.scrollTop=logEl.scrollHeight;
 let x='';try{const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),28000),r=await fetch('/.netlify/functions/chat',{method:'POST',headers:{'Content-Type':'application/json'},signal:ctl.signal,body:JSON.stringify({site:'globalforce',quote:quoteOn,messages:msgs})});clearTimeout(tm);if(r.ok)x=(await r.json()).text||''}catch(e){}
 if(run!==busy)return;busy=0;dots.remove();
 if(!x){msgs.pop();say('That didn\'t go through. Please send it again, or message Vik on WhatsApp.');box.value=t;const keep=[...msgs];msgs.push({role:'user',content:t});const a=waLink('chat',mine());msgs=keep;offer([]);opts.prepend(a);return}
 msgs.push({role:'assistant',content:x});
 const L=x.match(/<<LEAD\s*(\{[\s\S]*?\})\s*>>/),O=x.match(/<<OPTIONS\s+([^>]*)>>/),text=x.replace(/<<(LEAD|OPTIONS)[\s\S]*$/,'').trim();if(text)say(text);
 let l=null;try{l=L&&JSON.parse(L[1])}catch(e){}
 if(l)booked(l);else if(/<<LEAD|whatsapp button/i.test(x))showWa(mine());else offer(O?O[1].split('|').map(s=>s.trim()).filter(Boolean).slice(0,5):[])}
function fresh(quote){quoteOn=!!quote;busy=0;msgs=[];logEl.innerHTML='';
 if(quote){say('Happy to help with a custom quote. A few quick questions and Vik will call you with the price.');say('What do you need? Tell me in your own words.');offer([])}
 else{say('Hi, I\'m Vik\'s assistant. Ask me anything about prices, or I can book your shoot.');say('Which home are you listing?');offer(TYPES)}}
function openChat(quote){back=document.activeElement;chat.hidden=false;launchEl.classList.remove('in');
 if(quote||!logEl.children.length)fresh(quote);
 if(matchMedia('(hover:hover)').matches)box.focus({preventScroll:true})}
const closeChat=()=>{chat.hidden=true;back?.focus?.({preventScroll:true})};
$$('[data-chat]').forEach(b=>b.onclick=()=>openChat(b.dataset.chat==='quote'));$('.ch-x').onclick=closeChat;addEventListener('keydown',e=>{if(e.key==='Escape'&&!chat.hidden)closeChat()});$('.chat form').onsubmit=e=>{e.preventDefault();hear(box.value)};
history.scrollRestoration='manual';sum();size();initGL().catch(e=>{console.error('GL',e);document.documentElement.classList.add('nogl')});document.fonts.ready.then(size);requestAnimationFrame(tick);

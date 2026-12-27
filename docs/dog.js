/* Soon, the dachshund.
   dog(p) -> one <g> of SVG. Units inside: 1 = p.h, x from the rump, y up from the ground.
   Extra parameters: tongue 0..1 (default: out while wait < .2), shock 0..1 (the other answer appears). */
function dog(p){
  const T=p.tail,G=p.y,h=p.h,L=Math.max(.9,(p.nose-T)/h),bones=!!p.bones,w=Math.min(1,Math.max(0,p.wait||0))*(bones?.5:1),
  wag=p.wag||0,br=p.breath||0,blink=p.blink||0,look=p.look==null?.6:p.look,shk=Math.min(1,Math.max(0,p.shock||0)),coat=p.coat||'#ebfe00',id=p.id||'s',{cos,sin,min,max}=Math;
  // maths
  const n=v=>String(Math.round(v*10)/10),mix=(a,b,t)=>a+(b-a)*t,
  ss=(a,b,v)=>{v=min(1,max(0,(v-a)/(b-a)));return v*v*(3-2*v)},
  P=(x,y)=>n(T+x*h)+' '+n(G-y*h),
  hex=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16)),
  blend=(a,b,t)=>{a=hex(a);b=hex(b);return'#'+a.map((v,i)=>Math.round(mix(v,b[i],t)).toString(16).padStart(2,'0')).join('')},
  // node [x,y, inx,iny, outx,outy] -> smooth bezier path
  seg=(o,q)=>'C'+P(o[0]+o[4],o[1]+o[5])+' '+P(q[0]+q[2],q[1]+q[3])+' '+P(q[0],q[1]),
  path=a=>a.map((q,i)=>i?seg(a[i-1],q):'M'+P(q[0],q[1])).join(''),
  bz=(o,q,t)=>{const u=1-t,f=i=>u*u*u*o[i]+3*u*u*t*(o[i]+o[4+i])+3*u*t*t*(q[i]+q[2+i])+t*t*t*q[i];return[f(0),f(1)]},
  at=(a,x)=>{for(let i=1;i<a.length;i++)if(x<=a[i][0]||i==a.length-1){let l=0,r=1;for(let k=0;k<14;k++){const m=(l+r)/2;bz(a[i-1],a[i],m)[0]<x?l=m:r=m}return bz(a[i-1],a[i],l)[1]}},
  el=(d,f,x)=>`<path d="${d}" fill="${f}"${x||''}/>`,
  ln=(d,c,s,x)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${n(s*h)}" stroke-linecap="round" stroke-linejoin="round"${x||''}/>`,
  // a brush stroke: thin, thick, thin
  sw=(a,b,c,d,t)=>{const x=d[0]-a[0],y=d[1]-a[1],l=Math.hypot(x,y)||1,u=-y/l*t,v=x/l*t;
    return'M'+P(...a)+'C'+P(b[0]+u,b[1]+v)+' '+P(c[0]+u,c[1]+v)+' '+P(...d)+'C'+P(c[0]-u,c[1]-v)+' '+P(b[0]-u,b[1]-v)+' '+P(...a)+'Z'};
  // colour, all from the coat
  const c0=hex(coat),dark=c0[0]+c0[1]+c0[2]<200,INK='#0a0a09',
  ink=dark?'#ebfe00':INK, eye=dark?'#ebfe00':p.beard?'#ffffff':'#ffffff',
  lite=dark?'#4a4a46':blend(coat,'#ffffff',.7), shade=dark?'#2b2b29':blend(coat,INK,.17), far=dark?'#2b2b29':blend(coat,INK,.58),
  bone=coat,hair='#3a3834';
  // cut a segment at t: [start, new node, end]
  const cut=(o,q,t)=>{const l=(a,b)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)],a=[o[0],o[1]],d=[q[0],q[1]],b=[o[0]+o[4],o[1]+o[5]],c=[q[0]+q[2],q[1]+q[3]],
    e=l(a,b),f=l(b,c),k=l(c,d),m=l(e,f),u=l(f,k),z=l(m,u);
    return[[...o.slice(0,4),e[0]-a[0],e[1]-a[1]],[...z,m[0]-z[0],m[1]-z[1],u[0]-z[0],u[1]-z[1]],[...d,k[0]-d[0],k[1]-d[1],q[4],q[5]]]};
  // pose
  const lg=ss(.9,2.4,L),mid=ss(1.1,2.4,L),long=ss(2,5.5,L),g=ss(3.2,5.2,L),slp=ss(.55,1,w),bor=ss(0,.55,w),fs=slp*(1-shk),hs=slp*(1-.3*shk),
  K=mix(.2,.44,lg),th=mix(mix(.17,-.1,bor),0,slp),ny=mix(mix(.67,.55,bor),p.beard?.18:.13,hs)+br*.012*(1-slp)+.03*shk*(1-slp),
  ct=cos(th),st=sin(th),ox=L-.07,
  H=(x,y)=>[ox+x*ct-y*st,ny+x*st+y*ct],Hv=(x,y)=>[x*ct-y*st,x*st+y*ct],hp=(x,y)=>P(...H(x,y)),
  F=L-mix(.5,.8,lg)-mix(0,.3,slp)*lg-.05*bor*lg,cb=mix(.17,.06,slp);
  const hn=(x,y,a,b,c,d)=>[...H(x,y),...Hv(a,b),...Hv(c,d)];
  const kk=K/.44,jy=p.beard?.15:.126,jf=mix(-.088,-jy+.008,slp),jb=mix(-.155,-jy,slp);
  // the ribbon
  const sq=slp*(1-mid),x0=min(.25,F*.55)-.05*sq,wx=F-.06*lg-.3*slp*long+.07*sq,sp=wx-x0,mx=x0+sp*.5,q=sp*.25,qh=q*.45,
  rt=mix(.62,.65,mid)-.03*w+br*.008,wt=mix(.62,.4,ss(.42,.95,w)),
  dt=mix(rt,mix(mix(.56,.52,w),mix(.49,.455,w),long),mid),db=mix(.2,mix(mix(.22,.12,slp),mix(.045,.02,w),long),mid)-br*.008,
  mt=mix(mix(rt,mix(mix(.53,.47,slp),.41,long),mid),.6,g),mb=mix(mix(.2,mix(mix(.255,.13,slp),.05,long),mid),.34,g),
  dn=ss(.3,.9,w),N=hn(-K-.4+.05*dn,.13*dn,mix(-.05,-.13,dn),mix(-.13,.07,dn),.03,mix(.12,.04,dn)),wa=Math.atan2(N[1]-wt,max(-.02,N[0]-wx)+.2)*mix(.6,.68,dn)-.5*sq,wl=min(mix(.1,.18,slp),q*.7),
  dv=(x,y,a,b,d=q)=>{const e=d*.45,m=(b-a)*.18;return[x,y,-e,-m,e,m]},
  top=[[x0,rt,-.15,0,min(.18,qh),0],dv(x0+q,dt-.02*sq,rt,mt),[mx,mt-.07*sq,-qh,.025*sq,qh,-.025*sq],dv(wx-q,dt-.14*sq-mix(.07,.03,long)*slp*mid,mt,wt),
    [wx,wt,-wl*cos(wa),-wl*sin(wa),mix(.12,.2,slp)*cos(wa),mix(.12,.2,slp)*sin(wa)]],
  wk=p.walk==null?0:1-slp,ph=(p.walk||0)*6.283,step=a=>[wk*.09*sin(ph+a),wk*max(0,cos(ph+a))*.05],s1=step(0),s2=step(3.14),fx=slp*.22,
  // one foot, toe to heel
  foot=(x,u)=>[[x+.055,.1+u,-.01,.03,.01,-.02],[x+.1,.088+u,-.025,0,.045,0],[x+.17,.045+u,0,.03,0,-.03],[x+.12,u,.035,0,-.05,0],[x-.045,u,.05,0,-.04,0],[x-.075,.06+u,-.008,-.03,.008,.03]],
  Th=hn(-K-.13,-.165+.04*slp,.035,.006,-.05,-.03),C=[F+.19,mix(.35,.1,slp),mix(.015,.1,slp),mix(.1,.0,slp),mix(-.015,-.03,slp),mix(-.08,0,slp)],
  ey=mix(cb+.015,db,.4*mid),EL=[F-.17*mid-.03,ey,.08*mid+.02,-(db-ey)*.4-.01*mid,-min(.16,(F-.17*mid-.03-mx)*.22),(db-ey)*.4],
  S0=[x0+.05*mid-.02,.215,min(.12,qh),0,-.05,-.005],
  LW=[EL,dv((mx+EL[0])/2,db,mb,ey,(EL[0]-mx)/2),[mx,mb,-qh,0,(EL[0]-mx)*.22,0],dv((x0+mx)/2,db,.21,mb),S0].map((a,i)=>i%4?[a[0],a[1],a[4],a[5],a[2],a[3]]:a),
  // the seat presses a dent: one soft bulge on each side of it
  bul=(o,q)=>{const x=mx+Math.sign(o[0]+q[0]-2*mx)*min(.31,Math.abs(o[0]-q[0])*.5);let l=0,r=1;for(let k=0;k<14;k++){const m=(l+r)/2;(bz(o,q,m)[0]-x)*(q[0]-o[0])<0?l=m:r=m}
    const c=cut(o,q,l);c[1][1]-=.05*g;c[1][3]*=1-.6*g;c[1][5]*=1-.6*g;return c},
  low=(()=>{const a=bul(LW[1],LW[2]),b=bul(a[2],LW[3]),m=b[0];m[2]=mix(m[2],.2,g);m[4]=mix(m[4],-.2,g);return[LW[0],a[0],a[1],b[0],b[1],b[2],LW[4]]})(),
  rev=a=>a.slice().reverse().map(o=>[o[0],o[1],o[4],o[5],o[2],o[3]]),
  back=[0,.42,0,-.14,0,.14],
  body=[back,...top,N,hn(-K-.24,mix(.29,.2,fs),-.12,-.02,.12,.02),hn(-K+.05+.1*kk,mix(.17,.15,fs),-.06*kk,.045,.07*kk,-.05),hn(-.06,.088,-.13*kk,.004,.06,-.002),
    hn(.06,-.012,.004,.05,-.002,-.045),hn(-.025,jf,.055,0,-.13*kk,0),hn(-K-.03,jb,.13*kk,-.004,-.04,.0),Th,C,
    ...foot(F+s2[0]+fx,s2[1]),...low,...foot(.16+s1[0],s1[1]),back];
  // far legs
  const leg=(x,y,f,u)=>'M'+P(x-.06,y)+'L'+P(x+.05,y)+foot(f,u).map((a,i,b)=>i?seg(b[i-1],a):'L'+P(a[0],a[1])).join('')+'Z';
  // tail, the tip never leaves .24 behind the rump
  const ta=mix(1.75+wag*.28,2.75+wag*.12,ss(.2,.9,w)),cu=mix(-.75-wag*.4,mix(-1.2-wag*.3,1.15+wag*.1,slp),bor),sqz=q=>[q[0]<0?-.22*Math.tanh(-q[0]/.22):q[0],q[1]],
    tc=(q,r,a)=>[q[0]+r*cos(a),max(.03,q[1]+r*sin(a))],tA=[.19,.5],uB=tc(tA,.24,ta),uC=tc(uB,.15,ta+cu*.3),tB=sqz(uB),tC=sqz(uC),tD=sqz(tc(uC,.15,ta+cu*1.3)),
    tail=(()=>{const o=(q,r,a)=>P(q[0]-sin(a)*r,max(.01,q[1]+cos(a)*r)),b=Math.atan2(tD[1]-tB[1],tD[0]-tB[0]),d=Math.atan2(tD[1]-tC[1],tD[0]-tC[0]);
    return'M'+o(tA,.09,ta)+'C'+o(tB,.05,ta)+' '+o(tC,.036,b)+' '+o(tD,.01,d)+'S'+o(tD,-.01,d)+' '+o(tD,-.01,d)+'C'+o(tC,-.036,b)+' '+o(tB,-.05,ta)+' '+o(tA,-.09,ta)+'Z'})();
  let s='';
  // the stool from the waiting room
  let seat='';if(g>0){const W=.19*g,c=dark?INK:p.beard?'#85847f':'#ededea',y=(bones?mt-.145:mb-.02)*ss(0,.5,g);
    s+=ln('M'+P(mx-W*.55,y)+'L'+P(mx-W*1,.01)+'M'+P(mx+W*.55,y)+'L'+P(mx+W*1,.01)+'M'+P(mx-W*.8,y*.4)+'L'+P(mx+W*.8,y*.4),c,.02*g);seat=ln('M'+P(mx-W,y)+'L'+P(mx+W,y),c,.05*g)}
  // collar line across the neck
  const na=bz(top[4],N,.62),nb=bz(Th,C,.3),nm=[mix(na[0],nb[0],.75)+.015,mix(na[1],nb[1],.75)-.025];
  // the tag is a clock: five to twelve when the wait begins
  const clock=(x,y)=>{const w0=min(1,max(0,p.wait||0)),R=mix(.05,.072,ss(44,60,h)),v=(a,l)=>'M'+P(x,y)+'L'+P(x+sin(a)*l*R,y+cos(a)*l*R),
      m=-.524+(bones?0:w0*25.13),u=-.044+(bones?0:w0*2.094),k=ss(50,58,h);
    return`<circle cx="${n(T+x*h)}" cy="${n(G-y*h)}" r="${n(R*h)}" fill="#ffffff" stroke="${ink}" stroke-width="${n(.02*h)}"/>`+ln(v(m,.68),INK,.015)+(k>0?ln(v(u,.42),INK,.02*k):'')};
  // eyes: how far the lids are open
  const op=max(0,mix(mix(p.beard?.72:1,.45,bor),0,ss(.55,.88,w))*(1-shk)+shk)*(1-blink),dz=ss(.15,0,op),
    J=(a,b,c,d,e,f)=>'C'+hp(a,b)+' '+hp(c,d)+' '+hp(e,f),tn=(p.tongue==null?(1-ss(.15,.24,w))*(1-shk):min(1,max(0,p.tongue)))*(bones?0:1);
  // near and far eye: place, size, side of the lash
  const E1=[-K-.16,mix(.18,.115,fs),mix(.16,.135,fs)*(1+.06*shk),-1],E2=[-K+.05,mix(.19,.12,fs),mix(.125,.105,fs)*(1+.06*shk),1];
  // Roman: full short beard, sideburn, moustache, brows
  let beard='',brow='';
  if(p.beard){const b=mix(1,.735,slp)*(bones?.8:1),t=y=>y*b,f=x=>x*kk,sb=mix(.12,.04,slp);
    beard=el('M'+hp(-K-.25,sb)+J(-K-.2,sb-.02,-K-.16,.03,-K-.06,-.0)+J(-K+.02,-.024,f(-.38),.042,f(-.28),.042)+J(f(-.17),.04,-.08,-.012,.012,-.022)+J(.066,-.03,.074,t(-.07),.04,t(-.115))
      +J(.045,t(-.165),-.005,t(-.2),-.045*kk,t(-.178))+J(f(-.06),t(-.225),f(-.15),t(-.235),f(-.175),t(-.196))+J(f(-.2),t(-.25),f(-.315),t(-.25),f(-.335),t(-.2))+J(f(-.37),t(-.245),-K-.03,t(-.235),-K-.045,t(-.178))
      +J(-K-.09,t(-.2),-K-.16,t(-.175),-K-.165,t(-.12))+J(-K-.23,t(-.1),-K-.29,.0,-K-.25,sb)+'Z',hair)
      +el(sw(H(.02,-.078*b),H(-.1,-.052*b),H(-K*.8,-.012*b),H(-K-.045,-.1*b),.011),dark?hair:'#85847f');
    const br=([x,y,R],t)=>{const v=y+R*mix(.74,1.28,shk)-(bones?.05:0),u=R*.52,q='M'+hp(x-u,v-t)+'Q'+hp(x,v+.022)+' '+hp(x+u,v+t);return(shk>0?ln(q,coat,(.05+.035*shk)*R/.16):'')+ln(q,hair,.05*mix(R/.16,1,.4))};
    brow=[br(E2,-.018),br(E1,.022)]}
  if(bones){
    const lim=[[.2,.5,.26,.3],[.26,.3,.13,.17],[.13,.17,.15,.03],[.15,.03,.26,.02],[F,.42,F+.1,.26],[F+.1,.26,F,.15],[F,.15,F+.02,.03],[F+.02,.03,F+.13,.02]],
    spine=top.map(a=>[a[0],a[1]-.05,...a.slice(2)]);spine[0]=[.1,rt-.12,-.05,-.05,.06,.05];
    const lb=(o,c)=>ln(lim.map(a=>'M'+P(a[0]+o,a[1])+'L'+P(a[2]+o,a[3])).join(''),c,.026)+ln(lim.slice(0,7).map(a=>'M'+P(a[0]+o,a[1])+'h.1M'+P(a[2]+o,a[3])+'h.1').join(''),c,.052);
    const nk=hn(-K-.3,.06,-.1,-.05,0,0);spine.push(nk);
    const e=.7*sp,d=max(.17,e/30);let r='';const lu=rev(low);
    for(let i=0;i*d<e;i++){const x=wx-.02-i*d,z=1-Math.pow(i*d/e,2.2),y=at(spine,x),b=mix(y,at(lu,x)+.02,z*.95);r+='M'+P(x,y)+'C'+P(x-.1*z,mix(y,b,.3))+' '+P(x-.09*z,mix(y,b,.85))+' '+P(x+.02*z,b)}
    const rod=x=>'M'+P(x,at(spine,x))+'L'+P(x,.012)+'M'+P(x-.05,.008)+'L'+P(x+.05,.008);
    s+=ln(rod(x0+.1)+rod(wx-.1),'#85847f',.012);
    s+=seat+lb(.09,blend(dark?'#ebfe00':INK,bone,.42))+ln(r,bone,.022);
    s+=ln(path(spine),bone,.016)+`<path d="${path(spine)}" fill="none" stroke="${bone}" stroke-width="${n(.085*h)}" stroke-dasharray="${n(.07*h)} ${n(.036*h)}"/>`;
    s+=ln('M'+P(.12,.5)+'C'+P(...tB)+' '+P(...tC)+' '+P(...tD),bone,.034,` stroke-dasharray="${n(.012*h)} ${n(.05*h)}"`);
    s+=lb(0,bone);
    s+=el(sw([.05,.56],[.1,.6],[.22,.5],[.24,.42],.05)+sw([F-.12,at(spine,F-.12)],[F-.08,.5],[F-.02,.46],[F+.03,.38],.05),bone);
    const orb=(x,y,r,f)=>{const k=mix(.28,.99,shk),u=r*Math.sqrt(1-k*k),a=H(x-u,y+k*r),b=H(x+u,y+k*r),z=H(x+look*r*.42,y-r*.02);
      return el('M'+P(...a)+'A'+n(r*h)+' '+n(r*h)+' 0 1 0 '+P(...b)+'Z',ink)+`<circle cx="${n(T+z[0]*h)}" cy="${n(G-z[1]*h)}" r="${n(r*.27*h)}" fill="${f}"/>`},eo=H(-K+.05,.16);
    s+=`<circle cx="${n(T+eo[0]*h)}" cy="${n(G-eo[1]*h)}" r="${n(.115*h)}" fill="${bone}"/>`+orb(-K+.065,.145,.07,bone);
    s+=el('M'+hp(-K-.37,.08)+J(-K-.4,.22,-K-.28,.32,-K-.15,.315)+J(-K-.06,.31,-K-.0,.24,-K+.0,.17)+J(-K+.02,.09,-K*.6,.1,-K*.45,.088)+J(-K*.45+.06,.076,-.1,.064,.03,.056)+J(.07,.05,.07,.0,.04,-.005)+'L'+hp(-K+.02,-.02)+J(-K-.1,-.02,-K-.12,-.05,-K-.2,-.04)+J(-K-.3,-.02,-K-.35,-.0,-K-.37,.08)+'Z'+
      'M'+hp(-K-.25,-.03)+J(-K-.24,-.12,-K-.15,-.15,-K,-.115)+'L'+hp(.0,-.075)+J(.05,-.07,.05,-.045,.02,-.045)+'L'+hp(-K,-.06)+J(-K-.1,-.065,-K-.15,-.06,-K-.19,-.03)+'Z',bone,` stroke="${ink}" stroke-width="${n(.012*h)}"`)+orb(-K-.15,.15,.098,bone);
    s+=ln('M'+hp(-K+.06,-.03)+'L'+hp(.03,-.02),bone,.03,` stroke-dasharray="${n(.001*h)} ${n(.036*h)}"`);
    s+=el('M'+hp(.05,.032)+'C'+hp(.0,.04)+' '+hp(-.03,.02)+' '+hp(-.04,.005)+'C'+hp(.0,.0)+' '+hp(.04,.0)+' '+hp(.05,.03)+'Z',ink);
    const k=bz(spine[4],nk,.55),cc=dark||!p.beard?'#ededea':'#85847f';
    s+=`<ellipse cx="${n(T+(k[0]+.01)*h)}" cy="${n(G-(k[1]-.05)*h)}" rx="${n(.055*h)}" ry="${n(.115*h)}" fill="none" stroke="${cc}" stroke-width="${n(.03*h)}"/>`+clock(k[0]+.03,k[1]-.21)+beard+(brow?brow.join(''):'')
  }else{
    s+=el(leg(.27,.3,.26+s2[0],s2[1])+leg(F+.09,mix(.3,.12,slp),F+.1+s1[0]+fx,s1[1]),far)+el(tail,coat)+el(path(body)+'Z',coat);
    // weight pools in the belly
    const up=low.map((a,i)=>[a[0],a[1]+(i%6?.21*(at(top,a[0])-a[1])*mid:0),a[4],a[5],a[2],a[3]]).reverse();
    s+=el(path(low)+'L'+path(up).slice(1)+'Z',shade)+seat;
    const bl=k=>top.map((a,i)=>[a[0],a[1]-.03-.008*i-k*[0,.012,.02,.012,0][i]*mid,...a.slice(2)]);
    s+=el(path(bl(0))+'L'+path(rev(bl(1))).slice(1)+'Z',lite);
    const hl=(...a)=>el(sw(...a),lite);
    s+=hl([.03,.47],[.03,.6],[.1,rt-.03],[.24,rt-.028],.012);
    // haunch, toes
    s+=el(sw([x0+.06,.5],[x0+.2,.44],[x0+.18,.24],[x0+.0,.17],.014)+[.16+s1[0],F+s2[0]+fx].map((x,i)=>{const u=(i?s2:s1)[1];return[.075,.115].map(k=>sw([x+k,.006+u],[x+k,.02+u],[x+k+.002,.035+u],[x+k+.012,.05+u],.006)).join('')}).join(''),ink);
    // collar
    const nc=bz([...na,0,0,0,0],[...nb,0,0,0,0],0);s+=ln('M'+P(...nc)+'Q'+P(...nm)+' '+P(...nb),ink,.05);
    // eye: a ball in a hood of skin, two lids that meet in one calm line
    const rw=.02*(1-ss(0,.4,fs)*ss(.32,.04,op)),rc=dark?coat:ink,eyeball=([x,y,r,sd])=>{const c=H(x,y),R=r*h,X=T+c[0]*h,Y=G-c[1]*h,
        a=mix(.08,mix(-.72,-.97,shk),op),aq=mix(.95,.06*(1-shk),op),lo=ss(0,.42,op),b=mix(.08,mix(.92,.97,shk),lo),bq=mix(.95,.05,lo),
        A=Math.sqrt(1-a*a)*R,B=Math.sqrt(1-b*b)*R,pr=R*mix(.54,.24,shk)*(1-dz),px=X+look*R*.38,py=Y+R*mix(.24,.03,op),
        C=(x,y,r,f,e)=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${f}"${e||''}/>`,
        lid=(v,q,w,o)=>`<path d="M${n(X-w)} ${n(Y+v*R)}A${n(R)} ${n(R)} 0 ${(v<0)==(o>0)?0:1} ${o} ${n(X+w)} ${n(Y+v*R)}Q${n(X)} ${n(Y+(v+q)*R)} ${n(X-w)} ${n(Y+v*R)}Z" fill="${coat}"/>`,
        t=.13*dz,e=A*(1-2*t),yy=Y+a*R+aq*R*2*t*(1-t),yq=Y+(a+aq*(t*t+(1-t)*(1-t)))*R;
      return(shk>0&&!p.beard?`<path d="M${n(X-R*.75)} ${n(Y-R*(.55+.62*shk))}Q${n(X)} ${n(Y-R*(.9+.95*shk))} ${n(X+R*.75)} ${n(Y-R*(.55+.62*shk))}" fill="none" stroke="${coat}" stroke-width="${n(.045*h)}" stroke-linecap="round"/>`:'')
        +C(X,Y,R,blend(eye,coat,dz),rw>0?` stroke="${rc}" stroke-width="${n(rw*h)}"`:'')+(pr>0?C(px,py,pr,INK)+C(px+pr*.35,py-pr*.38,R*.14*(1-dz)*(1-.4*shk),eye):'')
        +lid(a,aq,A,1)+lid(b,bq,B,0)
        +`<path d="M${n(X-e)} ${n(yy)}Q${n(X)} ${n(yq)} ${n(X+e)} ${n(yy)}${dz>0&&sd<0?`M${n(X-e*.9)} ${n(yy+(yq-yy)*.095)}l${n(-R*.17*dz)} ${n(R*.24*dz)}`:''}" fill="none" stroke="${ink}" stroke-width="${n(mix(.03,.026,dz)*(1-shk*.6)*h)}" stroke-linecap="round" stroke-linejoin="round"/>`};
    s+=eyeball(E2)+(brow&&brow[0])+eyeball(E1)+(brow&&brow[1])+beard;
    // mouth, the cheek at its corner
    if(!p.beard){const my=mix(mix(.015,-.075,bor)+.04*fs,-.04,shk),mx=-K*mix(1,.72,shk),mc=H(mx,my);s+=el(sw(H(.035,-.04),H(-.1,-.045),H(mx*.7,mix(-.045,.0,bor*(1-shk))),mc,.009)+sw(H(mx,my+.035),H(mx-.035,my+.01),H(mx-.035,my-.025),H(mx-.005,my-.05),.006),ink)}
    // tongues: the happy one hangs, the sleeping one only shows its tip
    const tg=ss(.84,.98,w)*(1-shk);
    if(tn>0){const a=[-.115*kk-.03,-.047],l=.15*tn,q=.042*min(1,tn*2),k=wag*.012,e=(x,y)=>hp(a[0]+x,a[1]+y);
      s+=el('M'+e(-q,.0)+'C'+e(-q,-l*.5)+' '+e(-q*1.25+k,-l)+' '+e(k,-l)+'C'+e(q*1.25+k,-l)+' '+e(q,-l*.5)+' '+e(q,.004)+'Z','#ff7a59')+ln('M'+e(0,-.01)+'L'+e(k*.5,-l*.6),blend('#ff7a59',INK,.45),.01*tn)}
    if(tg>0){const a=H(-.085,-.05),z=max(.004,a[1]-.085*tg),q=.032*min(1,tg*2);s+=el('M'+P(a[0]-q,a[1])+'C'+P(a[0]-q*1.1,z)+' '+P(a[0]+q*1.3,z)+' '+P(a[0]+q,a[1])+'Z','#ff7a59')}
    // nose
    const nz=H(.012,.026);
    s+=`<ellipse cx="${n(T+nz[0]*h)}" cy="${n(G-nz[1]*h)}" rx="${n(.058*h)}" ry="${n(.05*h)}" fill="${ink}"/><circle cx="${n(T+(nz[0]-.014)*h)}" cy="${n(G-(nz[1]+.018)*h)}" r="${n(.011*h)}" fill="${dark?INK:'#ffffff'}"/>`;
    // ear: hangs, lies back in sleep, flies up in surprise
    const E=H(-K-mix(.3,.355,fs),mix(.2,.2,fs)),sg=mix(.1,0,w),ea=mix(mix(0,1.12,fs),1.5,.75*shk),e0=max(.015,E[1]-.56),eh=mix(E[1]-e0,.43,max(fs,shk*.6)),fat=mix(.05,0,ss(.3,.5,eh)),
      er=(x,y)=>{y=(y-1)*eh;return[E[0]+x*cos(ea)+y*sin(ea),E[1]-x*sin(ea)+y*cos(ea)]},
      ear=(a,b)=>{const e=(x,y)=>P(...er(x,y));return'M'+e(.03,1.09)+'C'+e(-.1-fat,1.12)+' '+e(-.12-sg-fat,.6)+' '+e(-.16-sg-fat,.27)+'C'+e(-.18-sg-fat,-.08-b)+' '+e(.12-sg+a+fat,-.1-b)+' '+e(.13-sg+a+fat,.23)+'C'+e(.14-sg+a+fat,.48)+' '+e(.13+a,.82)+' '+e(.03,1.09)+'Z'};
    s+=el(ear(.035,.035),ink)+el(ear(0,0),coat)+hl(er(-.03,1.02),er(-.09-fat,.92),er(-.1-sg-fat,.6),er(-.135-sg-fat,.28),.009);
    s+=clock(nb[0]+.014-.05*slp,max(.086,nb[1]-.075));
  }
  return'<g>'+s+'</g>'}

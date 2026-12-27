const SCENES = [];
;{
/* "Five minutes". A table for two, one of them on the way. Local unit: 1/95 of the air above the table. */
SCENES[0]=(()=>{
  const {sin,cos,min,max,PI}=Math,n=v=>String(Math.round(v*10)/10),mix=(a,b,t)=>a+(b-a)*t,
  ss=(a,b,v)=>{v=min(1,max(0,(v-a)/(b-a)));return v*v*(3-2*v)},
  hex=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16)),
  blend=(a,b,t)=>{a=hex(a);b=hex(b);return'#'+a.map((v,i)=>Math.round(mix(v,b[i],t)).toString(16).padStart(2,'0')).join('')},
  // numbers inside a template are rounded for us
  d=(s,...v)=>s.reduce((a,c,i)=>a+(typeof v[i-1]=='number'?n(v[i-1]):v[i-1])+c),
  f=(q,c,o)=>`<path d="${q}" fill="${c}"${o==null?'':` opacity="${Math.round(o*100)/100}"`}/>`,
  l=(q,c,s,o)=>`<path d="${q}" stroke="${c}" stroke-width="${n(s)}"${o==null?'':` opacity="${Math.round(o*100)/100}"`}/>`,
  g=(t,s)=>`<g transform="${t}">${s}</g>`,
  // a smooth line through points
  sm=a=>{let q=d`M${a[0][0]} ${a[0][1]}`;for(let i=1;i<a.length-1;i++)q+=d`Q${a[i][0]} ${a[i][1]} ${(a[i][0]+a[i+1][0])/2} ${(a[i][1]+a[i+1][1])/2}`;const z=a[a.length-1];return q+d`L${z[0]} ${z[1]}`},
  // a dining chair in profile, facing right, feet at 0
  chair=(a,b,e)=>l('M-13 -1.8C-11 -20 -11 -34 -13 -46M12 -1.8L10 -42',a,3.6)+f('M-16 -46H14Q17 -46 17 -43T14 -39H-14Z',b)+
    f('M-17 -46C-15 -70 -17 -94 -24 -114Q-25 -120 -19 -120Q-14 -120 -13 -114C-8 -92 -8 -68 -10 -46Z',a)+l('M-16 -50C-14.5 -72 -16.5 -94 -22.5 -114',e,1.4);
  return p=>{
    const {w,y,u,t,time:T,id}=p,top=y-u*1.22,k=min((top-8)/95,(w-14)/306),cx=w/2,G=(y-top)/k,s=t*6,
    out=ss(5.45,5.92,s),L=mix(1,.8,ss(0,5.4,s))*(1-.55*out),
    W=blend('#4a4944','#ededea',mix(.45,1,L)),M=blend('#2b2b29','#b3b2ad',mix(.5,.95,L)),D=blend('#161615','#2b2b29',mix(.55,1,L)),E=blend('#2b2b29','#85847f',mix(.35,1,L)),
    // the candle
    hc=mix(66,3.5,ss(-.6,5.7,s)),pw=mix(8,21,ss(.4,5.8,s)),cw=mix(4.6,5.4,t),
    fl=(1-out)*(1+.05*sin(T*5.1)),sw=sin(T*1.7)*1.3+sin(T*3.1)*.6;
    let o='';
    // the pool of light
    o+=`<radialGradient id="${id}g"><stop offset="0" stop-color="#ededea" stop-opacity="${Math.round(20*L*(1-out))/100}"/><stop offset="1" stop-color="#ededea" stop-opacity="0"/></radialGradient><ellipse cy="${n(mix(-42,-20,t))}" rx="${n(mix(165,120,t))}" ry="${n(mix(56,52,t))}" fill="url(#${id}g)"/>`;
    // the neighbours go home, their chairs go up
    const room=w/2/k-134;
    if(room>150)[-1,1].forEach((z,i)=>{
      const q=ss(2.2+i,3+i,s),q2=ss(2.5+i,3.3+i,s),c=(q,m)=>g(`translate(${n(m*mix(-72,-38,q))} ${n(mix(G,-41,q)-34*sin(PI*q))}) scale(${m*.88} ${Math.round(cos(PI*q)*88)/100})`,chair('#2b2b29','#2b2b29','#4a4944')),
      fl=(1-ss(1.3+i,1.8+i,s))*(1+.08*sin(T*4+i*2));
      o+=g(`translate(${n(z*(134+room*.5))} ${n(G*.18)}) scale(.82)`,c(q,1)+c(q2,-1)+f(d`M-50 0H50L55 ${G}H-55Z`,'#161615')+f('M-51 0Q-51 -2.5 -48 -2.5H48Q51 -2.5 51 0L52 5H-52Z','#2b2b29')+
        (fl>.02?f(d`M-4 -2.5V-10H4V-2.5Z`,'#4a4944')+f(d`M0 -10C${-3*fl} -11 ${-2.5*fl} ${-10-5*fl} 0 ${-10-10*fl}C${2.5*fl} ${-10-5*fl} ${3*fl} -11 0 -10Z`,'#ff7a59'):''))});
    // chairs
    o+=g('translate(-112 '+n(G)+')',chair('#2b2b29','#4a4944',E))+g('translate(112 '+n(G)+') scale(-1 1)',chair('#2b2b29','#4a4944','#4a4944'));
    // cloth
    o+=f(d`M-90 0H90C92 20 93 ${G-20} 97 ${G}H-97C-93 ${G-20} -92 20 -90 0Z`,D);
    [-74,-46,-15,18,48,76].forEach((x,i)=>o+=f(d`M${x} 5C${x+2} 25 ${x*1.03+4} ${G-20} ${x*1.05+9} ${G}H${x*1.05-3}C${x*1.03} ${G-20} ${x} 25 ${x} 5Z`,'#161615'));
    o+=f('M-91 0H91L92 5Q80 9 69 5.5Q57 9 46 5.5Q34 9 23 5.5Q11 9 0 5.5Q-11 9 -23 5.5Q-34 9 -46 5.5Q-57 9 -69 5.5Q-80 9 -92 5Z',E)+f('M-91 .5Q-91 -2.5 -86 -2.5H86Q91 -2.5 91 .5Z',W);
    // bread
    const loaf=(x,a,h,e)=>{const H=h*(1-e);return H<.6?'':g(`translate(${x} -14) rotate(${a})`,f(d`M-5 4V${-H+9*(1-e)}C-5 ${-H+3*(1-e)} -2.5 ${-H} ${-1.5} ${-H+1.5*e}Q0 ${-H+5*e} 2 ${-H+1.5*e}C3 ${-H} 5 ${-H+3*(1-e)} 5 ${-H+9*(1-e)}V4Z`,M)+f(d`M2 4V${-H+7}Q3.5 ${-H+4} 5 ${-H+9}V4Z`,E)+[9,16,23].map(v=>H>v+3?l(d`M-3 ${-H+v+1.5}L1.5 ${-H+v-2}`,W,1.7*min(1,(H-v-3)/3)):'').join(''))};
    o+=loaf(-45,-24,38,ss(.1,1.6,s))+loaf(-32,20,35,ss(1.3,2.8,s))+loaf(-39,-4,46,ss(2.5,4.2,s));
    const b=ss(4.5,5.9,s)*7;
    o+=f(d`M-55 -16H${-39}Q${-37} ${-16+b} ${-33.5} ${-16+b*.8}Q${-31} ${-16+b*1.2} ${-28} -16H-23L-27 -2.5H-51Z`,E)+l('M-54 -11.5H-24.5M-52.5 -7H-26','#2b2b29',1.2);
    [[-60,1.2,.8],[-20,2.5,.9],[-57,3.5,1.1],[-17,4.3,.7]].forEach(([x,a,r])=>o+=`<circle cx="${x}" cy="-3.3" r="${n(r*ss(a,a+.4,s)+.01)}" fill="${W}"/>`);
    // glasses: ours empties, the other one waits
    const glass=(x,v)=>{const c=[-9,-37],q=mix(-19,-31,v),r=mix(3,8.7,Math.sqrt(v));
      return g(`translate(${x} -2.5)`,f('M-8 -41C-11 -27 -7 -19 0 -18C7 -19 11 -27 8 -41Z','#ededea',.13)+(v>.02?f(d`M${-r} ${q}C${-r*.9} -22 -5 -19 0 -18.8C5 -19 ${r*.9} -22 ${r} ${q}Z`,M):'')+l('M-8 -41C-11 -27 -7 -19 0 -18C7 -19 11 -27 8 -41ZM0 -18V-1M-7 0H7',W,1.1))};
    o+=glass(-72,1-ss(.3,4.3,s))+glass(72,1);
    // the flower
    const wl=ss(.6,5.6,s),S=[[31,-8],[31,-20]];let px=31,py=-20,a=0;
    for(let i=0;i<9;i++){a=mix(.1,.12,i/8)+wl*2.9*Math.pow((i+1)/9,1.3);px+=sin(a)*3.4;py-=cos(a)*3.4;S.push([px,py])}
    o+=l(sm(S),E,1.6);
    const pt=(q,c)=>f(q,c),fc=blend(W,E,wl*.55),fd=blend(M,E,wl*.6);
    o+=g(d`translate(${px} ${py}) rotate(${a*180/PI})`,f('M0 1C7 0 8 -8 6 -13C2 -11 0 -6 0 1Z',fd,1-ss(3.6,3.9,s))+pt('M0 1C-7 0 -8 -8 -6 -13C-2 -11 0 -6 0 1Z',fc)+pt('M0 1.5C-5 -2 -5 -10 0 -15C5 -10 5 -2 0 1.5Z',fc));
    // two petals let go
    [[2.3,3.2,45,20],[3.7,4.8,54,-14]].forEach(([a,b,x,z])=>{const q=ss(a,b,s);if(q>0)o+=g(d`translate(${mix(px,x,q)+sin(q*7)*4*(1-q)} ${mix(py,-3.5,q*q)}) rotate(${mix(-90,z,q)})`,f('M-5 0Q0 -4.5 5 0Q0 2 -5 0Z',fc,min(1,q*6)))});
    o+=g('translate(-5 0)',f('M32.5 -23H39.5C38 -16 43 -12 42 -6Q41 -2.5 36 -2.5T30 -6C29 -12 34 -16 32.5 -23Z',M)+l('M33.5 -21.5C34 -16 30.5 -12 31.3 -6',W,1.2));
    // candle, wax, flame
    o+=f(d`M${-pw} -2C${-pw} -5 ${-cw-3} -4.5 ${-cw} ${-min(hc,8)}V${-hc}Q0 ${-hc-1.5} ${cw} ${-hc}V${-min(hc,8)}C${cw+3} -4.5 ${pw} -5 ${pw} -2Z`,W)+f(d`M1.5 ${-hc-.7}Q${cw} ${-hc-1} ${cw} ${-hc}V${-min(hc,8)}C${cw+3} -4.5 ${pw} -5 ${pw} -2H4Z`,M);
    o+=l(d`M0 ${-hc}V${-hc-4}`,'#85847f',1.2);
    if(fl>.02)o+=g(d`translate(${0} ${-hc-3}) scale(${1})`,f(d`M0 1C${-5.5*fl} 0 ${-5*fl} ${-8*fl} ${sw} ${-20*fl}C${5.5*fl} ${-9*fl} ${5.5*fl} 0 0 1Z`,'#ff7a59')+f(d`M0 0C${-2.5*fl} -1 ${-2*fl} ${-5*fl} ${sw*.4} ${-10*fl}C${2.5*fl} ${-5*fl} ${2.5*fl} -1 0 0Z`,'#ededea'));
    // wax over the edge
    const dr=(x,h,a,v)=>{const q=ss(a,a+1.2,s);return q>0?f(d`M${x-4.5*q} -2C${x-1} -1.5 ${x-v*.6} 1 ${x-v} ${h*q-2}A${v} ${v} 0 0 0 ${x+v} ${h*q-2}C${x+v*.6} 1 ${x+1} -1.5 ${x+4.5*q} -2Z`,W):''};
    o+=dr(-13,8,3.6,1.6)+dr(-5,17,4.2,2.1)+dr(10,12,4.6,1.8);
    // smoke
    if(out>0){const h=((top-9)/k-hc-5)*out,A=[];for(let i=0;i<=16;i++){const v=i/16;A.push([sin(v*9.5-T*.8)*9*v*v+sin(v*4+T*.5)*4*v,-hc-5-h*v])}o+=l(sm(A),'#b3b2ad',1.3,out*.8)}
    // web
    const e=ss(5.05,5.950,s);
    if(e>0){const c=[96,-27],P=[[80,-42],[93,-45],[131,-1],[122,-22],[119,-4],[97,-2.5],[75,-16]];P[2]=[124,-45];
      let q='';P.forEach(v=>q+=d`M${c[0]} ${c[1]}L${mix(c[0],v[0],e)} ${mix(c[1],v[1],e)}`);
      for(let r=1;r<5;r++){const z=r/5*e;P.forEach((v,i)=>{const b=P[(i+1)%7],X=v=>[mix(c[0],v[0],z),mix(c[1],v[1],z)],A=X(v),B=X(b),m=[(A[0]+B[0])/2*.8+c[0]*.2,(A[1]+B[1])/2*.8+c[1]*.2];q+=(i?'':d`M${A[0]} ${A[1]}`)+d`Q${m[0]} ${m[1]} ${B[0]} ${B[1]}`})}
      o+=l(q,'#b3b2ad',.7,e);
      const bob=sin(T*1.3)*.6;
      const sy=mix(-top/k-12,-27+bob,e);
      o+=l(d`M96 ${-top/k}V${sy}`,'#b3b2ad',.7,1-ss(.75,1,e))+g(d`translate(96 ${sy}) scale(1.15)`,l('M-3 -3L-8 -8L-11 -4M-3 -2L-10 -3L-12 3M-3 0L-8 3L-8 9M3 -3L8 -8L11 -4M3 -2L10 -3L12 3M3 0L8 3L8 9','#ebfe00',.9)+'<circle cy="-2.5" r="5.4" fill="#ebfe00"/><circle cx="-2.2" cy="0" r="2.5" fill="#fff" stroke="#0a0a09" stroke-width=".7"/><circle cx="2.4" cy="0" r="2.5" fill="#fff" stroke="#0a0a09" stroke-width=".7"/><circle cx="-2" cy=".9" r="1.2" fill="#0a0a09"/><circle cx="2.6" cy=".9" r="1.2" fill="#0a0a09"/>')}
    return g(`translate(${n(cx)} ${n(top)}) scale(${Math.round(k*1000)/1000})`,`<g fill="none" stroke-linecap="round" stroke-linejoin="round">${o}</g>`)
  }})();
}
;{
/* 1 "End of day". All window and sky. A tired lamp, a tower of cups that joins the skyline, and at last a bird. */
SCENES[1]=p=>{
  const {w,y,u,m,time:T=0,id}=p,t=Math.min(1,Math.max(0,p.t)),{sin,cos,min,max,floor,abs,PI}=Math,
  n=v=>+v.toFixed(1),n2=v=>+v.toFixed(2),cl=v=>min(1,max(0,v)),ss=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)},
  s=t*8,key=a=>{const i=min(7,floor(s)),f=s-i;return a[i]+(a[i+1]-a[i])*f},
  hex=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16)),
  mix=(a,b,f)=>{a=hex(a);b=hex(b);return'#'+a.map((v,i)=>Math.round(v+(b[i]-v)*f).toString(16).padStart(2,'0')).join('')},
  R=(x,Y,a,b,f,o)=>`<path d="M${n(x)} ${n(Y)}h${n(a)}v${n(b)}h${n(-a)}z" fill="${f}"${o==null?'':` opacity="${n2(o)}"`}/>`,
  C=(x,Y,r,f,o)=>`<circle cx="${n(x)}" cy="${n(Y)}" r="${n(r)}" fill="${f}"${o==null?'':` opacity="${n2(o)}"`}/>`,
  D=(d,f,o)=>`<path d="${d}" fill="${f}"${o==null?'':` opacity="${n2(o)}"`}/>`,
  L=(d,c,b,o,x)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${n(b)}"${o==null?'':` opacity="${n2(o)}"`} ${x||'stroke-linecap="round" stroke-linejoin="round"'}/>`,
  top=8,Y=y-u*1.17,H=Y-top,x0=m,x1=w-m,W=x1-x0,X=f=>x0+f*W,
  day=key([1,.94,.78,.5,.2,.06,0,0,.96]),night=1-ss(.05,.5,day);
  let o='';
  // sky
  o+=R(x0,top,W,H,mix('#161615','#7b7a75',day));
  const sx=X(key([.2,.28,.36,.44,.5,.5,.3,.08,.19])),sy=top+H*key([.27,.31,.41,.58,.84,1.4,1.6,1.4,.42]),wide=ss(4,6,W/H),sr=H*(.2+.07*wide),
  mx=X(key([0,0,0,0,.09,.17,.29,.42,.5])),my=top+H*key([1.5,1.5,1.5,1.5,1.3,.29,.24,.26,2.6]),mr=H*(.13+.04*wide);
  [4.6,3,1.9].forEach((k,i)=>o+=C(sx,sy,sr*k,'#ededea',[.07,.1,.16][i]*ss(0,.3,day)));
  o+=C(sx,sy,sr,'#ededea');
  let st='';for(let i=0;i<W/H*4;i++){const a=sin(i*127.1+3)*43758,b=sin(i*311.7+1)*24634;st+=`M${floor(x0+(a-floor(a))*W)} ${floor(top+(b-floor(b))*H*.55)}h.1`}
  o+=L(st,'#b3b2ad',H*.012,night*.9);
  if(s>4)o+=C(mx,my,mr*2.3,'#ededea',.05)+C(mx,my,mr,'#2b2b29')+D(`M${n(mx+mr*.3)} ${n(my-mr*.954)}A${n(mr)} ${n(mr)} 0 1 0 ${n(mx+mr*.3)} ${n(my+mr*.954)}A${n(mr*1.05)} ${n(mr*1.05)} 0 0 1 ${n(mx+mr*.3)} ${n(my-mr*.954)}z`,'#ededea');
  // skyline
  const h1=i=>{const a=sin(i*78.2+2.4)*9631;return a-floor(a)},
  sky=(bw,bh,vr,sd)=>{let d='M'+n(x0)+' '+n(Y+2),sh='',x=x0,i=0,b=[];while(x<x1){const q=(bw+bw*h1(i*3+sd))*H,g=(bh+vr*h1(i*7+sd+1)**2)*H,k=floor(h1(i*5+sd)*8),t0=Y-g;
    d+=`V${n(t0)}`+(k==0?`h${n(q*.3)}v${n(-H*.05)}h${n(q*.4)}v${n(H*.05)}h${n(q*.3)}`:k==1?`l${n(q)} ${n(-H*.07)}`:k==2?`h${n(q*.48)}v${n(-H*.13)}h${n(q*.05)}v${n(H*.13)}h${n(q*.47)}`:`h${n(q)}`);
    sh+=`M${n(x+q*.72)} ${n(Y+2)}V${n(t0-(k==1?H*.05:0))}${k==1?`l${n(q*.28)} ${n(-H*.02)}`:`h${n(q*.28)}`}V${n(Y+2)}z`;b.push([x,q,t0]);x+=q;i++}
    return[d+`V${n(Y+2)}z`,sh,b]},
  far=sky(.12,.2,.4,11),near=sky(.18+.025*wide,.1,.24,5);
  const c=H*.022,lit=(a,rows,p0,sd)=>{const g=['','','','',''];a.forEach((b,i)=>{for(let j=0;j<rows;j++){const wx=b[0]+b[1]*.15,wy=b[2]+H*.055+j*c*2.4,ww=b[1]*(.25+.3*h1(i+j*4+sd));if(h1(i*9+j+sd)>p0&&wy<Y-c*1.6&&(sd||!near[2].some(k=>k[0]<wx+ww&&k[0]+k[1]>wx&&k[2]-H*.07<wy)))g[(i*3+j*2)%5]+=`M${n(wx)} ${n(wy)}h${n(ww)}`}});
    return g.map((d,i)=>{const a=ss(2.3+i*.45,3.3+i*.45,s)*(1-ss(5.2+i*.4,6+i*.4,s));return a>0?L(d,i%2?'#b3b2ad':'#ededea',c*1.25,a*.9,`stroke-dasharray="${n(c)} ${n(c*1.1)}"`):''}).join('')};
  o+=D(far[0],mix('#20201e','#5d5c57',day))+lit(far[2],3,.12+.32*wide,0);
  // on a wide stage somebody finishes a whole building before the end of day
  if(wide>0){const bw=H*.26,x=X(.565),g=H*key([.2,.28,.36,.44,.52,.6,.68,.74,.8]),c1=mix('#2b2b29','#454440',day),c2=mix('#1b1b19','#34332f',day),cr=1-ss(7.1,7.9,s),ty=Y-g,fr=H*.075;let d='';
    if(cr>0){const cy=ty+H*.14-H*.24*cr,jb=H*(.4+.09*sin(T*.25)),kx=x+bw*1.1;d=`M${n(kx)} ${n(Y)}V${n(cy-H*.05)}L${n(kx-jb)} ${n(cy)}H${n(kx+H*.13)}L${n(kx)} ${n(cy-H*.05)}M${n(kx-jb*.8)} ${n(cy)}v${n(H*.08)}`;o+=L(d,mix('#3a3935','#4a4944',day),H*.012,cr)}
    d='';for(let i=0;i<4;i++)d+=`M${n(x+bw*i/3)} ${n(Y)}V${n(ty)}`;for(let i=0;i<3;i++)d+=`M${n(x)} ${n(ty+fr*i)}h${n(bw)}`;
    const so=ty+fr*2*cr;o+=L(d,c1,H*.013)+R(x,so,bw,Y-so,c1)+R(x+bw*.68,so,bw*.32,Y-so,c2);
    d='';for(let k=so+fr*.6;k<Y;k+=fr)d+=`M${n(x+bw*.1)} ${n(k)}h${n(bw*.5)}`;o+=L(d,c2,H*.022,1,`stroke-dasharray="${n(H*.034)} ${n(H*.014)}"`)}
  o+=D(near[0],mix('#0d0d0c','#3d3c38',day))+D(near[1],mix('#0a0a09','#2b2b29',day))+lit(near[2],3,.12+.32*wide,50);
  o=`<clipPath id="${id}w"><path d="M${n(x0)} ${top}H${n(x1)}V${n(Y)}H${n(x0)}z"/></clipPath><g clip-path="url(#${id}w)">${o}</g>`;
  // window bars
  const pn=max(2,Math.round(W/H/1.5)),bar=max(2,H*.022);
  for(let i=1;i<pn;i++)o+=R(X(i/pn)-bar/2,top,bar,H,'#0a0a09');
  // desk
  const kx=x1-H*(.42+.2*wide),bx=kx-H*1.02,dx=bx-H*.42,dt=max(3,u*.07);
  o+=R(dx+u*.12,Y+dt,w-dx,y-Y-dt,'#111110')+R(x1-H*.8,Y+dt,H*.8,y-Y-dt,'#161615')+L(`M${n(x1-H*.8)} ${n(Y+dt+(y-Y-dt)*.36)}h${n(H*.8)}m${n(-H*.8)} ${n((y-Y-dt)*.32)}h${n(H*.8)}`,'#0a0a09',1.5)+L([.18,.5,.84].map(f=>`M${n(x1-H*.5)} ${n(Y+dt+(y-Y-dt)*f)}h${n(H*.2)}`).join(''),'#2b2b29',max(1.5,H*.018))+R(dx,Y,w-dx,dt,'#4a4944')+R(dx,Y,w-dx,1,'#85847f')+R(x0,Y,dx-x0,dt*.5,'#2b2b29');
  // lamp
  const on=ss(2.6,3.4,s),dr=ss(.35,1,t),A=(112+16*dr)*PI/180,B=(34-48*dr)*PI/180,hh=(-62-16*dr)*PI/180,l=H*.42,
  jx=bx+l*cos(A),jy=Y-H*.05-l*sin(A),qx=jx+l*1.02*cos(B),qy=jy-l*1.02*sin(B),
  lc=mix('#0a0a09','#6b6a64',night*on),ld=mix('#0a0a09','#6b6a64',night*on),ax=cos(hh),ay=-sin(hh),hp=(f,g)=>[qx+(ax*f-ay*g)*H,qy+(ay*f+ax*g)*H],P=(f,g)=>hp(f,g).map(n).join(' '),
  g1=hp(.17,.13),g2=hp(.17,-.13),ap=hp(-.12,0),ry=g=>{const k=(Y-ap[1])/max(.1,g[1]-ap[1]);return[ap[0]+(g[0]-ap[0])*k,Y]},r1=ry(g1),r2=ry(g2);
  if(on>0)o+=D(`M${g1.map(n)}L${r1.map(n)}L${r2.map(n)}L${g2.map(n)}z`,'#ededea',on*(.2-.06*day))+R(r2[0],Y,r1[0]-r2[0],max(1.2,H*.012),'#ededea',on*.8);
  o+=L(`M${n(bx)} ${n(Y-H*.04)}L${n(jx)} ${n(jy)}L${n(qx)} ${n(qy)}`,lc,H*.035)+D(`M${n(bx-H*.13)} ${n(Y)}q0 ${n(-H*.055)} ${n(H*.13)} ${n(-H*.055)}t${n(H*.13)} ${n(H*.055)}z`,ld)+C(jx,jy,H*.032,'#85847f');
  o+=D(`M${P(.17,0)}m${n(-H*.05)} 0a${n(H*.05)} ${n(H*.05)} 0 1 0 ${n(H*.1)} 0a${n(H*.05)} ${n(H*.05)} 0 1 0 ${n(-H*.1)} 0`,mix('#2b2b29','#ffffff',on));
  o+=D(`M${P(-.07,.035)}L${P(-.07,-.035)}L${P(0,-.05)}C${P(.05,-.07)} ${P(.12,-.1)} ${P(.17,-.13)}L${P(.17,.13)}C${P(.12,.1)} ${P(.05,.07)} ${P(0,.05)}z`,ld)+L(`M${P(0,-.04)}C${P(.05,-.06)} ${P(.1,-.08)} ${P(.15,-.11)}`,mix('#85847f','#ededea',night*on),H*.016);
  // cups
  const q=H/10.8,cn=key([1,1,2,3,4,5,7,9,9]),le=ss(3,9,cn);let cx=kx,cy=Y;
  for(let k=0;k<9;k++){const e=cl(cn-k);if(e<=0)break;
    const f=k/8,ox=kx+(sin(k*2.3)*.1+le*(f*f*1.1-f*.5))*q+sin(T*.9)*f*f*le*q*.12,oy=Y-k*q*.99-(1-e)*(1-e)*q*1.5,hw=q*(.58+.05*sin(k*4)),sd=k%2?-1:1,ro=le*(sin(k*1.9)*3+f*5),
    col=['#ededea','#b3b2ad','#ededea'][k%3],sh=['#b3b2ad','#85847f','#b3b2ad'][k%3];
    o+=`<g transform="translate(${n(ox)} ${n(oy)}) rotate(${n(ro)})"${e<1?` opacity="${n2(min(1,e*4))}"`:''}>`+L(`M${n(sd*hw*.9)} ${n(-q*.75)}q${n(sd*q*.42)} ${n(q*.02)} ${n(sd*q*.36)} ${n(q*.25)}t${n(-sd*q*.4)} ${n(q*.24)}`,sd>0?sh:col,q*.15,null,' ')+
    D(`M${n(-hw)} ${n(-q)}H${n(hw)}V${n(-q*.25)}Q${n(hw)} 0 ${n(hw*.55)} 0H${n(-hw*.55)}Q${n(-hw)} 0 ${n(-hw)} ${n(-q*.25)}z`,col)+D(`M${n(hw*.4)} ${n(-q)}H${n(hw)}V${n(-q*.25)}Q${n(hw)} 0 ${n(hw*.55)} 0H${n(hw*.1)}Q${n(hw*.4)} ${n(-q*.1)} ${n(hw*.4)} ${n(-q*.35)}z`,sh)+'</g>';
    cx=ox;cy=oy-q}
  const sm=1-ss(.3,.6,t);if(sm>0){const a=sin(T*1.3)*q*.3;o+=L(`M${n(cx)} ${n(cy-q*.3)}q${n(q*.5+a)} ${n(-q*.5)} 0 ${n(-q)}t0 ${n(-q)}`,'#ededea',q*.14,sm*.7)}
  // bird
  const bi=ss(7.25,7.95,s);if(bi>0){const v=1-bi,r=q*.95,fl=min(1,v*3)*(.6+.4*sin(T*9+s*30));
    o+=`<g transform="translate(${n(cx+v*H*.7)} ${n(cy+v*H*.4-sin(v*PI)*H*.07)}) scale(${n2(r/10)})"${bi<.15?` opacity="${n2(bi/.15)}"`:''}>`+L('M-1.5 -2V0M1.5 -2V0','#0a0a09',1)+
    D('M-9.5 -10.5L-6.4 -12.2C-5.8 -15.4 -.6 -15.8 1 -12C2.4 -9.6 6 -8.6 12 -8.4C8.8 -4 4.6 -1.4 0 -1.6C-5.4 -1.8 -7.4 -5.6 -6.6 -9.4z','#ebfe00')+D(`M0 -9C3 -9 6 ${n(-7-fl*9)} 9 ${n(-6.6-fl*13)}C7 -3.6 3 -2.8 0 -9z`,'#0a0a09')+C(-3.6,-11.6,1,'#0a0a09')+'</g>'}
  return`<g>${o}</g>`}
}
;{
/* "Next Friday". A dinner for one, a calendar that opens with W T F, and a ring that will not let go of either Friday. */
SCENES[2]=p=>{
  const {w,y,u,m,id}=p,t=Math.min(1,Math.max(0,p.t||0)),T=p.time||0,{sin,cos,PI,min,max}=Math,
  n=v=>String(Math.round(v*10)/10),mix=(a,b,k)=>a+(b-a)*k,
  ss=(a,b,v)=>{v=min(1,max(0,(v-a)/(b-a)));return v*v*(3-2*v)},
  f=(d,c,x)=>`<path d="${d}" fill="${c}"${x||''}/>`,
  l=(d,c,s,x)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${n(s)}" stroke-linecap="round" stroke-linejoin="round"${x||''}/>`,
  // local pen: X(x,up) in dog heights around an origin
  at=(ox,oy)=>(s,...a)=>{let i=0;return s.replace(/#/g,()=>{const v=a[i++],r=i%2?ox+v*u:oy-v*u;return n(r)+' '})};
  const wide=min(1,max(0,(w-420)/500));let o='';

  /* layout */
  const cw=min(w*.36,u*2.5),ch=u*1.5,cx=mix(m,w*.31-cw/2,wide),cy=y-u*2.74,
  th=mix(min(u*1.6,(w-cx-cw)/2-u*.12),u*2,wide),tx=mix(cx+cw+u*.12+th,w*.69,wide),ty=y-u*1.24,px=tx-u*.04;

  /* lamp and its flat cone of light */
  const lx=px,ly=y-u*2.5,q=at(lx,y);
  o+=f(q('M##L##L##L##Z',-.3,2.5,.3,2.5,1.45,1.24,-1.45,1.24),'#161615')+
  l(`M${n(lx)} 0V${n(ly-u*.2)}`,'#4a4944',u*.03)+
  f(q('M##C######C######Z',-.34,2.5,-.32,2.7,-.14,2.76,0,2.76,.14,2.76,.32,2.7,.34,2.5),'#85847f')+
  f(q('M##C######L##C######Z',.34,2.5,.32,2.7,.14,2.76,0,2.76,0,2.76,.12,2.7,.16,2.6,.14,2.5),'#4a4944')+
  f(q('M##C######C######Z',-.12,2.5,-.1,2.41,.1,2.41,.12,2.5,.1,2.5,-.1,2.5,-.12,2.5),'#ededea');

  /* the chair, for one, for nobody */
  if(w>760){const c=at(tx+u*2.62,y);o+=f(c('M##L##L##L##Z',.3,0,.36,0,.44,1.62,.34,1.62)+c('M##L##L##L##Z',-.36,.62,.36,.62,.36,.7,-.38,.7)+c('M##L##L##L##Z',-.34,0,-.28,0,-.26,.62,-.34,.62),'#161615')+f(c('M##C######L##C######Z',.3,1.02,.3,1.3,.32,1.5,.34,1.72,.44,1.72,.42,1.5,.4,1.3,.38,1.02),'#2b2b29')+l(c('M##C######',.31,1.05,.31,1.3,.33,1.5,.35,1.7),'#4a4944',u*.02)}

  /* table */
  const a=at(tx,y),h=th/u;
  o+=f(a('M##L##L##L##Z',-.07,1.2,.07,1.2,.07,.1,-.07,.1)+a('M##C######L##Z',-.5,0,-.44,.12,.44,.12,.5,0,-.5,0),'#161615');
  o+=f(a('M##L##C######C######C######C######C######C######Z',-h,1.2,h,1.2,h,1,h+.02,.8,h+.05,.62,h-.12,.7,h-.24,.76,h-.4,.78,h*.55,.8,h*.35,.88,0,.86,-h*.35,.84,-h*.55,.84,-h+.4,.78,-h+.24,.74,-h+.12,.68,-h-.05,.58,-h-.02,.8,-h,1,-h,1.2),'#2b2b29')+
  f(a('M##C######C######C######Z',h-.02,1.2,h,1,h+.02,.8,h+.05,.62,h-.12,.7,h-.24,.76,h-.4,.78,h-.2,.9,h-.1,1.05,h-.02,1.2)+a('M##C######C######C######Z',-h+.02,1.2,-h+.04,1,-h+.08,.86,-h+.2,.72,-h+.28,.76,-h+.34,.77,-h+.4,.78,-h+.22,.88,-h+.1,1.05,-h+.02,1.2)+
  a('M##C######C######C######Z',h*.36,1.2,h*.38,1.05,h*.44,.92,h*.52,.83,h*.46,.845,h*.4,.85,h*.32,.88,h*.34,1,h*.35,1.1,h*.36,1.2)+a('M##C######C######C######Z',-h*.4,1.2,-h*.42,1.05,-h*.46,.95,-h*.56,.85,-h*.5,.84,-h*.4,.84,-h*.32,.84,-h*.36,.95,-h*.38,1.05,-h*.4,1.2),'#161615')+
  f(a('M##L##L##L##Z',-h-.03,1.24,h+.03,1.24,h+.03,1.19,-h-.03,1.19),'#85847f')+l(a('M##L##',-h-.01,1.232,h+.01,1.232),'#b3b2ad',u*.02);

  /* napkin swan: proud, then not */
  const dr=ss(.25,.95,t),s=at(px-u*1.0,ty),br=sin(T*1.6)*.008*(1-dr);
  o+=f(s('M##C######L##L##C######C######Z',-.17,0,-.24,.12,-.12,.2,0,.17,.2,mix(.34,.2,dr),.15,.16,.24,.13,.2,.02,.17,0,.1,0,-.1,0,-.17,0),'#ededea')+
  f(s('M##C######L##Z',.17,0,.05,0,-.02,.06,-.06,.14,.15,.16,.17,0),'#85847f')+
  l(s('M##C######',-.12,.1,mix(-.36,-.24,dr),mix(.22,.2,dr),mix(-.02,-.3,dr),mix(.36,.2,dr),mix(-.13,-.36,dr),mix(.47,-.1,dr)+br),'#ededea',u*.07);
  const hx=mix(-.13,-.36,dr),hy=mix(.47,-.1,dr)+br,ha=mix(3.45,4.65,dr),H=(x,z)=>[hx+x*cos(ha)-z*sin(ha),hy+x*sin(ha)+z*cos(ha)];
  o+=f(s('M##C######L##L##C######Z',...H(-.05,0),...H(-.05,-.06),...H(.02,-.065),...H(.06,-.04),...H(.19,.015),...H(.06,.035),...H(.02,.05),...H(-.05,.05),...H(-.05,0)),'#ededea');

  /* plate */
  const D=1.24,b=at(px,ty);
  o+=f(b('M##C######L##C######Z',-.68,.075,-.5,.0,-.3,.0,-.2,0,.2,0,.3,0,.5,0,.68,.075),'#b3b2ad')+f(b('M##C######L##Z',.68,.075,.5,0,.3,0,.2,0,.1,.075,.68,.075),'#85847f');

  /* the fish: dinner, then history */
  const e=ss(.45,.95,t),fl=.98,F=(k,v)=>[-.52+k*fl,.25+v],hh=k=>.17*Math.pow(sin(PI*Math.pow(k*.92+.04,.62)),.8);
  let rib='';for(let i=0;i<7;i++){const k=.33+i*.075,z=hh(k)*mix(.55,.85,ss(0,.35,e));rib+=b('M##Q####Q####',...F(k+.03,z),...F(k+.02,z*.5),...F(k,0),...F(k+.02,-z*.5),...F(k+.03,-z))}
  o+=l(rib,'#ededea',u*.034)+l(b('M##L##',...F(.25,0),...F(.9,0)),'#ededea',u*.034);
  if(e<1){const k1=mix(.88,.26,e);let A='',B='',S='';for(let i=0;i<=8;i++){const k=mix(.24,k1,i/8),z=hh(k);A+=b(i?'L##':'M##',...F(k,z));B=b('L##',...F(k,-z))+B;S+=b(i?'L##':'M##',...F(k,-z*.25))}
    const z=hh(k1)*e*4*(1-e);
    o+=f(A+b('Q####Q####',...F(k1-z*.7,hh(k1)*.5),...F(k1,0),...F(k1-z*.7,-hh(k1)*.5),...F(k1,-hh(k1)))+B+'Z','#b3b2ad')+f(S+B+'Z','#85847f')}
  o+=f(b('M##C######L##C######Z',...F(.87,0),...F(.93,.03),...F(.97,.1),...F(1.04,.13),...F(1,0),...F(1.04,-.13),...F(.97,-.1),...F(.93,-.03),...F(.87,0)),'#ededea')+
  f(b('M##C######C######C######C######Z',...F(-.02,.0),...F(.04,.12),...F(.14,.2),...F(.31,.19),...F(.26,.06),...F(.26,-.06),...F(.31,-.18),...F(.2,-.18),...F(.1,-.14),...F(.03,-.09),...F(.02,-.07),...F(.02,-.05),...F(.09,-.03)),'#ededea');
  const [ex,ey]=F(.165,.055),E=u*.092,ox=px+ex*u,oy=ty-ey*u,ci=(r,c,dx,dy)=>`<circle cx="${n(ox+E*dx)}" cy="${n(oy+E*dy)}" r="${n(E*r)}" fill="${c}"/>`;
  o+=ci(1.12,'#0a0a09',0,0)+ci(.86,'#ededea',0,0)+ci(.5,'#0a0a09',-.3,.12)+f(`M${n(ox-E*1.12)} ${n(oy+E*.05)}A${n(E*1.12)} ${n(E*1.12)} 0 0 1 ${n(ox+E*1.12)} ${n(oy+E*.05)}Z`,'#0a0a09')+f(`M${n(ox-E*.95)} ${n(oy-E*.14)}A${n(E*.95)} ${n(E*.95)} 0 0 1 ${n(ox+E*.95)} ${n(oy-E*.14)}Z`,'#b3b2ad');

  /* the cloche opens on its right rim and never closes again */
  const op=ss(.04,.6,t),g=op*112*PI/180,R=D/2,C=(x,z)=>{x-=D/2;const c=cos(g),k=sin(g);return[D/2+x*c+z*k,.08-x*k+z*c]},ry=.035+.13*sin(g*.85),
  ring=(r,z,k)=>b('M##C######C######',...C(-R*r,z),...C(-R*r,z-ry*1.33*k),...C(R*r,z-ry*1.33*k),...C(R*r,z),...C(R*r,z+ry*1.33*k),...C(-R*r,z+ry*1.33*k),...C(-R*r,z))+'Z',
  dome=b('M##C######C######',...C(-R,0),...C(-R*1.02,.36),...C(-R*.5,.56),...C(0,.56),...C(R*.5,.56),...C(R*1.02,.36),...C(R,0));
  o+=`<circle cx="${n(px+C(0,.62)[0]*u)}" cy="${n(ty-C(0,.62)[1]*u)}" r="${n(u*.07)}" fill="#ededea"/>`+
  f(dome+'Z','#b3b2ad')+
  f(b('M##C######C######C######Z',...C(R,0),...C(R*1.02,.36),...C(R*.5,.56),...C(0,.56),...C(R*.35,.5),...C(R*.62,.3),...C(R*.55,0),...C(R*.6,0),...C(R*.8,0),...C(R,0)),'#85847f')+
  l(b('M##C######',...C(-R*.78,.12),...C(-R*.76,.3),...C(-R*.56,.42),...C(-R*.34,.47)),'#ededea',u*.05)+
  f(ring(1.05,0,1),'#ededea')+f(ring(.97,-.004,.8),'#2b2b29');

  /* steam */
  const st=1-ss(.02,.4,t);
  if(st>0)[[-.52,.62,.78],[.5,.6,.92],[.74,.46,.66]].forEach(([X,z,r],i)=>{const A=[],B=[];r*=mix(.5,1,st);
    for(let k=0;k<7;k++){const v=k/6,c=X+.11*sin(v*6.4-T*1.5+i*2.2)*(.35+v*.65),W=.045*sin(PI*(v*.9+.04)),Z=z+(1-st)*.25+r*v;A.push([c-W,Z]);B.unshift([c+W,Z])}
    const q=A.concat(B),h=k=>[(q[k%14][0]+q[(k+1)%14][0])/2,(q[k%14][1]+q[(k+1)%14][1])/2];
    o+=f(b('M##',...h(13))+q.map((v,k)=>b('Q####',...v,...h(k))).join('')+'Z','#ededea',` opacity="${Math.round(st*90)/100}"`)});

  /* two flies with all the time in the world */
  const fy=ss(.6,1,t);
  if(fy>0)for(let i=0;i<2;i++){const c=T*(i?-1.1:1.4)+i*2.4+.8,pos=v=>[(i?.12:-.22)+.34*cos(v)+(1-fy)*(i?1:-1),.72+(i?.2:0)+.13*sin(v*2)+(1-fy)*.6],[fx,fz]=pos(c);let tr='';
    for(let k=1;k<7;k++){const r=pos(c-(i?-1:1)*k*.22-(i?-.12:.12));tr+=b(k>1?'L##':'M##',...r)}
    const X=px+fx*u,Z=ty-fz*u,r=u*.072;
    o+=`<g opacity="${Math.round(fy*100)/100}">`+l(tr,'#85847f',u*.022,` stroke-dasharray="0 ${n(u*.07)}"`)+
    [-1,1].map(j=>`<ellipse cx="${n(X+j*r*1.15)}" cy="${n(Z-r*.75)}" rx="${n(r*.55)}" ry="${n(r*1.15)}" fill="#85847f" transform="rotate(${j*62} ${n(X+j*r*1.15)} ${n(Z-r*.75)})"/>`).join('')+
    `<ellipse cx="${n(X)}" cy="${n(Z+r*.15)}" rx="${n(r*.72)}" ry="${n(r)}" fill="#ededea"/><path d="M${n(X-r*.35)} ${n(Z-r*.3)}h0M${n(X+r*.35)} ${n(Z-r*.3)}h0" stroke="#0a0a09" stroke-width="${n(r*.5)}" stroke-linecap="round"/></g>`}

  /* calendar */
  const hd=ch*.25,c0=cw/7,rh=(ch-hd)/2,gx=i=>cx+c0*(i+.5),gy=j=>cy+hd+rh*(j+.5),rr=n(u*.05);
  o+=l(`M${n(cx+cw*.3)} ${n(cy)}L${n(cx+cw/2)} ${n(cy-u*.12)}L${n(cx+cw*.7)} ${n(cy)}`,'#4a4944',u*.02)+
  `<rect x="${n(cx+u*.05)}" y="${n(cy+u*.05)}" width="${n(cw)}" height="${n(ch)}" fill="#161615"/><rect x="${n(cx)}" y="${n(cy)}" width="${n(cw)}" height="${n(ch)}" fill="#2b2b29"/><rect x="${n(cx)}" y="${n(cy)}" width="${n(cw)}" height="${n(hd)}" fill="#ededea"/>`;
  const G={W:'M0 0L.25 1L.5 .3L.75 1L1 0',T:'M.05 0H.95M.5 0V1',F:'M.9 0H.15V1M.15 .48H.75',S:'M.92 .15C.7 -.08 .1 -.08 .1 .25C.1 .6 .92 .4 .92 .75C.92 1.08 .25 1.08 .06 .82',M:'M.05 1V0L.5 .7L.95 0V1'},gs=u*.17;
  o+='<g fill="none" stroke="#0a0a09" stroke-width=".24" stroke-linecap="round" stroke-linejoin="round">'+'WTFSSMT'.split('').map((c,i)=>`<path d="${G[c]}" transform="translate(${n(gx(i)-gs*.42)} ${n(cy+hd/2-gs/2)}) scale(${n(gs*.84)} ${n(gs)})"/>`).join('')+'</g>';
  let dots='',fr='',cr='';const past=2+7*max(0,(t-.12)/.88);
  for(let i=0;i<14;i++){const X=gx(i%7),Y=gy(i/7|0),k=min(1,max(0,past-i)),r=u*.075;
    if(i%7==2)fr+=`<circle cx="${n(X)}" cy="${n(Y)}" r="${n(u*.07*(1-k))}" fill="#ededea"/>`;else dots+=`M${n(X)} ${n(Y)}h0`;
    if(k>0){const k1=min(1,k*2),k2=max(0,k*2-1);cr+=`M${n(X-r)} ${n(Y-r)}l${n(2*r*k1)} ${n(2*r*k1)}`;if(k2)cr+=`M${n(X+r)} ${n(Y-r)}l${n(-2*r*k2)} ${n(2*r*k2)}`}}
  o+=l(dots,'#4a4944',u*.1)+fr+l(cr,'#85847f',u*.035);
  /* the ring: a rubber band between two Fridays */
  const r0=u*.2,rg=p.open?.5:t,top=gy(0)-r0+rh*ss(.42,1,rg),bot=gy(0)+r0+rh*ss(0,.58,rg),X=gx(2),mid=(top+bot)/2,H2=(bot-top)/2,W2=r0*(1.02-.22*(H2-r0)/rh),K=.55;
  o+=l(`M${n(X+W2*.5)} ${n(top-u*.03)}C${n(X-W2*.5)} ${n(top-u*.05)} ${n(X-W2*1.05)} ${n(mid-H2*K)} ${n(X-W2)} ${n(mid)}C${n(X-W2)} ${n(mid+H2*K)} ${n(X-W2*.5)} ${n(bot)} ${n(X)} ${n(bot)}C${n(X+W2*.6)} ${n(bot)} ${n(X+W2*1.05)} ${n(mid+H2*K)} ${n(X+W2*1.05)} ${n(mid)}C${n(X+W2*1.05)} ${n(mid-H2*K)} ${n(X+W2*.4)} ${n(top+u*.01)} ${n(X-W2*.35)} ${n(top+u*.05)}`,'#ebfe00',u*.055);
  return`<g>${o.replace(/ (?=[A-Z-])/g,"")}</g>`};
}
;{
/* 3 "ASAP". All fire. The laptop burns for a week and somebody is still typing. */
SCENES[3]=p=>{
  const {w,y,u,m,time:T=0,id}=p,t=Math.min(1,Math.max(0,p.t)),{sin,cos,min,max,floor,abs,PI}=Math,
  n=v=>+v.toFixed(1),n2=v=>+v.toFixed(2),cl=v=>min(1,max(0,v)),ss=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)},lp=(a,b,f)=>a+(b-a)*f,
  s=t*6,key=a=>{const i=min(5,floor(s)),f=s-i;return a[i]+(a[i+1]-a[i])*f},
  hex=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16)),
  mix=(a,b,f)=>{a=hex(a);b=hex(b);return'#'+a.map((v,i)=>Math.round(v+(b[i]-v)*f).toString(16).padStart(2,'0')).join('')},
  op=o=>o==null?'':` opacity="${n2(o)}"`,
  R=(x,Y,a,b,f,o)=>`<path d="M${n(x)} ${n(Y)}h${n(a)}v${n(b)}h${n(-a)}z" fill="${f}"${op(o)}/>`,
  C=(x,Y,r,f,o)=>`<circle cx="${n(x)}" cy="${n(Y)}" r="${n(r)}" fill="${f}"${op(o)}/>`,
  D=(d,f,o)=>`<path d="${d}" fill="${f}"${op(o)}/>`,
  L=(d,c,b,o)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${n(b)}" stroke-linecap="round" stroke-linejoin="round"${op(o)}/>`,
  top=8,Y=y-u*1.17,H=Y-top,wide=ss(3.6,6,w/H),cx=w*lp(.47,.55,wide),ex=cx+H*lp(1.28,1.75,wide),
  fire=key([0,.3,.78,1,.86,.23,0]),burn=ss(.25,.5,t),melt=ss(.52,.8,t),ash=ss(.55,.88,t);
  let o='';
  // one soft pool of light
  if(fire>.02)o+=`<radialGradient id="${id}g"><stop offset="0" stop-color="#ff7a59" stop-opacity="${n2(.3*fire)}"/><stop offset="1" stop-color="#ff7a59" stop-opacity="0"/></radialGradient><ellipse cx="${n(cx)}" cy="${n(Y*.52)}" rx="${n(H*lp(1.7,3,wide))}" ry="${n(Y*.52)}" fill="url(#${id}g)"/>`;
  // table
  const tl=cx-H*lp(1.3,2.1,wide),tr=ex+H*lp(.42,.7,wide),dt=max(3,u*.07);
  [[tl+H*.22,-1],[tr-H*.22,1]].forEach(([x,d])=>o+=L(`M${n(x)} ${n(Y+dt)}L${n(x+d*H*.1)} ${n(y)}M${n(x-d*H*.05)} ${n(Y+dt)}L${n(x-d*H*.16)} ${n(y)}`,'#2b2b29',max(2.5,H*.03)));
  // flames: every tongue is one clean leaf, together they are one silhouette
  const LF=[[.04,1],[-.24,.76],[.3,.88],[-.47,.6],[.53,.58],[-.68,.36],[.74,.42],[-.87,.2],[.92,.22]],
  leaf=(bx,b,W,h,l)=>{const k=l<0?-1:1,a=abs(l),q=[[-.5,0],[-.82,.36],[a-.1-a*1.5,.55],[a,1],[a+.04-.12*a,.7],[.72+a*.5,.42],[.5,0]].map(([x,v])=>n(bx+x*k*W)+' '+n(b-v*h));if(k<0)q.reverse();return`M${q[0]}C${q.slice(1,4).join(' ')}C${q.slice(4).join(' ')}z`},
  fl=(x,b,W,h,sd,g,k,fq=0)=>LF.map(([f,q],i)=>{const e=i?ss(.09*i-.1,.09*i+.3,g):1,hh=h*lp(q,.8,fq)*e*(.95+.05*sin(T*1.6+i*2.3+sd));return e<=0?'':leaf(x+f*W*.5*(.4+.6*e),b,hh*k*lp(1,1.3,g*(1-q)),hh,(i%2?-.34:.34)*(i==4||i==5?-.7:1)+.1*sin(T*1.2+i*1.9+sd))}).join(''),
  lw=H*.78,lh=H*.47,FW=H*lp(1.5,2.3,wide),g=ss(.34,.8,fire)*ss(.23,.34,t)*(1-ss(.655,.8,t)),fw=FW,
  fb=lp(Y-lh-H*.045,Y,ss(.17,.27,t))-H*.21*ss(.765,.833,t),fx=lp(cx+lw*.34,cx,ss(.17,.27,t)),fh=min(max(H*fire,t<.5?fb-(Y-lh-H*.045)+H*min(.3,fire):0),fb-top);
  if(fire>.005){
    if(g>0)o+=D(fl(fx-H*.13,Y,fw*1.12,fh,2.2,g,.6),'#6b3226',g);
    o+=D(fl(fx,fb,fw,fh*.92,0,g,.5+.12*wide),'#ff7a59')+D(fl(fx,fb,fw*.98,fh*.6,.3,g,.5),'#ffb39c')+D(fl(fx,fb,fw*.96,fh*.3,.2,g,.5),'#ededea');
    let d='';for(let i=0;i<8;i++){const c=(T*.11+i*.37)%1,x=cx+sin(i*5.1)*fw*.5+sin(T+i)*H*.04,r=H*.022*min(1,c*6)*(1-c)*g;if(r>.2)d+=`M${n(x)} ${n(lp(Y-H*.4,top+r,c)-r)}l${n(r)} ${n(r)}l${n(-r)} ${n(r)}l${n(-r)} ${n(-r)}z`}
    if(d)o+=D(d,'#ff7a59')}
  // smoke thread
  const thr=(x,b,h,a,k)=>L(`M${n(x)} ${n(b)}c${n(H*.07+k)} ${n(-h*.2)} ${n(-H*.09)} ${n(-h*.3)} 0 ${n(-h*.5)}s${n(-H*.05-k)} ${n(-h*.3)} ${n(H*.02)} ${n(-h*.5)}`,'#85847f',max(1.4,H*.016),a);
  const s0=1-ss(.06,.2,t);if(s0>0)o+=thr(cx+lw*.36,Y-lh-H*.02,H*.36,s0,sin(T)*H*.02);
  // ash, swept into a neat pile
  if(ash>0){const a=H*lp(.3,.54,ash),h=H*.25*ash;
    o+=D(`M${n(cx-a)} ${n(Y)}C${n(cx-a*.55)} ${n(Y-h*.1)} ${n(cx-a*.45)} ${n(Y-h)} ${n(cx)} ${n(Y-h)}S${n(cx+a*.55)} ${n(Y-h*.1)} ${n(cx+a)} ${n(Y)}z`,'#85847f')+
    D(`M${n(cx)} ${n(Y-h)}C${n(cx+a*.45)} ${n(Y-h)} ${n(cx+a*.55)} ${n(Y-h*.1)} ${n(cx+a)} ${n(Y)}H${n(cx-a*.1)}C${n(cx+a*.35)} ${n(Y-h*.15)} ${n(cx+a*.3)} ${n(Y-h*.8)} ${n(cx)} ${n(Y-h)}z`,'#4a4944')+
    L(`M${n(cx-a*.5)} ${n(Y-h*.22)}h.1M${n(cx-a*.2)} ${n(Y-h*.32)}h.1M${n(cx-a*.3)} ${n(Y-h*.62)}h.1M${n(cx-a*.02)} ${n(Y-h*.75)}h.1`,'#4a4944',H*.022)}
  // laptop
  if(melt<1){const k=1-melt,body=mix('#ededea','#0a0a09',burn),edge=mix('#b3b2ad','#161615',burn),scr=mix('#161615','#2b2b29',burn),
    f=(a,b)=>{const top0=lp(1-melt*.75,1-melt*.98,1-(a+.5)),sag=melt*.35*(1-4*a*a);return[cx+a*lw+melt*H*.06*b,Y-H*.05-b*lh*max(.02,top0-sag)]},P=(a,b)=>f(a,b).map(n).join(' '),
    q=(a,b)=>`M${P(-a,b)}Q${P(0,b*1.02)} ${P(a,b)}L${P(a,1-b)}L${P(-a,1-b)}z`;
    o+=D(`M${P(-.5,0)}L${P(-.5,.95)}Q${P(-.5,1)} ${P(-.47,1)}Q${P(0,1.0)} ${P(.47,1)}Q${P(.5,1)} ${P(.5,.95)}L${P(.5,0)}z`,body)+D(`M${P(-.46,.05)}L${P(-.46,.93)}Q${P(0,.93)} ${P(.46,.93)}L${P(.46,.05)}z`,scr);
    const bo=1-ss(.15,.5,melt);if(bo>0)o+=bub(cx-lw*.02,Y-H*.05-lh*.5*(1-melt),H*.062,mix('#4a4944','#0a0a09',burn),bo);
    o+=D(`M${n(cx-lw*.62)} ${n(Y-H*.055*lp(.3,1,k))}H${n(cx+lw*.62)}L${n(cx+lw*.57)} ${n(Y)}H${n(cx-lw*.57)}z`,edge)}
  function bub(x,Y0,r,f,a){let d='';const W=r*3.7,h=r*2;
    d=D(`M${n(x-W+h)} ${n(Y0-h)}H${n(x+W-h)}A${n(h)} ${n(h)} 0 0 1 ${n(x+W-h)} ${n(Y0+h)}H${n(x-W*.35)}Q${n(x-W*.6)} ${n(Y0+h*1.05)} ${n(x-W*.95)} ${n(Y0+h*1.5)}Q${n(x-W*.72)} ${n(Y0+h*1.1)} ${n(x-W*.72)} ${n(Y0+h*.8)}A${n(h)} ${n(h)} 0 0 1 ${n(x-W+h)} ${n(Y0-h)}z`,f,a);
    for(let i=0;i<3;i++)d+=C(x+(i-1)*r*2,Y0-max(0,sin(T*4-i*.9))*r*.6,r*.68,'#ebfe00',a);return d}
  // ember, and the promise goes on in smoke
  const em=ss(.82,.96,t);if(em>0){const x=cx-H*.05,ey=Y-H*.25,r=H*.045*em,b1=ss(.87,1,t);
    o+=thr(x,ey-r,H*.2*em,em*.9,sin(T)*H*.015)+C(x,ey,H*.085*em,'#ff7a59',.24+.08*sin(T*2))+D(`M${n(x-r)} ${n(ey+r*.7)}L${n(x-r*.7)} ${n(ey-r*.6)}L${n(x+r*.3)} ${n(ey-r)}L${n(x+r*1.1)} ${n(ey)}L${n(x+r*.8)} ${n(ey+r*.8)}z`,'#ff7a59')+D(`M${n(x-r*.7)} ${n(ey-r*.6)}L${n(x+r*.3)} ${n(ey-r)}L${n(x)} ${n(ey)}z`,'#ffb39c');
    if(b1>0)o+=bub(x+H*.2,Y-H*.72+(1-b1)*H*.12,H*.075*lp(.5,1,b1),'#2b2b29',b1)}
  // front flames
  const ff=ss(.38,.5,t)*(1-ss(.68,.8,t));if(ff>0)o+=D(fl(cx-H*.03,Y,FW*.8,H*.29*ff,1.1,1,.7+.1*wide,.45),'#ff7a59')+D(fl(cx-H*.03,Y,FW*.79,H*.15*ff,1.3,1,.7+.1*wide,.45),'#ffb39c');
  // table top
  o+=R(tl,Y,tr-tl,dt,'#4a4944')+R(tl,Y,tr-tl,1,'#85847f');
  // mouse and its cable
  const mx=cx-H*lp(.98,1.2,wide),mr=H*.1,cxe=lp(cx-lw*.57,cx-H*.36,ash);
  o+=L(`M${n(mx+mr)} ${n(Y-mr*.35)}C${n(mx+mr*2.4)} ${n(Y-mr*.8)} ${n(mx+mr*1.6)} ${n(Y+u*.5)} ${n(lp(mx,cxe,.62))} ${n(Y+u*.42)}S${n(cxe-H*.12)} ${n(Y-H*.03)} ${n(cxe)} ${n(Y-H*.025)}`,'#85847f',max(1.5,H*.014))+
  D(`M${n(mx-mr)} ${n(Y)}C${n(mx-mr*1.1)} ${n(Y-mr*1.25)} ${n(mx+mr*.7)} ${n(Y-mr*1.3)} ${n(mx+mr)} ${n(Y)}z`,'#ededea')+D(`M${n(mx+mr*.05)} ${n(Y)}C${n(mx+mr*.3)} ${n(Y-mr*.5)} ${n(mx+mr*.3)} ${n(Y-mr*.7)} ${n(mx+mr*.15)} ${n(Y-mr*.93)}C${n(mx+mr*.6)} ${n(Y-mr*.85)} ${n(mx+mr*.9)} ${n(Y-mr*.5)} ${n(mx+mr)} ${n(Y)}z`,'#b3b2ad');
  // the extinguisher, on duty
  const e=H*.115,ey=Y,eh=H*.56;
  o+=L(`M${n(ex-e*.3)} ${n(ey-eh-e*.75)}C${n(ex-e*2)} ${n(ey-eh-e*1)} ${n(ex-e*2.1)} ${n(ey-eh*.7)} ${n(ex-e*1.55)} ${n(ey-eh*.38)}`,'#4a4944',e*.32)+L(`M${n(ex-e*1.62)} ${n(ey-eh*.45)}L${n(ex-e*1.42)} ${n(ey-eh*.24)}`,'#85847f',e*.55)+
  D(`M${n(ex-e)} ${n(ey)}V${n(ey-eh+e*.7)}Q${n(ex-e)} ${n(ey-eh-e*.1)} ${n(ex-e*.3)} ${n(ey-eh-e*.25)}H${n(ex+e*.3)}Q${n(ex+e)} ${n(ey-eh-e*.1)} ${n(ex+e)} ${n(ey-eh+e*.7)}V${n(ey)}z`,'#ededea')+
  D(`M${n(ex+e*.35)} ${n(ey)}V${n(ey-eh+e*.7)}Q${n(ex+e*.35)} ${n(ey-eh)} ${n(ex)} ${n(ey-eh-e*.25)}H${n(ex+e*.3)}Q${n(ex+e)} ${n(ey-eh-e*.1)} ${n(ex+e)} ${n(ey-eh+e*.7)}V${n(ey)}z`,'#b3b2ad')+
  R(ex-e,ey-eh*.68,e*2,eh*.34,'#2b2b29')+R(ex-e*.38,ey-eh-e*.8,e*.76,e*.6,'#85847f')+L(`M${n(ex-e*.3)} ${n(ey-eh-e*.85)}L${n(ex+e*1.25)} ${n(ey-eh-e*.7)}M${n(ex-e*.2)} ${n(ey-eh-e*1.15)}L${n(ex+e*1.2)} ${n(ey-eh-e*1.6)}`,'#ededea',e*.3)+
  D(`M${n(ex-e*.05)} ${n(ey-eh*.62)}C${n(ex+e*.7)} ${n(ey-eh*.52)} ${n(ex+e*.6)} ${n(ey-eh*.38)} ${n(ex)} ${n(ey-eh*.38)}C${n(ex-e*.6)} ${n(ey-eh*.38)} ${n(ex-e*.5)} ${n(ey-eh*.48)} ${n(ex-e*.05)} ${n(ey-eh*.62)}z`,'#ededea')+
  (fire>.02?L(`M${n(ex-e*.88)} ${n(ey-e*.2)}V${n(ey-eh+e*.7)}`,'#ff7a59',e*.22,fire*.9):'');
  return`<g>${o}</g>`}
}
;{
/* "Later". The washing up, which is somebody's job. Local unit: 1/95 of the air above the worktop. */
SCENES[4]=(()=>{
  const {sin,cos,min,max,PI}=Math,n=v=>String(Math.round(v*10)/10),mix=(a,b,t)=>a+(b-a)*t,
  ss=(a,b,v)=>{v=min(1,max(0,(v-a)/(b-a)));return v*v*(3-2*v)},
  hex=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16)),
  blend=(a,b,t)=>{a=hex(a);b=hex(b);return'#'+a.map((v,i)=>Math.round(mix(v,b[i],t)).toString(16).padStart(2,'0')).join('')},
  d=(s,...v)=>s.reduce((a,c,i)=>a+(typeof v[i-1]=='number'?n(v[i-1]):v[i-1])+c),
  f=(q,c,x)=>`<path d="${q}" fill="${c}"${x||''}/>`,
  l=(q,c,s,x)=>`<path d="${q}" stroke="${c}" stroke-width="${n(s)}"${x||''}/>`,
  g=(t,s)=>`<g transform="${t}">${s}</g>`,
  W='#ededea',M='#b3b2ad',E='#85847f',D='#4a4944',K='#2b2b29',B='#161615',
  /* the piles, from the bottom: kind, half width, height, when it lands (in stops), offset, tilt, place on the rack [column, floor] */
  A=[['p',23,4.5,-1,0,1],['t',6.5,14,-1,-5,-3,[2,0]],
     ['p',19,4.5,-1,3,4],['b',14,9,-1,-2,-5,[0,35]],
     ['p',25,4.5,-1,4,3],['f',19,8,1.9,-1,-3,[0,0]],
     ['m',7.5,12,2.4,5,5,[3,0]],['p',21,4.5,2.6,-1,-6],['p',26,4.5,2.9,-3,-4],
     ['k',16,17,3.7,2,3,[0,8]],['g',7.5,22,4.3,4,3,[1,0]],['p',17,4.5,4.5,1,-7],
     ['b',17,10,4.7,-1,5,[0,25]],['p',23,4.5,4.8,4,-5],['m',7.5,12,4.95,-4,4,[4,0]]],
  Z=[['k',23,25,-1,0,0,[5,0]],['p',24,4.5,2.3,-2,3],['b',18,11,2.7,2,-5,[5,25]],['p',21,4.5,3.4,-1,6],['g',7.5,22,3.8,3,-3,[6,0]],
     ['p',25,4.5,4.4,-2,4],['t',6.5,14,4.6,4,5,[7,0]]];
  const draw=(k,r,h,c)=>{ // c: 0 dirty, 1 clean and facing us
    const e=mix(1.6,r*.34,c),w=blend(M,W,.35+.65*c);
    if(k=='p')return f(d`M${-r} -4C${-r*.6} -1 ${-r*.5} 0 ${-r*.4} 0H${r*.4}C${r*.5} 0 ${r*.6} -1 ${r} -4Z`,E)+f(d`M${-r} -4A${r} ${e} 0 0 1 ${r} -4A${r} ${e} 0 0 1 ${-r} -4Z`,w)+(c>.05?`<ellipse cy="-4" rx="${n(r*.66)}" ry="${n(e*.62)}" fill="${blend(w,M,c)}"/>`:'');
    if(k=='b')return f(d`M${-r} ${-h}C${-r*.9} -3 ${-r*.5} 0 ${-r*.35} 0H${r*.35}C${r*.5} 0 ${r*.9} -3 ${r} ${-h}Z`,w)+f(d`M${r*.3} ${-h}C${r*.4} -4 ${r*.2} 0 0 0H${r*.35}C${r*.5} 0 ${r*.9} -3 ${r} ${-h}Z`,E);
    if(k=='t')return f(d`M${-r} ${-h}L${-r*.8} 0H${r*.8}L${r} ${-h}Z`,D,` stroke="${W}" stroke-width="1.1"`);
    if(k=='g')return f(d`M${-r} ${-h}C${-r*1.2} ${-h*.55} ${-r*.6} -9 0 -9V-.6H${-r*.8}H${r*.8}H0V-9C${r*.6} -9 ${r*1.2} ${-h*.55} ${r} ${-h}Z`,D,` stroke="${W}" stroke-width="1.1"`);
    if(k=='m')return l(d`M${r} ${-h+2.5}Q${r+5} ${-h/2} ${r} -2.5`,M,2)+f(d`M${-r} ${-h}H${r}V-2Q${r} 0 ${r-2} 0H${2-r}Q${-r} 0 ${-r} -2Z`,w)+f(d`M${r*.3} ${-h}H${r}V-2Q${r} 0 ${r-2} 0H${r*.3}Z`,E);
    if(k=='f')return l(d`M${-r+2} -6H${-r-24}`,D,3.4)+f(d`M${-r} ${-h}H${r}L${r-4} -1Q${r-5} 0 ${r-7} 0H${7-r}Q${5-r} 0 ${4-r} -1Z`,D)+l(d`M${-r} ${-h}H${r}`,E,1.4);
    return l(d`M${-r} ${-h+5}H${-r-5}M${r} ${-h+5}H${r+5}`,E,2.6)+f(d`M${-r} ${-h}H${r}V-3Q${r} 0 ${r-3} 0H${3-r}Q${-r} 0 ${-r} -3Z`,E)+f(d`M${r*.35} ${-h}H${r}V-3Q${r} 0 ${r-3} 0H${r*.35}Z`,D)+l(d`M${-r-1} ${-h}H${r+1}`,M,1.8)};
  // a rubber glove, fingers down
  const glove=x=>f('M-7 -3Q0 -6 7 -3L6 9C8 15 8.5 19 7.5 24Q6.5 26.5 5 24L4 20L3.6 28Q2.3 30.5 1 28L.5 21L-.4 29Q-1.8 31 -3 28.5L-3 20L-4.3 26Q-6 28 -7 25C-7.5 20 -7 15 -6 9Z','#ebfe00',x)+l('M-6.3 1Q0 -1.5 6.3 1M.5 21V17M4 20L3.5 17M-3 20V17','#0a0a09',.8)+f('M6 9C10 9 13 12 12.5 17Q11 19.5 9.5 17Q9 14 6.5 15Z','#ebfe00');
  const star=(x,y,r)=>r>.05?f(d`M${x} ${y-r}Q${x} ${y} ${x+r*.7} ${y}Q${x} ${y} ${x} ${y+r}Q${x} ${y} ${x-r*.7} ${y}Q${x} ${y} ${x} ${y-r}Z`,'#fff'):'';
  return p=>{
    const {w,y,u,t,time:T,id}=p,top=y-u*1.22,k=min((top-8)/95,w/375),G=(y-top)/k,L=-w*.68/k,R=w*.32/k,s=t*6,c=max(0,s-5),
    SR=46,big=R>204,wide=L<-300,all=big?A.concat(Z):A,PL=all.filter(v=>v[0]=='p').sort((a,b)=>b[1]-a[1]),
    // the rack: plates, then columns
    np=PL.length,gp=big?8.8:7.7,C=[33,59,73,87,104,142,177,192],len=np*gp+(big?203:113),rx=-63-len,cx=i=>rx+np*gp+C[i],
    bend=.0038*Math.pow(min(s,5)/5,2.2)*(1+.09*sin(T*1.1)+.05*sin(T*.63));
    const lx=mix(-50,-100,ss(4.8,6,s)),x0=L+6/k,x1=wide?x0+76:x0,x2=R-6/k;
    let o='',q='';
    // light over the sink
    o+=`<radialGradient id="${id}g"><stop offset="0" stop-color="#ededea" stop-opacity=".15"/><stop offset="1" stop-color="#ededea" stop-opacity="0"/></radialGradient><ellipse cx="${n(lx)}" cy="-42" rx="${n(min(210,R-lx))}" ry="52" fill="url(#${id}g)"/>`;
    // fridge with a tally of days
    if(wide){o+=f(d`M${x0} ${G}V-80Q${x0} -88 ${x0+8} -88H${x0+64}Q${x0+72} -88 ${x0+72} -80V${G}Z`,B)+f(d`M${x0} -50V-80Q${x0} -88 ${x0+8} -88H${x0+64}Q${x0+72} -88 ${x0+72} -80V-48H${x0}Z`,K)+l(d`M${x0+63} -58V-72M${x0+63} -40V-14`,E,1.8)+l(d`M${x0+1} -52V-80Q${x0+1} -87 ${x0+8} -87H${x0+62}`,D,1.2);
      q='';[0,3,4.7,4.9].forEach((a,i)=>{const v=i?ss(a-.4,a,s)*9:9;if(v>0)q+=d`M${x0-6+27+i*4} -33V${-33+v}`});
      o+=g(`rotate(-4 ${n(x0-6+30)} -30)`,f(d`M${x0-6+18} -39H${x0-6+48}V-17H${x0-6+18}Z`,M)+l(q,B,1.4));q=''}
    // worktop, doors
    o+=f(d`M${x1+3} 0H${x2-3}V${G}H${x1+3}Z`,B);
    for(let x=-SR-14;x>x1+16;x-=62)q+=d`M${x} 12V${G}M${x-6} 20V28`;
    for(let x=SR+14;x<x2-12;x+=62)q+=d`M${x} 12V${G}M${x+6} 20V28`;
    o+=l(q,K,1.4)+f(d`M${x1} -2H${x2}V4H${x1}Z`,D)+l(d`M${x1+.5} -2H${x2-.5}`,E,1);
    // tap and its drop
    o+=l('M42 -2V-54C42 -80 14 -80 14 -58',E,5.5)+l('M40.5 -4V-54C40.5 -76 18 -78 15 -64',M,1)+f('M10 -60H18V-53H10Z',M)+l('M46 -12H56',E,3.5)+f('M36 -7H48V-2H36Z',M);
    const e=(T*.45+.35)%1,dy=e<.4?0:Math.pow((e-.4)/.6,2)*56,dr=min(1,e/.35)*2.3;
    o+=f(d`M14 ${-52+dy-dr*.6}C${14+dr*.4} ${-51+dy} ${14+dr} ${-50+dy+dr*.3} ${14+dr} ${-49+dy+dr*.7}A${dr} ${dr} 0 0 1 ${14-dr} ${-49+dy+dr*.7}C${14-dr} ${-50+dy+dr*.3} ${14-dr*.4} ${-51+dy} 14 ${-52+dy-dr*.6}Z`,W);
    // rack
    q=d`M${rx-4} -4H${rx+len}M${rx+2} -4V-1M${rx+len-6} -4V-1`;PL.forEach((v,i)=>q+=d`M${rx+9+i*gp} -4V-13`);
    o+=l(q,E,1.2);
    // the piles
    const pile=(a,X0,dir,N)=>{let H=dir<0?0:2;a.forEach((it,i)=>{
      const [K,r,h,at,dx,tl,sl]=it,v=ss(at-.35,at,s),a0=(N-1-i)/N*.4,m=ss(a0,a0+.55,c),z0=mix(1.16,1,m);
      if(at<0||v>0){
        const b=(at<0?1:v),X=X0+dx+dir*bend*H*H+sin(H*.06)*3*min(1,s/3),A=tl*min(1,.5+s/5)+dir*bend*H*88,pi=PL.indexOf(it),
          tx=sl?cx(sl[0]):rx+13+pi*gp,ty=sl?-4-sl[1]-(K=='m'?0:h):-4-r*.97,ta=sl?(K=='m'?0:-180):-82;
        let z=draw(K,r,h,m);
        // yesterday's spaghetti
        if(K=='k'&&r<20&&m<1){const u=(1-m)*b;let q='';[[-14,25],[-10.5,37],[-6,20],[7,17],[11,33]].forEach(([x,e],i)=>{const a=sin(T*1.3+i)*1.5;q+=d`M${x+3} ${-h}Q${x+1} -21 ${x-.5} ${-h}C${x-4+a} ${-h+e*.4*u} ${x+3} ${-h+e*.6*u} ${x-1+a} ${-h+e*u}`});z+=l(q,W,1.4*min(1,u*4))}
        const Y=mix(-H-(1-b)*150,ty,m)-sin(PI*m)*22;
        // whatever has left the picture is not drawn
        if(Y-h>-top/k-4)out.push([sl?0:1+pi,g(d`translate(${mix(X,tx,m)} ${Y}) rotate(${mix(A,ta,m)}) `+`scale(${Math.round(z0*100)/100})`,z)])}
      H+=h*pack})},out=[],pack=min(1.16,(top/k-6)/118);
    pile(A,-22,-1,A.length);if(big)pile(Z,112,1,Z.length);
    o+=out.sort((a,b)=>a[0]-b[0]).map(v=>v[1]).join('');
    // sink front
    o+=f(d`M${-SR-10} -3H${SR}V24Q${SR} 32 ${SR-8} 32H${-SR-2}Q${-SR-10} 32 ${-SR-10} 24Z`,K)+f(d`M${-SR-13} -4H${SR+3}V2.5H${-SR-13}Z`,E)+l(d`M${-SR-12.5} -3.7H${SR+2}`,M,.9);
    // gloves, and a shine
    const gl=ss(.45,.95,c);
    if(gl>0){const S=sin(T*1.2)*2.5+(1-gl)*14;o+=g(d`translate(38 ${-73-(1-gl)*70}) rotate(${-4-S*.7}) scale(1.15)`,glove())+g(d`translate(17 ${-72-(1-gl)*90}) rotate(${5+S}) scale(-1.15 1.15)`,glove())}
    const sh=ss(.85,1,c);o+=star(rx+3,-55,sh*(6+sin(T*1.7)*2))+star(cx(0)-10,-38,sh*(4+sin(T*1.7+2)*1.5));
    return g(`translate(${n(w*.68)} ${n(top)}) scale(${Math.round(k*1000)/1000})`,`<g fill="none" stroke-linecap="round" stroke-linejoin="round">${o}</g>`)
  }})();
}
;{
/* "Soon". One corner, one year, one yellow leaf that refuses to go. Then the corner becomes a museum. */
SCENES[5]=p=>{
  const {w,y,u,m,id}=p,s=7*Math.min(1,Math.max(0,p.t||0)),T=p.time||0,{sin,cos,PI,min,max}=Math,
  n=v=>String(Math.round(v*10)/10),mix=(a,b,k)=>a+(b-a)*k,
  ss=(a,b,v)=>{v=min(1,max(0,(v-a)/(b-a)));return v*v*(3-2*v)},
  f=(d,c,x)=>`<path d="${d}" fill="${c}"${x||''}/>`,
  l=(d,c,z,x)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${n(z)}" stroke-linecap="round" stroke-linejoin="round"${x||''}/>`,
  at=ox=>(q,...a)=>{let i=0;return q.replace(/#/g,()=>{const v=a[i++];return n(i%2?ox+v*u:y-v*u)+' '})},
  rnd=i=>{const v=sin(i*127.1+11.7)*43758.5453;return v-Math.floor(v)},
  mc=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(mix(parseInt(a.substr(i,2),16),parseInt(b.substr(i,2),16),k)).toString(16).padStart(2,'0')).join('');
  const W=min(1,max(0,(w-420)/500)),LX=w*mix(.2,.23,W),BX=w*mix(.49,.48,W),TX=w*mix(.79,.735,W),
  A=at(LX),B=at(BX),C=at(TX),sn=ss(5.1,5.95,s)*(1-ss(6.05,6.6,s)),mu=ss(6.1,7,s),op=v=>v<1?` opacity="${Math.round(v*100)/100}"`:'';let o='';

  /* museum: plinth, spotlight */
  if(mu>0)o+=f(`M${n(LX+u*.42)} ${n(y-u*2.02)}L${n(LX+u*.78)} ${n(y-u*2.1)}L${n(w)} ${n(y-u*1.22)}V${n(y)}H${n(m)}Z`,'#161615',op(mu))+
    `<rect x="${n(m*.2)}" y="${n(y)}" width="${n(w-m*.4)}" height="${n(u*.17*mu)}" fill="#2b2b29"/><rect x="${n(m*.2)}" y="${n(y+u*.12*mu)}" width="${n(w-m*.4)}" height="${n(u*.05*mu)}" fill="#161615"/><rect x="${n(w/2-u*.3)}" y="${n(y+u*.035)}" width="${n(u*.6)}" height="${n(u*.06*mu)}" fill="#85847f"/>`;

  /* lamp post */
  o+=f(A('M##L##L##L##L##L##Z',-.17,0,-.12,.1,-.07,.14,.07,.14,.12,.1,.17,0)+A('M##L##L##L##Z',-.055,.1,-.03,2.1,.03,2.1,.055,.1),'#4a4944')+
  l(A('M##C######',0,2.05,0,2.42,.52,2.5,.6,2.2),'#4a4944',u*.055)+l(A('M##L##',-.035,.2,-.018,2.05),'#85847f',u*.018);
  if(mu<1)o+=`<g${op(1-mu)}>`+f(A('M##L##L##L##Z',-.66,1.9,-.03,1.9,-.03,1.72,-.66,1.72),'#4a4944')+f(A('M##L##L##L##Z',.03,1.68,.3,1.64,.3,1.47,.03,1.5),'#2b2b29')+l(A('M##L##',-.57,1.81,-.24,1.81),'#b3b2ad',u*.03)+(sn>0?l(A('M##L##',-.63,1.92,-.08,1.92),'#ededea',u*.07*sn):'')+'</g>';
  const hr=-22*mu;
  o+=`<g transform="rotate(${n(hr)} ${n(LX+.6*u)} ${n(y-2.2*u)})">`+(mu>0?`<ellipse cx="${n(LX+.6*u)}" cy="${n(y-1.99*u)}" rx="${n(u*.17)}" ry="${n(u*.07*mu)}" fill="#ededea"/>`:'')+
  f(A('M##C######L##C######Z',.36,2,.38,2.16,.48,2.25,.6,2.25,.6,2.25,.72,2.25,.82,2.16,.84,2),'#85847f')+f(A('M##C######L##C######Z',.84,2,.82,2.16,.72,2.25,.6,2.25,.6,2.25,.7,2.2,.72,2.1,.71,2),'#4a4944')+
  (sn>0?f(A('M##C######C######C######Z',.4,2.12,.42,2.12+.12*sn,.5,2.24+.08*sn,.6,2.24+.08*sn,.7,2.24+.08*sn,.79,2.12+.12*sn,.8,2.12,.72,2.2,.5,2.18,.4,2.12),'#ededea'):'')+'</g>';

  /* the pigeon, resident */
  const bob=.012*sin(T*1.7),P=at(LX+u*.27),py=2.38,Q=(q,...a)=>P(q,...a.map((v,i)=>i%2?v+py:v));
  o+=l(Q('M##L##M##L##',-.02,.08,-.02,0,.05,.08,.05,0),'#85847f',u*.018)+
  f(Q('M##C######C######C######C######C######Z',-.26,.05,-.16,.12,-.1,.19,.02,.2,.06,.22,.06,.26,.07,.3+bob,.09,.38+bob,.2,.38+bob,.215,.3+bob,.22,.24,.22,.16,.17,.1,.12,.03,-.06,.02,-.26,.05),'#85847f')+
  f(Q('M##C######C######Z',-.26,.05,-.14,.14,-.06,.19,.03,.17,.1,.12,.02,.05,-.26,.05),'#4a4944')+f(Q('M##L##L##Z',.21,.315+bob,.28,.28+bob,.21,.27+bob),'#ededea');
  const ex=LX+u*.42,ey=y-u*(py+.305+bob),er=u*.038;
  o+=`<circle cx="${n(ex)}" cy="${n(ey)}" r="${n(er)}" fill="#ededea"/>`+f(`M${n(ex-er)} ${n(ey)}a${n(er)} ${n(er)} 0 0 1 ${n(2*er)} 0Z`,'#4a4944')+`<circle cx="${n(ex+er*.3)}" cy="${n(ey+er*.3)}" r="${n(er*.45)}" fill="#0a0a09"/>`;
  if(sn>0)o+=f(Q('M##C######Z',.045,.33,.03,.33+.12*sn,.23,.33+.13*sn,.225,.33),'#ededea');
  if(mu>0)o+=f(Q('M##L##C######L##Z',.06,.35+bob,.045,.34+.08*mu+bob,.1,.34+.12*mu+bob,.18,.34+.12*mu+bob,.225,.34+.07*mu+bob,.22,.34+bob),'#ededea',op(mu))+l(Q('M##L##',.07,.35+bob,.215,.35+bob),'#4a4944',u*.03*mu)+l(Q('M##L##',.19,.345+bob,.3,.325+bob),'#ededea',u*.025*mu);

  /* bench; a museum bench has no back */
  const bk=1-mu;
  if(bk>0)o+=f(B('M##L##L##L##Z',-.62,.5,-.68,.5+.5*bk,-.6,.5+.5*bk,-.54,.5)+B('M##L##L##L##Z',.54,.5,.6,.5+.5*bk,.68,.5+.5*bk,.62,.5),'#2b2b29')+[.66,.86].map(v=>f(B('M##L##L##L##Z',-.8,.5+(v-.5)*bk,.8,.5+(v-.5)*bk,.8,.5+(v-.37)*bk,-.8,.5+(v-.37)*bk),'#4a4944')+l(B('M##L##',-.79,.5+(v-.375)*bk,.79,.5+(v-.375)*bk),'#85847f',u*.015*bk)).join('');
  o+=f(B('M##L##L##L##Z',-.66,0,-.58,0,-.54,.45,-.62,.45)+B('M##L##L##L##Z',.58,0,.66,0,.62,.45,.54,.45),'#2b2b29')+f(B('M##L##L##L##Z',-.84,.52,.84,.52,.84,.43,-.84,.43),'#4a4944');
  if(sn>0)o+=f(B('M##C######C######C######C######Z',-.82,.98,-.82,.98+.13*sn,-.6,.98+.17*sn,-.4,.98+.13*sn,-.2,.98+.1*sn,0,.98+.2*sn,.25,.98+.16*sn,.5,.98+.12*sn,.8,.98+.17*sn,.82,.98,.4,.96,-.4,.96,-.82,.98)+B('M##C######C######Z',-.84,.52,-.8,.52+.16*sn,-.3,.52+.13*sn,0,.52+.12*sn,.3,.52+.15*sn,.8,.52+.14*sn,.84,.52),'#ededea');

  /* tree geometry */
  const HS=[.3,.5,.85,1.35,1.75,1.8,1.8,1.8],i0=min(6,Math.floor(s)),hv=mix(HS[i0],HS[i0+1],s-i0),sw=sin(T*.9)*.012*(1-mu),
  cx=k=>.07*sin(k*2.6)+sw*k*k*3,top=.46+hv,tw=mix(.022,.085,min(1,hv/1.8)**1.5),
  br=[[.48,-58,.74],[.53,56,.78],[.64,-40,.7],[.7,42,.64],[.81,-24,.48],[.87,34,.38]].map(([k,a,L],i)=>{a=a*PI/180;const g=ss(1.6+i*.2,3.9,s),z=.46+k*hv,X=cx(k*hv);return{g,a,X,z,at:q=>{const r=q*L*g;return[X+sin(a)*r*(1.12-.12*q),z+cos(a)*r*(.8+.35*q)]}}});
  /* a painting grows around it */
  if(mu>0){const k=mix(1.12,1,mu),x=.86*k,a=1.17-.06*(k-1),b=2.76;
    o+=`<g${op(mu)}>`+f(C('M##L##L##L##Z',-x,b,x,b,x,a,-x,a),'#ededea')+f(C('M##L##L##L##L##L##Z',x,b,x,a,-x,a,-x+.07,a+.07,x-.07,a+.07,x-.07,b-.07),'#85847f')+f(C('M##L##L##L##Z',-x+.07,b-.07,x-.07,b-.07,x-.07,a+.07,-x+.07,a+.07),'#0a0a09')+l(C('M##L##L##L##Z',-x+.12,b-.12,x-.12,b-.12,x-.12,a+.12,-x+.12,a+.12),'#2b2b29',u*.02)+
    f(C('M##L##L##L##Z',-x-.34,1.52,-x-.1,1.52,-x-.1,1.34,-x-.34,1.34),'#b3b2ad')+l(C('M##L##M##L##',-x-.295,1.465,-x-.145,1.465,-x-.295,1.41,-x-.205,1.41),'#2b2b29',u*.018)+'</g>'}
  /* pot and trunk */
  const cut=1.25,xt=v=>cx(v-.46),wd=v=>tw*mix(1,.3,(v-.46)/hv),tr=(a,b)=>{const e=g=>{const [p,q,r,z]=[0,1/3,2/3,1].map(k=>g(mix(a,b,k)));return[p,(-5*p+18*q-9*r+2*z)/6,(2*p-9*q+18*r-5*z)/6,z]},L=e(v=>xt(v)-wd(v)),R=e(v=>xt(v)+wd(v)),V=e(v=>v);return C('M##C######L##C######Z',L[0],V[0],L[1],V[1],L[2],V[2],L[3],V[3],R[3],V[3],R[2],V[2],R[1],V[1],R[0],V[0])},c1=min(cut,top);
  if(mu<1)o+=`<g${op(1-mu)}>`+f(tr(.44,c1),'#85847f')+f(C('M##L##L##L##Z',-.24,.4,.24,.4,.17,0,-.17,0),'#4a4944')+f(C('M##L##L##L##Z',.06,.4,.24,.4,.17,0,.05,0),'#2b2b29')+f(C('M##L##L##L##Z',-.29,.47,.29,.47,.29,.37,-.29,.37),'#85847f')+
    (sn>0?f(C('M##C######C######Z',-.28,.46,-.26,.46+.14*sn,-.1,.46+.12*sn,.02,.46+.12*sn,.12,.46+.15*sn,.27,.46+.1*sn,.28,.46),'#ededea'):'')+'</g>';
  if(top>cut)o+=f(tr(cut-.01,top),'#85847f');
  let bd='',bs='';br.forEach(b=>{if(b.g>0){const e=C('Q####',...b.at(.5),...b.at(1));bd+=C('M##',b.X,b.z)+e;bs+=C('M##',...b.at(.17))+e}});
  if(bd){const g=ss(1.6,4,s);o+=l(bd,'#85847f',u*.05*g);if(sn>0)o+=l(bs,'#ededea',u*.03*sn,` transform="translate(0 ${n(-u*.03)})"`)}

  /* leaves */
  const leaf=(X,z,a,L,c)=>{const S=sin(a),K=cos(a),q=(i,j)=>[X+S*i*L+K*j*L,z+K*i*L-S*j*L];return f(C('M##C######C######Z',X,z,...q(.2,.36),...q(.7,.36),...q(1,0),...q(.7,-.36),...q(.2,-.36),X,z),c)};
  let back='',front='',fl=[],turn=mc('#85847f','#b3b2ad',ss(4.2,5,s)),gone=1-ss(5.75,5.97,s),I=0;
  const put=(X,z,a,L,g0,g1,b)=>{const i=I++,r2=rnd(i+50),d=min(1,max(0,(s-4.4-rnd(i)*.85)/.5)),e=d*d;L*=ss(g0,g1,s)*gone*mix(1,.8,d);if(L<.015)return;
    a=mix(a+sin(T*1.1+i)*.06,(r2>.5?1:-1)*1.5+PI*2*Math.round(r2*2-1),d);const v=leaf(X+(r2-.6)*1.3*e+.16*sin(d*8+i)*d*(1-d)*4,mix(z,.05,e),a,L,mc(b?'#4a4944':i%3?turn:'#b3b2ad','#4a4944',ss(.6,1,d)));b?back+=v:front+=v};
  put(cx(.2),.46+hv*.5,-1.1,.26,.2,1,0);put(cx(.2),.46+hv*.55,1.15,.24,.4,1.2,0);
  br.forEach((b,j)=>[.42,.68,.95,1].forEach((q,i)=>{const [X,z]=b.at(q),h=(i%2?1:-1);put(X,z,b.a+(i==3?0:h*.95),.3+.05*rnd(j*4+i+9),1.9+j*.12+i*.3,3.1+j*.1+i*.2,i==1)}));
  o+=back+front;
  /* blossom */
  const bl=ss(3.2,4,s)*(1-ss(4.2,4.9,s));
  if(bl>0){let a='',c='';br.forEach((b,j)=>[.5,.8,1.06].forEach((q,i)=>{const [X,z]=b.at(q),r=.058,h=rnd(j*3+i)*6;for(let k=0;k<5;k++)a+=C('M##h0',X+cos(h+k*1.257)*r,z+sin(h+k*1.257)*r);c+=C('M##h0',X,z)}));o+=l(a,'#ededea',u*.095*bl)+l(c,'#4a4944',u*.05*bl)}

  /* the one that stays */
  {const L=mix(.3,.36,ss(0,3,s)),X=cx(hv),a=.55+sin(T*1.3)*.07*(1-mu),S=sin(a),K=cos(a),q=(i,j)=>[X+S*i*L+K*j*L,top-.02+K*i*L-S*j*L];
  o+=leaf(X,top-.02,a,L,'#ebfe00')+f(C('M##C######Z',...q(0,0),...q(.2,.36),...q(.7,.36),...q(1,0)),'#c3d400')}

  /* snowfall */
  if(sn>0){let a='',b='';for(let i=0;i<(W?44:24);i++){const v=(rnd(i+7)+T*(.03+.02*rnd(i)))%1,d=`M${n(((rnd(i+90)*w+14*sin(T*.5+i))%w+w)%w)} ${n(8+v*(y-14))}h0`;i%2?a+=d:b+=d}o+=l(a,'#ededea',u*.045,op(sn))+l(b,'#85847f',u*.03,op(sn))}

  /* brass posts and a rope */
  if(mu>0){const a=m*.45,z=y-u*.86*mu;let d='';[a,w-a].forEach(X=>{d+=`M${n(X-u*.15)} ${n(y)}Q${n(X-u*.02)} ${n(y-u*.05)} ${n(X-u*.025)} ${n(y-u*.12)}V${n(z)}H${n(X+u*.025)}V${n(y-u*.12)}Q${n(X+u*.02)} ${n(y-u*.05)} ${n(X+u*.15)} ${n(y)}ZM${n(X-u*.065)} ${n(z)}a${n(u*.065)} ${n(u*.065)} 0 1 1 ${n(u*.13)} 0Z`});
    o+=l(`M${n(a)} ${n(z+u*.08)}C${n(w*.25)} ${n(y-u*.1)} ${n(w*.75)} ${n(y-u*.1)} ${n(w-a)} ${n(z+u*.08)}`,'#4a4944',u*.05*mu,op(mu))+f(d,'#ededea',op(mu))}
  return`<g>${o.replace(/ (?=[A-Z-])/g,"")}</g>`};
}

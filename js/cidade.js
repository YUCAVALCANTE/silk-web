// Silk.web: a arte da cidade de Loom em blocos isométricos (SVG desenhado por código, sem imagens).
// Usado pelo jogo.js: a cidade do mapa, as casas das lições e a rua que aparece nas lições.
// Medidas em lotes: cada lote é um quadrado 1×1 na grade (i,j), z é a altura e U é o tamanho do lote em pixels.
window.SilkCidade=(()=>{
const mix=(hex,a)=>{const n=parseInt(hex.slice(1),16),f=v=>Math.round(a<0?v*(1+a):v+(255-v)*a);return '#'+[n>>16,n>>8&255,n&255].map(v=>f(v).toString(16).padStart(2,'0')).join('')};
const blend=(a,b,t)=>{const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16);return '#'+[16,8,0].map(s=>Math.round((A>>s&255)*(1-t)+(B>>s&255)*t).toString(16).padStart(2,'0')).join('')};
const r=v=>Math.round(v*10)/10;
function M(ox,oy,U){
 const P=(i,j,z=0)=>[ox+(i-j)*U,oy+(i+j)*U/2-z*U];
 const pg=(a,f,x='')=>`<polygon points="${a.map(q=>r(q[0])+','+r(q[1])).join(' ')}" fill="${f}" ${x}/>`;
 const ln=(a,c,w,x='')=>`<polyline points="${a.map(q=>r(q[0])+','+r(q[1])).join(' ')}" fill="none" stroke="${c}" stroke-width="${r(w*U)}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
 // caixa com cantos i0..i1, j0..j1, z0..z1. L = face esquerda (j=j1), R = face direita (i=i1)
 const box=(i0,j0,i1,j1,z0,z1,c)=>pg([P(i0,j1,z1),P(i1,j1,z1),P(i1,j1,z0),P(i0,j1,z0)],c)+pg([P(i1,j1,z1),P(i1,j0,z1),P(i1,j0,z0),P(i1,j1,z0)],mix(c,-.2))+pg([P(i0,j0,z1),P(i1,j0,z1),P(i1,j1,z1),P(i0,j1,z1)],mix(c,.34));
 const fL=(i0,i1,j,z0,z1,c)=>pg([P(i0,j,z1),P(i1,j,z1),P(i1,j,z0),P(i0,j,z0)],c);
 const fR=(i,j0,j1,z0,z1,c)=>pg([P(i,j1,z1),P(i,j0,z1),P(i,j0,z0),P(i,j1,z0)],c);
 // janelas dos dois lados; luz (0 a 1) diz quantas estão acesas, de baixo para cima
 const jan=(i0,j0,i1,j1,z0,z1,nx,nz,cL,cR,luz=1,aL=cL,aR=cR)=>{let s='';const ac=Math.ceil(luz*nx*nz);const w=(i1-i0)/(nx*2+1),h=(z1-z0)/(nz*1.8+.8);for(let a=0;a<nx;a++)for(let b=0;b<nz;b++){const z=z0+h*(.8+b*1.8),on=b*nx+a<ac;s+=fL(i0+w*(1+2*a),i0+w*(2+2*a),j1,z,z+h,on?cL:aL);const d=(j1-j0)/(nx*2+1);s+=fR(i1,j0+d*(1+2*a),j0+d*(2+2*a),z,z+h,on?cR:aR)}return s};
 const telhado=(i0,j0,i1,j1,z,h,c)=>{const m=(j0+j1)/2,o=.04;i0-=o;i1+=o;j0-=o;j1+=o;return pg([P(i0,j0,z),P(i1,j0,z),P(i1,m,z+h),P(i0,m,z+h)],mix(c,.25))+pg([P(i0,j1,z),P(i1,j1,z),P(i1,m,z+h),P(i0,m,z+h)],c)+pg([P(i1,j0,z),P(i1,j1,z),P(i1,m,z+h)],mix(c,-.22))};
 const piram=(i0,j0,i1,j1,z,h,c)=>{const t=P((i0+i1)/2,(j0+j1)/2,z+h);return pg([P(i0,j1,z),P(i1,j1,z),t],c)+pg([P(i1,j1,z),P(i1,j0,z),t],mix(c,-.22))};
 const cupula=(i,j,z,R,c)=>{const [x,y]=P(i,j,z),q=R*U;return `<path d="M${r(x-q)} ${r(y)}A${r(q)} ${r(q*1.05)} 0 0 1 ${r(x+q)} ${r(y)}A${r(q)} ${r(q*.5)} 0 0 1 ${r(x-q)} ${r(y)}Z" fill="${c}"/><path d="M${r(x+q*.15)} ${r(y-q*1.03)}A${r(q)} ${r(q*1.05)} 0 0 1 ${r(x+q)} ${r(y)}A${r(q)} ${r(q*.5)} 0 0 1 ${r(x+q*.3)} ${r(y+q*.47)}Q${r(x+q*.75)} ${r(y-q*.5)} ${r(x+q*.15)} ${r(y-q*1.03)}Z" fill="${mix(c,-.17)}"/><ellipse cx="${r(x-q*.42)}" cy="${r(y-q*.5)}" rx="${r(q*.13)}" ry="${r(q*.26)}" transform="rotate(28 ${r(x-q*.42)} ${r(y-q*.5)})" fill="#fff" opacity=".35"/>`};
 const sombra=(i0,j0,i1,j1)=>pg([P(i0,j1),P(i1,j1),P(i1+.16,j1-.05),P(i1+.16,j0-.05),P(i1,j0)],'#2B2238','opacity=".1"');
 const arv=(i,j,k=1,c='#7E9B71')=>{const [x,y]=P(i,j),u=U*k;return `<ellipse cx="${r(x+u*.05)}" cy="${r(y+u*.01)}" rx="${r(u*.13)}" ry="${r(u*.055)}" fill="#2B2238" opacity=".13"/><rect x="${r(x-u*.018)}" y="${r(y-u*.17)}" width="${r(u*.036)}" height="${r(u*.17)}" fill="#7A4E33"/><circle cx="${r(x)}" cy="${r(y-u*.27)}" r="${r(u*.135)}" fill="${c}"/><circle cx="${r(x+u*.05)}" cy="${r(y-u*.23)}" r="${r(u*.09)}" fill="${mix(c,-.14)}"/><circle cx="${r(x-u*.05)}" cy="${r(y-u*.31)}" r="${r(u*.055)}" fill="${mix(c,.3)}"/>`};
 const lamp=(i,j)=>{const a=P(i,j),b=P(i,j,.36);return ln([a,b],'#4A3B6B',.016)+`<circle cx="${r(b[0])}" cy="${r(b[1])}" r="${r(U*.13)}" fill="#FFE9B0" opacity=".35"/><circle cx="${r(b[0])}" cy="${r(b[1])}" r="${r(U*.042)}" fill="#FFF2C9" stroke="#E6AC83" stroke-width="${r(U*.014)}"/>`};
 return {U,P,pg,ln,box,fL,fR,jan,telhado,piram,cupula,sombra,arv,lamp}}
const DORME='#D9CFE6';
// Prédio do tipo w no lote (a,b). Acordado: cor cheia, com as janelas acesas conforme a luz (0 a 1). Dormindo: mesmo volume, em cor de névoa.
function predio(m,w,a,b,on,luz=1){const C=['#A3B899','#E6AC83','#DE9A6B','#B9ADD7','#9C8CC4','#83B6BA','#6FA6AB','#C7BCE2','#7DB0B5','#7E68AE'][w];
 const c=x=>on?x:blend(x,DORME,.42),L=on?'#FFF1C4':blend('#B9ADD7',DORME,.35),R=on?'#F6DDA0':blend('#A798C6',DORME,.3);
 const {box,jan,fL,fR,telhado,piram,cupula,sombra,P,ln,pg,U}=m;const B=(i0,j0,i1,j1,z0,z1,k)=>box(a+i0,b+j0,a+i1,b+j1,z0,z1,c(k)),J=(i0,j0,i1,j1,z0,z1,nx,nz)=>jan(a+i0,b+j0,a+i1,b+j1,z0,z1,nx,nz,L,R,on?luz:1,'#8E80B3','#7C6EA3'),T=(i0,j0,i1,j1,z,h,k)=>telhado(a+i0,b+j0,a+i1,b+j1,z,h,c(k));
 let s='';
 if(w===0){ // biblioteca: degraus, colunas e frontão
  s+=sombra(a+.14,b+.14,a+.86,b+.86)+B(.12,.12,.88,.88,0,.05,'#E9E3F1')+B(.18,.18,.82,.82,.05,.5,C)+J(.18,.18,.82,.82,.08,.48,4,1);
  for(let k=0;k<5;k++){const i=.2+k*.145;s+=fL(a+i,a+i+.045,b+.84,.05,.5,c('#F8F4EC'))}
  s+=T(.16,.16,.84,.86,.5,.24,'#63508D');
  s+=fR(a+.823,b+.44,b+.58,.05,.3,c('#63508D'));
 }else if(w===1){ // loja de tintas: listras de cor
  s+=sombra(a+.2,b+.2,a+.82,b+.82)+B(.2,.2,.82,.82,0,.62,C);['#63508D','#83B6BA','#F2EDE6','#A3B899'].forEach((k,n)=>{s+=fL(a+.2+n*.155,a+.355+n*.155,b+.822,.36,.48,c(k));s+=fR(a+.822,b+.2+n*.155,b+.355+n*.155,.36,.48,c(mix(k,-.12)))});s+=J(.2,.2,.82,.82,0,.36,3,1)+B(.28,.28,.6,.6,.62,.78,'#F2EDE6')
 }else if(w===2){s+=sombra(a+.14,b+.14,a+.88,b+.88)+B(.14,.14,.88,.88,0,.26,C)+J(.14,.14,.88,.88,0,.26,4,1)+B(.24,.24,.78,.78,.26,.54,mix(C,.25))+J(.24,.24,.78,.78,.26,.54,3,1)+B(.36,.36,.66,.66,.54,.8,'#63508D')
 }else if(w===3){s+=sombra(a+.12,b+.3,a+.9,b+.74);[0,1,2].forEach(n=>{const x=.12+n*.27;s+=B(x,.32,x+.2,.74,0,.4+n*.12,[C,'#E6AC83','#83B6BA'][n])+J(x,.32,x+.2,.74,.04,.38+n*.12,1,2)+T(x,.32,x+.2,.74,.4+n*.12,.13,'#63508D');if(n<2)s+=B(x+.2,.5,x+.27,.56,.24,.29,'#F2EDE6')})
 }else if(w===4){s+=sombra(a+.22,b+.22,a+.8,b+.8)+B(.22,.22,.8,.8,0,1.08,C)+J(.22,.22,.8,.8,.05,1.04,3,6)+B(.38,.38,.64,.64,1.08,1.2,'#F2EDE6')
 }else if(w===5){s+=sombra(a+.3,b+.3,a+.72,b+.72)+B(.18,.18,.84,.84,0,.2,mix(C,.2))+B(.33,.33,.69,.69,.2,1,C)+J(.33,.33,.69,.69,.24,.7,1,3);const [x,y]=P(a+.51,b+.69,.82);s+=`<ellipse cx="${r(x-U*.09)}" cy="${r(y-U*.02)}" rx="${r(U*.085)}" ry="${r(U*.105)}" fill="${c('#FFF8EC')}"/>`+m.piram(a+.3,b+.3,a+.72,b+.72,1,.3,c('#E6AC83'))
 }else if(w===6){s+=sombra(a+.14,b+.2,a+.88,b+.84)+B(.14,.2,.88,.84,0,.36,C)+J(.14,.2,.88,.84,.02,.34,4,1)+cupula(a+.5,b+.52,.36,.27,c('#F2EDE6'))
 }else if(w===7){s+=sombra(a+.16,b+.16,a+.86,b+.86);[[.16,.16,.5,.5,.9],[.52,.16,.86,.5,.62],[.16,.52,.5,.86,.5],[.52,.52,.86,.86,.28]].forEach(([p,q,t,u,h],n)=>{s+=B(p,q,t,u,0,h,n%2?'#E6AC83':C)+J(p,q,t,u,.02,h,2,Math.max(1,Math.round(h*4)))})
 }else if(w===8){s+=sombra(a+.2,b+.2,a+.8,b+.8)+B(.2,.2,.8,.8,0,.46,C)+J(.2,.2,.8,.8,.02,.44,3,2);const p=P(a+.5,b+.5,.5),q=P(a+.5,b+.5,1.1);s+=ln([P(a+.4,b+.6,.46),q,P(a+.6,b+.4,.46)],c('#63508D'),.02)+ln([p,q],c('#63508D'),.026);[.1,.18].forEach(k=>{s+=`<path d="M${r(q[0]-k*U)} ${r(q[1]-k*U*.5)}a${r(k*1.1*U)} ${r(k*1.1*U)} 0 0 0 0 ${r(k*U)}M${r(q[0]+k*U)} ${r(q[1]-k*U*.5)}a${r(k*1.1*U)} ${r(k*1.1*U)} 0 0 1 0 ${r(k*U)}" fill="none" stroke="${c('#83B6BA')}" stroke-width="${r(.02*U)}" stroke-linecap="round"/>`})
 }else{s+=sombra(a+.1,b+.1,a+.9,b+.9)+B(.12,.12,.9,.9,0,.4,mix(C,.15))+J(.12,.12,.9,.9,.02,.38,5,1)+B(.3,.3,.72,.72,.4,.66,C)+cupula(a+.51,b+.51,.66,.24,c('#E6AC83'));const q=P(a+.51,b+.51,.9),t=P(a+.51,b+.51,1.16);s+=ln([q,t],c('#4A3B6B'),.018)}
 return s}
// Silk: uma aranha-do-fio-de-ouro (Trichonephila clavipes, comum no Brasil), de cabeça para baixo como ela fica na teia.
// Abdome comprido com pares de pintas, tórax prateado, pernas aneladas com escovas de pelo nas canelas. As classes s-* animam no CSS.
// Desenhada em 200×220; escala 0,3 para caber nos quadros de 64 dos guias.
function perna(pts,tufo,esp){ // quadril, joelho, tornozelo e ponta: afina a cada parte
  const [a,b,c,d]=pts,mid=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],L=(p,q,w,k)=>`<path d="M${r(p[0])} ${r(p[1])}L${r(q[0])} ${r(q[1])}" stroke="${k}" stroke-width="${w}" stroke-linecap="round"/>`;
  const curva=(p,q,z,w,k)=>`<path d="M${r(p[0])} ${r(p[1])}Q${r(q[0])} ${r(q[1])} ${r(z[0])} ${r(z[1])}" stroke="${k}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
  let s=L(a,b,esp,'#3D2F5C')+L(b,c,esp*.78,'#3D2F5C')+curva(c,mid(c,d,.55),d,esp*.46,'#3D2F5C');
  s+=L(mid(a,b,.3),mid(a,b,.58),esp*.92,'#E2A63F')+L(mid(b,c,.1),mid(b,c,.24),esp*.74,'#E2A63F');
  if(tufo){const p=mid(b,c,.52),q=mid(b,c,.96),an=Math.atan2(c[1]-b[1],c[0]-b[0]),n=[-Math.sin(an),Math.cos(an)],w=esp*.95;
    // escova de pelos da canela, marca da espécie
    let d=`M${r(p[0]+n[0]*2)} ${r(p[1]+n[1]*2)}`;const k=5;for(let i=0;i<=k;i++){const t=i/k,m=mid(p,q,t),R=w*(1.05-Math.abs(t-.5)*.7);d+=`L${r(m[0]+n[0]*R+Math.cos(an)*3)} ${r(m[1]+n[1]*R+Math.sin(an)*3)}L${r(m[0]+n[0]*R*.6)} ${r(m[1]+n[1]*R*.6)}`}
    for(let i=k;i>=0;i--){const t=i/k,m=mid(p,q,t),R=w*(1.05-Math.abs(t-.5)*.7);d+=`L${r(m[0]-n[0]*R+Math.cos(an)*3)} ${r(m[1]-n[1]*R+Math.sin(an)*3)}L${r(m[0]-n[0]*R*.6)} ${r(m[1]-n[1]*R*.6)}`}
    s+=`<path d="${d}Z" fill="#2B2045"/>`}
  return s}
let nAranha=0;
function aranha(mood){const id='ab'+(++nAranha),esp=p=>p.map(([x,y])=>[200-x,y]);
 const I=[[111,150],[141,141],[154,183],[143,213]],II=[[114,143],[157,125],[185,161],[186,197]],III=[[114,134],[143,116],[162,136],[167,160]],IV=[[111,126],[147,94],[153,50],[138,14]];
 const puxa=[[89,126],[52,98],[60,52],[97,21]]; // a de trás, do outro lado, puxa o fio que sai das fiandeiras
 let s=`<g class="s-pd">${perna(IV,true,7.4)}${perna(III,false,6)}${perna(II,true,7)}${perna(I,true,7)}</g><g class="s-pe">${perna(puxa,true,7.4)}${perna(esp(III),false,6)}${perna(esp(II),true,7)}${perna(esp(I),true,7)}</g>`;
 s+=`<clipPath id="${id}"><path d="M100 26C116 28 128 48 128 74C128 100 116 119 100 120C84 119 72 100 72 74C72 48 84 28 100 26Z"/></clipPath><g clip-path="url(#${id})"><path d="M70 20h60v106H70Z" fill="#8A6FC2"/><path d="M108 20C122 50 120 98 100 124H132V20Z" fill="#6A529F"/><path d="M70 107Q100 121 130 107V126H70Z" fill="#F3E3BC"/><path d="M80 44Q76 70 82 98" stroke="#B7A2E2" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>${[[42,8,2.8],[56,11,3.8],[71,12.5,4.4],[87,12,4],[100,9,3]].map(([y,d,q])=>`<ellipse cx="${100-d}" cy="${y}" rx="${q}" ry="${r(q*1.25)}" fill="#F7D98C"/><ellipse cx="${100+d}" cy="${y}" rx="${q}" ry="${r(q*1.25)}" fill="#E8BC5C"/>`).join('')}</g><path d="M94 30l6-8 6 8Z" fill="#4A3A72"/>`;
 // cabeça e tórax prateados, palpos dourados e os oito olhos: os dois da frente grandes, os outros pequenos
 const olho=mood==='hmm'?[[91.6,150],[108.4,150]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7.2" fill="#2B2045"/><circle cx="${x-1.6}" cy="${y-2.4}" r="2" fill="#fff"/><path d="M${x-6.6} ${y-(x<100?4.4:6.4)}L${x+6.6} ${y-(x<100?6.4:4.4)}" stroke="#8D7FAE" stroke-width="3" stroke-linecap="round"/>`).join(''):[91.6,108.4].map(x=>`<circle cx="${x}" cy="150" r="7.2" fill="#2B2045"/><circle cx="${x+2.3}" cy="147.6" r="2.7" fill="#fff"/><circle cx="${x-1.7}" cy="152.7" r="1" fill="#C9B6F0"/>`).join('');
 s+=`<g class="s-cabeca"><path d="M93 161q-5 7 0 13q5 2 6-3V162ZM107 161q5 7 0 13q-5 2-6-3V162Z" fill="#4A3A72"/><path d="M86 158q-9 7-6 17M114 158q9 7 6 17" stroke="#E2A63F" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M100 114C113 114 121 124 120 136C119 147 114 158 108 163H92C86 158 81 147 80 136C79 124 87 114 100 114Z" fill="#E9E4F1"/><path d="M108 115C118 119 121 128 120 136C119 147 114 158 108 163H101C110 150 113 130 108 115Z" fill="#C6BBD9"/><path d="M100 121v9M91 125l5 6M109 125l-5 6" stroke="#8D7FAE" stroke-width="2.4" stroke-linecap="round"/><g class="s-olhos"><g fill="#2B2045"><circle cx="84.6" cy="143" r="2.6"/><circle cx="115.4" cy="143" r="2.6"/><circle cx="94" cy="139" r="2"/><circle cx="106" cy="139" r="2"/></g>${olho}</g></g>`;
 return s}
const guiaSilk=mood=>`<path class="s-fio" d="M32 -40V9" stroke="#E2A63F" stroke-width="1.3"/><g class="s-corpo${mood==='hmm'?' s-hmm':''}"><g transform="translate(3 1) scale(.29)">${aranha(mood)}</g></g>`;
// Os outros guias também são bichos de verdade, vistos de cima, na mesma escala da Silk. Cada um é meio desenho espelhado.
const espelho=(meio,centro='')=>`<g transform="translate(2 -1) scale(.3)">${meio}<g transform="matrix(-1 0 0 1 200 0)">${meio}</g>${centro}</g>`;
const olhinhos=(y,d,q,mood)=>[100-d,100+d].map(x=>`<circle cx="${x}" cy="${y}" r="${q}" fill="#2B2045"/><circle cx="${r(x+q*.32)}" cy="${r(y-q*.34)}" r="${r(q*.34)}" fill="#fff"/>${mood==='hmm'?`<path d="M${x-q} ${y-q*1.5+(x<100?1.5:-1.5)}L${x+q} ${y-q*1.5+(x<100?-1.5:1.5)}" stroke="#2B2045" stroke-width="2.6" stroke-linecap="round"/>`:''}`).join('');
const AMIGOS={
 // Milo, o arlequim-da-mata (Acrocinus longimanus): desenho geométrico nos élitros e patas da frente enormes
 milo:mood=>espelho(`<g fill="none" stroke="#33263F" stroke-linecap="round" stroke-linejoin="round"><path d="M118 88L150 70L156 44L138 28" stroke-width="8"/><path d="M151 66L155 46" stroke="#E98B4A" stroke-width="3.4"/><path d="M128 122L158 118L172 136" stroke-width="7"/><path d="M128 160L154 172L162 192" stroke-width="7"/><path d="M112 62Q134 48 150 86" stroke-width="3"/></g>
  <path d="M100 98H126Q150 126 140 164Q128 202 100 210Z" fill="#33263F"/><path d="M104 108L122 106L110 126ZM133 112Q145 134 138 154L112 132ZM104 138L126 156L104 168ZM133 168Q122 190 108 198L106 176Z" fill="#E98B4A"/><path d="M104 130l6 3-6 4ZM128 154l-6-3 6-3ZM112 172l8-6-3 9Z" fill="#F7D98C"/><path d="M100 72H122Q130 84 126 98H100Z" fill="#33263F"/><path d="M106 78l12 2-4 12-8-4Z" fill="#E98B4A"/><circle cx="127" cy="86" r="3.4" fill="#33263F"/>`,
  `<g transform="translate(17 0) scale(.83 .78)"><path d="M58 14l28-7 28 7 28-7v34l-28 7-28-7-28 7Z" fill="#FFF8EC" stroke="#8D6A4A" stroke-width="2"/><path d="M86 7v34M114 14v34" stroke="#D9C7A6" stroke-width="2"/><path d="M64 34l14-10 16 8 14-10 24 6" fill="none" stroke="#7E68AE" stroke-width="3" stroke-dasharray="5 4"/><circle cx="132" cy="27" r="3.6" fill="#E2603A"/></g><path d="M100 100V208" stroke="#1E1628" stroke-width="2.4"/><path d="M84 52Q100 42 116 52L118 72H82Z" fill="#4A3A5C"/><path d="M92 50h16l-3 18h-10Z" fill="#E98B4A"/>${olhinhos(60,14,7.6,mood)}`),
 // Luma, a malaquita (Siproeta stelenes): asas recortadas, verde-água com nervuras escuras
 luma:mood=>espelho(`<path d="M104 92Q130 30 186 26Q196 44 184 62Q190 78 172 92Q150 112 106 110Z" fill="#2F4A50"/><path d="M116 88Q134 50 162 40L150 66ZM156 66L176 40Q182 50 174 62L160 76ZM124 94L148 74L152 88L134 100ZM158 84L172 72Q172 84 164 90Z" fill="#7FD0C2"/><path d="M106 112Q150 112 168 136Q176 150 164 160Q168 174 154 176L150 194L142 176Q118 168 104 132Z" fill="#2F4A50"/><path d="M114 118Q138 118 150 132L130 140ZM154 138Q162 148 154 156L138 148ZM120 134L130 148L146 162Q130 160 120 148Z" fill="#7FD0C2"/><circle cx="158" cy="167" r="3" fill="#F0A15E"/><circle cx="147" cy="170" r="3" fill="#F0A15E"/><path d="M105 62Q112 38 136 26Q140 40 128 52Q118 62 105 62Z" fill="#F0A15E"/><path d="M105 62Q116 42 136 26M113 50l-2-11M118 44l0-11M124 37l2-9M115 53l12 1M121 46l12-3M127 39l9-6" stroke="#2F4A50" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  `<path d="M100 100Q113 104 112 124Q109 150 100 160Q91 150 88 124Q87 104 100 100Z" fill="#F3E7CF"/><path d="M90 118q10 5 20 0M89 130q11 5 22 0M92 142q8 4 16 0" stroke="#F0A15E" stroke-width="3.4" fill="none"/><path d="M82 92l-3 7 6-1-2 8 7-3 1 8 6-5 3 6 3-6 6 5 1-8 7 3-2-8 6 1-3-7 2-10-10-6H90l-10 6Z" fill="#F3E7CF"/><path d="M92 90l3 6M100 88v8M108 90l-3 6" stroke="#CDB98F" stroke-width="2" stroke-linecap="round"/><circle cx="100" cy="70" r="13" fill="#46656B"/>${olhinhos(69,8.5,6,mood)}`),
 // Nia, a mamangava (Bombus): corpo peludo, faixas largas e asas curtas de vidro fumê
 nia:mood=>{const pelo=(cy,rx,ry,c,n=30)=>{let d='';for(let k=0;k<n*2;k++){const a=k/n*Math.PI,q=k%2?1:1.1;d+=(k?'L':'M')+r(100+Math.cos(a)*rx*q)+' '+r(cy+Math.sin(a)*ry*q)}return `<path d="${d}Z" fill="${c}"/>`};
  return espelho(`<path d="M116 88Q150 52 184 66Q196 82 168 102Q138 118 114 104Z" fill="#CFC4E4" fill-opacity=".86" stroke="#6F5F92" stroke-width="2.4"/><path d="M120 94Q150 78 180 74M142 84L160 100" stroke="#6F5F92" stroke-width="1.8" fill="none"/><path d="M114 108Q144 108 160 126Q156 140 138 136Q120 130 112 114Z" fill="#DDD4EE" fill-opacity=".86" stroke="#6F5F92" stroke-width="2.2"/><g fill="none" stroke="#2B2238" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M116 82L136 64L140 46"/><path d="M122 122L146 134L150 154"/><path d="M124 140L144 160L142 182"/></g><path d="M140 162l9 3-1 20-9 4-5-13Z" fill="#E7A63C"/><path d="M106 50Q112 32 126 34" stroke="#2B2238" stroke-width="3.6" fill="none" stroke-linecap="round"/>`,
   `<clipPath id="nia${++nAranha}"><ellipse cx="100" cy="150" rx="33" ry="44"/></clipPath>${pelo(150,31,42,'#2B2238',34)}<g clip-path="url(#nia${nAranha})"><path d="M60 122q40 16 80 0v20q-40 16-80 0Z" fill="#F0B63E"/><path d="M60 158q40 16 80 0v14q-40 16-80 0Z" fill="#F0B63E"/><path d="M60 184q40 12 80 0v14H60Z" fill="#F3EDE2"/></g>${pelo(98,26,22,'#2B2238',26)}${pelo(88,24,13,'#F0B63E',24)}<path d="M80 84Q104 112 130 150" stroke="#8A5230" stroke-width="5" fill="none"/><g transform="rotate(-8 134 164)"><rect x="112" y="148" width="42" height="31" rx="5" fill="#B8703F"/><path d="M112 153q0-5 5-5h32q5 0 5 5l-21 14Z" fill="#8A5230"/><circle cx="133" cy="166" r="3" fill="#F7D98C"/><path d="M120 148l3-9 22 2-1 7Z" fill="#FFF8EC"/></g><ellipse cx="100" cy="62" rx="20" ry="16" fill="#2B2238"/><path d="M90 52q10-7 20 0l-4 12h-12Z" fill="#F0B63E"/>${olhinhos(62,13,6.4,mood).replaceAll('fill="#2B2045"/>','fill="#4A3A5C" stroke="#F3EDE2" stroke-width="1.4"/>')}`)}};
const guiaAmigo=(g,mood)=>AMIGOS[g](mood);
const LOTES=[[0,0],[1,0],[2,0],[3,0],[3,1],[3,2],[2,2],[1,2],[0,2],[0,1]];
// Ponto mais alto de cada prédio, onde o fio de ouro é amarrado.
const TOPO=[.74,.78,.8,.77,1.2,1.3,.7,.9,1.1,1.16];
// Altura da placa sobre o prédio, nos mundos do fundo; nos da frente a placa fica no chão, na ponta do lote.
const ALTO={0:1.02,1:1,2:1.02,3:.98,8:1.36,9:1.42};
const nuvem=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="#fff" opacity=".85"><ellipse cx="0" cy="0" rx="46" ry="13"/><circle cx="-14" cy="-9" r="15"/><circle cx="10" cy="-13" r="19"/></g>`;
const placa=(x,y,n,txt,on,k,base)=>{const w=(txt?txt.length*8.4+46:28)*k,h=27*k;return `${base&&base[1]>y+4*k+h?`<path d="M${r(base[0])} ${r(y+4*k+h-2)}V${r(base[1])}" stroke="#4A3B6B" stroke-width="2.4"/>`:''}<rect x="${r(x-w/2)}" y="${r(y+4*k)}" width="${r(w)}" height="${r(h)}" rx="${r(8*k)}" fill="${on?'#63508D':'#FFFFFF'}" stroke="${on?'#4E3F70':'#C9BEDD'}" stroke-width="1.4"/><text x="${r(txt?x-w/2+11*k:x)}" text-anchor="${txt?'start':'middle'}" y="${r(y+22.5*k)}" font-weight="800" font-size="${r(14*k)}" fill="${on?'#fff':'#4E3F70'}">${n}${txt?`<tspan dx="6">${txt}</tspan>`:''}</text>`};
// Fio esticado de um telhado a outro: de ouro e com gotas de orvalho quando os dois lados estão religados, pontilhado quando não.
const fio=(a,b,queda,on)=>{const q=[(a[0]+b[0])/2,(a[1]+b[1])/2+queda],d=`M${r(a[0])} ${r(a[1])}Q${r(q[0])} ${r(q[1])} ${r(b[0])} ${r(b[1])}`,em=t=>[0,1].map(k=>(1-t)*(1-t)*a[k]+2*t*(1-t)*q[k]+t*t*b[k]);
  if(!on)return `<path d="${d}" fill="none" stroke="#fff" stroke-width="4.2" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#8E7AB8" stroke-width="1.7" stroke-linecap="round" stroke-dasharray="1 5"/>`;
  return `<path d="${d}" fill="none" stroke="#7A4E12" stroke-width="5" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#F6C04A" stroke-width="3" stroke-linecap="round"/>`+[.2,.4,.6,.8].map(t=>{const [x,y]=em(t);return `<path d="M${r(x)} ${r(y)}q5 7 0 11q-5 -4 0 -11Z" fill="#FFF3CF" stroke="#B5791E" stroke-width="1.1"/>`}).join('')};
// A cidade inteira. mundos: [{nome, rotulo, p (progresso 0 a 1), atual, selo}] já com o texto escapado; enfeites: [{i, j, svg(x,y)}].
function cidade({mundos,enfeites=[],alt='',links=true}){const U=102,W=880,H=600,m=M(388,132,U),{P,pg,ln,box,arv,lamp}=m,ob=[];
 let s=nuvem(92,40,1)+nuvem(470,26,.8)+nuvem(800,60,.9);
 const [cx,cy]=P(2,1.5);
 s+=`<ellipse cx="${r(cx)}" cy="${r(cy+U*.28)}" rx="${r(U*4.15)}" ry="${r(U*2.12)}" fill="#B5D6D8" opacity=".75"/><ellipse cx="${r(cx)}" cy="${r(cy+U*.24)}" rx="${r(U*3.85)}" ry="${r(U*1.94)}" fill="#9CC7CA" opacity=".6"/>`;
 [[-3.3,.9],[3.1,1.1],[-1.4,1.75],[1.5,1.8]].forEach(([a,b])=>{s+=`<path d="M${r(cx+a*U)} ${r(cy+b*U)}q7 -5 14 0t14 0" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".85"/>`});
 s+=box(-.16,-.16,4.16,3.16,-.2,-.06,'#B99B82')+box(-.16,-.16,4.16,3.16,-.06,0,'#A3B899')+pg([P(0,0),P(4,0),P(4,3),P(0,3)],'#EFE9F4');
 LOTES.forEach(([i,j],w)=>{const x=mundos[w];s+=pg([P(i+.05,j+.05),P(i+.95,j+.05),P(i+.95,j+.95),P(i+.05,j+.95)],x.atual||x.p?'#BFD0B4':'#D7E0D0')});
 // a praça, com a teia desenhada no piso
 s+=pg([P(1.05,1.05),P(2.95,1.05),P(2.95,1.95),P(1.05,1.95)],'#E0D6EC');const O=P(2,1.5);
 [.2,.42,.64,.86].forEach(q=>{s+=pg([P(2-q,1.5-q*.45),P(2,1.5-q*.52),P(2+q,1.5-q*.45),P(2+q*1.04,1.5),P(2+q,1.5+q*.45),P(2,1.5+q*.52),P(2-q,1.5+q*.45),P(2-q*1.04,1.5)],'none','stroke="#B9ADD7" stroke-width="1.6"')});
 [[-.9,-.42],[0,-.45],[.9,-.42],[.92,0],[.9,.42],[0,.45],[-.9,.42],[-.92,0]].forEach(([a,b])=>{s+=ln([O,P(2+a,1.5+b)],'#B9ADD7',.015)});
 LOTES.forEach(([i,j],w)=>{const x=mundos[w],on=!!(x.atual||x.p);let g='';
  if(x.atual){const [a,b]=P(i+.5,j+.5,.3);g+=`<circle class="acorda" cx="${r(a)}" cy="${r(b)}" r="${r(U*1.05)}" fill="url(#silk-luz)"/>`}
  g+=predio(m,w,i,j,on,Math.max(.34,x.p));
  if(x.selo){const [a,b]=P(i+.86,j+.12),h=U*.98;g+=`<path d="M${r(a)} ${r(b)}v-${r(h)}" stroke="#2B2238" stroke-width="2.4"/><path d="M${r(a)} ${r(b-h)}h22l-6 7 6 7h-22" fill="#63508D"/>`}
  ob.push([i+j+1,links?`<a href="#m${w}" tabindex="-1" aria-label="${x.rotulo}"><title>${x.rotulo}</title>${g}</a>`:g])});
 [[1.12,1.14],[.04,2.98],[3.97,.04],[3.98,2.98],[.96,.98],[-.06,1],[2,-.06]].forEach(([i,j],k)=>ob.push([i+j+.02,arv(i,j,.78+k%3*.1,k===0||k>3?'#7E9B71':'#A3B899')]));
 [[1.5,1.02],[2.5,1.98]].forEach(([i,j])=>ob.push([i+j,lamp(i,j)]));
 enfeites.forEach(e=>{const [x,y]=P(e.i,e.j);ob.push([e.i+e.j,`<g transform="translate(${r(x)} ${r(y)}) scale(1.7)">${e.svg(0,0)}</g>`])});
 ob.sort((a,b)=>a[0]-b[0]).forEach(o=>{s+=o[1]});
 // Os fios de Loom vão de telhado em telhado, na ordem dos mundos. Trecho religado = fio de ouro, com gotas de orvalho;
 // do mundo de agora sai o fio que a Silk está tecendo, no meio da praça.
 const c0=P(2,1.5,.78),topo=w=>{const [i,j]=LOTES[w];return P(i+.5,j+.5,TOPO[w])},vivo=w=>!!(mundos[w].atual||mundos[w].p);
 // chega sempre por cima, na ponta do abdome, de onde o fio sai
 const ponta=c0[1]-U*.57,fiando=(x,y)=>y<ponta?`M${r(x)} ${r(y)}Q${r((x+c0[0])/2)} ${r((y+ponta)/2+U*.1)} ${r(c0[0])} ${r(ponta)}`:`M${r(x)} ${r(y)}C${r(x)} ${r(y-U*.7)} ${r(c0[0]+(x-c0[0])*.3)} ${r(ponta-U*.45)} ${r(c0[0])} ${r(ponta)}`;
 let teia='';
 for(let w=0;w<9;w++)teia+=fio(topo(w),topo(w+1),.32*U,!!mundos[w].p&&vivo(w+1));
 for(let w=0;w<10;w++){const [x,y]=topo(w);if(mundos[w].atual){const d=fiando(x,y);teia+=`<path d="${d}" fill="none" stroke="#7A4E12" stroke-width="4"/><path d="${d}" fill="none" stroke="#F6C04A" stroke-width="2.4"/>`}
  teia+=`<circle cx="${r(x)}" cy="${r(y)}" r="${vivo(w)?5.5:4}" fill="${vivo(w)?'#F6C04A':'#fff'}" stroke="${vivo(w)?'#7A4E12':'#8E7AB8'}" stroke-width="1.6"/>`}
 s+=`<ellipse cx="${r(P(2,1.5)[0])}" cy="${r(P(2,1.5)[1])}" rx="${r(U*.42)}" ry="${r(U*.17)}" fill="#2B2238" opacity=".16"/><g class="teia">${teia}</g><g transform="translate(${r(c0[0]-U*.68)} ${r(c0[1]-U*.72)}) scale(${r(U*1.36/20)/10})"><g class="s-corpo">${aranha()}</g></g>`;
 // As placas têm duas versões: número e nome (telas largas) ou só o número, maior (celular). O CSS mostra uma delas.
 const placas=(nome,k)=>LOTES.map(([i,j],w)=>{const x=mundos[w],[a,b]=w in ALTO?P(i+.5,j+.5,ALTO[w]):P(i+.98,j+.98,.13);return `<g class="placa" data-act="ir-mundo" data-w="${w}">${placa(a+(nome?({0:9,9:-9}[w]||0):0),b-(k-1)*18-(w in ALTO&&nome?26:0),String(w+1).padStart(2,'0'),nome?x.nome:'',x.atual,k,w in ALTO?topo(w):null)}</g>`}).join('');
 s+=`<g aria-hidden="true"><g class="placas-nome">${placas(true,1)}</g><g class="placas-num">${placas(false,1.9)}</g></g>`;
 return `<svg class="loom" viewBox="0 0 ${W} ${H}" role="group" aria-label="${alt}"><defs><radialGradient id="silk-luz"><stop offset="0" stop-color="#FFF2C9" stop-opacity=".95"/><stop offset="1" stop-color="#FFF2C9" stop-opacity="0"/></radialGradient></defs>${s}</svg>`}
// Um lote com o seu prédio, para as listas de lições. Os desenhos ficam em <symbol> e cada lição só aponta para um deles.
const lote=(m,i,j,on)=>m.box(i,j,i+1,j+1,-.1,0,on?'#A3B899':'#C9D5C2');
const arvore=(m,i,j,on)=>m.arv(i+.08,j+.95,.8,on?'#7E9B71':'#A3B899');
const simbolos=()=>{const m=M(100,96,92);let s='';for(let w=0;w<10;w++)[true,false].forEach(on=>{s+=`<symbol id="casa${w}${on?'a':'d'}" viewBox="0 0 200 204">${lote(m,0,0,on)}${predio(m,w,0,0,on)}${arvore(m,0,0,on)}</symbol>`});
 return `<svg class="simbolos" width="0" height="0" aria-hidden="true" focusable="false">${s}</svg>`};
const casa=(w,on)=>`<svg class="casa" viewBox="0 0 200 204" aria-hidden="true"><use href="#casa${w}${on?'a':'d'}"/></svg>`;
// A rua das lições: a casa da lição de agora no meio, em obra, com as vizinhas dos dois lados.
// tinta (0 a 1): quanto da parede já foi pintado. vizinhas: 8 itens {w, on}, quatro de cada lado.
function rua(tinta,vizinhas){const U=128,W=2560,H=300,m=M(W/2,206,U);let s='';
 [...vizinhas.slice(0,4),null,...vizinhas.slice(4)].forEach((v,k)=>{const d=(k-4)*1.12,i=d-.5,j=-d-.5,on=!v||v.on;s+=lote(m,i,j,on);
  if(!v){const [x,y]=m.P(i+.5,j+.5,.3);s+=`<circle cx="${r(x)}" cy="${r(y)}" r="${U}" fill="url(#silk-obra)"/>`}
  s+=(v?predio(m,v.w,i,j,on):obra(tinta)(m,i,j))+(k===5?'':arvore(m,i,j,on))});
 // o fio passa de telhado em telhado; a Silk se pendura nele no celular
 const alto=k=>{const v=k<4?vizinhas[k]:k>4?vizinhas[k-1]:null,d=(k-4)*1.12;return {p:m.P(d,-d,v?TOPO[v.w]:.88),on:!v||v.on}};
 for(let k=0;k<8;k++){const a=alto(k),b=alto(k+1);s+=fio(a.p,b.p,U*.42,a.on&&b.on)}
 return `<svg class="rua-casas" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true"><defs><radialGradient id="silk-obra"><stop offset="0" stop-color="#FFF2C9" stop-opacity=".95"/><stop offset="1" stop-color="#FFF2C9" stop-opacity="0"/></radialGradient></defs>${s}</svg>`}
// Casa em obra: a estrutura está de pé e a pintura sobe com os acertos. Pronta, perde o andaime.
const obra=p=>(m,a,b)=>{const {box,jan,telhado,ln,P,fL,fR}=m,h=.62,cz='#EDE6F2',q=h*p;let s=m.sombra(a+.18,b+.18,a+.82,b+.82)+box(a+.18,b+.18,a+.82,b+.82,0,h,cz)+fL(a+.18,a+.82,b+.82,0,q,'#E6AC83')+fR(a+.82,b+.18,b+.82,0,q,mix('#E6AC83',-.2))+jan(a+.18,b+.18,a+.82,b+.82,.04,.6,3,2,'#FFF1C4','#F6DDA0')+telhado(a+.18,b+.18,a+.82,b+.82,h,.26,'#63508D');
  if(p<1){[.2,.5,.8].forEach(k=>{s+=ln([P(a+k,b+.93,0),P(a+k,b+.93,.66)],'#7A4E33',.018)});[.22,.46].forEach(z=>{s+=ln([P(a+.16,b+.93,z),P(a+.86,b+.93,z)],'#B87A50',.03)})}return s};
return {cidade,casa,simbolos,rua,guiaSilk,guiaAmigo};
})();

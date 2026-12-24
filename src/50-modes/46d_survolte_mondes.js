/**
 * Survolté, les mondes : l'intérieur des câbles et des composants. On en change après chaque boss.
 *
 * Un seul tunnel et une seule piste, dessinés par la carte graphique (runTunnel) : la matière vient de monde(w, a, s),
 * où a est l'angle autour du tunnel (0 en bas, π en haut) et s la distance. À la frontière uL, on passe du monde uA au monde uB.
 * dit : une phrase vraie sur l'endroit, affichée en y entrant.
 */
const RUN_MONDES = [
  {
    n: 'Dans le fil de cuivre',
    dit: 'Ici les électrons avancent de moins d’un millimètre par seconde. C’est l’ordre de partir qui file.',
    fog: '#7a3112',
    fin: '#ffb35c',
    hemi: ['#ffe2c2', '#7a3a1e', 1.9],
    sun: ['#ffe9cf', 2.1],
    el: ['#4fb4ff', 1],
    deco: ['atome', 'panneau', 'frette', 'atome']
  },
  {
    n: 'Dans la gaine',
    dit: 'Une gaine ne se remplit pas : les fils n’occupent qu’un tiers de la place, sinon ça ne tire plus.',
    fog: '#0b2a63',
    fin: '#8fd0ff',
    hemi: ['#d5e8ff', '#2c4a86', 1.9],
    sun: ['#ffffff', 2.1],
    el: ['#ffd23d', 1],
    deco: ['manchon', 'panneau', 'manchon', 'collier']
  },
  {
    n: 'Dans la fibre optique',
    dit: 'La lumière rebondit sur les bords du cœur, à peine 9 millièmes de millimètre de large.',
    fog: '#0a1a55',
    fin: '#c9f3ff',
    hemi: ['#cfe0ff', '#4a2a86', 1.8],
    sun: ['#ffe0ff', 1.8],
    el: ['#ff7ae0', 0],
    deco: ['anneau', 'panneau', 'anneau', 'anneau']
  },
  {
    n: 'Dans le moteur',
    dit: 'Trois groupes de bobines, trois phases décalées : c’est le champ qui tourne, et le rotor le suit.',
    fog: '#252e4d',
    fin: '#ff9a5c',
    hemi: ['#e6ecff', '#5a4a4a', 1.9],
    sun: ['#fff0dc', 2.2],
    el: ['#4fb4ff', 1],
    deco: ['bobine', 'roulement', 'bobine', 'panneau']
  },
  {
    n: 'Sur la carte électronique',
    dit: 'Ici tout marche en très basse tension : quelques volts seulement, en courant continu.',
    fog: '#04382c',
    fin: '#a8ffb0',
    hemi: ['#dcffe8', '#1f5a46', 1.9],
    sun: ['#ffffff', 2],
    el: ['#4fe0ff', 1],
    deco: ['puce', 'condo', 'led', 'panneau']
  },
  {
    n: 'Dans la cellule solaire',
    dit: 'Un grain de lumière frappe le silicium et libère un électron : voilà le courant continu.',
    fog: '#1a4aa8',
    fin: '#ffe9a0',
    hemi: ['#e2eeff', '#27489a', 2],
    sun: ['#fff2c4', 2.3],
    el: ['#ffcf4a', 0],
    deco: ['cristal', 'panneau', 'cristal', 'cristal']
  },
  {
    n: 'Dans l’arc électrique',
    dit: 'Plusieurs milliers de degrés. Voilà pourquoi on n’ouvre jamais un sectionneur en charge.',
    fog: '#3b1580',
    fin: '#ffffff',
    orage: true,
    hemi: ['#e4d8ff', '#4a2a90', 1.8],
    sun: ['#ffffff', 2],
    el: ['#e8f4ff', 1],
    deco: ['electrode', 'electrode', 'panneau', 'electrode']
  }
];

const RUN_GL = `
precision highp float;
varying float vA, vS, vZ; varying vec3 vL;
uniform float uT, uL; uniform int uA, uB; uniform vec3 uFa, uFb;
float h1(float n){return fract(sin(n*12.9898)*43758.5453);}
float h2(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float bo(float x){return exp(-x*x);}

vec3 cuivre(float a,float s){
 float u=a*2.5465+s*.17,id=mod(floor(u),16.),f=(fract(u)-.5)*2.,h=sqrt(max(0.,1.-f*f));
 float br=.84+.16*nz(vec2(u*10.,s*3.));
 vec3 c=mix(vec3(.13,.035,.015),vec3(.90,.43,.20),h*(.35+.65*h))*br;
 c+=vec3(1.,.74,.52)*pow(max(0.,1.-abs(f+.38)*1.5),7.)*.55;
 c+=vec3(1.,.55,.18)*bo((fract(s*.017-uT*.5+h1(id))-.5)*8.)*(.25+.75*h)*.85;
 return c;}

vec3 gaine(float a,float s){
 float f=fract(s/1.3)*6.28318,h=.5+.5*cos(f);
 h=mix(h,.5,smoothstep(34.,80.,vZ));
 vec3 c=mix(vec3(.02,.07,.20),vec3(.15,.42,.88),h*.85+.08)*(.72+.4*nz(vec2(a*2.,s*.13)));
 c+=vec3(.6,.85,1.)*pow(max(0.,-sin(f)),3.)*.26;
 for(int i=0;i<5;i++){
  float k=float(i),ac=(k<3.?1.92+k*.235:4.05+(k-3.)*.235)+.05*sin(s*.10+k*1.7),d=(a-ac)/.108,q=abs(d);
  if(q<1.){
   float hh=sqrt(1.-d*d);
   vec3 cf=i==0?vec3(.52,.27,.13):i==1?vec3(.18,.52,.92):i==2?(fract(s*.2+d*.16)<.5?vec3(.98,.82,.12):vec3(.22,.68,.28)):i==3?vec3(.93,.47,.12):vec3(.80,.16,.16);
   c=cf*(.22+.86*hh)+pow(max(0.,1.-abs(d+.42)*1.8),8.)*.5;
   c+=vec3(1.,.9,.55)*bo((fract(s*.02-uT*.6+k*.21)-.5)*11.)*.4*hh;
  }else c*=1.-.45*exp(-(q-1.)*4.);
 }
 return c;}

vec3 fibre(float a,float s){
 vec3 c=mix(vec3(.02,.03,.13),vec3(.05,.13,.40),.5-.5*cos(a));
 c+=vec3(.15,.35,.8)*pow(nz(vec2(a*9.,s*.35)),6.)*.7;
 for(int i=0;i<5;i++){
  float k=float(i),t=abs(fract(s/(24.+k*7.)+k*.27)-.5)*2.;
  float d=abs(mod(a-k*1.37-t*2.5+3.14159,6.28318)-3.14159);
  float p=.4+1.1*bo((fract(s*.013-uT*(.8+.13*k)+k*.3)-.5)*5.);
  vec3 r=i==0?vec3(.2,.9,1.):i==1?vec3(1.,.25,.8):i==2?vec3(.45,.5,1.):i==3?vec3(1.,.85,.4):vec3(.35,1.,.7);
  c+=r*(exp(-d*d*1100.)*1.2+exp(-d*d*45.)*.26)*p;
 }
 c+=vec3(.3,.65,1.)*bo((fract(s/9.)-.5)*34.)*.45;
 return c;}

vec3 stator(float a,float s){
 float u=a*2.8648,id=mod(floor(u),18.),f=fract(u);
 float dent=smoothstep(0.,.03,f)*(1.-smoothstep(.52,.55,f));
 float lo=1.-smoothstep(16.,42.,vZ);
 vec3 to=vec3(.40,.45,.55)*(.94-lo*.32+lo*.38*smoothstep(0.,.3,fract(s*3.)))*(.55+.5*sin(clamp(f/.54,0.,1.)*3.14159));
 float g=(f-.55)/.45*4.,q=(fract(g)-.5)*2.,h=sqrt(max(0.,1.-q*q));
 vec3 cu=mix(vec3(.12,.03,.01),vec3(.92,.45,.20),h)*(.85+.15*sin(s*9.));
 vec3 c=mix(cu,to,dent);
 float ph=mod(id,3.);
 vec3 p=ph<.5?vec3(1.,.38,.18):ph<1.5?vec3(.25,.72,1.):vec3(1.,.86,.25);
 return c+p*pow(max(0.,cos(a-uT*2.6)),3.)*mix(.8,.16,dent);}

vec3 carte(float a,float s){
 vec2 p=vec2(a*4.6,s*.66),i=floor(p),f=fract(p)-.5;float r=h2(i),d,l=length(f);
 vec3 c=vec3(.010,.135,.095)*(.75+.4*nz(p*.35));
 if(r<.40)d=abs(abs(f.x+f.y)-.5)*.707;else if(r<.80)d=abs(abs(f.x-f.y)-.5)*.707;else d=min(abs(f.x),abs(f.y));
 float t=1.-smoothstep(.055,.085,d);
 c=mix(c,vec3(.09,.40,.24),t);
 if(r>.80){c=mix(c,vec3(.95,.76,.32),1.-smoothstep(.17,.20,l));c=mix(c,vec3(.01,.05,.04),1.-smoothstep(.07,.09,l));}
 c+=vec3(.35,1.,.75)*t*bo((fract(s*.022-uT*.45+h1(i.x))-.5)*10.)*1.1;
 float z=h2(floor(p/vec2(4.,3.))+3.);
 if(z>.86){vec2 g=abs(fract(p/vec2(4.,3.))-.5);if(g.x<.27&&g.y<.3){c=vec3(.05,.06,.08)+.05*step(.26,g.x);}
  else if(g.x<.36&&g.y<.28&&fract(p.y*3.)<.5)c=vec3(.75,.80,.86);}
 return c;}

vec3 solaire(float a,float s){
 vec2 p=vec2(a*3.,s*.42),i=floor(p),f=fract(p);float m=9.,id=0.;
 for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),o=vec2(h2(i+g),h2(i+g+17.));float d=dot(g+o-f,g+o-f);if(d<m){m=d;id=h2(i+g+5.);}}
 vec3 c=mix(vec3(.03,.09,.34),vec3(.16,.42,.95),id)*(.72+.4*nz(p*7.));
 c+=vec3(.5,.75,1.)*bo((fract(s*.012+a*.09-uT*.10)-.5)*9.)*.35;
 c=mix(c,vec3(.80,.87,.96),(1.-smoothstep(.035,.06,abs(fract(s*1.1)-.5)))*.55*(1.-smoothstep(16.,46.,vZ)));
 c=mix(c,vec3(.93,.96,1.)*(.8+.2*nz(vec2(s*5.,1.))),1.-smoothstep(.035,.05,abs(fract(a*1.2732)-.5)));
 vec2 q=vec2(a*4.,s*.5),g=floor(q),v=fract(q)-.5;float t=fract(uT*.7+h2(g));
 return c+vec3(1.,.80,.30)*step(.82,h2(g+7.))*exp(-dot(v,v)*(12.+80.*t))*(1.-t)*1.7;}

vec3 plasma(float a,float s){
 float n=nz(vec2(a*2.,s*.10-uT*.9))*.6+nz(vec2(a*5.,s*.28-uT*1.8))*.4;
 vec3 c=mix(vec3(.05,.01,.16),vec3(.50,.16,.86),n*n*1.5);
 for(int i=0;i<4;i++){
  float k=float(i),y=(k+.5)*1.57+(nz(vec2(s*.2+k*9.,uT*1.4+k))-.5)*1.8+(nz(vec2(s*1.2+k*5.,uT*6.))-.5)*.42,d=abs(a-y);
  c+=vec3(.78,.88,1.)*(exp(-d*d*1500.)*1.6+exp(-d*d*42.)*.5)*(.45+.65*h1(floor(uT*13.)+k*3.));
 }
 return c;}

vec3 monde(int w,float a,float s){
 if(w==0)return cuivre(a,s);if(w==1)return gaine(a,s);if(w==2)return fibre(a,s);if(w==3)return stator(a,s);
 if(w==4)return carte(a,s);if(w==5)return solaire(a,s);return plasma(a,s);}
vec3 solC(int w){return w==0?vec3(.13,.050,.030):w==1?vec3(.035,.085,.20):w==2?vec3(.030,.035,.15):w==3?vec3(.085,.10,.16):w==4?vec3(.012,.085,.07):w==5?vec3(.045,.10,.30):vec3(.085,.03,.19);}
vec3 traitC(int w){return w==0?vec3(.35,.82,1.):w==1?vec3(1.,.82,.16):w==2?vec3(1.,.36,.86):w==3?vec3(1.,.58,.22):w==4?vec3(.60,1.,.45):w==5?vec3(1.,.82,.32):vec3(.74,.88,1.);}
`;

/** Le tunnel, la piste et les électrons. A : { T, plie } ; renvoie { G, U } (groupe à ajouter à la scène, réglages). */
function runTunnel(T, UB) {
  const U = {
      uT: { value: 0 },
      uM: { value: 0 },
      uL: { value: 1e6 },
      uA: { value: 0 },
      uB: { value: 0 },
      uFa: { value: new T.Color() },
      uFb: { value: new T.Color() },
      uE: { value: new T.Color() },
      uSg: { value: 1 },
      uP: { value: 1 },
      uBend: UB
    },
    G = new T.Group(),
    fin = `float k=clamp((vZ-26.)/108.,0.,1.);k=k*k*(3.-2.*k);c=mix(c,(uL>1e5||vS<uL)?uFa:uFb,k);
 float q=abs(vS-uL);c+=vec3(.75,.92,1.)*(exp(-q*2.4)*1.3+exp(-q*.35)*.35);gl_FragColor=vec4(c,1.);}`;
  // anneaux serrés près du coureur, larges au loin
  const NZ = 72,
    NA = 80,
    zs = Array.from({ length: NZ + 1 }, (_, i) => 12 - 172 * Math.pow(i / NZ, 1.55));
  const pos = [],
    ang = [],
    idx = [];
  for (let i = 0; i <= NZ; i++)
    for (let j = 0; j <= NA; j++) {
      pos.push(0, 0, zs[i]);
      ang.push((j / NA) * Math.PI * 2);
      if (i < NZ && j < NA) {
        const a = i * (NA + 1) + j,
          b = a + NA + 1;
        idx.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setAttribute('ang', new T.Float32BufferAttribute(ang, 1));
  g.setIndex(idx);
  const mur = new T.Mesh(
    g,
    new T.ShaderMaterial({
      uniforms: U,
      side: T.DoubleSide,
      vertexShader: `attribute float ang;varying float vA,vS,vZ;varying vec3 vL;uniform float uM,uL;uniform int uA,uB;uniform vec2 uBend;
void main(){float s=uM-position.z;int w=s<uL?uA:uB;float r=7.5,x=sin(ang),y=-cos(ang);
 if(w==0)r+=.30*abs(sin((ang*2.5465+s*.17)*3.14159));
 else if(w==3)r+=.55*step(.55,fract(ang*2.8648));
 else if(w==4)r=min(6.3/max(abs(x),.001),7.4/max(abs(y),.001))*.98+.2;
 vec3 p=vec3(x*r,2.7+y*r,position.z);float z=min(0.,p.z);p.xy+=uBend*z*z;
 vA=ang;vS=s;vL=vec3(0.);vec4 m=viewMatrix*vec4(p,1.);vZ=-m.z;gl_Position=projectionMatrix*m;}`,
      fragmentShader:
        RUN_GL +
        `void main(){int w=vS<uL?uA:uB;vec3 c=monde(w,vA,vS);float h=clamp(vZ/9.,0.,1.);c*=.55+.45*h;` +
        fin
    })
  );
  // la piste : un ruban lumineux, avec son épaisseur
  const fp = [],
    fi = [],
    P = [
      [-4.15, -0.42],
      [-4.15, 0],
      [4.15, 0],
      [4.15, -0.42]
    ];
  for (let i = 0; i <= NZ; i++) P.forEach(([x, y]) => fp.push(x, y, zs[i]));
  for (let i = 0; i < NZ; i++)
    for (let j = 0; j < 3; j++) {
      const a = i * 4 + j,
        b = a + 4;
      fi.push(a, a + 1, b, b, a + 1, b + 1);
    }
  const fg = new T.BufferGeometry();
  fg.setAttribute('position', new T.Float32BufferAttribute(fp, 3));
  fg.setIndex(fi);
  const sol = new T.Mesh(
    fg,
    new T.ShaderMaterial({
      uniforms: U,
      side: T.DoubleSide,
      vertexShader: `varying float vA,vS,vZ;varying vec3 vL;uniform float uM;uniform vec2 uBend;
void main(){vec3 p=position;vL=p;vS=uM-p.z;vA=0.;float z=min(0.,p.z);p.xy+=uBend*z*z;vec4 m=viewMatrix*vec4(p,1.);vZ=-m.z;gl_Position=projectionMatrix*m;}`,
      fragmentShader:
        RUN_GL +
        `void main(){int w=vS<uL?uA:uB;float x=vL.x,s=vS;vec3 t=traitC(w),c=solC(w);
 if(vL.y>-.01){
  c+=monde(w,3.14159-x*.17,s*.9)*(w==3?.07:w==0?.11:w==5?.12:.17);
  c+=t*.10*smoothstep(.482,.5,abs(fract(s/4.)-.5));
  float l=abs(abs(x)-1.2);c+=t*(exp(-l*l*1100.)*.95*step(.34,fract(s/3.))+exp(-l*l*26.)*.13);
  float b=4.15-abs(x);c+=t*(exp(-b*b*70.)*1.25+exp(-b*b*3.5)*.24);
  float v=mod(x+3.6,2.4)-1.2,e=fract((s+abs(v)*-1.1)/11.-uT*.85);
  c+=t*.20*smoothstep(0.,.02,e)*(1.-smoothstep(.05,.10,e))*step(abs(v),.62);
 }else c+=t*(.35+.65*smoothstep(-.42,0.,vL.y));` +
        fin
    })
  );
  mur.frustumCulled = sol.frustumCulled = false;
  sol.renderOrder = -2;
  mur.renderOrder = -1;
  // électrons (une bille et son signe moins) ou grains de lumière, qui filent le long des parois
  const NE = 74,
    ea = new Float32Array(NE * 3),
    ev = new Float32Array(NE);
  for (let i = 0; i < NE; i++) {
    ea[i * 3] = 0.9 + Math.random() * 4.5;
    ea[i * 3 + 1] = 4.9 + Math.random() * 1.8;
    ea[i * 3 + 2] = Math.random() * 150;
    ev[i] = 0.4 + Math.random();
  }
  const eg = new T.BufferGeometry();
  eg.setAttribute('position', new T.BufferAttribute(ea, 3));
  eg.setAttribute('vit', new T.BufferAttribute(ev, 1));
  const elec = new T.Points(
    eg,
    new T.ShaderMaterial({
      uniforms: U,
      transparent: true,
      depthWrite: false,
      vertexShader: `attribute float vit;uniform float uT,uM,uP;uniform vec2 uBend;varying float vK;
void main(){float r=position.y,z=10.-mod(position.z-uM*.72+uT*vit*9.,150.);
 vec3 p=vec3(sin(position.x)*r*.94,2.7-cos(position.x)*r*.86,z);float q=min(0.,p.z);p.xy+=uBend*q*q;
 vec4 m=viewMatrix*vec4(p,1.);vK=smoothstep(140.,60.,-m.z);gl_Position=projectionMatrix*m;gl_PointSize=min(130.,uP*(.50+.22*vit)/max(.5,-m.z));}`,
      fragmentShader: `precision mediump float;uniform vec3 uE;uniform float uSg;varying float vK;
void main(){vec2 p=(gl_PointCoord-.5)*2.;float d=length(p);if(d>1.)discard;float a;vec3 c;
 if(uSg>.5){float h=1.-smoothstep(.50,.55,d);vec3 b=uE*(.55+.6*max(0.,1.-length(p-vec2(-.2,-.25))*1.3))+pow(max(0.,1.-length(p-vec2(-.18,-.22))*2.6),2.)*.8;
  float s=step(abs(p.x),.26)*step(abs(p.y),.065);b=mix(b,vec3(1.),s);c=mix(uE,b,h);a=max(h,pow(1.-d,1.8)*.75);}
 else{float h=pow(1.-d,2.4);c=mix(uE,vec3(1.),smoothstep(.55,.95,1.-d));a=h*1.2;}
 gl_FragColor=vec4(c,min(1.,a)*vK);}`
    })
  );
  elec.frustumCulled = false;
  elec.renderOrder = 3;
  G.add(sol, mur, elec);
  return { G, U };
}

/** Courbe la route au loin : le virage est ajouté au programme de chaque matériau (rien ne bouge près du coureur). */
function runPlie(m, UB) {
  if (m.isShaderMaterial || m.userData.pl) return;
  m.userData.pl = 1;
  m.onBeforeCompile = s => {
    s.uniforms.uBend = UB;
    s.vertexShader = 'uniform vec2 uBend;\n' + s.vertexShader;
    if (m.isSpriteMaterial)
      s.vertexShader = s.vertexShader.replace(
        'vec4 mvPosition = modelViewMatrix[ 3 ];',
        'vec4 mvPosition = modelViewMatrix[ 3 ];float zq=min(0.,modelMatrix[3].z);mvPosition+=viewMatrix*vec4(uBend*zq*zq,0.,0.);'
      );
    else
      s.vertexShader = s.vertexShader.replace(
        '#include <project_vertex>',
        `#include <project_vertex>
vec4 wq=vec4(transformed,1.);
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;
#endif
float zq=min(0.,(modelMatrix*wq).z);mvPosition+=viewMatrix*vec4(uBend*zq*zq,0.,0.);gl_Position=projectionMatrix*mvPosition;`
      );
  };
  m.customProgramCacheKey = () => (m.isSpriteMaterial ? 'plie-s' : 'plie');
  m.needsUpdate = true;
}

// ---------- décor posé le long de la piste (x = 0 : contre la paroi de droite, retourné à gauche ; tour : anneau complet) ----------
const RUN_DECO = {
  // un atome : le noyau et ses électrons
  atome(K) {
    for (let i = 0; i < 9; i++) {
      const a = i * 2.4,
        y = 1 - (i / 8) * 2,
        r = Math.sqrt(1 - y * y);
      K.sph(
        0.3,
        i % 2 ? '#ff9a4a' : '#ffd9a8',
        Math.cos(a) * r * 0.32,
        4.2 + y * 0.32,
        Math.sin(a) * r * 0.32,
        { n: 10, m: 8 }
      );
    }
    [0, 1.05, 2.1].forEach((r, i) => {
      K.tor(1.35, 0.025, '#8fd0ff', 0, 4.2, 0, { r: [1.2, r, 0], n: 34, l: 1 });
      const a = i * 2.1;
      K.sph(0.13, '#dff4ff', Math.cos(a) * 1.3, 4.2 + Math.sin(a) * 0.6, 0.3, { l: 1, n: 10, m: 8 });
    });
  },
  frette: Object.assign(K => K.tor(6.9, 0.16, '#ffb35c', 0, 2.7, 0, { n: 46, l: 1 }), { tour: 1 }),
  manchon: Object.assign(
    K => {
      [-0.9, -0.45, 0, 0.45, 0.9].forEach((z, i) =>
        K.tor(6.95, i % 2 ? 0.2 : 0.3, i % 2 ? '#c95f14' : '#ff8a1f', 0, 2.7, z, { n: 46 })
      );
      K.tor(6.6, 0.05, '#ffe9a8', 0, 2.7, 0, { n: 46, l: 1 });
    },
    { tour: 1 }
  ),
  collier: Object.assign(
    K => {
      K.tor(7, 0.13, '#f4f6fa', 0, 2.7, 0, { n: 46 });
      K.box(0.9, 0.6, 0.7, '#f4f6fa', 0, 9.3, 0);
      K.box(0.3, 1.1, 0.12, '#dfe5ee', 0.1, 8.8, 0.2);
    },
    { tour: 1 }
  ),
  anneau: Object.assign(
    K => {
      K.tor(6.6, 0.07, '#ff5ad8', 0, 2.7, 0, { n: 50, l: 1 });
      K.tor(6.85, 0.05, '#4fe0ff', 0, 2.7, 0.5, { n: 50, l: 1 });
    },
    { tour: 1 }
  ),
  bobine(K) {
    K.cyl(0.55, 3.6, '#4a5264', 0, 3.2, 0, { n: 14 });
    for (let i = 0; i < 9; i++)
      K.tor(0.82, 0.17, i % 2 ? '#e07b3c' : '#f29a5a', 0, 1.8 + i * 0.35, 0, {
        r: [Math.PI / 2, 0, 0],
        n: 20
      });
    [1.45, 4.95].forEach(y => K.cyl(1.15, 0.2, '#ffcf1a', 0, y, 0, { n: 20 }));
  },
  roulement: Object.assign(
    K => {
      K.tor(7, 0.24, '#aab4c4', 0, 2.7, 0, { n: 46 });
      K.tor(5.75, 0.14, '#c9d2de', 0, 2.7, 0, { n: 46, a: Math.PI * 1.36, r: [0, 0, -0.18 * Math.PI] });
      for (let i = 0; i < 12; i++) {
        const a = -0.12 * Math.PI + (i / 11) * Math.PI * 1.24;
        K.sph(0.55, '#e9eef6', Math.cos(a) * 6.38, 2.7 + Math.sin(a) * 6.38, 0, { n: 14, m: 10 });
      }
    },
    { tour: 1 }
  ),
  puce(K) {
    K.box(0.9, 3.4, 3.4, '#171b28', 0.5, 3, 0);
    K.sph(0.18, '#4a5264', 0.04, 4.3, 1.3, { n: 10, m: 8 });
    for (let i = 0; i < 6; i++)
      [-1, 1].forEach(q => {
        K.box(0.12, 0.9, 0.24, '#dfe5ee', 0.7, 3 + q * 2.1, -1.35 + i * 0.54);
        K.box(0.12, 0.24, 0.9, '#dfe5ee', 0.7, 1.65 + i * 0.54, q * 2.1);
      });
    K.box(0.06, 0.24, 1.8, '#7dffb0', 0.03, 3.1, 0, { l: 1 });
    K.box(0.06, 0.14, 1.1, '#7dffb0', 0.03, 2.6, 0.3, { l: 1 });
  },
  condo(K) {
    [-1.05, 1.05].forEach((z, i) => {
      K.cyl(0.85, 3.2 + i * 0.8, i ? '#2456c5' : '#1d2b4f', 0, 1.8 + i * 0.4, z, { n: 20 });
      K.cyl(0.8, 0.1, '#dfe5ee', 0, 3.44 + i * 0.8, z, { n: 20 });
      K.box(0.9, 0.04, 0.09, '#8794ab', 0, 3.51 + i * 0.8, z);
      K.box(0.09, 0.04, 0.9, '#8794ab', 0, 3.51 + i * 0.8, z);
      K.box(0.1, 2.6 + i * 0.8, 0.45, '#c9d2de', -0.82, 1.8 + i * 0.4, z);
    });
  },
  led(K) {
    [
      ['#ff5a4a', -1.5],
      ['#58e06a', 0],
      ['#4fb4ff', 1.5]
    ].forEach(([c, z], i) => {
      const y = 1.8 + i * 0.7;
      K.cyl(0.5, 1, c, 0, y, z, { n: 16, l: 1 });
      K.sph(0.5, c, 0, y + 0.5, z, { n: 16, m: 10, l: 1 });
      K.cyl(0.62, 0.16, c, 0, y - 0.55, z, { n: 16 });
      [-0.18, 0.18].forEach(q => K.cyl(0.05, y, '#dfe5ee', q, y / 2 - 0.6, z, { n: 6 }));
    });
  },
  cristal(K) {
    const P = [];
    for (let i = 0; i < 2; i++)
      for (let j = 0; j < 3; j++)
        for (let k = 0; k < 3; k++)
          P.push([(i - 0.5) * 1.3 + (j % 2) * 0.4, 1.8 + j * 1.35, (k - 1) * 1.5 + (j % 2) * 0.5]);
    P.forEach((p, n) =>
      K.sph(0.26, n % 4 ? '#9fc4ff' : '#ffd86a', p[0], p[1], p[2], { n: 10, m: 8, l: n % 4 ? 0 : 1 })
    );
    P.forEach((p, n) =>
      P.forEach((q, m) => {
        if (m > n && Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < 1.62) K.bar(p, q, 0.05, '#dbe8ff');
      })
    );
  },
  electrode(K) {
    K.cyl(0.95, 2.6, '#39324e', 1.6, 3.4, 0, { n: 14, r: [0, 0, Math.PI / 2] });
    K.cyl(0.95, 1.5, '#544a72', -0.4, 3.4, 0, { n: 14, r: [0, 0, Math.PI / 2], r2: 0.18 });
    K.sph(0.34, '#ffffff', -1.2, 3.4, 0, { l: 1 });
    [0.6, 1.4, 2.2].forEach(x => K.tor(0.98, 0.08, '#b98aff', x, 3.4, 0, { r: [0, Math.PI / 2, 0], l: 1 }));
  },
  panneau(K) {
    [-2.2, 2.2].forEach(x => K.cyl(0.05, 5, '#c9d2de', x, 7, -0.1, { n: 6 }));
    K.box(5.5, 1.6, 0.1, '#0b0e22', 0, 4.6, -0.08);
  }
};

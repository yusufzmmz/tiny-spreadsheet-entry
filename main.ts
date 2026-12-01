import fs from'node:fs';
const p=process.env,I=p.MAKEFUN_INPUT_DIR??'/input',O=p.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),H=v=>v?.e;
const[V0,N0,NA,RF,DV,CI,NM]=['#VALUE!','#NUM!','#N/A','#REF!','#DIV/0!','#CIRC!','#NAME?'].map(E);
const V=(a,n,m)=>a.length<n|a.length>m?V0:0;
const f=x=>isFinite(x)?x:N0;
const R=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let m;
const N=v=>typeof v=='number'?v:v==null?0:H(v)?v:typeof v=='boolean'?+v:(m=R.exec(v))?m[2]?m[1]/100:+m[1]:V0;
const S=v=>typeof v=='string'?v:v==null?'':H(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
const B=v=>typeof v=='boolean'?v:H(v)?v:v==null?0:typeof v=='number'?+v:(m=v.toUpperCase())=='TRUE'?1:m=='FALSE'?0:V0;
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const C=(a,b)=>{const z=(v,w)=>v==null?(typeof w=='number'?0:typeof w=='string'?'':false):v;a=z(a,b);b=z(b,a);const x=K(a),y=K(b);if(x-y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase();}return(a>b)-(a<b);};
const P=-2209161600000;
const T=/(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),])/g;
function Y(s){const t=[...s.matchAll(T)];let i=0;const o=v=>t[i]&&t[i][5]==v;const g=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a;};const r=()=>{const a=t[i++];if(a[1])return['l',+a[1]];if(a[2])return['l',a[2].slice(1,-1).replaceAll('""','"')];if(a[3]){const[p,z=p]=a[3].replaceAll('$','').split(':').map(w=>[w.charCodeAt(0)-64,+w.slice(1)]);return['g',[p[0]<z[0]?p[0]:z[0],p[1]<z[1]?p[1]:z[1],p[0]>z[0]?p[0]:z[0],p[1]>z[1]?p[1]:z[1]],p[0]==z[0]&p[1]==z[1]];}if(a[4]){const w=a[4].toUpperCase(),A=[];if(!o('('))return['l',w=='TRUE'?true:w=='FALSE'?false:NM];for(i++;!o(')');o(',')&&i++)A.push(c());i++;return['f',w,...A];}const e=c();return i++,e;};const n=()=>o('-')?['n','-',(i++,n())]:o('+')?(i++,n()):r();const h=()=>{let a=n();for(;o('%');i++)a=['p',0,a];return a;};let c=h;for(const x of'^|*/|+-|&|<>=<='.split('|'))c=g(c,x);return c();}
function J(x){const M=new Map(),H2=[];for(const d of x.trim().split('\n')){const[w,s]=d.split('\t'),c=w.charCodeAt(0)-64,r=+w.slice(1),y={c,r,ref:w};s[0]=='='?(y.a=Y(s.slice(1)),H2.push(y)):y.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;M.set(r*32+c,y);}
const dp=w=>{const o=new Set();const k=n=>{if(n[0]=='g'){const q=n[1];if(n[2]){const v=M.get(q[1]*32+q[0]);if(v&&v.a)o.add(v);}else for(const v of H2)if(v.c>=q[0]&&v.c<=q[2]&&v.r>=q[1]&&v.r<=q[3])o.add(v);}else for(const a of n.slice(2))k(a);};k(w.a);return[...o];};
for(const v of H2){const s=new Set([v]),q=dp(v);let w;while(w=q.pop()){if(s.has(w)){w===v&&(v.y=1);continue;}s.add(w);q.push(...dp(w));}}
const A=(c,r)=>{const x=M.get(r*32+c);return!x?null:x.y?CI:x.v??=e(x.a)??0;};
const U=n=>n[0]=='g'?n[1]:null;
function*Z(q){for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)yield A(c,r);}
const $=a=>{const o=[];for(const n of a){const q=U(n);if(q){for(const v of Z(q)){if(H(v))return v;typeof v=='number'&&o.push(v);}}else{const v=N(e(n));if(H(v))return v;o.push(v);}}return o;};
const L=(v,l,t)=>{let f2=-1,k2=0;for(const x of l){const i=k2++;if(x==null||H(x)||K(x)!==K(v))continue;const o=C(x,v);if(t===0){if(o===0)return i;}else if(t===1?o<=0:o>=0)f2=i;else break;}return f2;};
const _=(a,l)=>{if(V(a,1,2))return V0;const t=S(e(a[0]));if(H(t))return t;const n=a.length==2?I2(a[1]):1;if(H(n))return n;if(n<0)return V0;return l?t.slice(0,n):n?t.slice(-n):'';};
const X=(a,k2)=>{if(V(a,1,1))return V0;let n=N(e(a[0]));if(H(n))return n;n-=n%1;if(n<61||n>2958465)return N0;const d=new Date(P+n*864e5);return k2==0?d.getUTCFullYear():k2==1?d.getUTCMonth()+1:d.getUTCDate();};
const I2=x=>{const v=N(e(x));return H(v)?v:v-v%1;};
const Ag=(a,g)=>{const x=$(a);return H(x)?x:g(x);};
const Q={SUM:a=>Ag(a,x=>f(x.reduce((s,y)=>s+y,0))),AVERAGE:a=>Ag(a,x=>x.length?f(x.reduce((s,y)=>s+y,0)/x.length):DV),MIN:a=>Ag(a,x=>x.length?Math.min(...x):0),MAX:a=>Ag(a,x=>x.length?Math.max(...x):0),COUNT:a=>{let n=0;for(const x of a){const q=U(x);if(q){for(const v of Z(q))typeof v=='number'&&n++;}else{const v=e(x);n+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!H(N(v));}}return n;},IF:a=>{if(V(a,2,3))return V0;const c=B(e(a[0]));if(H(c))return c;return c?e(a[1]):a.length==3?e(a[2]):false;},VLOOKUP:a=>{if(V(a,3,4))return V0;const v=e(a[0]);if(H(v))return v;if(v==null)return NA;const q=U(a[1]);if(!q)return V0;const c=I2(a[2]);if(H(c))return c;const p=a.length==4?B(e(a[3])):1;if(H(p))return p;if(c<1||c>q[2]-q[0]+1)return c<1?V0:RF;const k2=L(v,Z([q[0],q[1],q[0],q[3]]),p?1:0);return k2<0?NA:A(q[0]+c-1,q[1]+k2);},INDEX:a=>{if(V(a,2,3))return V0;const q=U(a[0]);if(!q)return V0;let r=I2(a[1]);if(H(r))return r;let c=a.length==3?I2(a[2]):1;if(H(c))return c;if(a.length<3&&q[1]==q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)return V0;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return RF;return A(q[0]+c-1,q[1]+r-1);},MATCH:a=>{if(V(a,2,3))return V0;const v=e(a[0]);if(H(v))return v;if(v==null)return NA;const q=U(a[1]);if(!q)return V0;let t=a.length==3?I2(a[2]):1;if(H(t))return t;t=Math.sign(t);if(q[1]!=q[3]&&q[0]!=q[2])return NA;const k2=L(v,Z(q),t);return k2<0?NA:k2+1;},CONCAT:a=>{let s='';for(const x of a){const q=U(x);for(const v of q?Z(q):[e(x)]){const t=S(v);if(H(t))return t;s+=t;}}return s;},LEFT:a=>_(a,1),RIGHT:a=>_(a,0),LEN:a=>{if(V(a,1,1))return V0;const t=S(e(a[0]));return H(t)?t:t.length;},DATE:a=>{if(V(a,3,3))return V0;const p=a.map(I2),v=p.find(H);if(v)return v;if(p[0]<1900||p[0]>9999)return N0;const s=(Date.UTC(p[0],p[1]-1,p[2])-P)/864e5;return s<61||s>2958465?N0:s;},YEAR:a=>X(a,0),MONTH:a=>X(a,1),DAY:a=>X(a,2)};
function e(n){const k=n[0];if(k=='l'||k=='g')return k=='l'?n[1]:n[2]?A(n[1][0],n[1][1]):V0;if(k=='n'||k=='p'){const x=N(e(n[2]));if(H(x))return x;return k=='n'?-x||0:x/100;}if(k=='f')return(Q[n[1]]||(()=>NM))(n.slice(2));const a=e(n[2]),b=e(n[3]),o=n[1];if(o=='&'){const s=S(a),t=S(b);return H(s)?s:H(t)?t:s+t;}if('<=>'.includes(o[0])){if(H(a))return a;if(H(b))return b;const d=C(a,b);return d<0?o[0]=='<':d>0?o[0]=='>'||o[1]=='>':o=='='||o[1]=='=';}const x=N(a),y=N(b);if(H(x))return x;if(H(y))return y;if(o!='^')return o=='+'?f(x+y):o=='-'?f(x-y):o=='*'?f(x*y):y===0?DV:f(x/y);if(x===0)return y===0?N0:y<0?DV:0;const p=x**y;return p!=p?N0:f(p);}
const j=v=>H(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v+'';
return H2.map(x=>x.ref+'\t'+j(A(x.c,x.r))+'\n').join('');
}
for(const d of fs.readdirSync(I))fs.mkdirSync(O+'/'+d,{recursive:true}),fs.writeFileSync(O+'/'+d+'/values.txt',J(fs.readFileSync(I+'/'+d+'/workbook.txt','utf8')));

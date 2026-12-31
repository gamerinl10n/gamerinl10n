// Run with node verify.mjs in this folder. Limited to EP01 RGB filter-0 masters.
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
const sources=["288f7f10d640e5c2850acdb4b49cc4ae51848886","3f29f69acc787aa2e37426133d50be833a90ed1a","e32b1b62e6b70e70a0e42c0fc01d56eb760c672a","918763a32a946bed9c3e5bc61ab68aa9751e4fb8","6afba7648e9ca7a2fc9a544ba89fb92926ee87bf","341ea08bcf4550bf9fa343c503605c65f7810a83","37f758b87f704ce8fd18ab787b6f9de0b392f703","466ff105b80a0880d27cf70c1b8f40ee4d87d2f7","20599bf7453d5e019a497a15b566243b5b7baaf4","8da78c6d5613126290d38ee046663e0356e7e4f8","24e650bd8b8858ab1c6d3d97f331a8eb40c1ad5b","fa6d9547769080eda75fd0b8d24d2ae2408b4e92","ca909e0f1ded573065f66c5e0faacb306e2e73c5","1c28a037c0437c157c5511cb07af40310fe88d2b","b2e03a4ebd29fedd8df6b801d79f7cadc3248410","d654d140d0631baaadace5bbee8fcddeceed89e7"]
const load=key=>{
const n=Number(key.slice(1)),source=key.startsWith('a')
const d=readFileSync('../'+(source?'20-final':'21-release')+'/'+String(n).padStart(2,'0')+'.png')
if(source&&createHash('sha1').update('blob '+d.length+'\0').update(d).digest('hex')!==sources[n-1])throw Error('wrong source '+n)
return d.toString('base64')
}
let A='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/',dec=s=>{let a=new Uint8Array(s.length),n=0,b=0,i=0;for(let c of s){let k=A.indexOf(c);if(k<0)continue;b=b<<6|k;if((n+=6)>=8)a[i++]=b>>(n-=8)&255}return a.subarray(0,i)},enc=a=>{let s='';for(let i=0;i<a.length;i+=3){let k=a[i]<<16|a[i+1]<<8|a[i+2];s+=A[k>>18]+A[k>>12&63]+(i+1<a.length?A[k>>6&63]:'=')+(i+2<a.length?A[k&63]:'=')}return s},L=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],crc=a=>{let k=-1;for(let c of a){k^=c;for(let j=0;j<8;j++)k=k&1?(k>>>1)^0xedb88320:k>>>1}return ~k>>>0},read=s=>{let f=dec(s),v=new DataView(f.buffer),W=v.getUint32(16),H=v.getUint32(20),dat=[];if(f[25]!=2)throw Error('mode');for(let i=8;i<f.length;){let l=v.getUint32(i);if(f[i+4]==73&&f[i+5]==68)dat=dat.concat(Array.from(f.slice(i+8,i+8+l)));i+=l+12}
let b=16,r=n=>{let i=b>>3,j=b&7;b+=n;return ((dat[i]|dat[i+1]<<8|dat[i+2]<<16)>>j)&((1<<n)-1)},tree=T=>{let d=[],k=0;for(let n=1;n<=15;n++){k*=2;T.forEach((x,i)=>{if(x==n)d[(1<<n)+k++]=i})}return ()=>{let x=1;while(x<65536){x=x*2+r(1);if(d[x]!=null)return d[x]}throw Error('tree')}},a=new Uint8Array((W*3+1)*H),o=0,last;do{last=r(1);let t=r(2),F,D;if(!t){b=(b+7)&~7;let n=r(16);r(16);while(n--)a[o++]=r(8);continue}if(t==1){F=tree(Array.from({length:288},(_,i)=>i<144?8:i<256?9:i<280?7:8));D=tree(Array(32).fill(5))}else{let l=r(5)+257,d=r(5)+1,h=r(4)+4,z=[],q=[];for(let i of [16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15].slice(0,h))z[i]=r(3);let g=tree(z);while(q.length<l+d){let i=g();if(i<16)q.push(i);else q.push(...Array(i==16?3+r(2):i==17?3+r(3):11+r(7)).fill(i==16?q.at(-1):0))}F=tree(q.slice(0,l));D=tree(q.slice(l))}
while(true){let j=F();if(j<256){a[o++]=j;continue}if(j==256)break;let i=j-257,n=L[i]+r(i==28?0:Math.max(0,(i>>2)-1)),k=D(),e=(k>>1)-1,dist=k<4?k+1:((2+(k&1))<<e)+1+r(e);while(n--){a[o]=a[o-dist];o++}}}while(!last);if(o!=a.length)throw Error('size');let P=new Uint8Array(W*H*3),m=W*3+1;for(let y=0;y<H;y++){if(a[y*m])throw Error('filter');P.set(a.subarray(y*m+1,(y+1)*m),y*W*3)}return {W,H,P}}

const boxes=[[],[[348,492,353,632]],[[226,519,342,590],[590,555,257,343]],[[638,406,117,209]],[[43,445,243,341],[376,443,234,438],[699,441,270,441]],[[114,389,388,432],[532,348,344,475],[375,831,378,456]],[[342,544,391,564]],[[434,451,269,318],[442,880,260,305]],[[185,754,242,415]],[[100,719,392,476]],[[432,424,220,335],[454,857,260,335]],[[392,348,318,430],[377,833,285,439]],[[441,400,338,433]],[[289,353,450,597]],[[220,504,390,424]],[[214,489,406,445]],[[215,489,341,574],[578,515,268,352]]]
const eyes={10:[[611,538,8.8,9]],11:[[524,1009,16.5,16.4],[589,996,10.9,11.8]],15:[[444,758,8.9,11.6],[525.5,745.5,8.9,12]]}
function render(n,{W,H,P}){
if(n===10){P=P.slice();for(let y=1022;y<=1027;y++)for(let x=611;x<=628;x++)P.set([89,63,54],3*(1080*y+x))}
if(n===9){P=P.slice();for(let [X,Y,w,h] of [[341,909,7,6],[441,917,4,5]])for(let y=Y;y<Y+h;y++)for(let x=X;x<X+w;x++){let i=(y*W+x)*3;if(P[i]>36&&P[i]<210)P.set([25,23,23],i)}}
if(n===12||n===13||n===9){
P=P.slice()
for(let [x0,y0,w,h,c] of n===12?[[536,662,6,5,[255,253,248]]]:n===13?[[531,710,18,11,[255,253,248]]]:[[340,902,35,28,[25,23,23]]]){
for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++){let i=(y*W+x)*3
if(n===9){if(P[i]>36&&P[i]<150&&P[i-3]<44&&P[i+3]<44)P.set(c,i)}
else if(n===12){if(P[i]>128&&P[i+2]>120)P.set(c,i)}
else if(P[i]>160&&P[i+2]<190&&x>528&&y<715&&Math.hypot(x-531,y-727)>15.5)P.set(c,i)
}}
}
let Q=P.slice(),row=W*3
if(n!==5)for(let [X,Y,w,h] of boxes[n])for(let y=Y;y<Y+h;y++)for(let x=X;x<X+w;x++){
let i=(y*W+x)*3,r=P[i],g=P[i+1],b=P[i+2]
if(r<37)continue
if(n===9&&x>=427&&x<=444&&y>=917&&y<=928&&b>140){
let d=Math.hypot(x+.5-445,y+.5-918)
let mix=(c,t)=>{for(let j=0;j<3;j++)Q[i+j]=Math.round(Q[i+j]+Math.min(1,Math.max(0,t))*(c[j]-Q[i+j]))}
mix([240,171,74],12-d);mix([25,23,23],9.6-d);continue}
let gold=false
for(let [cx,cy,rx,ry] of eyes[n]||[])if(r>160&&b>130&&Math.abs(x-cx)<rx+1&&Math.abs(y-cy)<ry+1){
let t=0
for(let u=0;u<4;u++)for(let v=0;v<4;v++)if(((x+(u+.5)/4-cx)/rx)**2+((y+(v+.5)/4-cy)/ry)**2<1)t++
if(t){for(let c=0;c<3;c++)Q[i+c]=Math.round(P[i+c]*(1-t/16)+[240,171,74][c]*t/16);gold=true}
}
if(gold)continue
let brown=false,lo=r,hi=r,ds=[-3,3,-row,row,-row-3,-row+3,row-3,row+3,0]
for(let d of ds){let j=i+d,a=P[j];lo=Math.min(lo,a);hi=Math.max(hi,a);if(a>48&&a<116&&a-P[j+1]>11&&P[j+1]-P[j+2]>2)brown=true}
if(!brown||hi-lo<23)continue
for(let c=0;c<3;c++){let j=i+c,s=0
for(let k=0;k<8;k++)s+=(P[j+ds[k]]-P[j])*(k<4?3:1)
Q[j]=Math.max(0,Math.min(255,Math.round(P[j]+s/56)))}
}
return {W,H,P:Q}}
function verify(n,a,b){
if([a,b].some(v=>v.W!==1080||v.H!==1350||v.P.length!==4374000))throw Error('format')
let expected=render(n,a),changed=0,amber=[]
for(let i=0;i<b.P.length;i++){
if(b.P[i]!==expected.P[i])throw Error('unexpected change '+i)
if(i%3===0&&(a.P[i]!==b.P[i]||a.P[i+1]!==b.P[i+1]||a.P[i+2]!==b.P[i+2])){
let x=i/3%1080,y=Math.floor(i/3240)
if(n===5||a.P[i]<37||!boxes[n].some(([X,Y,w,h])=>x>=X&&y>=Y&&x<X+w&&y<Y+h))throw Error('protected')
changed++}}
for(let [x,y,r,h] of eyes[n]||[]){let s=0;for(let j=Math.floor(y-h);j<y+h;j++)for(let k=Math.floor(x-r);k<x+r;k++){let i=3*(1080*j+k);if(b.P[i]>210&&b.P[i+1]<205&&b.P[i+2]<120)s++}if(s<9)throw Error('iris');amber.push(s)}
if(n===10){let runs=0,last=false;for(let y=1001;y<1030;y++){let on=b.P[3*(1080*y+622)]>170;if(on&&!last)runs++;last=on}if(runs!==2)throw Error('whiskers '+runs)}
if(n!==5&&!changed)throw Error('empty')
return {n,changed,amber}}

let seen=new Set(),out=[]
for(let n=1;n<=16;n++){
let original=load('a'+n),final=load('b'+n)
if(!original||!final||seen.has(final)||(n===5&&original!==final))throw Error('file '+n)
seen.add(final)
let a=read(original),b=read(final)
out.push(verify(n,a,b))
let fail=c=>{try{verify(n,a,c)}catch{return}throw Error('negative test '+n)}
if(n===10||n===11)fail(a)
if(n===10){let q=b.P.slice();q[3*(1080*580+562)]^=127;fail({...b,P:q})}
}

let files=[],size=0;for(let i=1;i<=16;i++){let name=String(i).padStart(2,'0')+'.png',d=dec(load('b'+i));files.push({name,d,h:crc(d),o:size});size+=36+d.length}let z=new Uint8Array(size+16*52+22),p=0,v=new DataView(z.buffer),u=n=>{v.setUint16(p,n,true);p+=2},l=n=>{v.setUint32(p,n,true);p+=4},header=(f,c)=>{l(c?0x02014b50:0x04034b50);if(c)u(20);u(20);u(0);u(0);u(0);u(24097);l(f.h);l(f.d.length);l(f.d.length);u(6);u(0);if(c){u(0);u(0);u(0);l(0);l(f.o)}for(let ch of f.name)z[p++]=ch.charCodeAt(0)};for(let f of files){header(f,false);z.set(f.d,p);p+=f.d.length}for(let f of files)header(f,true);l(0x06054b50);u(0);u(0);u(16);u(16);l(16*52);l(size);u(0);if(p!==z.length)throw Error('size');for(let [i,f] of files.entries()){let j=size+i*52,k=v.getUint32(j+42,true),d=z.subarray(k+36,k+36+v.getUint32(k+18,true));if(crc(d)!==v.getUint32(j+16,true)||!d.every((b,i)=>b===f.d[i])||String.fromCharCode(...z.slice(k+30,k+36))!==f.name)throw Error(f.name)}
if(!readFileSync('../21-release/wugi-ep01-16.zip').equals(z))throw Error('archive mismatch')
console.table(out)

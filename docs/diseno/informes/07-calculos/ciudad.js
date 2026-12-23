const azar=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const r=azar(2026),D=[13,18,25,32],mz=[...Array(36)].map(()=>(r()-.5)*8);
console.log('k,distrito,manzana,gasto');
for(let k=0;k<900;k++){const f=k/30|0,c=k%30,d=(f/15|0)*2+(c/15|0),m=(f/5|0)*6+(c/5|0);console.log([k,d+1,m+1,D[d]+mz[m]+(r()-.5)*15].join(','))}

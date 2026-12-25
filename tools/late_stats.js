const E=require('../game/engine.js'),D=require('../game/data.js');for(const f of ['data_jobs','data_more','data_jobs2','data_xiuxian','data_late', 'data_worldline'])require('../game/'+f+'.js');
const eng=E.create(D);let seed=11;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
let n80=0,n90=0,c1=0,c2=0,lt=0,lines=0;const dc={};let profile={};const N=3000;
for(let i=0;i<N;i++){const tr=eng.drawTraits(rnd).slice(0,3).map(t=>t.id);const al={};let left=100;E.ALLOC.forEach(k=>al[k]=0);
// half the lives: health-heavy build (like a player aiming to live long)
if(i%2){al.HLT=30;left-=30;}
while(left>0){const k=E.ALLOC[Math.floor(rnd()*11)];if(al[k]<30){al[k]++;left--;}}
const life=eng.start({alloc:al,traits:tr,profile,rand:rnd});let r,g=0,a1=0,a2=0;do{r=life.next();for(const l of r.lines){if(l.t==='event'){lines++;if(/^lt_/.test(l.id))lt++;if(/^lt_c8/.test(l.id))a1=1;if(/^lt_c9/.test(l.id))a2=1;}}while(r.choice)r=life.choose(r.choice.options[Math.floor(rnd()*r.choice.options.length)].id);}while(!r.ended&&++g<400);
const s=life.state;if(s.age>=85){n80++;c1+=a1;}if(s.age>=95){n90++;c2+=a2;}if(s.death&&/^d_lt_/.test(s.death.id))dc[s.death.name]=(dc[s.death.name]||0)+1;profile=eng.finish(profile,life);}
console.log('lived>=85:',n80,'got 80-choice',(c1/n80*100).toFixed(0)+'%','| lived>=95:',n90,'got 90-choice',(c2/n90*100).toFixed(0)+'%');
console.log('new lt_ event lines share',(lt/lines*100).toFixed(1)+'%');console.log('new deaths per 3000:',JSON.stringify(dc));

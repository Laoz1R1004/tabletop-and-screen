// Keep the pieces in place between beats so the host can point at the same spot.
const sand='#ecc589', sea='#71c1da', mint='#99d4ad', coral='#ec886c', ink='#121d24', muted='#354650';
const box=(x,y,w,h,color=muted,r=9)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}"/>`;
const text=(x,y,t,size=26,c='white')=>`<text x="${x}" y="${y}" font-size="${size}" style="fill:${c}">${t}</text>`;
const circle=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const each=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const path=(d,c=sand,w=4)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" class="trace" pathLength="1"/>`;
const move=(delta,body)=>`<g class="travel" style="--start:${delta}px">${body}</g>`;
const tile=(x,y,c)=>box(x,y,44,44,c,5)+path(`M${x+22} ${y+5}l17 17-17 17-17-17z`,ink,2);
const card=(x,y,t,c)=>box(x-49,y-68,98,136,c)+box(x-44,y-63,88,126,ink)+text(x,y+11,t,34,c);
const dot=(x,y,t,c)=>circle(x,y,32,c)+text(x,y+9,t,26,ink);
const rail=(labels,i)=>labels.map((l,j)=>text(126+244*j,363,l,Math.min(28,212/l.length),j===i?sand:'#93a3ab')+box(38+244*j,381,176,4,j===i?sand:muted)).join('');
export function tableau({key,n,i,tags},caption){
 let a='';
 const id=key+n;
 if(id==='azul3'||id==='azul4'){
  const wall=id==='azul4';
  a=text(185,42,'备料区')+text(510,42,'彩墙');
  for(let y=0;y<5;y++)for(let x=0;x<5;x++){
   const left=64+x*50,top=60+y*50;
   if(x+y>=4)a+=box(left,top,44,44,muted);
   const pos=5*y+x;
   a+=box(left+324,top,44,44,'#273640');
   if(wall&&[7,11,13].includes(pos))a+=tile(left+324,top,[coral,mint,sand][[7,11,13].indexOf(pos)]);
  }
  a+=each(wall?0:i?3:2,k=>tile(264-k*50,160,sea));
  if(!wall)a+=i===2?box(60,311,548,26,'#492c29')+box(76,314,20,20,sea,3)+text(202,332,'地板  −1',22,coral):text(510,192,i?'满行':'还差 1 块',29,sea);
  if(wall)a+=move(-224,tile(488,160,sea))+(i?path('M445 215H575'): '')+(i===2?path('M540 127V193',mint):'')+text(185,192,['移 1 块','横向 3','3 + 2 = 5'][i],30,sand);
 }else if(id==='sky3'){
  a=each(7,k=>`<g transform="rotate(${(k-3)*18} 370 222)">${box(367,42,6,24,k===0||k===6?coral:sand)}${text(370,97,k===0||k===6?'×':Math.abs(3-k),22)}</g>`)+path('M172 222H568',muted)+dot(86,222,2,sea)+(i?dot(654,222,4,coral):'')+`<g transform="rotate(${i===2?36:0} 370 222)"><path d="M360 130Q370 104 380 130L385 198L507 238V254L384 232L379 280L413 302V310L370 300L327 310V302L361 280L356 232L233 254V238L355 198Z" fill="${sand}"/></g>`+text(86,282,'机长')+text(654,282,'副驾驶');
 }else if(id==='sky5'){
  a=each(5,k=>box(70+k*123,105,112,152,k===i?muted:'#253039')+text(126+123*k,234,k+1,23,sand))+text(126,186,'本机',28,sea)+(i<2?text(249,188,'航班',28,coral):text(249,188,'净空',28,mint))+(i?path('M126 94Q175 19 249 91l-5-25m5 25-24-4'):'');
 }else if(id==='camel3'){
  const camel=(x,y,c)=>`<g transform="translate(${x},${y})"><path fill="${c}" d="M-62 19V-12Q-30 -61 -14 -15Q12 -59 23 -16L35 -47H60L72 -25H49L40 15V34H26V15H-44V34H-57Z"/></g>`;
  a=each(4,k=>box(43+k*165,249,158,54)+text(122+k*165,286,4+k))+move(i===2?-330:0,camel(i===2?452:122,212,sea)+(i?camel(i===2?452:122,131,coral):''))+(i===2?path('M122 210H356l-18-16m18 16-18 16'):'');
 }else if(id==='mask2'||id==='mask3'){
  const second=n===3;
  a=each(second?2:3,k=>k<=i?each(second?2:k+1,j=>card(140+228*k+j*18,211-j*28,['蓝','红','绿'][k],[sea,coral,mint][k])):'')+text(370,48,second?'已知红强于蓝 · 张数相同':'还没交过手 · 每次多一张',28,sand);
 }else if(id==='scout3'||id==='mind3'){
  const sc=key==='scout';
  a=each(sc?2:1,j=>card(114+110*j,171,sc?'8':'27',sea))+(i?each(sc?3:2,j=>card(395+111*j,171,sc?j+3:[18,24][j],sand)):'')+(i===2?text(370,302,sc?'3 张胜过 2 张，收下两张 8':'两张一起弃，只失一条命',28,coral):'');
 }else if(id==='vegas3'){
  a=each(i+1,j=>each([2,3,1][j],k=>dot(133+233*j,248-k*78,j===0&&k===0?'大':'小',[coral,sea,mint][j]))+text(133+233*j,45,[3,3,1][j],32))+(i===2?path('M74 120L194 286M316 78L423 286',coral,6)+text(599,150,'独赢',30,mint):'');
 }else if(id==='whale3'){
  a=each(4,k=>dot([369,480,369,258][k],[51,167,282,167][k],[5,4,3,2][k],sea))+circle(369,167,72,muted)+text(369,177,i?'14':'?',40,sand)+(i===2?move(160,box(510,87,176,55,sand)+text(598,123,'落锚 +2',25,ink)):'');
 }else if(id==='lisboa3'){
  a=each(25,k=>box(235+55*(k%5),34+55*Math.floor(k/5),49,49,k===12?sand:[10,13].includes(k)?sea:k===2&&i?mint:muted,4))+text(126,178,'横排 3',27,sea)+(i?text(589,73,'竖排 2',27,mint):'')+(i===2?text(591,235,'租金 3',30,sand):'');
 }else if(id==='castle4'){
  a=each(3,k=>k!==1||i?box(108+k*174,85,170,161,muted)+box(108+k*174,125,170,80,'#9b704e',0):'')+dot(175,164,'甲',sea)+dot(555,164,'乙',coral)+(i===2?text(370,303,'1 比 1 · 两人各拿全分',29,sand):'');
 }else if(id==='mind2'||id==='uno0'||id==='ball3'||id==='dice5'||id==='tulip4'||id==='poker4'){
  a=each(i+1,k=>card(142+k*225,160,({mind2:['按','抬','1'],uno0:['红7','蓝7','蓝2'],ball3:['3','−2','=1'],dice5:['8','−3','=5'],tulip4:['6','11','+2'],poker4:['假','蛙','+1']})[id][k],[coral,sea,key==='uno'?sea:sand][k])+(k?path('M'+(k*225-17)+' 160h83l-14-12m14 12-14 12'):''));
 }
 return a?`<svg viewBox="0 0 740 405" role="img" aria-label="${caption}">${a}${rail(tags,i)}</svg>`:'';
}

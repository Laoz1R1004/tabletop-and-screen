import {tableau} from './table-scenes.js';
// Each strip follows a single decision. Tokens before ":" select a board component.
const strips={
ball:'person:训 coin:球 star:升 / stack:4+4+4 card:珍稀 board:训练 / coins:3 card:留 card:抓 / coins:3 coins:2 coin:1 / star:奖励 card:新 stack:旧 / star:18 people:4 star:分 / coin:费 coin:减 star:分',
mask:'mask:蓝 mask:红 card:? / mask:6 stack:15 ladder:强 / masks:蓝1 masks:红2 masks:绿3 / masks:蓝2 masks:红2 card:过 / star:+2 star:+1 star:−1 / mask:红 mask:绿 card:?',
whale:'fish:鲸 fish:虎鲸 boat:3 / board:6 card:0–5 boats:3 / coin:查 card:? boat:→ / sea:5,4,3,2 fish:14 boat:⚓ / fish:大 fish:小 star:5 / card:? card:亮 boat:2',
paper:'fish:纸 star:7 card:? / stack:? card:甲 card:乙 / stack:2 card:1 pair:2 / pair:蟹 pair:船 pair:鲨 / pair:1 stack:色 person:鱼 / card:停 star:+色 star:色 / stack:0 card:停 star:0',
scout:'person:团 run:345 run:77 / pair:9·10 stack:11 flip:6 / run:456 card:4 run:345 / run:88 run:345 pair:2 / stack:0 coin:招 star:净 / card:6 flip:9 board:空',
moth:'person:守 bug:蛾 card:1 / stack:8 person:守 card:3 / card:3 pair:2·4 stack:+1 / person:抓 stack:+2 person:守 / bug:蛛 bug:蚊 bug:螂 / card:−1 card:−5 bug:−10 / stack:手 card:1 stack:收',
fort:'house:院 person:友 house:堡 / pair:友 stack:8 run:公园牌 / house:院 card:玩 person:+1 / card:公 card:同 card:私 / run:公园牌 house:他 house:我 / house:5 star:25 stack:0 / person:主 people:跟 person:+1',
camel:'camel:5 camel:逆 card:票 / camel:→ camel:← dice:6 / card:票 flag:+1 die:3 / camel:蓝 camels:红蓝 camels:红蓝 / die:2 camel:← dice:5 / coin:5 coin:1 coin:−1 / card:早 stack:后 flip:首',
tulip:'flower:市 person:客 flower:黑 / flower:新 flower:现 flower:售 / card:事 flower:卖 coins:买 / coins:2 coin:1 flower:拍 / coin:6 coin:11 coins:2 / coins:121 flower:债 coin:0 / flower:红 coins:9 coin:19',
vegas:'die:1 die:6 coins:2 / dice:6 pair:钞 dice:8 / dice:7 die:4 dice:3 / dice:2 dice:3 die:1 / coin:高 coin:低 coin:1万 / dice:6 run:123 board:奖',
manila:'stack:4 boats:3 pair:股 / coin:30 people:3 ladder:0 / coins:拍 card:股 run:234 / person:位 dice:3 boats:3 / boat:13 person:盗 boat:13 / boat:港 boat:修 coin:保 / ladder:+1 ladder:30 coins:净 / boat:货 house:港 house:修',
evolution:'sea:1,2,2,1 leaf:草 tooth:肉 / ladder:1 people:1 coin:食 / stack:4 card:? card:变 / card:性 ladder:+1 leaf:新 / leaf:1 tooth:大 tooth:−1 / coins:2 people:2 star:2 / flip:性 flip:食 star:先',
burgundy:'house:堡 board:仓 hex:地 / dice:6 run:123 hex:堡 / hex:补 dice:2 die:1 / die:4 hex:4 die:2 / person:±1 coins:卖 people:2 / hex:堡 boat:船 hex:牧 / hex:3 star:6 star:16 / ladder:5 coins:余 card:知 / board:仓 hex:空 die:3',
azul:'house:宫 tiles:蓝蓝红黄 wall:墙 / tiles:蓝蓝红黄 coin:1 wall:墙 / tiles:蓝蓝红黄 tiles:蓝蓝 tiles:红黄 / tiles:蓝蓝 tiles:蓝蓝蓝 tiles:蓝 / wall:1 wall:3 wall:5 / ladder:− wall:5 star:10 / tiles:红红 coin:1 tiles:蓝黄黑红',
summer:'board:8 person:游 stack:25 / board:日 card:? stack:周 / flip:日 board:约 people:举 / run:五六日 star:分 heart:2 / card:三 die:4 star:周 / stack:25 star:9 heart:10 / card:周 board:日 stack:传',
wingspan:'leaf:林 egg:草 card:湿 / stack:5 pair:选 cubes:8 / bird:栖 coin:食 egg:1 / leaf:食 egg:2 card:鸟 / board:空 bird:← bird:← / cubes:8 cubes:7 cubes:6 / bird:分 star:奖 egg:1 / dice:2 die:2 dice:5',
finspan:'fish:鱼 egg:卵 person:潜 / board:3 egg:2 stack:5 / person:1 card:鱼 ladder:↓ / card:弃 egg:付 fish:大 / egg:1 fish:1 school:3 / ladder:3 fish:分 school:6 / card:出 ladder:↓ star:终',
lisboa:'board:市 fish:摊 house:店 / run:123 house:餐 person:客 / house:摊 people:客 coin:1 / market:3 market:2 coin:3 / people:2 fish:摊 coins:4 / board:4 person:4 coin:−1 / fish:鱼 house:披萨 house:酒',
tsukiji:'stack:货 card:估 ladder:价 / stack:3 card:票 coin:48 / stack:5 card:? ladder:+ / card:9 card:9 coin:高 / coins:付 stack:3 person:先 / ladder:5 fish:金 coins:余 / card:× card:+6 card:×2',
boat:'person:我 heart:爱 skull:恨 / stack:物 boat:6 stack:航 / stack:分 people:序 flip:航 / pair:划 person:换 card:用 / people:站 ladder:比 heart:−1 / bird:4 boat:落 coin:水 / person:活 heart:爱 coins:财 / stack:0 person:昏 boat:序',
john:'people:家 house:司 house:宅 / house:英 card:职 board:印 / people:家 ship:营 coins:账 / die:4 person:退 house:宅 / person:派 stack:股 person:聘 / coin:5 coins:拨 boats:3 / coin:2 dice:25 die:2 / boat:港 die:2 board:单 / person:批 flag:军 house:治 / coins:奖 coin:− coin:股 / die:3 card:象 card:法 / ladder:终 flip:责 star:分 / person:董 coin:账 card:职',
house:'people:4 card:兆 skull:? / house:3 ladder:4 stack:3 / person:走 room:门 flip:牌 / dice:4 run:211 die:4 / card:4 dice:6 star:3 / pair:书 board:摆 dice:2 / people:英 skull:叛 card:终 / house:楼 room:地 stack:书',
castle:'house:城 road:路 leaf:田 / room:起 person:0 people:7 / room:抽 person:1 star:算 / road:路 house:城 board:9 / person:甲 room:连 people:2 / house:1 road:1 leaf:3 / road:弯 road:叉 road:断',
harmony:'leaf:树 sea:1,1,1,1 card:栖 / cubes:3 stack:5 hex:A / cubes:3 card:1 coin:兽 / tower:棕棕绿 tower:灰灰灰 tower:灰红 / hex:邻 hex:家 coin:兽 / tiles:黄黄 tiles:蓝蓝蓝蓝 star:分 / hex:底 tower:棕绿 coin:兽',
kelp:'oct:章 fish:鲨 leaf:藻 / board:9 dice:2 board:4 / pair:2 dice:2 fish:→ / card:2 pair:亮 board:换 / card:食 board:邻 oct:吃 / die:6 die:4 fish:→ / board:4 die:4 die:5 / pair:同 pair:异 ladder:7 / dice:存 card:买 die:6',
chest:'coin:令 hex:战 flag:点 / stack:4 coins:9 flag:2 / coins:3 coin:1 coins:袋 / coin:兵 coins:2 coin:兵 / coin:募 flag:先 coin:令 / hex:移 coin:令 flag:6 / hex:邻 coins:−1 hex:原',
regrets:'card:一 boat:海 card:? / fish:深 house:港 dice:4 / card:日 dice:4 boat:港 / flip:鱼 ladder:↓ dice:43 / coin:卖 die:买 fish:×2 / card:? ladder:6 fish:空 / stack:值 fish:弃 star:分 / dice:难 coin:价 card:时',
kingdoms:'person:主 people:4 person:内 / people:3 people:5 stack:4 / card:判 stack:+2 card:弃 / person:1 card:杀 card:闪 / card:拆 card:乐 card:武 / heart:0 card:桃 flip:亡 / flag:忠 flag:反 flag:内 / stack:身 stack:将 stack:牌',
kittens:'card:出 stack:摸 skull:猫 / card:拆 stack:7 stack:3 / stack:出 run:??? card:摸 / card:跳 stack:洗 card:×2 / skull:猫 card:拆 stack:? / people:4 skull:3 person:赢 / card:索 pair:猫 card:否',
uno:'card:红7 card:蓝7 card:蓝2 / stack:7 flip:1 people:↻ / card:1 stack:+1 card:新 / card:跳 card:转 card:+2 / card:+4 stack:4 stack:6 / card:1 pair:+2 star:500 / card:顶 stack:洗 card:接',
mind:'people:4 card:1–100 run:123 / heart:4 star:1 ladder:8 / people:按 people:抬 card:1 / card:27 pair:18·24 heart:−1 / person:举 people:同 card:弃 / stack:0 star:+1 ladder:+ / people:2 people:3 people:4',
poker:'card:? bug:蟑 card:真 / bug:8 stack:8 stack:16 / card:? bug:报 flip:开 / person:甲 card:? person:丙 / card:假 flip:蛙 stack:+1 / bug:鼠 bug:蛙 card:判',
coup:'pair:暗 coins:3 card:? / stack:15 pair:暗 coins:2 / coin:1 coins:2 coin:7 / person:公 tooth:刺 pair:换 / card:? flip:公 card:新 / card:1 pair:明 person:赢 / coin:3 flip:−1 card:−1',
wolf:'people:村 tooth:狼 person:主 / people:2 person:预 people:5 / mask:闭 card:查 tooth:狼 / flip:亡 people:议 flag:票 / flag:村 flag:狼 mask:夜 / people:静 card:? person:离',
dice:'tooth:战 dice:5 star:技 / heart:50 coin:2 stack:4 / coin:+1 card:主 dice:5 / dice:5 dice:3 card:技 / tooth:攻 tooth:破 star:终 / tooth:8 card:3 heart:−5 / card:技 coins:限 coin:差',
road:'people:5 house:油 skull:尸 / people:5 coins:4 road:4 / coin:0 ladder:↑ coin:付 / coins:收 card:事 skull:战 / coin:1 dice:2 coin:2 / dice:5 skull:伤 heart:+1 / people:活 stack:分 card:3 / coin:0 flag:序 pair:路',
race:'people:4 road:4 coins:2 / person:→ person:← people:4 / flip:赛 flag:起 die:5 / road:格 person:我 people:他 / coin:1 coin:2 flip:换 / die:主 road:过 flag:停',
sky:'plane:0 person:右 house:塔 / road:7 ladder:6 plane:0 / people:议 dice:4 die:1 / die:2 die:4 plane:24 / plane:0 plane:0 plane:0 / plane:0 plane:0 plane:0 / ladder:3 ladder:4 ladder:刹 / house:场 plane:0 dice:2 / coin:咖 die:1 dice:4'
};
const gold='#efc57f', blue='#81c9da',red='#e98e73';
const palette={蓝:blue,红:red,黄:gold,绿:'#83c398',灰:'#98a0ac',黑:'#303947',棕:'#925e46'};
const at=(x,y,art)=>`<g transform="translate(${x} ${y})">${art}</g>`;
const txt=(x,y,t,n=28,c='white')=>`<text x="${x}" y="${y}" font-size="${n}" style="fill:${c}">${t}</text>`;
const circle=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const rect=(x,y,w,h,c,r=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const shape=(d,c)=>`<path fill="${c}" d="${d}"/>`;
const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const dark='#17232b';
const forms={
 person:'M-46 46Q-45 -8 0 -8T46 46ZM0 -15a23 23 0 1 1 .1 0',
 heart:'M0 52L-45 7C-83 -35 -27 -70 0 -34C28 -70 82 -35 45 7Z',
 star:'M0 -58L18 -23L58 -15L30 15L36 55L0 36L-36 55L-30 15L-58 -15L-18 -23Z',
 boat:'M-70 9H70L41 50H-43ZM-6 2V-65L-61 2ZM1 2V-52L50 2Z',
 house:'M-63 -6L0 -60L63 -6H49V49H-49V-6Z',
 leaf:'M-41 41Q-70 -42 47 -58Q61 62 -41 41',
 fish:'M-42 0Q4 -73 63 0Q4 73 -42 0L-71 33V-33Z',
 tooth:'M-48 -47H48L22 5L0 62L-24 5Z',
 hex:'M0 -60L52 -30V30L0 60L-52 30V-30Z',
 flag:'M-49 62V-54H54L36 -20L54 15H-40V62Z',
 mask:'M-49 -44Q0 -66 49 -44L41 23L0 57L-41 23Z',
 skull:'M-29 53V30A49 49 0 1 1 29 30V53Z',
 bird:'M-61 -9L-29 6Q-5 -24 17 -38Q37 -49 46 -25L68 -15L45 -10Q37 53 -32 33Z',
 flower:'M-54 -48L-21 -20L0 -55L22 -20L54 -48Q50 40 6 34V62H-6V34Q-52 36 -54 -48',
 camel:'M-70 -5Q-43 -71 -22 -14Q1 -70 24 -15L37 -65H60L73 -44L50 -42L38 20V48H24V19H-42V48H-57V12Z',
 plane:'M-8 -52Q0 -67 8 -52L11 -15L83 19V30L10 10L7 41L26 55V63L0 57L-26 63V55L-7 41L-10 10L-83 30V19L-11 -15Z'
};
function component(token,c){
 let [kind,v]=token.split(':');
 c=palette[v[0]]||c;
 const number=Number(v);
 if(kind==='plane')return rect(-82,-1,164,2,'#67767f')+`<g transform="rotate(${v})">${shape(forms.plane,c)}</g>`;
 if(kind==='camels')return at(0,27,shape(forms.camel,blue))+at(0,-37,shape(forms.camel,red));
 if(kind==='masks')return rep(Number(v[1])||1,i=>at((i-(Number(v[1])-1)/2)*47,0,shape(forms.mask,c)+txt(0,10,v[0],26,dark)));
 if(kind==='tiles'||kind==='tower')return [...v].map((t,i)=>at(kind==='tiles'?(i-(v.length-1)/2)*45:0,kind==='tower'?47-i*45:0,rect(-21,-21,42,42,palette[t])+shape('M0 -16L15 0L0 16L-15 0Z','#fff6'))).join('');
 if(kind==='wall'||kind==='market'||kind==='board')return rep(9,i=>rect(i%3*43-63,Math.floor(i/3)*43-63,39,39,([3,4,5,1,7].slice(0,number).includes(i)?c:'#354651'),4))+txt(0,9,v,23);
 if(kind==='sea')return v.split(',').map((t,i)=>at([0,53,0,-53][i],[-50,0,50,0][i],circle(0,0,22,c)+txt(0,8,t,24,dark))).join('');
 if(kind==='dice'||kind==='die'){
  const values=v.length===2?[...v]:kind==='dice'&&number>1?Array(number).fill(4):[v];
  return values.map((t,i)=>at((i%3-(Math.min(3,values.length)-1)/2)*57,(Math.floor(i/3)-(Math.ceil(values.length/3)-1)/2)*56,rect(-25,-25,50,50,c)+([[],[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]][+t]?.map(j=>circle(j%3*14-14,Math.floor(j/3)*14-14,4,dark)).join('')||txt(0,8,t,22,dark)))).join('');
 }
 if(kind==='run'||kind==='pair')return (kind==='run'?[...v]:v.includes('·')?v.split('·'):[v,v]).map((t,i,a)=>at((i-(a.length-1)/2)*61,0,rect(-28,-46,56,92,c)+txt(0,10,t,27,dark))).join('');
 if(kind==='stack'||kind==='card'||kind==='flip')return rep(kind==='stack'?3:1,i=>rect(-53+i*5,-70+i*5,98,135,c)+rect(-49+i*5,-66+i*5,90,127,dark))+txt(0,12,v,Math.min(36,80/v.length),c);
 if(kind==='coin'||kind==='coins')return (kind==='coins'?rep(3,i=>circle(i*9-20,10-i*5,48,'#9e7445')):'')+circle(0,0,49,c)+circle(0,0,44,dark)+circle(0,0,40,c)+txt(0,11,v,30,dark);
 if(kind==='ladder'||kind==='road')return rep(5,i=>rect(-83+i*34,-21,30,42,i===2?c:'#455661',4))+txt(0,9,v,22,dark);
 if(kind==='egg'||kind==='bug'||kind==='oct')return rep(6,i=>circle(48*Math.cos(i*Math.PI/3),36*Math.sin(i*Math.PI/3),kind==='egg'?0:10,c))+circle(0,0,42,c)+txt(0,10,v,28,dark);
 if(kind==='people'||kind==='school'||kind==='boats')return rep(3,i=>at(42*(i-1),i===1?16:-14,shape(forms[{people:'person',school:'fish',boats:'boat'}[kind]],i===1?c:'#607480')))+txt(0,42,v,23,dark);
 if(kind==='cubes')return rep(number,i=>rect((i%4)*38-72,Math.floor(i/4)*38-32,33,33,c,4));
 if(kind==='room')return rect(-62,-62,124,124,c)+rect(-52,-52,104,104,dark)+rect(-13,-65,26,22,dark)+txt(0,10,v);
 if(kind==='ship')kind='boat';
 return shape(forms[kind],c)+txt(0,kind==='boat'?38:kind==='person'?29:kind==='flag'?-9:8,v,kind==='tooth'?17:24,dark);
}
export function illustrate({key,tags,i,n},caption){
 const special=tableau({key,tags,i,n},caption);
 if(special)return special;
 const tokens=strips[key].split(' / ')[n].split(' ');
 const x=k=>122+248*k;
 const frames=tokens.map((t,k)=>{
  const current=i===k;
  const color=current?gold:k<i?blue:'#bac8ce';
  return at(x(k),169,`<g opacity="${current?1:k<i?.81:.48}">${current?circle(0,0,106,'url(#pool)'):''}
   <g class="${current?'appear':''}">${component(t,color)}</g>
   ${txt(0,128,tags[k],Math.min(31,210/tags[k].length),color)}
   ${txt(0,-110,'0'+(k+1),22,color)}</g>`);
 }).join('');
 const arrow=k=>`<path d="M${x(k)+91} 169h65" fill="none" pathLength="1" stroke="${k<i?gold:'#51606a'}" stroke-width="3" class="${k===i-1?'trace':''}" marker-end="url(#tip)"/>`;
 return `<svg viewBox="0 0 740 360" role="img" aria-label="${tags.join('，')}。当前：${caption}"><defs><radialGradient id="pool"><stop stop-color="#d89a48" stop-opacity=".28"/><stop offset="1" stop-color="#d89a48" stop-opacity="0"/></radialGradient><marker id="tip" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="${gold}"/></marker></defs>${frames}${arrow(0)}${arrow(1)}${rect(x(i)-22,320,44,4,gold,2)}</svg>`;
}

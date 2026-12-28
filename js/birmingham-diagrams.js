// Map coordinates are measured against a 610-unit board and the 488×420 mat.
const gold='#f1c785', light='#d8e4ef';
const text=(x,y,s,size=24,ink='',cls='')=>`<text class="${cls}" x="${x}" y="${y}" font-size="${size}" style="fill:${ink||'#fff5e4'}">${s}</text>`;
const box=(x,y,w,h,r=14,fill='#202a31',stroke='#8c8273')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
const circle=(x,y,r,fill,stroke=gold)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;
const arrow=(x,y,X,Y)=>`<path class="trace" pathLength="1" d="M${x} ${y}L${X} ${Y}" stroke="${gold}" stroke-width="4" marker-end="url(#tip)"/>`;
const defs=`<defs><marker id="tip" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path fill="${gold}" d="M0 0L6 3L0 6Z"/></marker>
<linearGradient id="paper" x2=".2" y2="1"><stop stop-color="#f5deb1"/><stop offset="1" stop-color="#bc9259"/></linearGradient>
<pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M0 32V0H32" stroke="#ffffff12" fill="none"/></pattern>
<clipPath id="frame"><rect x="22" y="14" width="676" height="462" rx="16"/></clipPath></defs>`;
function focus(id){
  // image viewport, highlighted target, inset callout
  const maps={
    town:[0,0,610,610,354,382,62,66,'伯明翰',162,298],
    city:[264,335,217,148,354,382,62,66,'四个厂址',160,124],
    link:[192,340,268,182,274,399,82,39,'预留线路',342,74],
    oxford:[288,383,301,205,421,482,114,55,'牛津商人区',484,115],
    market:[273,72,390,267,489,176,91,153,'煤  /  铁',216,189],
    mat:[0,0,488,420,39,179,176,204,'酒厂与棉纺厂',504,103],
    remove:[4,269,194,132,54,328,61,55,'移除这块',541,147],
    cost:[4,269,194,132,41,328,74,55,'£5 + 1 铁',541,147],
    pot:[143,75,280,191,247,101,67,62,'留意灯泡标记',519,372]
  };
  if(!Object.hasOwn(maps,id))return;
  const [x,y,w,h,u,v,a,b,title,l,t]=maps[id],mat=['mat','cost','pot','remove'].includes(id);
  const z=Math.min(676/w,462/h),dx=360-(x+w/2)*z,dy=245-(y+h/2)*z;
  const X=dx+u*z,Y=dy+v*z,W=a*z,H=b*z;
  const tx=X+W/2,ty=Y+H/2;
  const ratio=Math.min((W/2+9)/Math.abs(tx-l),(H/2+9)/Math.abs(ty-t));
  const name=mat?'player-board':'board';
  return `<g clip-path="url(#frame)"><image href="assets/birmingham/${name}.webp" x="${dx}" y="${dy}" width="${z*(mat?488:610)}" height="${z*(mat?420:610)}"/>
    <path fill="#05080b60" fill-rule="evenodd" d="M0 0H720V490H0Z M${X} ${Y}h${W}v${H}h-${W}Z"/>
    ${box(X,Y,W,H,9,'none',gold)}${arrow(l,t,tx+(l-tx)*ratio,ty+(t-ty)*ratio)}
    ${box(l-106,t-26,212,52,7,'#171b1e',gold)}${text(l,t+9,title,25,gold)}</g>`;
}
const group=(x,y,body)=>`<g transform="translate(${x} ${y})">${body}</g>`;
function resource(type,x,y){
  if(type==='酒')return group(x,y,`<path d="M-21 -33Q-35 0 -21 33H21Q35 0 21 -33Z" fill="#b47a42" stroke="#f0c594" stroke-width="2"/><path d="M-25 -17H25M-25 17H25" stroke="#37271d" stroke-width="7"/>`);
  if(type==='钱')return circle(x,y,33,'url(#paper)')+circle(x,y,27,'none','#8f6539')+text(x,y+12,'£',36,'#453420','num');
  const c=type==='铁'?['#ffc87c','#e28037','#924721']:['#69717c','#272b32','#101419'];
  return group(x,y,`<path d="M-30 -16L0 -32L30 -16L0 1Z" fill="${c[0]}"/><path d="M-30 -16L0 1V34L-30 17Z" fill="${c[1]}"/><path d="M30 -16L0 1V34L30 17Z" fill="${c[2]}" stroke="#adb6bb" stroke-width="1"/>`);
}
function tile(x,y,title,sign,sub='',dark=false){
  return group(x,y,box(-89,-108,178,216,14,dark?'#080d11':'#27333c',dark?gold:'#697783')+
    text(0,-65,title,23,dark?gold:light)+
    (['煤','铁','酒','钱'].includes(sign)?resource(sign,0,0):text(0,12,sign,sign.length>4?25:34,gold))+
    text(0,80,sub,21));
}
const move=(x,body)=>`<g class="travel" style="--start:${x}px">${body}</g>`;
function route(kind){
 const coal=kind==='nearest'||kind==='haul',beer=kind.endsWith('beer'),iron=kind==='iron';
 const type=coal?'煤':beer?'酒':'铁';
 const free=iron||kind==='ownbeer';
 const a=coal?'我的煤矿':iron?'甲的铁厂':kind==='ownbeer'?'自家酒厂':'对手酒厂';
 const b=coal?'你的工地':iron?'乙的铁厂':'卖货的厂';
 let rail=free?'':`<path d="M200 234H520" stroke="#8297ab" stroke-width="16"/><path class="trace" pathLength="1" d="M200 234H520" stroke="#ffdb91" stroke-width="4"/>`;
 return text(360,62,free?'不必连通':coal?'沿已铺路线取煤':'沿已铺路线取酒',27,gold)+rail+
 tile(120,234,a,type,coal?'有煤':'有库存')+tile(600,234,b,iron?'铁':'',iron?'有库存':'用掉 1 '+type)+
 (iron?text(360,245,'任选',30):move(-435,resource(type,600,234)))+
 text(360,423,kind==='nearest'?'距离 1 段 · 先取这里的煤':iron?'两家都能供铁':free?'自家酒可直接用':'可以借用别人的路',25);
}
function flip(id){
 const type=id==='empty'?'煤':id==='ironflip'?'铁':'酒';
 const label=type==='煤'?'煤矿':type==='铁'?'铁厂':'棉纺厂';
 return tile(150,226,label,type==='酒'?'待售':type,type==='酒'?'卖出成品':'最后 1 '+type)+arrow(266,226,436,226)+text(352,197,'翻面',24,gold)+
 `<g class="flip">${box(466,118,192,216,12,'#51436a',gold)}${box(466,118,192,92,10,'#0a1015',gold)}${text(562,176,label,28)}${text(513,302,'3',37)}${text(610,302,'↑2',34)}</g>`+
 arrow(422,390,503,316)+arrow(614,392,614,319)+text(390,429,'时代末得分',23)+text(618,429,'立即涨收入',23)+text(360,58,'读图示例 · 数值以实物为准',22,light);
}
function tableau(id){
 const rows={
 merchants:[['商人甲','棉布','备 1 桶酒'],['商人乙','陶器','备 1 桶酒'],['空白','—','不放酒']],
 stock:[['煤矿','煤','黑方块'],['铁厂','铁','橙方块'],['酒厂','酒','木桶']],
 brewing:[['运河时代','酒','新厂 1 桶'],['铁路时代','2 桶','新建时放'],['旧厂','不补','保留余酒']],
 change:[['运河','移走','逐段计分'],['一级产业','移走','计分后'],['二级以上','保留','翻面状态不变']],
 refresh:[['商人','酒','缺桶就补'],['酒厂','不补','只留余酒'],['空白','—','不放酒']],
 last:[['运河末轮','结收入','第 8 轮'],['铁路前段','结收入','第 1 至 7 轮'],['铁路末轮','跳过','第 8 轮']],
 start:[['胜利点','0','第 0 格'],['收入','£0','第 10 格'],['首轮顺序','随机','洗混头像']],
 income:[['标记前进','按格','看厂右下角'],['轮末领取','按级','看轨道金币'],['收入为负','付钱','交给银行']],
 actions:[['运河首轮','1 次','每人'],['运河其余','2 次','每回合'],['铁路全程','2 次','每回合']],
 menu:[['扩张','建造','修路'],['经营','研发','销售'],['周转','贷款','侦察']],
 location:[['地点牌','伯明翰','指定城市'],['城内空位','看图标','选合法产业'],['网络限制','不限','仍需付成本']],
 industry:[['产业牌','酒厂','指定产业'],['自己网络','选地点','找酒厂空位'],['尚未落子','任选','合法地点']],
 wild:[['通配地点','任一城','不含农场'],['通配产业','任一类','仍看网络'],['使用后','归还','放回公共堆']],
 first:[['弃牌','任意 1 张','不看牌面'],['修运河','− £3','剩 £14'],['回合末','补 1 张','手里 8 张']],
 setup:[['普通牌','洗牌','两类通配分开'],['手牌','8 张','仅自己看'],['弃牌堆底','1 张','背面朝上']],
 deal:[['弃牌堆','合并','包括底牌'],['牌库','洗匀','面朝下'],['新手牌','8 张','不扣底牌']],
 refill:[['回合开始','8 张','普通回合'],['两次行动','− 2 张','剩 6 张'],['回合结束','+ 2 张','补至 8 张']],
 scout:[['手牌','− 3 张','无通配时'],['通配地点','+ 1 张','立即拿取'],['通配产业','+ 1 张','立即拿取']],
 double:[['第一段','煤','先用 1 煤'],['第二段','煤','再用 1 煤'],['第二段','酒','另用 1 酒']],
 research:[['玩家板','移 1 块','付 1 铁'],['还要研发？','再移 1 块','再付 1 铁'],['共计','2 铁','1 次行动']],
 merchantbeer:[['待售工厂','酒','按右上角付'],['所选商人','酒','取这里的酒'],['当地奖励','领取','仅限用酒时']],
 sale:[['自己的厂','棉布','未翻面'],['连通','沿路线','不限颜色'],['商人','收棉布','图标匹配']],
 loan:[['银行','+ £30','立即拿钱'],['收入等级','− 3 级','示例 5 → 2'],['收入标记','第 2 级','停在最高格']],
 sum:[['运河时代','42','胜利点'],['铁路时代','61','胜利点'],['合计','103','胜利点']],
 tie:[['第一顺位','胜利点','比总分'],['第二顺位','收入','比等级'],['第三顺位','现金','比余额']],
 draw:[['甲','103 分','收入 7 · £12'],['乙','103 分','收入 7 · £12'],['结果','并列','共享胜利']]
 };
 if(!Object.hasOwn(rows,id))throw Error(id);
 return rows[id].map((r,i)=>tile(132+i*228,236,...r,i===2&&['sum','loan','draw','first','setup','deal','refill'].includes(id))).join('')+
 (['stock','merchants','menu','actions','last','refresh','change','start','income','wild','brewing'].includes(id)?'':arrow(225,236,266,236)+arrow(453,236,494,236))+
 (id==='double'?text(360,424,'一次行动合计 £15 ＋ 2 煤 ＋ 1 酒',26,gold):'');
}

function hand(x,y,count){
 return group(x,y,Array.from({length:count},(_,i)=>group((i-(count-1)/2)*26,0,
   box(-45,-71,90,142,7,'#243743',gold)+box(-37,-63,74,126,4,'none','#b3996c')+
   text(0,10,'B',35,gold,'num'))).join(''));
}
function graphic(id){
 if(id==='refill'||id==='first'||id==='setup'||id==='scout'||id==='deal'){
   const scout=id==='scout',setup=id==='setup',deal=id==='deal';
   const left=scout?3:setup||deal?8:id==='first'?7:6;
   const right=scout?2:setup?1:8;
   return text(360,65,scout?'侦察':setup?'运河开局':deal?'铁路开局':'回合结束 · 补牌',30,gold)+
   hand(172,225,left)+text(360,237,setup?'＋':'→',45,gold)+
   move(-80,hand(542,225,right))+
   text(172,365,scout?'弃三张':deal?'洗匀弃牌堆':left+' 张手牌',26)+
   text(542,365,scout?'两种通配各一':setup?'扣一张作底牌':deal?'发八张，不扣牌':'补到八张',26);
 }
 if(id==='merchantbeer'){
  return text(360,60,'用掉这桶酒，才拿当地奖励',29,gold)+
   tile(130,230,'你的厂','待售','需要 1 酒')+tile(590,230,'商人','收货','旁边有酒')+
   arrow(488,230,228,230)+move(213,resource('酒',290,230))+text(360,403,'例如牛津 · 收入标记前进两格',25,gold);
 }
 if(id==='sale'){
   return text(360,60,'棉布要送给谁？',29,gold)+tile(132,239,'棉纺厂','棉布','尚未翻面')+
    arrow(230,222,449,142)+box(467,88,222,100,10,'#3e382c',gold)+text(578,146,'收棉布  ✓',26,gold)+
    box(467,291,222,100)+text(578,349,'只收陶器  ×',25)+
    text(345,279,'路线连通',24,light);
 }
 if(id==='nearest'){
   return text(360,61,'哪座矿更近？',30,gold)+
   box(114,133,492,14,5,'#677989')+box(114,340,492,14,5,'#677989')+
   [140,347].map((y,i)=>circle(114,y,54,'#1b2834')+resource('煤',114,y)+
    circle(606,y,54,'#1b2834')+text(606,y+8,'工地',24)+
    (i?circle(360,y,43,'#263845')+text(360,y+8,'城',24):arrow(170,y,540,y)+move(-357,resource('煤',493,y)))+
    text(360,y+84,i?'两段路 · 等近矿用完':'一段路 · 先取',25,i?light:gold)).join('');
 }
 if(id==='research'){
   return text(360,65,'同类板块 · 从低到高依次移除',29,gold)+
   [1,2,3].map((n,i)=>group(145+215*i,228,
     box(-86,-86,172,172,9,i===2?'#574434':'#1e2a36',i===2?gold:'#697783')+
     text(0,-30,'产业',23)+text(0,33,['①','②','③'][i],42,gold,'num')+
     (i<2?'<path class="trace" pathLength="1" d="M-74 72L74 -72" stroke="#eea381" stroke-width="5"/>':'')+
     text(0,147,i===2?'下次可建':'移除 · 1 铁',23))).join('');
 }
 if(id==='brewing'||id==='double'){
   const rail=id==='double';
   return text(360,66,rail?'£15 · 一次修两段':'建成当下放多少酒？',30,gold)+
    [190,530].map((x,i)=>box(x-138,123,276,239,12,'#202a31')+
    text(x,174,rail?(i?'第二段':'第一段'):(i?'铁路时代':'运河时代'),25)+
    resource(rail?'煤':'酒',x-(i?43:0),260)+(i?resource('酒',x+43,260):'')).join('')+
    text(360,429,rail?'先付第一段的煤，再铺第二段':'每座新酒厂 · 一桶或两桶',24,gold);
 }

 const map=focus(id);
 if(map)return map;
 if(['empty','ironflip','flip','vp'].includes(id))return flip(id);
 if(['nearest','haul','ownbeer','otherbeer','iron'].includes(id))return route(id);
 if(id==='canal'||id==='rail'){
   const r=id==='rail';
   return text(360,65,r?'铁路 · 1830 — 1870':'运河 · 1770 — 1830',28,gold)+
    `<path d="M116 246Q360 120 604 246" stroke="${r?'#77654f':'#477689'}" stroke-width="32" fill="none"/>
    <path d="M116 246Q360 120 604 246" stroke="${r?'#c9af89':'#b2d7e0'}" stroke-width="19" stroke-dasharray="${r?'4 8':'27 9'}" fill="none"/>
    <path class="trace" pathLength="1" d="M116 246Q360 120 604 246" stroke="#efca8c" stroke-width="4" fill="none"/>`+
    [116,604].map((x,i)=>circle(x,246,54,'#17222c')+text(x,254,i?'乙城':'甲城')).join('')+
    text(360,349,r?'£5 ＋ 1 煤':'£3',38,gold)+Array.from({length:8},(_,i)=>circle(150+i*60,423,21,'#1d2730','#7e776c')+text(150+i*60,431,i+1,23)).join('');
 }
 if(id==='coalshop'||id==='ironshop'){
  const c=id==='coalshop';
  return text(360,62,c?'煤市场 · 须连通商人地点':'铁市场 · 不限位置',28,gold)+
   [2,3,4,5].map((p,i)=>group(126+i*156,217,box(-68,-85,136,164,12,'#202a31',i?'#657079':gold)+resource(c?'煤':'铁',0,-24)+text(0,55,'£'+p,28))).join('')+
   arrow(126,368,126,311)+text(126,410,'先买这里',24,gold)+text(468,410,c?'售罄后 £8 / 块':'售罄后 £6 / 块',25);
 }
 if(id==='order')return ['甲','乙','丙','丁'].map((n,i)=>{
  const j=[3,0,1,2][i],x=114+i*164,X=114+j*164;
  return circle(x,80,36,'#293944')+text(x,89,n)+text(x,155,['£8','£3','£3','£6'][i],26)+arrow(x,174,X,315)+circle(X,371,38,'#202831')+text(X,380,n);
 }).join('')+text(360,459,'乙、丙同花 £3，乙仍排在丙前面。',24,gold);
 if(id==='points'||id==='again'){
  const n=id==='again'?3:2;
  return text(360,68,n===2?'第一段路':'第二段路，左端不变',29,gold)+box(150,209,420,36,7,'#7d5933')+
   [150,570].map((x,i)=>circle(x,227,89,'#172129')+text(x,217,i?(n===2?'乙城':'丙城'):'甲城',24,light)+
   (i&&n===2?[0]:[-30,30]).map(dx=>group(x+dx,252,box(-24,-8,29,16,8,'none',gold)+box(-4,-8,29,16,8,'none',gold))).join('')).join('')+
   text(360,393,n===2?'2 ＋ 1 ＝ 3 分':'2 ＋ 2 ＝ 4 分',37,gold);
 }
 return tableau(id);
}
export function diagram(id,label){
 return `<svg viewBox="0 0 720 490" role="img" aria-label="${label}">${defs}<rect x="22" y="14" width="676" height="462" fill="url(#grid)"/><g class="appear">${graphic(id)}</g></svg>`;
}

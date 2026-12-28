import {teach} from './teach.js';
const island=location.pathname.endsWith('/arnak.html');
const {scenes:original,details}=island?await import('./arnak-content.js'):await import('./modern-art-content.js');
const assets=island?
'board archaeologists research / board moon-staff assistant / coin tablet compass / player-board funding exploration / assistant idols site / archaeologists funding player-board / funding coin funding / exploration archaeologists site / exploration funding coin / compass idols guardian / guardian arrowhead guardian / idols player-board jewel / coin item moon-staff / compass artifact tablet / research player-board research / assistant assistant assistant / research research research / research player-board archaeologists / guardian funding assistant / moon-staff artifact exploration / research idols fear / archaeologists compass board':
'board open money / hammer board money / open values money / open money hammer / open screen board / hammer money open / hammer money screen / open money open / once money once / hidden money hidden / fixed money fixed / double open double / open hammer board / board values board / values money open / open hammer board / values money board / board screen money';
const titles=(island?'谁先找到神庙？|岛上先看哪三处？|罗盘和钱币怎么分？|四队各带什么？|助手和神像摆在哪？|一回合派两个人吗？|这张牌拿钱还是赶路？|去遗址挖一次|缺一只靴子怎么办？|第一次翻开新遗址|现在要不要打守护者？|用掉神像会少几分？|买到的装备何时能用？|神器买到就能用吗？|笔记本能超过放大镜吗？|助手横过来是什么意思？|谁先到神庙？|我停了，别人还能动吗？|队员回来时检查什么？|月杖移一格|回营地算总分|出发前最后看一眼':'这幅画你敢出多少？|四轮后谁最有钱？|先认牌角和价签|每人九幅画|手里的画能卖给银行吗？|十八块钱给谁？|自己的画也能买|公开拍卖|一次出价|暗拍|一口价|两幅一起卖|第五幅不落槌|谁的画最值钱？|两幅画卖六十|下一轮补几张？|去年值钱，今年呢？|最后打开屏风').split('|');
const cues='四位馆长 选一幅画 竞买|拍卖 结算 公开资金|画作 价值标记 现金|9张 100 先手|待售 购入 轮末清空|甲卖 你付18 作品归你|自己卖 钱给银行 公开摆放|自由喊 8→12→18 成交|从左开始 每人一次 卖家最后|暗中选 同时开 最高得|卖家定价 依次问 无人买|同艺术家 看第二张 整组成交|第5幅 立即停 统计|数作品 30·20·10 左优先|单价30 两幅60 弃画|4·4·0 左手开 重新排|进前三 30+10 落榜归零|第四轮 翻屏风 比现金'.split('|');
const deck=assets.split(' / ');
const order=island?original.map((_,i)=>i):[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,16,17,15];
const scenes=order.map((idx,n)=>{
 const s=original[idx],lines=s.beats.slice();
 const act=(island?[1,5,7,20,21]:[2,5,7,13,17]).filter(b=>n>=b).length;
 if(idx===0)lines.splice(0,3,...(island?['咱们四支队伍刚上岸，每队只有两个人。','月杖每轮挪一次。五轮后，谁也不能再派人出发。','带回神像、制服守护者，或抢先爬上研究轨，都能给你分数。']:['今晚你管一家美术馆，隔壁三家都盯上了同一位画家。','你可以把画拿出来卖，也可以买回自己刚拿出来的画。','先别急着出高价。到散场时，有两位画家的作品一分钱也卖不掉。']));
 if(!island&&idx===17)lines[2]='屏风前最后一幅也卖给银行。手里没推出的画不折现。';
 if(!island&&idx===11)lines[2]='你没补第二张，就从左手起问一圈。有人接牌，由他主持并收整笔钱。';
 if(island&&idx===21)lines.splice(0,3,'先指一下自己的两名队员。走出去一名，营地就少一名。','看看手里哪些牌能付旅费，哪些要留作效果。','市场左边神器，右边物品。先手摸足五张，开始第一轮。');
 const tags=island?s.visual.states:cues[idx].split(' ');
 return [s.id,act,titles[idx],island?'鸟神庙 · 四人':'CMON · 四人',lines.map((l,i)=>[l,{idx,i,tags},tags[i]]),idx===0?'':s.takeaway,s.detail];
});
function diagram({idx,i,tags}){
 const folder=island?'arnak':'modern-art';
 const images=deck[idx].split(' ');
 const label=tags[i];
 const picture=(name,x,y,w,h)=>`<image href="assets/${folder}/${name}.webp" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"/>`;
 const bids=original[idx].visual.bids;
 let large=picture(images[i],100,5,520,260);
 if(!island&&images[i]==='hammer')large='<g transform="translate(360 120) rotate(-32)" fill="#e8bd7c"><rect x="-15" y="-12" width="212" height="24" rx="10"/><rect x="-64" y="-82" width="95" height="164" rx="10"/><rect x="-78" y="-92" width="123" height="20" rx="6"/><rect x="-78" y="72" width="123" height="20" rx="6"/></g>';
 if(island&&idx===3&&i===2)large=['甲 · 2 钱','乙 · 1 钱 1 罗盘','丙 · 2 钱 1 罗盘','你 · 1 钱 2 罗盘'].map((label,j)=>`<g transform="translate(${j%2*348+24},${Math.floor(j/2)*125+19})"><rect width="324" height="108" rx="14" fill="#283844"/>${picture('coin',16,26,52,52)}<text x="187" y="63" font-size="25">${label}</text></g>`).join('');
 if(!island&&idx===9)large=['你','甲','乙','丙'].map((label,j)=>`<g transform="translate(${j*168+37},24)">${picture('screen',0,0,142,106)}<text x="71" y="143" font-size="25">${label}</text><text x="71" y="201" font-size="36" style="fill:${j===0&&i===2?'#efca8c':'white'}">${i?[18,6,8,12][j]:'?'}</text></g>`).join('');
 const strip=images.map((name,j)=>`<g opacity="${j===i?1:.46}"><rect x="${38+j*229}" y="307" width="190" height="88" rx="12" fill="#19232c" stroke="${i===j?'#edc888':'#53616c'}"/>${picture(name,46+229*j,313,60,76)}<text font-size="23" x="${166+229*j}" y="359">${island?'0'+(j+1):tags[j]}</text></g>`).join('');
 const price=idx!==9&&bids&&i===2?original[idx].visual.price:null;
 return `<svg viewBox="0 0 720 406" role="img" aria-label="${label}"><g class="appear">${large}</g>${strip}<path class="trace" pathLength="1" d="M360 271L${133+229*i} 300" stroke="#efca8c" stroke-width="3"/>${price?'<text x="607" y="137" font-size="40">'+price+'</text>':''}</svg>`;
}
teach({scenes,details,chapters:['故事入场','认认桌面','一局怎么走',island?'探险行动':'拍卖细节','如何获胜','开桌备忘']},diagram);

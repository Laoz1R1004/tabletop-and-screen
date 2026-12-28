export const anchors = {
  机制设计:['核心规则经常让对局卡住，或存在无解局面。','能跑完一局，但多余的例外或失衡套路经常干扰决策。','机制运转顺畅，各部分基本配合。','有一处让我喜欢的联动，比如同一张牌能解决两种需求。','规则间有巧妙联动，一次行动往往有多种用途。','几套规则能彼此带动，换一种玩法也很少遇到别扭的例外。','几条关键规则就能撑起丰富变化，几乎没有多余环节。'],
  策略深度:['几乎没有值得权衡的选择。','有不同选择，但很快就能找出固定打法。','需要规划和取舍，主要路线比较明确。','常要在眼前收益和后续布局间取舍，但主要打法相对固定。','有多条可行路线，能根据对手的选择及时调整计划。','对手换条路线，我就得重新安排几轮行动，熟悉的开局也能走出不同结果。','多条路线相互制约，反复研究仍能找到新打法。'],
  博弈交互:['几乎不用关注对方，或受到阻碍后无从应对。','偶尔需要看对手，但很少值得改变行动。','关键时刻需要考虑对手，能做基本反制。','看懂对手的意图后，值得调整一次出手顺序或换个目标。','经常要预判对方，在进攻和防守间取舍。','我能故意留出机会诱导对手，对方识破后也有办法反过来利用。','每轮都能相互试探、诱导与反制，主动和被动都有机会。'],
  主题代入:['行动和背景经常互相矛盾。','只有插画和设定提醒我扮演的是谁。','主要行动符合角色，偶尔需要跳出故事算规则。','几次关键决定会让我自然地站在角色立场上想问题。','角色动机清楚，大部分决策都能用故事解释。','局势吃紧时，我仍会按角色的处境做决定，只有少数环节让我出戏。','从开局到结局都能以角色思考，行动后果自然连成故事。'],
  戏剧交互:['即使出现关键事件，其他人也很少有反应。','有零星意外，但很快被遗忘。','每局通常有一两个大家共同关注的时刻。','至少有一次玩家的选择让全桌跟着紧张或大笑。','多次转折牵动全桌，散场后还会复盘。','大家的决定接连改变局势，散场后还能讲清谁的哪一步带来了转折。','玩家的决定接连制造高潮，许多场面过很久仍值得复述。'],
  趣味性:['核心操作很快变得乏味，多数时间在等结束。','偶尔有趣，但两次亮点之间等待太久。','上手后能感到乐趣，后段偶有重复。','有个环节每次轮到我都很期待，其他时候偶尔会走神。','很快进入状态，大部分回合都有让人期待的反馈。','几乎每轮都有乐趣，连等别人行动时也想看结果。','从第一轮到最后一轮，简单动作都能持续带来乐趣。'],
  上手友好度:['讲完仍难以独立行动，初期失误常让整局失去意义。','前几轮频繁查规则，需要老玩家反复协助。','示范一轮后基本能独立玩，偶尔要提醒。','示范一轮后，新手能独立比较几种选择，遇到特殊情况才需要提醒。','简短教学后就能做有意义的选择，犯错也能补救。','只讲核心玩法，新手第一轮就能做出自己的打算，少数例外边玩边讲即可。','只需几句说明就能开玩，新手第一局就能享受完整乐趣。'],
  思维丰富性:['局面单一，几乎不用推演。','大多数局面套用同一种解法就够了。','需要推演几步，局面变化带来不同解法。','同一局面常有两种值得推演的解法，需要比较后果。','需要灵活切换思路，常能发现出人意料的解法。','换一个位置就可能推翻原来的解法，复盘时常能找出当时没想到的妙手。','简洁规则产生大量独特局面，深入研究仍会推翻原有判断。'],
  互动强度:['大多数人长时间旁观，很难加入交流。','话题集中在少数人身上，需要有人主动带动。','多数人都有参与机会，互动集中在特定环节。','多数人会主动加入讨论，但个别玩家仍需要别人带一把。','规则自然推动频繁交流，安静的玩家也能参与。','不同玩家轮流带动全桌，平时话少的人也经常能改变大家的决定。','全桌持续相互回应，每个人的表达都能影响游戏走向。'],
  美术表现:['视觉混乱，辨认关键信息经常出错。','局部有亮点，但风格割裂或信息难读。','整体协调，图文基本清晰。','有一两处配件或插画特别讨喜，大部分信息一眼能读懂。','风格鲜明，版面与配件协调，关键信息容易辨认。','整桌有辨识度，细看图标、排版和配件也很讲究，只有少数细节影响阅读。','审美和功能兼顾，展开就能认出它，细节经得起反复欣赏。'],
  重开性:['条件合适也会主动避开。','别人提议才勉强愿意，很容易找到替代品。','有人提议就愿意玩，偶尔会想起它。','有人问玩什么时，我会把它列入候选，但很少专门为它组局。','会主动约局，熟悉规则后仍期待下一次。','玩过多次仍会优先约它，上一局刚结束就有想试的新打法。','长期反复游玩仍是同类首选，几乎每次结束都想再开。']
};
const schema=(second,third)=>['机制设计',second,third,'美术表现','重开性'];
export const templates={
  德式:schema('策略深度','博弈交互'),美式:schema('主题代入','戏剧交互'),
  毛线:schema('趣味性','上手友好度'),抽象:schema('思维丰富性','博弈交互'),
  棋牌:schema('策略深度','上手友好度'),社交:schema('互动强度','戏剧交互')
};
const weights=[30,30,20,10,10], levels=[2,4,6,7,8,9,10], labels=['欠佳','一般','合格','良好','出色','卓越','标杆'];
export function total(values){
  if(!Array.isArray(values)||values.length!==5||!weights.every((_,i)=>levels.includes(values[i])))return null;
  return values.reduce((sum,v,i)=>sum+weights[i]*v,0)/100;
}
function valid(g){
  return g.itemType!=='collection' && Object.hasOwn(templates,g.scorecard?.school) &&
    g.rating!=null && total(g.scorecard.values)===Number(g.rating);
}
export function scoreView(g){
  if(!valid(g))return '';
  const {school,values}=g.scorecard;
  const point=(i,r)=>[209+Math.sin(i*2*Math.PI/5)*r,178-Math.cos(i*2*Math.PI/5)*r].map(n=>n.toFixed(2));
  const polygon=(radii,cls)=>'<polygon class="'+cls+'" points="'+radii.map((r,i)=>point(i,r)).join(' ')+'"/>';
  const coords=[[209,18],[366,125],[305,302],[113,302],[52,125]];
  const names=templates[school];
  return `<section class="score-panel score-view"><header>个人评分 ${school===g.designSchool?'':'· '+school+'原评'}<strong>${Number(g.rating).toFixed(2)}</strong></header>
    <svg viewBox="0 0 418 342" role="img" aria-label="${names.map((name,i)=>name+values[i]+'分').join('，')}">
    ${[2,4,6,8,10].map(level=>polygon(Array(5).fill(level*11),'ring')).join('')}
    ${values.map((_,i)=>`<path d="M209 178 L${point(i,110)}"/>`).join('')}
    ${polygon(values.map(v=>v*11),'shape')}
    ${names.map((name,i)=>{const [x,y]=point(i,values[i]*11),[a,b]=coords[i];return `<circle cx="${x}" cy="${y}" r="4"/><text x="${a}" y="${b}">${name}<tspan x="${a}" dy="23">${values[i]}</tspan></text>`}).join('')}
    </svg></section>`;
}
function current(g){
  if(g.pendingScore?.school===g.designSchool)return g.pendingScore.values;
  return valid(g)&&g.scorecard.school===g.designSchool?g.scorecard.values:Array(5).fill(null);
}
export function scoreEditor(g){
  const school=g.designSchool;
  if(!Object.hasOwn(templates,school))return '<small class="editor-field--full">选择六种标准流派之一即可进行五维评分。已有总分会保留。</small>';
  const values=current(g);
  return `<section class="editor-field--full score-panel score-edit" aria-label="五维评分">
    <header>${school}桌游<button type="button" data-act="clear-score">${g.pendingScore?"撤销本次":"清空评分"}</button><strong aria-live="polite"></strong></header>
    <div class="score-table">
      <div class="score-legend"><span></span>${labels.map(l=>'<span>'+l+'</span>').join('')}</div>
      ${templates[school].map((name,i)=>`<div class="score-line" role="group" aria-label="${name}">
      <span>${name}<small>${weights[i]}%</small></span>
      ${levels.map((v,j)=>`<button type="button" data-act="rate" data-level="${labels[j]}" data-axis="${i}" data-value="${v}" aria-label="${name} ${v}分 ${labels[j]}" aria-pressed="${values[i]===v}" aria-describedby="scoreHint">${v}</button>`).join('')}</div>`).join('')}
    </div><p id="scoreHint">${summary(g)}</p></section>`;
}
function summary(g){
  const old=g.rating!=null && (!valid(g)||g.scorecard.school!==g.designSchool);
  return old?'原评分 '+Number(g.rating).toFixed(2)+' · 评完五项并保存后替换。':'6 分合格，7 分开始喜欢，9 分在同类中突出。选满五项后自动加权，也可留空。';
}
export function updatePanel(g,button){
  const panel=document.querySelector('.score-edit');
  if(!panel)return;
  const values=current(g), score=total(values);
  panel.querySelector('strong').textContent=score==null?(values.some(Boolean)?values.filter(Boolean).length+' / 5':g.rating==null?'未评分':'原分 '+Number(g.rating).toFixed(2)):score.toFixed(2);
  for(const b of panel.querySelectorAll('[data-axis]'))b.setAttribute('aria-pressed',values[b.dataset.axis]===Number(b.dataset.value));
  panel.querySelector('[data-act="clear-score"]').textContent=g.pendingScore?'撤销本次':'清空评分';
  panel.querySelector('[data-act="clear-score"]').disabled=g.rating==null&&!values.some(Boolean);
  hint(g,button);
}
export function hint(g,button){
  const el=document.getElementById('scoreHint');
  if(!el)return;
  if(!button?.hasAttribute('data-axis')){el.textContent=summary(g);return;}
  const name=templates[g.designSchool][button.dataset.axis],v=Number(button.dataset.value);
  el.innerHTML=`<b>${name} · ${v} 分 · ${button.dataset.level}</b>${anchors[name][levels.indexOf(v)]}`;
}
export function setScore(g,button){
  if(button.dataset.act==='clear-score'){
    if(g.pendingScore)delete g.pendingScore;
    else {delete g.scorecard;g.rating=null;}
  }else{
    const values=[...current(g)];
    values[button.dataset.axis]=Number(button.dataset.value);
    g.pendingScore={school:g.designSchool,values};
    if(total(values)!=null){
      g.rating=total(values);g.scorecard=g.pendingScore;delete g.pendingScore;
    }
  }
  updatePanel(g,button);
}

import {chapters, details, scenes} from './birmingham-content.js';
import {diagram} from './birmingham-diagrams.js';
const $=id=>document.getElementById(id);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let section=0, step=0, timer, playing=false, stopped=false, backHash='';
const drawer=$('drawer');
const pad=n=>String(n).padStart(2,'0');
function button(parent,html,fn){
 const b=document.createElement('button');
 b.innerHTML=html;b.onclick=fn;parent.append(b);return b;
}
const acts=chapters.map((name,i)=>{
 const title='<b>'+pad(i+1)+'</b>'+name;
 const start=scenes.findIndex(s=>s[1]===i);
 const act=button($('acts'),title,()=>go(start));
 const heading=document.createElement('h3');
 heading.innerHTML=title;$('chapterNav').append(heading);
 scenes.forEach(([,,title],n)=>{
   if(scenes[n][1]===i)button($('chapterNav'),title,()=>go(n)).dataset.scene=n;
 });
 return act;
});
for(const [id,title,text] of details){
 const entry=document.createElement('details');entry.id='detail-'+id;
 entry.innerHTML='<summary>'+title+'</summary><p>'+text+'</p>';
 $('detailList').append(entry);
}
const cues=[0,1,2].map(i=>{
 const b=button($('cues'),'',()=>go(section,i));
 b.setAttribute('aria-label','第 '+(i+1)+' 步');return b;
});
function mark(list,selected){
 list.forEach((b,i)=>i===selected?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));
}
function schedule(){
 clearTimeout(timer);
 if(step===2)playing=false;
 $('pause').disabled=reduced.matches||step===2;
 $('pause').textContent=playing?'暂停':'自动演示';
 $('animationStatus').textContent=playing?'演示中':stopped?'已暂停':'手动讲解';
 if(playing)timer=setTimeout(()=>go(section,step+1,true),Math.max(7200,$('sceneText').textContent.length*250));
}
function go(n,i=0,auto=false,write=true){
 if(n<0||i<0||i>2)return;
 if(n>=scenes.length){openPanel(true);return;}
 if(drawer.open)closePanel();
 section=n;step=i;playing=auto;stopped=false;
 const [id,act,title,topic,steps,note,detail]=scenes[n];
 const [line,key,caption]=steps[i];
 if(write)history.replaceState(null,'','#'+id+(i?'/'+(i+1):''));
 mark(acts,act);mark(document.querySelectorAll('[data-scene]'),n);mark(cues,i);
 $('chapterLabel').textContent=topic;
 $('lessonTitle').textContent=title;
 $('sceneText').textContent=line;
 $('takeaway').textContent=note;
 $('stageVisual').innerHTML=diagram(key,caption);
 $('stageVisual').classList.toggle('map',!!$('stageVisual').querySelector('image'));
 document.querySelector('figcaption').textContent=caption;
 $('relatedDetail').hidden=!detail;
 $('relatedDetail').onclick=()=>openPanel(true,detail);
 $('stageStatus').textContent=(i+1)+' / 3';
 $('sceneCount').textContent='第 '+(n+1)+' / '+scenes.length+' 节';
 $('previous').disabled=n===0;
 $('stepBack').disabled=!i&&!n;
 $('stepNext').textContent=i<2?'下一步 →':n===scenes.length-1?'回到开场':scenes[n+1][1]!==act?'下一幕 →':'下一节 →';
 schedule();
 if(!auto&&window.scrollY>0)window.scrollTo(0,0);
}
function openPanel(rules,detail){
 playing=false;schedule();backHash=location.hash.startsWith('#details')?'#story':location.hash;
 $('drawerTitle').textContent=rules?'规则速查':'讲解目录';
 $('chapterNav').hidden=rules;$('detailList').hidden=!rules;
 if(rules)history.replaceState(null,'','#details'+(detail?'/'+detail:''));
 document.body.style.overflow='hidden';drawer.showModal();drawer.scrollTop=0;
 const target=detail&&$('detail-'+detail);
 if(target){target.open=true;target.scrollIntoView({block:'start'});}
 else if(!rules)$('chapterNav').querySelector('[aria-current]')?.scrollIntoView({block:'center'});
}
function closePanel(){document.body.style.overflow='';if(location.hash.startsWith('#details'))history.replaceState(null,'',backHash||'#story');drawer.close();}
drawer.oncancel=e=>{e.preventDefault();closePanel();};
$('directory').onclick=()=>openPanel(false);
$('lookup').onclick=()=>openPanel(true);
$('returnLesson').onclick=closePanel;
$('stepNext').onclick=()=>step<2?go(section,step+1):go((section+1)%scenes.length);
$('stepBack').onclick=()=>step?go(section,step-1):go(section-1,2);
$('previous').onclick=()=>go(section-1);
$('next').onclick=()=>go(section+1);
$('replay').onclick=()=>go(section);
$('pause').onclick=()=>{playing=!playing;stopped=!playing;schedule();};
$('fullscreen').hidden=!document.fullscreenEnabled;
$('fullscreen').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
document.addEventListener('keydown',e=>{
 if(drawer.open||e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();$(e.key==='ArrowRight'?'stepNext':'stepBack').click();}
});
function stop(){if(playing){playing=false;stopped=true;schedule();}}
reduced.addEventListener('change',()=>{stop();schedule();});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
window.addEventListener('pagehide',stop);
function route(){
 const [id,num]=location.hash.slice(1).split('/');
 go(Math.max(0,scenes.findIndex(s=>s[0]===id)),['2','3'].includes(num)?Number(num)-1:0,false,false);
 if(id==='details')openPanel(true,num);
}
window.addEventListener('hashchange',route);route();

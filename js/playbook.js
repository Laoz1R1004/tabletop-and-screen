import { catalog } from './lesson-index.js';
import { lessons } from './lessons.js';
import { illustrate } from './illustrate.js';
import { teach } from './teach.js';

const key = new URLSearchParams(location.search).get('game');
if(!Object.hasOwn(catalog,key)) location.replace('tabletop.html');
else {
 const [name,edition,url] = catalog[key];
 document.title=name+' · 规则剧场 · 一桌·一屏';
 document.querySelector('.name').textContent=name;
 document.querySelector('.edition').textContent=edition;
 document.querySelector('.source').href=url;
 const chapters=['故事入场','认认桌面','一局怎么走','出手细节','如何获胜','开桌备忘'];
 const details=[];
 const scenes=lessons[key].trim().split('\n').map((row,n)=>{
   const [act,title,labels,...lines]=row.split('|');
   const id=['story','board','round','move','score','tips'][act]+(act==='3'?n-3:'');
   const tags=labels.split(' ');
   const note=lines.pop();
   const steps=lines.map((line,i)=>[line,{key,tags,i,act,n},tags[i]]);
   details.push([id,title,lines.join(' ' )+' '+note]);
   return [id,+act,title,edition,steps,note,id];
 });
 teach({chapters,details,scenes},illustrate);
}

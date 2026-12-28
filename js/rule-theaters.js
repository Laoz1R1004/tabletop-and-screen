import {catalog} from './lesson-index.js';
const normalize=s=>s.trim().replaceAll('：',':');
const guides=new Map(Object.entries(catalog).map(([id,[name,edition]])=>[normalize(name),{edition,href:'lesson.html?game='+id}]));
// Add a published theater here when another game receives its own lesson.
const theaters = [
  {name:/^(?:(?:工业革命|工業革命)[\s:：·－—-]*伯明翰|伯明翰|brass[\s:：-]+birmingham)(?=$|[\s（(·:/\-])/i, href:'birmingham.html?v=36', edition:'基础版 · 四人讲解'},
  {name:/^(?:(?:失落的)?阿纳克遗迹|(?:失落的)?阿納克遺跡|lost\s+ruins\s+of\s+arnak)(?=$|[\s（(·:/\-])/i, href:'arnak.html', edition:'基础版 · 鸟神庙 · 四人讲解'},
  {name: /^(?:现代艺术|現代藝術|modern\s+art)(?=$|[\s（(·:/\-])/i, href: 'modern-art.html', edition: 'CMON 版 · 四人讲解'}
];

export function ruleTheaterFor(game) {
  if (game.itemType === 'collection' || /卡牌|card\s*game/i.test(`${game.name} ${game.version || ''}`)) return null;
  return guides.get(normalize(String(game.name||""))) || theaters.find(theater => theater.name.test(String(game.name || '').trim())) || null;
}

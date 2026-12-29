const fields = [
  ['highlights','亮点','它最吸引你的地方是什么？','M5 12h14M12 5v14'],
  ['drawbacks','不足','哪些地方影响了你的体验？','M5 12h14'],
  ['playTips','玩法心得','下次开局，有什么值得记住的？','M12 2 22 12 12 22 2 12ZM12 9v6M9 12h6']
];
const legacy = ['notes','原备注','可将原文整理到上方三栏，清空保存后隐藏。','M5 5h14M5 12h14M5 19h8'];
export const reviewKeys = fields.map(([key])=>key);
const filled = value => Boolean(String(value ?? '').trim());
const escape = value => String(value ?? '').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');

function render(game,edit){
  const pair = edit || (filled(game.highlights) && filled(game.drawbacks));
  const rows = filled(game.notes) ? [...fields,legacy] : fields;
  const parts = rows.filter(([key])=>edit || filled(game[key])).map(([key,title,prompt,path])=>{
    const icon = `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${path}"/></svg>`;
    const value = escape(game[key]);
    const size = pair && (key==='highlights'||key==='drawbacks') ? '' : ' review-wide';
    return edit
      ? `<label class="editor-field review-item${size}"><span>${icon}${title}</span><textarea rows="4" name="${key}" placeholder="${prompt}">${value}</textarea></label>`
      : `<section class="review-item${size}"><h3>${icon}${title}</h3><p>${value}</p></section>`;
  });
  return parts.length ? `<div class="game-review${edit?' editor-field--full':''}">${parts.join('')}</div>` : '';
}
export const reviewFields = game => render(game,true);
export const reviewPanel = game => render(game,false);

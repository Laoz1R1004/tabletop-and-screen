import {chapters, details, scenes} from './birmingham-content.js';

const $ = id => document.getElementById(id);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let sceneIndex = 0;
let beat = 0;
let timer;
let paused = false;

const index = $('chapterNav');
chapters.forEach((chapter, number) => {
  const group = document.createElement('section');
  group.className = 'chapter-group';
  const heading = document.createElement('h2');
  heading.textContent = chapter;
  group.append(heading);
  const entries = scenes.map((scene, i) => [scene, i]).filter(([scene]) => scene[1] === number);
  if (entries.length) {
    entries.forEach(([scene, i]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = scene[2];
      button.dataset.scene = i;
      button.onclick = () => navigate(scene[0]);
      group.append(button);
    });
  }
  if (number === chapters.length - 1) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = '打开工业账簿';
    button.dataset.details = '';
    button.onclick = () => navigate('details');
    group.append(button);
  }
  index.append(group);
});

for (const [id, title, text] of details) {
  const entry = document.createElement('details');
  entry.id = 'detail-' + id;
  const label = document.createElement('summary');
  const body = document.createElement('p');
  label.textContent = title;
  body.textContent = text;
  entry.append(label, body);
  $('detailList').append(entry);
}

function draw() {
  const [id,,,,steps] = scenes[sceneIndex];
  const [, ...labels] = steps[beat];
  const playerBoard = id === 'develop' || id === 'player-area' || (id === 'build' && beat === 2) || (id === 'opening' && beat === 0);
  const asset = playerBoard ? 'player-board' : 'board';
  const label = playerBoard ? '原版玩家板 · 产业目录与成本' : id === 'board' ? '原版伯明翰地图 · 城市与线路' : id === 'market' ? '原版版图 · 商人与市场区域' : '原版夜面地图';
  $('stageVisual').classList.remove('is-paused');
  $('stageVisual').innerHTML = `<div class="brass-map"><img src="assets/birmingham/${asset}.webp" alt="${label}"><div class="brass-map-label">${label}</div></div><ol class="brass-flow"></ol>`;
  labels.forEach(label => {
    const item = document.createElement('li');
    item.textContent = label;
    $('stageVisual').querySelector('.brass-flow').append(item);
  });
  $('stageStatus').textContent = (beat + 1) + ' / ' + steps.length;
  $('sceneText').querySelectorAll('.narration-beat').forEach((line, i) => {
    line.classList.toggle('is-active', i === beat);
    line.classList.toggle('is-past', i < beat);
  });
}

function schedule() {
  clearTimeout(timer);
  const done = beat === scenes[sceneIndex][4].length - 1;
  $('pause').textContent = reduced.matches ? '下一步演示' : paused ? '继续动画' : '暂停动画';
  $('pause').disabled = done;
  $('animationStatus').textContent = done ? '本节结束' : reduced.matches ? '静态演示' : paused ? '已暂停' : '演示中';
  if (!done && !paused && !reduced.matches && !$('lesson').hidden) {
    timer = setTimeout(() => { beat++; draw(); schedule(); }, 7500);
  }
}

function render(hash, focus = false) {
  clearTimeout(timer);
  const inDetails = hash.split('/')[0] === 'details';
  $('lesson').hidden = inDetails;
  $('detailPanel').hidden = !inDetails;
  if (!inDetails) {
    const found = scenes.findIndex(scene => scene[0] === hash);
    if (found >= 0) sceneIndex = found;
  }
  index.querySelectorAll('button').forEach(button => {
    const active = inDetails ? 'details' in button.dataset : Number(button.dataset.scene) === sceneIndex;
    if (active) button.setAttribute('aria-current', 'step');
    else button.removeAttribute('aria-current');
  });
  if (inDetails) {
    const entry = $('detail-' + hash.split('/')[1]);
    if (entry) entry.open = true;
    if (focus) (entry?.querySelector('summary') || $('detailTitle')).focus();
    return;
  }

  const [, chapter, title, prelude, steps, takeaway, detail] = scenes[sceneIndex];
  beat = 0;
  paused = false;
  $('chapterLabel').textContent = chapters[chapter];
  $('sceneCount').textContent = (sceneIndex + 1) + ' / ' + scenes.length;
  $('stageLabel').textContent = detail ? '随时查阅 · 工业账簿' : '原版配件 · 四人讲解';
  $('stageCaption').textContent = '地图与玩家板节选自 Roxley 基础版规则书。下方为讲解示意。';
  $('lessonTitle').textContent = title;
  $('scenePrelude').textContent = prelude;
  $('takeaway').textContent = takeaway;
  $('sceneText').replaceChildren(...steps.map(([text], i) => {
    const row = document.createElement('div');
    row.className = 'narration-beat';
    const step = document.createElement('span');
    const paragraph = document.createElement('p');
    step.textContent = String(i + 1).padStart(2, '0');
    paragraph.textContent = text;
    row.append(step, paragraph);
    return row;
  }));
  $('relatedDetail').hidden = !detail;
  $('relatedDetail').onclick = () => navigate('details/' + detail);
  $('previous').disabled = sceneIndex === 0;
  $('next').textContent = sceneIndex === scenes.length - 1 ? '前往细节查阅 →' : '下一节 →';
  draw();
  schedule();
  if (focus) $('lessonTitle').focus();
}

function navigate(hash) {
  history.replaceState(null, '', '#' + hash);
  render(hash, true);
}

$('previous').onclick = () => navigate(scenes[sceneIndex - 1][0]);
$('next').onclick = () => navigate(scenes[sceneIndex + 1]?.[0] || 'details');
$('returnLesson').onclick = () => navigate(scenes[sceneIndex][0]);
$('replay').onclick = () => { beat = 0; paused = false; draw(); schedule(); };
$('pause').onclick = () => {
  if (reduced.matches) { beat++; draw(); }
  else {
    paused = !paused;
    $('stageVisual').classList.toggle('is-paused', paused);
  }
  schedule();
};
reduced.addEventListener('change', schedule);
window.addEventListener('hashchange', () => render(location.hash.slice(1)));
document.addEventListener('visibilitychange', () => {
  if (document.hidden && !$('lesson').hidden) { paused = true; schedule(); }
});
window.addEventListener('pagehide', () => clearTimeout(timer));
render(location.hash.slice(1));

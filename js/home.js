import './cloud-ui.js';
import {setCloudGuard, syncCloud} from './cloud-sync.js';
import {loadState, getImage, saveHomeCovers, setSessionPin} from './storage.js';
import {hashPin} from './domain.js';
import {coverSelection, replaceSlot} from './home-covers.js';

const $ = id => document.getElementById(id);
const dialog = $('coverDialog'), unlock = $('coverUnlock'), settings = $('coverSettings');
const tabs = [...settings.querySelectorAll('[data-library]')];
let state, section, changes, revision = 0;
const library = key => key === 'screen' ? state.screen.games : state.games;
const renders = new WeakMap();

async function paint(target, games, ids, screen) {
  const token = {};
  renders.set(target, token);
  const blobs = await Promise.all(ids.map(id => getImage(games.find(g => g.id === id)?.coverId).catch(() => null)));
  if (renders.get(target) !== token) return;
  const images = blobs.filter(Boolean).map(blob => {
    const image = new Image();
    image.alt = '';
    image.onload = image.onerror = () => URL.revokeObjectURL(image.src);
    image.src = URL.createObjectURL(blob);
    return image;
  });
  // Paint the centre last so it stays in front of the other two.
  if (images.length) images.push(images.shift());
  target.classList.toggle('portal-art--screen', screen);
  target.classList.toggle('portal-art--table', !screen);
  target.replaceChildren(...images);
}

async function refresh() {
  const current = ++revision;
  const latest = await loadState();
  if (current !== revision || dialog.open) return;
  state = latest;
  for (const key of ['tabletop', 'screen']) {
    const screen = key === 'screen', games = library(key);
    $(screen ? 'homeScreenCount' : 'homeGameCount').textContent = games.length;
    const art = document.querySelector(screen ? '.portal--screen .portal-art' : '.portal--table .portal-art');
    paint(art, games, coverSelection(games, state.homeCovers?.[key]), screen);
  }
}

function renderSection(key) {
  section = key;
  tabs.forEach(tab => tab.setAttribute('aria-pressed', String(tab.dataset.library === key)));
  const games = library(key).filter(g => g.coverId);
  const fixed = changes[key] ?? state.homeCovers?.[key];
  const slots = coverSelection(games, fixed);
  const screen = key === 'screen';
  paint($('coverPreview'), games, slots, screen);
  $('coverPreview').hidden = !slots.length;
  const sorted = games.slice().sort((a,b) => a.name.localeCompare(b.name, 'zh-Hans-CN', {numeric:true}));
  const fields = $('coverFields');
  fields.replaceChildren();
  for (const i of [1,0,2]) {
    if (!slots[i]) continue;
    const label = document.createElement('label');
    label.textContent = ['中央主图',screen ? '上方' : '左侧',screen ? '下方' : '右侧'][i];
    const select = document.createElement('select');
    for (const game of sorted) {
      const extra = screen ? game.platform : game.version || game.brand;
      select.add(new Option(game.name + (extra ? ' · ' + extra : ''), game.id));
    }
    select.value = slots[i];
    select.dataset.slot = i;
    select.onchange = () => {
      changes[key] = replaceSlot(slots, i, select.value);
      renderSection(key);
      fields.querySelector(`[data-slot="${i}"]`).focus({preventScroll:true});
    };
    label.append(select);
    fields.append(label);
  }
  $('resetCovers').disabled = !slots.length && !fixed?.length;
  $('resetCovers').textContent = fixed?.length ? '恢复默认' : '固定当前';
  $('coverHint').textContent = !slots.length ? '此版块还没有可选封面。' :
    (fixed?.length ? '固定展示' : '默认展示') + ' · 选择已用封面可交换位置。';
}

$('manageCovers').onclick = async () => {
  await refresh();
  if (dialog.open) return;
  changes = {};
  unlock.hidden = false;
  settings.hidden = true;
  $('coverError').textContent = '';
  $('confirmCoverPin').hidden = !!state.security.pinHash;
  $('coverPrompt').textContent = state.security.pinHash ? '输入六位编辑密码' : '设置六位编辑密码';
  dialog.showModal();
  unlock.elements.pin.focus();
};
unlock.onsubmit = async event => {
  event.preventDefault();
  try {
    const hash = await hashPin(unlock.elements.pin.value);
    if (!state.security.pinHash) {
      if (unlock.elements.pin.value !== unlock.elements.confirm.value) throw Error('两次密码不一致');
      await setSessionPin(hash);
      state.security.pinHash = hash;
    }
    if (state.security.pinHash !== hash) throw Error('编辑密码不正确');
    if (!dialog.open) return;
    $('coverError').textContent = '';
    unlock.hidden = true;
    settings.hidden = false;
    renderSection('tabletop');
    tabs[0].focus();
  } catch (error) { $('coverError').textContent = error.message; }
};
tabs.forEach(tab => tab.onclick = () => renderSection(tab.dataset.library));
$('resetCovers').onclick = () => { const ids = changes[section] ?? state.homeCovers?.[section];
  changes[section] = ids?.length ? [] : coverSelection(library(section));
  renderSection(section); };
$('cancelCovers').onclick = $('closeCovers').onclick = () => dialog.close();
settings.onsubmit = async event => {
  event.preventDefault();
  const save = settings.querySelector('.primary-button');
  save.disabled = true;
  try {
    if (Object.keys(changes).length) await saveHomeCovers(changes, state.homeCovers, state.security.pinHash);
    dialog.close();
  } catch (error) { $('coverError').textContent = error.message; }
  finally { save.disabled = false; }
};
dialog.onclose = () => { refresh(); syncCloud(); };
setCloudGuard(() => dialog.open);
window.addEventListener('tts-cloud-applied', refresh);
window.addEventListener('pageshow', e => { if (e.persisted) refresh(); });
refresh();

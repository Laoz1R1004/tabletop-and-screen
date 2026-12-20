// Storage order is centre, left, right. Keep surviving slots when a game disappears.
export function coverSelection(games, fixed = []) {
  const available = [...new Set(games.filter(g => g.coverId).map(g => g.id))];
  const count = Math.min(3, available.length);
  const defaults = available.slice(-count);
  if (count) defaults.unshift(defaults.pop());
  if (!Array.isArray(fixed) || !fixed.length) return defaults;
  const slots = Array.from({length:count}, (_, i) =>
    available.includes(fixed[i]) && fixed.indexOf(fixed[i]) === i ? fixed[i] : null);
  const choices = [...new Set([...fixed, ...available.reverse()])]
    .filter(id => available.includes(id) && !slots.includes(id));
  return slots.map(id => id ?? choices.shift());
}

export function replaceSlot(slots, index, id) {
  const next = slots.slice();
  const other = slots.indexOf(id);
  if (other !== -1) next[other] = slots[index];
  next[index] = id;
  return next;
}

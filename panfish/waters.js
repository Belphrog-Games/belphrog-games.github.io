// Shows the water, season and hour that are picked, and the fish that bite there and then.
const form = document.querySelector('.pick'), view = document.querySelector('.view'), list = document.querySelector('.biting ul');
const { bites, fish, root } = JSON.parse(document.getElementById('bites').textContent);
let last = 0;

async function show() {
  const pick = new FormData(form), key = ['water', 'season', 'hour'].map(k => pick.get(k)).join('_'), turn = ++last;
  const img = new Image();
  img.alt = ['water', 'season', 'hour'].map(k => form.querySelector(`[name=${k}]:checked`).parentNode.textContent.trim()).join(', ');
  img.src = `${root}waters/${key}.webp`;
  list.innerHTML = bites[key].map(id => `<li><img src="${root}fish/${id}.webp" alt="" width="512" height="256">${fish[id]}</li>`).join('');
  try { await img.decode(); } catch { return; }
  if (turn !== last) return; // a newer pick came first
  img.className = 'new';
  view.append(img);
  while (view.children.length > 2) view.firstChild.remove();
}
form.addEventListener('change', show);
form.addEventListener('submit', e => e.preventDefault());
// the browser may bring back an earlier pick when the page is reopened
if (['water', 'season', 'hour'].some(k => !form.querySelector(`[name=${k}]:checked`).defaultChecked)) show();

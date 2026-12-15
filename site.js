{
const norm = s => String(s).toLocaleLowerCase('tr').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ı/g, 'i');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const idx = (window.ATLAS || []).map(r => ({...r, n: norm(r.x + ' ' + r.b)}));

function ara(q) {
  const ts = norm(q).split(/\s+/).filter(Boolean);
  if (!ts.length) return [];
  return idx.map(r => {
    let s = 0;
    for (const t of ts) {
      if (!r.n.includes(t)) return null;
      if (norm(r.b).includes(t)) s += 3;
      s += 1;
    }
    if (r.t === 'Kavram') s += 1;
    return {r, s};
  }).filter(Boolean).sort((a, b) => b.s - a.s).slice(0, 12).map(x => x.r);
}

for (const inp of document.querySelectorAll('input[data-ara]')) {
  const box = inp.parentElement.querySelector('.sonuc');
  let sel = -1;
  const ciz = () => {
    const q = inp.value.trim();
    if (!q) { box.hidden = true; return; }
    const rs = ara(q);
    sel = -1;
    box.innerHTML = rs.length
      ? rs.map(r => `<a href="${esc(r.u)}"><span class="tt">${esc(r.t)}</span>${esc(r.b)}<small>${esc(r.s)}</small></a>`).join('')
      : '<p>Sonuç bulunamadı. Başka bir sözcük deneyin.</p>';
    box.hidden = false;
  };
  inp.addEventListener('input', ciz);
  inp.addEventListener('focus', ciz);
  inp.addEventListener('keydown', e => {
    const as = [...box.querySelectorAll('a')];
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!as.length) return;
      sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + as.length) % as.length;
      as.forEach((a, i) => a.classList.toggle('on', i === sel));
      as[sel].scrollIntoView({block: 'nearest'});
    } else if (e.key === 'Enter') {
      const a = as[sel >= 0 ? sel : 0];
      if (a) { e.preventDefault(); location.href = a.getAttribute('href'); }
    } else if (e.key === 'Escape') { box.hidden = true; }
  });
  document.addEventListener('click', e => { if (!inp.parentElement.contains(e.target)) box.hidden = true; });
  if (inp.form) inp.form.addEventListener('submit', e => {
    e.preventDefault();
    ciz();
    const a = box.querySelector('a');
    if (a) location.href = a.getAttribute('href');
  });
}

}
{
  let istem = null;
  const pen = document.getElementById('kurpen');
  const bil = document.querySelector('.bildirim');
  const goster = t => { if (!bil) return; bil.textContent = t; bil.hidden = false; clearTimeout(goster.z); goster.z = setTimeout(() => { bil.hidden = true; }, 2600); };
  const kurulu = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  if (kurulu()) for (const b of document.querySelectorAll('[data-kur]')) b.hidden = true;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); istem = e; });
  addEventListener('appinstalled', () => { istem = null; for (const b of document.querySelectorAll('[data-kur]')) b.hidden = true; goster('Atlas ana ekrana eklendi.'); });
  for (const b of document.querySelectorAll('[data-kur]')) b.addEventListener('click', async () => {
    if (istem) { istem.prompt(); try { await istem.userChoice; } catch (_) {} istem = null; return; }
    if (pen && pen.showModal) pen.showModal();
  });
  for (const b of document.querySelectorAll('[data-paylas]')) b.addEventListener('click', async () => {
    const veri = { title: document.title, text: 'Beden ve Ruh Atlası: sağlık, hastalık ve ruh sağlığı sosyolojisi için kaynak haritası', url: location.href };
    if (navigator.share) { try { await navigator.share(veri); } catch (_) {} return; }
    try { await navigator.clipboard.writeText(location.href); goster('Bağlantı kopyalandı.'); }
    catch (_) { prompt('Bağlantıyı kopyalayın:', location.href); }
  });
}
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js', {updateViaCache: 'none'}).catch(() => {});
}

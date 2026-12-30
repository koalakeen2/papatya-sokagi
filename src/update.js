// Güncelleme denetimi. Web: yayındaki surum.json. Masaüstü: electron-updater (electron/main.cjs). Taşınabilir ve tek dosya: indirme sayfası.
/* global __SURUM__ */
export const VERSION = __SURUM__;
const SITE = 'https://koalakeen2.github.io/papatya-sokagi/', PAGE = 'https://github.com/koalakeen2/papatya-sokagi/releases/latest', app = window.papatyaMasaustu;
export const newer = (a, b) => { const x = String(a).split('.').map(Number), y = String(b).split('.').map(Number); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); return false; };
const web = location.protocol.startsWith('http');
async function remote() { const r = await fetch((web ? new URL('surum.json', location.href.split(/[?#]/)[0]) : SITE + 'surum.json') + '?t=' + Date.now(), { cache: 'no-store' }); return r.ok ? r.json() : null; }
export function checkUpdates(found) {
  let told = null; const tell = (u) => { if (u?.version && newer(u.version, VERSION) && u.version !== told) { told = u.version; found(u); } };
  const run = async () => { try {
    if (app?.auto) { const v = await app.check(); if (v) { const j = await remote().catch(() => null); tell({ version: v, notes: j?.version === v ? j.notes : [], kind: 'app' }); } }
    else { const j = await remote(); if (j) tell({ version: j.version, notes: j.notes, kind: web ? 'web' : 'link' }); }
  } catch { /* internet yok: oyun olduğu gibi sürer */ } };
  run(); setInterval(run, 15 * 60e3);
}
export async function applyUpdate(u, say) {
  if (u.kind === 'web') { say('Yenileniyor…'); const l = new URL(location.href); l.searchParams.set('s', u.version); location.replace(l.href); return; }
  if (u.kind === 'link') { window.open(PAGE, '_blank', 'noopener'); return; }
  say('İndiriliyor…'); app.onProgress((p) => say(`İndiriliyor… %${Math.round(p)}`)); const r = await app.install(); if (r !== true) throw new Error('Güncelleme indirilemedi. İnternet bağlantını kontrol edip yeniden dene.'); say('Kuruluyor, oyun yeniden açılacak…');
}

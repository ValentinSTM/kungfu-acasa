// Service worker: aplicația + clipurile + vocea merg și offline. Schimbă versiunea la fiecare update.
const CACHE = "kungfu-acasa-v4";
const CORE = ["./", "index.html", "manifest.json", "anim.js", "media.js", "icon.svg", "icon-192.png", "icon-512.png"];
const MEDIA = ["media/voice/aplecare.mp3", "media/voice/balans.mp3", "media/voice/balanslat.mp3", "media/voice/birddog.mp3", "media/voice/bratee.mp3", "media/voice/catarator.mp3", "media/voice/copil.mp3", "media/voice/deadbug.mp3", "media/voice/dips.mp3", "media/voice/fandari.mp3", "media/voice/figura4.mp3", "media/voice/flexor.mp3", "media/voice/flotari.mp3", "media/voice/fluture.mp3", "media/voice/genu.mp3", "media/voice/genucot.mp3", "media/voice/genunchi.mp3", "media/voice/genusoare.mp3", "media/voice/gongbu.mp3", "media/voice/gongbupumni.mp3", "media/voice/jumsfoara.mp3", "media/voice/lateral.mp3", "media/voice/lovfata.mp3", "media/voice/mabu.mp3", "media/voice/mabupumni.mp3", "media/voice/mars.mp3", "media/voice/p_bine.mp3", "media/voice/p_dreapta.mp3", "media/voice/p_gata.mp3", "media/voice/p_incalzire.mp3", "media/voice/p_pauza.mp3", "media/voice/p_revenire.mp3", "media/voice/p_runda.mp3", "media/voice/p_spate.mp3", "media/voice/p_stanga.mp3", "media/voice/p_start.mp3", "media/voice/p_ultimul.mp3", "media/voice/p_zece.mp3", "media/voice/palme.mp3", "media/voice/perete.mp3", "media/voice/pisica.mp3", "media/voice/plank.mp3", "media/voice/pod.mp3", "media/voice/porumbel.mp3", "media/voice/pubu.mp3", "media/voice/respiratie.mp3", "media/voice/sfoara.mp3", "media/voice/solduri.mp3", "media/voice/spagat.mp3", "media/voice/straddle.mp3", "media/voice/superman.mp3", "media/voice/torsiune.mp3", "media/voice/tranzitii.mp3", "media/voice/umbra.mp3", "media/voice/xubu.mp3", "media/voice/zhan.mp3", "media/poster/aplecare.jpg", "media/poster/balans.jpg", "media/poster/balanslat.jpg", "media/poster/birddog.jpg", "media/poster/bratee.jpg", "media/poster/catarator.jpg", "media/poster/copil.jpg", "media/poster/deadbug.jpg", "media/poster/fandari.jpg", "media/poster/figura4.jpg", "media/poster/flexor.jpg", "media/poster/flotari.jpg", "media/poster/fluture.jpg", "media/poster/genu.jpg", "media/poster/genucot.jpg", "media/poster/genunchi.jpg", "media/poster/gongbu.jpg", "media/poster/gongbupumni.jpg", "media/poster/jumsfoara.jpg", "media/poster/lateral.jpg", "media/poster/lovfata.jpg", "media/poster/mabu.jpg", "media/poster/mabupumni.jpg", "media/poster/mars.jpg", "media/poster/palme.jpg", "media/poster/perete.jpg", "media/poster/pisica.jpg", "media/poster/pod.jpg", "media/poster/porumbel.jpg", "media/poster/pubu.jpg", "media/poster/respiratie.jpg", "media/poster/sfoara.jpg", "media/poster/solduri.jpg", "media/poster/spagat.jpg", "media/poster/straddle.jpg", "media/poster/superman.jpg", "media/poster/torsiune.jpg", "media/poster/tranzitii.jpg", "media/poster/umbra.jpg", "media/poster/xubu.jpg", "media/poster/zhan.jpg", "media/video/aplecare.mp4", "media/video/balans.mp4", "media/video/balanslat.mp4", "media/video/birddog.mp4", "media/video/bratee.mp4", "media/video/catarator.mp4", "media/video/copil.mp4", "media/video/deadbug.mp4", "media/video/fandari.mp4", "media/video/figura4.mp4", "media/video/flexor.mp4", "media/video/flotari.mp4", "media/video/fluture.mp4", "media/video/genu.mp4", "media/video/genucot.mp4", "media/video/genunchi.mp4", "media/video/gongbu.mp4", "media/video/gongbupumni.mp4", "media/video/jumsfoara.mp4", "media/video/lateral.mp4", "media/video/lovfata.mp4", "media/video/mabu.mp4", "media/video/mabupumni.mp4", "media/video/mars.mp4", "media/video/palme.mp4", "media/video/perete.mp4", "media/video/pisica.mp4", "media/video/pod.mp4", "media/video/porumbel.mp4", "media/video/pubu.mp4", "media/video/respiratie.mp4", "media/video/sfoara.mp4", "media/video/solduri.mp4", "media/video/spagat.mp4", "media/video/straddle.mp4", "media/video/superman.mp4", "media/video/torsiune.mp4", "media/video/tranzitii.mp4", "media/video/umbra.mp4", "media/video/xubu.mp4", "media/video/zhan.mp4"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(async c => {
    await c.addAll(CORE);
    // media: descărcate pe rând, o eroare nu blochează instalarea
    for (const f of MEDIA) { try { await c.add(f); } catch (err) {} }
  }));
  self.skipWaiting();
});
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.pathname.includes("/media/")) {
    // media: din cache întâi (nu se schimbă), răspuns complet chiar și la cereri Range
    e.respondWith(caches.match(e.request.url, { ignoreVary: true }).then(r => r || fetch(e.request.url).then(resp => {
      if (resp.ok && resp.status === 200) { const c = resp.clone(); caches.open(CACHE).then(x => x.put(e.request.url, c)); }
      return resp;
    })));
    return;
  }
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); } return r; }).catch(() => caches.match(e.request)));
});

/* Kung-Fu Acasă — clipuri video cu maestrul + vocea antrenorului (ElevenLabs)
   Dacă un exercițiu nu are clip, se folosește animația desenată (anim.js). */
(function () {
  "use strict";
  const VIDEOS = ["aplecare","dips","balans","balanslat","birddog","bratee","catarator","copil","deadbug","fandari","figura4","flexor","flotari","fluture","genu","genucot","genunchi","gongbu","gongbupumni","jumsfoara","lateral","lovfata","mabu","mabupumni","mars","palme","perete","pisica","plank","pod","porumbel","pubu","respiratie","sfoara","solduri","spagat","straddle","superman","torsiune","tranzitii","umbra","xubu","zhan"];
  const ALIAS = { genusoare: "genu", nqmabu: "mabu", nqpumni: "mabupumni", nqtigru: "palme" };
  const VOICE = ["p_start","p_incalzire","p_pauza","p_revenire","p_stanga","p_dreapta","p_runda","p_zece","p_ultimul","p_bine","p_spate","p_gata",
    "mars","bratee","solduri","pisica","genusoare","balans","balanslat","mabu","mabupumni","gongbu","gongbupumni","tranzitii","xubu","lovfata","genunchi","umbra","palme","genu","flotari","fandari","pod","perete","dips","superman","plank","lateral","deadbug","birddog","catarator","genucot","aplecare","flexor","copil","figura4","zhan","respiratie","torsiune","jumsfoara","porumbel","fluture","pubu","straddle","sfoara","spagat"];
  const vset = new Set(VIDEOS), aset = new Set(VOICE);
  const vkey = k => vset.has(ALIAS[k] || k) ? (ALIAS[k] || k) : null;

  /* ---------- video / animație ---------- */
  function show(box, key, opt) {
    opt = opt || {};
    box.innerHTML = "";
    const v = vkey(key);
    if (v && !opt.forceAnim) {
      if (opt.still) {
        const img = document.createElement("img");
        img.src = "media/poster/" + v + ".jpg"; img.alt = ""; img.loading = "lazy";
        img.className = "kf-media";
        if (opt.mirror) img.style.transform = "scaleX(-1)";
        box.appendChild(img);
        return "poster";
      }
      const vid = document.createElement("video");
      vid.className = "kf-media";
      vid.muted = true; vid.loop = true; vid.autoplay = true; vid.playsInline = true;
      vid.setAttribute("playsinline", ""); vid.setAttribute("muted", "");
      vid.preload = "auto";
      vid.poster = "media/poster/" + v + ".jpg";
      vid.src = "media/video/" + v + ".mp4";
      if (opt.mirror) vid.style.transform = "scaleX(-1)";
      if (opt.rate) vid.playbackRate = opt.rate;
      vid.addEventListener("error", () => { show(box, key, Object.assign({}, opt, { forceAnim: true })); });
      box.appendChild(vid);
      const p = vid.play(); if (p && p.catch) p.catch(() => {});
      return "video";
    }
    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "kf-media");
    box.appendChild(svg);
    if (window.KFAnim) KFAnim.mount(svg, key, { mirror: opt.mirror, speed: opt.speed });
    return "anim";
  }

  /* ---------- voce ---------- */
  let queue = [], cur = null, onFail = null, tok = 0;
  const VALIAS = { nqmabu: "mabu", nqpumni: "mabupumni" };
  const cache = {};
  function audioFor(k) {
    if (!cache[k]) { cache[k] = new Audio("media/voice/" + k + ".mp3"); cache[k].preload = "auto"; }
    return cache[k];
  }
  function next() {
    if (!queue.length) { cur = null; return; }
    const k = queue.shift();
    const a = audioFor(k);
    cur = a;
    try { a.currentTime = 0; } catch (e) {}
    a.volume = 0.9;
    a.onended = next;
    const my = tok, p = a.play();
    // o redare întreruptă de un anunț nou (AbortError) nu trebuie să pornească vocea telefonului
    if (p && p.catch) p.catch(err => { if (my !== tok || (err && err.name === "AbortError")) return; const f = onFail; stop(); if (f) f(); });
  }
  function stop() { tok++; queue = []; if (cur) { try { cur.pause(); } catch (e) {} } cur = null; }
  // keys: listă de chei; fallback: funcție apelată dacă vreo cheie lipsește sau redarea eșuează
  function say(keys, fallback) {
    keys = keys.filter(Boolean).map(k => VALIAS[k] || k);
    const ok = keys.filter(k => aset.has(k));
    // dacă lipsește doar o parte (ex. un nume nou), spunem restul cu aceeași voce, fără să trecem pe vocea telefonului
    if (ok.length && ok.length < keys.length && ok.some(k => !k.startsWith("p_"))) keys = ok;
    if (!keys.length || keys.some(k => !aset.has(k))) { stop(); if (fallback) fallback(); return false; }
    stop(); onFail = fallback; queue = keys.slice(); next(); return true;
  }
  function warm() { VOICE.forEach(audioFor); } // preîncarcă după primul gest al utilizatorului

  window.KFMedia = { show, hasVideo: k => !!vkey(k), say, stop, warm, VIDEOS, VOICE };
})();

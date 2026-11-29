/* Kung-Fu Acasă — animații omuleț (SVG, fără imagini externe)
   Unghiuri în grade: 0 = sus, 90 = dreapta, 180 = jos, 270/-90 = stânga.
   Un membru poate fi:
     [unghi1, unghi2, scară?]  -> unghiuri absolute (scara <1 = membru spre privitor)
     {x, y, b}                 -> țintă (cinematică inversă), b = partea în care se îndoaie
*/
(function () {
  "use strict";
  const G = 185;                     // nivelul podelei
  const L = { T: 48, UA: 26, FA: 24, TH: 36, SH: 36, NECK: 13, HEAD: 10 };
  const R = Math.PI / 180;
  const dir = a => [Math.sin(a * R), -Math.cos(a * R)];
  const lerp = (a, b, t) => a + (b - a) * t;
  const lerpA = (a, b, t) => { let d = ((b - a) % 360 + 540) % 360 - 180; return a + d * t; };
  const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

  /* ---------- poze de bază ---------- */
  const SD = { v: "s", hx: 100, hy: 113, t: 0, h: 0, c: 0, br: 0,
    a1: [185, 170], a2: [178, 168], l1: { x: 103, y: G, b: -1 }, l2: { x: 97, y: G, b: -1 } };
  const FR = { v: "f", hx: 100, hy: 113, t: 0, h: 0, c: 0, br: 0,
    a1: [195, 185], a2: [165, 175], l1: { x: 90, y: G, b: 1 }, l2: { x: 110, y: G, b: -1 } };
  const P = (b, o) => Object.assign({}, b, o);

  // poziții reutilizate
  const MABU = P(FR, { hy: 143, l1: { x: 62, y: G, b: 1 }, l2: { x: 138, y: G, b: -1 },
    a1: [190, 170, .75], a2: [170, 190, .75], fs1: 5, fs2: 5 });
  const GUARD = { a1: { x: 124, y: 70, b: 1 }, a2: { x: 117, y: 76, b: 1 } };
  const QUAD = P(SD, { hx: 80, hy: 149, t: 73, a1: [180, 180], a2: [182, 182], l1: [180, 270], l2: [182, 270] });
  const PUSH_UP = P(SD, { hx: 106, hy: 156, t: 66.4, a1: { x: 150, y: G, b: 1 }, a2: { x: 147, y: G, b: 1 },
    l1: { x: 40, y: G, b: 1 }, l2: { x: 42, y: G, b: 1 } });
  const BACK = P(SD, { hx: 110, hy: 177, t: -90 }); // întins pe spate, capul la stânga
  const FHIPS = (hx, hy) => ({ a1: { x: hx - 9, y: hy - 5, b: 1 }, a2: { x: hx + 9, y: hy - 5, b: -1 } });
  const SHIPS = (hx, hy) => ({ a1: { x: hx + 7, y: hy - 3, b: 1 }, a2: { x: hx + 5, y: hy - 3, b: 1 } });

  /* ---------- animații ---------- */
  const A = {
    /* încălzire */
    mars: { d: 550, hold: 80, f: [
      P(SD, { l1: [100, 185], l2: { x: 100, y: G, b: -1 }, a1: [205, 195], a2: [145, 110] }),
      P(SD, { l2: [100, 185], l1: { x: 100, y: G, b: -1 }, a1: [145, 110], a2: [205, 195] })] },
    bratee: { d: 450, hold: 0, f: [180, 270, 0, 90].map(a => P(SD, { a1: [a, a], a2: [a + 8, a + 8] })) },
    solduri: { d: 650, hold: 0, f: [[93, 113, 6], [100, 116, 0], [107, 113, -6], [100, 110, 0]].map(([hx, hy, t]) =>
      P(FR, Object.assign({ hx, hy, t }, FHIPS(hx, hy)))) },
    pisica: { d: 1800, hold: 500, f: [P(QUAD, { c: -13, h: 45 }), P(QUAD, { c: 10, h: -30 })] },
    genusoare: { d: 900, f: [P(SD, { a1: [90, 90], a2: [92, 92] }), P(SD, { hx: 92, hy: 130, t: 30, a1: [90, 90], a2: [92, 92] })] },
    balans: { d: 700, hold: 60, props: [{ k: "wall", x: 150 }], f: [
      P(SD, Object.assign({ l1: [55, 70], l2: { x: 100, y: G, b: -1 } }, { a1: { x: 106, y: 110, b: 1 }, a2: { x: 147, y: 82, b: 1 } })),
      P(SD, Object.assign({ l1: [215, 205], l2: { x: 100, y: G, b: -1 } }, { a1: { x: 106, y: 110, b: 1 }, a2: { x: 147, y: 82, b: 1 } }))] },
    balanslat: { d: 700, hold: 60, props: [{ k: "wall", x: 150 }], f: [
      P(FR, { l1: [232, 232], l2: { x: 108, y: G, b: -1 }, t: 4, a1: [245, 245], a2: { x: 147, y: 80, b: -1 } }),
      P(FR, { l1: [168, 168], l2: { x: 108, y: G, b: -1 }, t: 0, a1: [215, 215], a2: { x: 147, y: 80, b: -1 } })] },

    /* kung-fu */
    mabu: { d: 1600, hold: 300, f: [MABU, P(MABU, { hy: 146 })] },
    mabupumni: { d: 260, hold: 260, f: [
      P(MABU, { a1: [150, 150, .22], fs1: 9 }), P(MABU, { a2: [210, 210, .22], fs2: 9 })] },
    palme: { d: 450, hold: 350, f: [
      P(MABU, { a1: [150, 150, .22], fs1: 9, hand: "p" }), P(MABU, { a2: [210, 210, .22], fs2: 9, hand: "p" })] },
    gongbu: { d: 1600, hold: 300, f: [
      P(SD, Object.assign({ hy: 140, l1: { x: 135, y: G, b: -1 }, l2: { x: 46, y: G, b: -1 }, fs1: 5, fs2: 5 }, SHIPS(100, 140))),
      P(SD, Object.assign({ hy: 142, l1: { x: 135, y: G, b: -1 }, l2: { x: 46, y: G, b: -1 }, fs1: 5, fs2: 5 }, SHIPS(100, 142)))] },
    gongbupumni: { d: 260, hold: 380, f: [
      P(SD, { hy: 140, t: 6, l1: { x: 135, y: G, b: -1 }, l2: { x: 46, y: G, b: -1 }, a1: [90, 90], a2: { x: 105, y: 137, b: 1 }, fs1: 6, fs2: 5 }),
      P(SD, { hy: 140, t: 0, l1: { x: 135, y: G, b: -1 }, l2: { x: 46, y: G, b: -1 }, a1: { x: 107, y: 137, b: 1 }, a2: [90, 90], fs1: 5, fs2: 6 })] },
    tranzitii: { d: 900, hold: 500, f: [
      MABU,
      P(MABU, { hx: 85, hy: 132, t: -6, a1: [190, 170, .75], a2: [170, 190, .75] }),
      MABU,
      P(MABU, { hx: 115, hy: 132, t: 6 })] },
    xubu: { d: 1600, hold: 300, f: [
      P(SD, { hx: 90, hy: 132, l1: { x: 124, y: G, b: -1 }, l2: { x: 84, y: G, b: -1 }, a1: [125, 75], a2: { x: 108, y: 94, b: 1 }, hand: "p" }),
      P(SD, { hx: 90, hy: 134, l1: { x: 124, y: G, b: -1 }, l2: { x: 84, y: G, b: -1 }, a1: [125, 75], a2: { x: 108, y: 96, b: 1 }, hand: "p" })] },
    lovfata: { d: 480, hold: 220, f: [
      P(SD, GUARD), P(SD, Object.assign({ l1: [97, 185], l2: { x: 98, y: G, b: -1 } }, GUARD)),
      P(SD, Object.assign({ l1: [85, 85], l2: { x: 98, y: G, b: -1 }, t: -6 }, GUARD)),
      P(SD, Object.assign({ l1: [97, 185], l2: { x: 98, y: G, b: -1 } }, GUARD))] },
    genunchi: { d: 330, hold: 260, f: [
      P(SD, { a1: [60, 60], a2: [55, 55] }),
      P(SD, { a1: { x: 120, y: 98, b: 1 }, a2: { x: 116, y: 100, b: 1 }, l1: [55, 175], l2: { x: 98, y: G, b: -1 }, t: -8 }),
      P(SD, { a1: [60, 60], a2: [55, 55] }),
      P(SD, { a1: { x: 120, y: 98, b: 1 }, a2: { x: 116, y: 100, b: 1 }, l2: [55, 175], l1: { x: 102, y: G, b: -1 }, t: -8 })] },
    umbra: (() => {
      const B = P(SD, Object.assign({ hy: 117, l1: { x: 122, y: G, b: -1 }, l2: { x: 80, y: G, b: -1 }, fs1: 5, fs2: 5 }, GUARD));
      return { d: 230, hold: 180, f: [B, P(B, { a1: [88, 88] }), B, P(B, { a2: [88, 88], t: 8, hx: 103 }), B,
        P(B, { a1: [100, 15], t: -5 }), B, P(B, { a2: [150, 35], hy: 121 })] };
    })(),

    /* forță */
    genu: { d: 1100, hold: 200, f: [P(SD, {}), P(SD, { hx: 88, hy: 145, t: 35, a1: [90, 90], a2: [92, 92] })] },
    flotari: { d: 1000, hold: 150, f: [PUSH_UP, P(PUSH_UP, { hx: 111.4, hy: 175, t: 82.3 })] },
    fandari: { d: 1000, hold: 200, f: [
      P(SD, SHIPS(100, 113)),
      P(SD, Object.assign({ hx: 95, hy: 148, l1: { x: 118, y: G, b: -1 }, l2: { x: 55, y: G, b: -1 } }, SHIPS(95, 148)))] },
    pod: { d: 1100, hold: 400, f: [
      P(BACK, { hx: 98, a1: { x: 90, y: 183, b: -1 }, a2: { x: 88, y: 183, b: -1 }, l1: { x: 130, y: G, b: -1 }, l2: { x: 128, y: G, b: -1 } }),
      P(BACK, { hx: 98, hy: 150, t: -120, h: 30, a1: { x: 90, y: 183, b: -1 }, a2: { x: 88, y: 183, b: -1 }, l1: { x: 130, y: G, b: -1 }, l2: { x: 128, y: G, b: -1 } })] },
    perete: { d: 1600, hold: 300, props: [{ k: "wall", x: 66 }], f: [
      P(SD, { hx: 74, hy: 149, a1: [100, 90], a2: [105, 92], l1: { x: 110, y: G, b: -1 }, l2: { x: 108, y: G, b: -1 } }),
      P(SD, { hx: 74, hy: 151, a1: [100, 90], a2: [105, 92], l1: { x: 110, y: G, b: -1 }, l2: { x: 108, y: G, b: -1 } })] },
    dips: { d: 1000, hold: 150, props: [{ k: "chair", x: 28, w: 50, y: 145 }], f: [
      P(SD, { hx: 86, hy: 146, t: -7, a1: { x: 76, y: 145, b: 1 }, a2: { x: 74, y: 145, b: 1 }, l1: { x: 140, y: G, b: -1 }, l2: { x: 138, y: G, b: -1 } }),
      P(SD, { hx: 88, hy: 168, t: -7, a1: { x: 76, y: 145, b: 1 }, a2: { x: 74, y: 145, b: 1 }, l1: { x: 140, y: G, b: -1 }, l2: { x: 138, y: G, b: -1 } })] },
    superman: { d: 1000, hold: 600, f: [
      P(SD, { hx: 80, hy: 178, t: 90, a1: [90, 90], a2: [92, 92], l1: [270, 270], l2: [268, 268] }),
      P(SD, { hx: 80, hy: 178, t: 82, h: -8, a1: [78, 78], a2: [80, 80], l1: [279, 279], l2: [277, 277] })] },

    /* trunchi */
    plank: { d: 1800, hold: 200, f: [
      P(SD, { hx: 110, hy: 169, t: 77.5, a1: [180, 90], a2: [181, 92], l1: { x: 40, y: G, b: 1 }, l2: { x: 42, y: G, b: 1 } }),
      P(SD, { hx: 110, hy: 167, t: 77, a1: [180, 90], a2: [181, 92], l1: { x: 40, y: G, b: 1 }, l2: { x: 42, y: G, b: 1 } })] },
    lateral: { d: 1100, hold: 400, f: [
      P(SD, { hx: 110, hy: 166, t: 76, a2: [180, 92], a1: [0, 0], l1: { x: 40, y: G, b: 1 }, l2: { x: 44, y: G, b: 1 } }),
      P(SD, { hx: 112, hy: 176, t: 74, a2: [180, 92], a1: [10, 10], l1: { x: 40, y: G, b: 1 }, l2: { x: 44, y: G, b: 1 } })] },
    deadbug: (() => {
      const B = P(BACK, { a1: [0, 0], a2: [6, 6], l1: [0, 90], l2: [6, 96] });
      return { d: 1000, hold: 300, f: [B, P(B, { a1: [-80, -80], l2: [82, 82] }), B, P(B, { a2: [-80, -80], l1: [82, 82] })] };
    })(),
    birddog: { d: 1000, hold: 500, f: [QUAD, P(QUAD, { a1: [90, 90], l2: [270, 270] }), QUAD, P(QUAD, { a2: [90, 90], l1: [270, 270] })] },
    catarator: { d: 550, hold: 80, f: [
      P(PUSH_UP, { l1: { x: 120, y: 180, b: -1 } }), P(PUSH_UP, { l2: { x: 120, y: 180, b: -1 } })] },
    genucot: { d: 500, hold: 200, f: [
      P(FR, { a1: { x: 95, y: 48, b: 1 }, a2: { x: 105, y: 48, b: -1 } }),
      P(FR, { t: 8, a1: { x: 101, y: 48, b: 1 }, a2: { x: 112, y: 52, b: -1 }, l1: [20, 175], l2: { x: 110, y: G, b: -1 } }),
      P(FR, { a1: { x: 95, y: 48, b: 1 }, a2: { x: 105, y: 48, b: -1 } }),
      P(FR, { t: -8, a1: { x: 88, y: 52, b: 1 }, a2: { x: 99, y: 48, b: -1 }, l2: [-20, 185], l1: { x: 90, y: G, b: 1 } })] },

    /* revenire & flexibilitate */
    aplecare: { d: 2200, hold: 400, f: [
      P(SD, { hx: 88, hy: 115, t: 148, h: 15, a1: { x: 104, y: 166, b: 1 }, a2: { x: 102, y: 168, b: 1 } }),
      P(SD, { hx: 88, hy: 116, t: 162, h: 15, a1: { x: 100, y: 182, b: 1 }, a2: { x: 98, y: 182, b: 1 } })] },
    flexor: { d: 1800, hold: 600, f: [
      P(SD, { hx: 98, hy: 150, l2: [182, 270], l1: { x: 134, y: G, b: -1 }, a1: { x: 128, y: 148, b: 1 }, a2: { x: 126, y: 150, b: 1 } }),
      P(SD, { hx: 108, hy: 152, t: -5, l2: [200, 270], l1: { x: 134, y: G, b: -1 }, a1: [5, 0], a2: [-5, 0] })] },
    copil: { d: 2500, hold: 300, f: [
      P(SD, { hx: 78, hy: 170, t: 96, a1: [92, 90], a2: [94, 91], l1: [111, 270], l2: [113, 270] }),
      P(SD, { hx: 78, hy: 167, t: 94, a1: [91, 90], a2: [93, 91], l1: [109, 270], l2: [111, 270] })] },
    figura4: { d: 2000, hold: 400, f: [
      P(BACK, { l2: [-20, 80], l1: [40, -80], a1: { x: 100, y: 150, b: -1 }, a2: { x: 98, y: 152, b: -1 } }),
      P(BACK, { l2: [-30, 75], l1: [32, -85], a1: { x: 95, y: 148, b: -1 }, a2: { x: 93, y: 150, b: -1 } })] },
    torsiune: { d: 2000, hold: 600, f: [
      P(BACK, { l1: { x: 140, y: G, b: -1 }, l2: { x: 138, y: G, b: -1 }, a1: [180, 180, .3], a2: [180, 180, .3] }),
      P(BACK, { l1: { x: 152, y: G, b: -1 }, l2: { x: 150, y: G, b: -1 }, h: 25, a1: [180, 180, .3], a2: [180, 180, .3] })] },
    zhan: { d: 2500, hold: 300, f: [
      P(FR, { hy: 118, l1: { x: 88, y: G, b: 1 }, l2: { x: 112, y: G, b: -1 }, a1: { x: 96, y: 92, b: 1 }, a2: { x: 104, y: 92, b: -1 }, hand: "p" }),
      P(FR, { hy: 120, l1: { x: 88, y: G, b: 1 }, l2: { x: 112, y: G, b: -1 }, a1: { x: 96, y: 94, b: 1 }, a2: { x: 104, y: 94, b: -1 }, hand: "p" })] },
    respiratie: { d: [4000, 6000], hold: 200, f: [
      P(FR, { hy: 172, l1: [255, 100], l2: [105, 260], a1: { x: 95, y: 150, b: 1 }, a2: { x: 105, y: 150, b: -1 }, br: 4, hand: "p" }),
      P(FR, { hy: 171, l1: [255, 100], l2: [105, 260], a1: { x: 94, y: 150, b: 1 }, a2: { x: 106, y: 150, b: -1 }, br: 13, hand: "p" })] },
    jumsfoara: { d: 2000, hold: 600, f: [
      P(SD, { hx: 85, hy: 150, t: 20, l2: [180, 270], l1: { x: 150, y: 183, b: -1 }, a1: { x: 120, y: 160, b: 1 }, a2: { x: 118, y: 162, b: 1 } }),
      P(SD, { hx: 85, hy: 150, t: 55, h: 10, l2: [180, 270], l1: { x: 150, y: 183, b: -1 }, a1: { x: 140, y: 172, b: 1 }, a2: { x: 138, y: 174, b: 1 } })] },
    porumbel: { d: 2200, hold: 600, f: [
      P(SD, { hy: 168, t: 5, l1: [108, 255], l2: [-100, -100], a1: [175, 175], a2: [178, 178] }),
      P(SD, { hy: 168, t: 74, h: 15, l1: [108, 255], l2: [-100, -100], a1: [93, 91], a2: [95, 92] })] },
    fluture: { d: 700, hold: 0, f: [
      P(FR, { hy: 172, l1: [268, 112], l2: [92, 248], a1: { x: 94, y: 176, b: 1 }, a2: { x: 106, y: 176, b: -1 } }),
      P(FR, { hy: 172, l1: [278, 103], l2: [82, 257], a1: { x: 94, y: 176, b: 1 }, a2: { x: 106, y: 176, b: -1 } })] },
    pubu: { d: 1600, hold: 1000, f: [
      P(FR, { hx: 72, hy: 168, t: -5, l1: { x: 60, y: G, b: 1 }, l2: { x: 148, y: G, b: -1 }, a1: { x: 52, y: 160, b: 1 }, a2: [100, 100] }),
      P(FR, { hx: 100, hy: 140, l1: { x: 60, y: G, b: 1 }, l2: { x: 148, y: G, b: -1 }, a1: [190, 170, .75], a2: [170, 190, .75], fs1: 5, fs2: 5 }),
      P(FR, { hx: 136, hy: 168, t: 5, l1: { x: 60, y: G, b: 1 }, l2: { x: 148, y: G, b: -1 }, a2: { x: 160, y: 160, b: -1 }, a1: [260, 260] }),
      P(FR, { hx: 100, hy: 140, l1: { x: 60, y: G, b: 1 }, l2: { x: 148, y: G, b: -1 }, a1: [190, 170, .75], a2: [170, 190, .75], fs1: 5, fs2: 5 })] },
    straddle: { d: 1800, hold: 700, f: [
      P(FR, { hy: 176, t: -40, l1: [264, 264], l2: [96, 96], a1: [245, 245], a2: [250, 250] }),
      P(FR, { hy: 176, t: 0, l1: [264, 264], l2: [96, 96], a1: [340, 340], a2: [20, 20] }),
      P(FR, { hy: 176, t: 40, l1: [264, 264], l2: [96, 96], a1: [110, 110], a2: [115, 115] }),
      P(FR, { hy: 176, t: 0, l1: [264, 264], l2: [96, 96], a1: [340, 340], a2: [20, 20] })] },
    sfoara: { d: 3000, hold: 500, props: [{ k: "block", x: 112, w: 14, h: 22 }, { k: "block", x: 76, w: 14, h: 22 }], f: [
      P(SD, { hy: 165, l1: [106, 106], l2: [254, 254], a1: { x: 119, y: 162, b: 1 }, a2: { x: 83, y: 162, b: -1 } }),
      P(SD, { hy: 170, l1: [102, 102], l2: [258, 258], a1: { x: 119, y: 162, b: 1 }, a2: { x: 83, y: 162, b: -1 } })] },
    spagat: { d: 3000, hold: 500, props: [{ k: "block", x: 73, w: 14, h: 22 }, { k: "block", x: 113, w: 14, h: 22 }], f: [
      P(FR, { hy: 166, l1: [259, 259], l2: [101, 101], a1: { x: 80, y: 162, b: 1 }, a2: { x: 120, y: 162, b: -1 } }),
      P(FR, { hy: 171, l1: [263, 263], l2: [97, 97], a1: { x: 80, y: 162, b: 1 }, a2: { x: 120, y: 162, b: -1 } })] },
    pauza: { d: 2500, hold: 0, f: [P(FR, { hy: 114, a1: [200, 185], a2: [160, 175] }), P(FR, { hy: 113, a1: [202, 186], a2: [158, 174] })] }
  };

  /* ---------- cinematică ---------- */
  function solve(root, spec, L1, L2) {
    if (Array.isArray(spec)) {
      const s = spec[2] == null ? 1 : spec[2];
      const d1 = dir(spec[0]), d2 = dir(spec[1]);
      const j = [root[0] + L1 * s * d1[0], root[1] + L1 * s * d1[1]];
      return { j, e: [j[0] + L2 * s * d2[0], j[1] + L2 * s * d2[1]], a: [spec[0], spec[1]], s };
    }
    const dx = spec.x - root[0], dy = spec.y - root[1];
    let d = Math.hypot(dx, dy);
    d = Math.max(Math.abs(L1 - L2) + .01, Math.min(L1 + L2 - .01, d));
    const base = Math.atan2(dy, dx);
    const cosA = Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d)));
    const ang = base + (spec.b || 1) * Math.acos(cosA);
    const j = [root[0] + L1 * Math.cos(ang), root[1] + L1 * Math.sin(ang)];
    const e = [root[0] + d * Math.cos(base), root[1] + d * Math.sin(base)];
    const toA = (p, q) => Math.atan2(q[0] - p[0], -(q[1] - p[1])) / R;
    return { j, e, a: [toA(root, j), toA(j, e)], s: 1 };
  }

  function skeleton(p) {
    const H = [p.hx, p.hy], td = dir(p.t), pd = dir(p.t + 90);
    const S = [H[0] + L.T * td[0], H[1] + L.T * td[1]];
    const front = p.v === "f";
    const hw = front ? 7 : 0, sw = front ? 12 : 0;
    const H1 = [H[0] - pd[1] * 0 - hw * Math.cos(p.t * R), H[1] - hw * Math.sin(p.t * R)];
    const H2 = [H[0] + hw * Math.cos(p.t * R), H[1] + hw * Math.sin(p.t * R)];
    const S1 = [S[0] - sw * Math.cos(p.t * R), S[1] - sw * Math.sin(p.t * R)];
    const S2 = [S[0] + sw * Math.cos(p.t * R), S[1] + sw * Math.sin(p.t * R)];
    const hd = dir(p.t + (p.h || 0));
    const head = [S[0] + L.NECK * hd[0], S[1] + L.NECK * hd[1]];
    const mid = [(H[0] + S[0]) / 2 + pd[0] * (p.c || 0), (H[1] + S[1]) / 2 + pd[1] * (p.c || 0)];
    return { H, S, H1, H2, S1, S2, head, mid,
      a1: solve(S1, p.a1, L.UA, L.FA), a2: solve(S2, p.a2, L.UA, L.FA),
      l1: solve(H1, p.l1, L.TH, L.SH), l2: solve(H2, p.l2, L.TH, L.SH) };
  }

  // interpolează două poze
  function mix(p, q, t) {
    const o = { v: p.v, hand: q.hand || p.hand };
    ["hx", "hy", "c", "br"].forEach(k => o[k] = lerp(p[k] || 0, q[k] || 0, t));
    ["t", "h"].forEach(k => o[k] = lerpA(p[k] || 0, q[k] || 0, t));
    o.fs1 = lerp(p.fs1 || 4.5, q.fs1 || 4.5, t);
    o.fs2 = lerp(p.fs2 || 4.5, q.fs2 || 4.5, t);
    const sp = skeleton(p), sq = skeleton(q);
    ["a1", "a2", "l1", "l2"].forEach(k => {
      const A1 = p[k], B1 = q[k];
      if (!Array.isArray(A1) && !Array.isArray(B1)) {
        o[k] = { x: lerp(A1.x, B1.x, t), y: lerp(A1.y, B1.y, t), b: t < .5 ? A1.b : B1.b };
      } else {
        o[k] = [lerpA(sp[k].a[0], sq[k].a[0], t), lerpA(sp[k].a[1], sq[k].a[1], t), lerp(sp[k].s, sq[k].s, t)];
      }
    });
    return o;
  }

  /* ---------- desen: personaj ilustrat ---------- */
  const NS = "http://www.w3.org/2000/svg";
  const el = (n, a) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); return e; };
  const PAL = {
    skin: "#eab98d", skinB: "#b88a66", hair: "#2a1c14",
    top: "#cf4a31", topB: "#8e3020", topHi: "#e2654a",
    pants: "#5a6584", pantsB: "#3b4360",
    shoe: "#f2ece4", shoeB: "#b5ab9f", belt: "#e9b44c",
    floor: "#3a2f29", prop: "#6a5547", propHi: "#7d6555"
  };
  const W = { ua: 11, fa: 9.5, th: 15.5, sh: 12.5 };

  function build(svg, props, view) {
    svg.setAttribute("viewBox", "0 0 200 200");
    svg.innerHTML = "";
    const C = PAL;
    const root = el("g", {});
    svg.appendChild(root);
    root.appendChild(el("line", { x1: 14, y1: G + 6, x2: 186, y2: G + 6, stroke: C.floor, "stroke-width": 2, "stroke-linecap": "round", opacity: .8 }));
    const shadow = el("ellipse", { cy: G + 6, rx: 34, ry: 4.5, fill: "#000", opacity: .35 });
    root.appendChild(shadow);
    (props || []).forEach(p => {
      if (p.k === "wall") { root.appendChild(el("rect", { x: p.x - 5, y: 26, width: 9, height: G + 6 - 26, fill: C.prop, rx: 3 })); }
      if (p.k === "chair") {
        root.appendChild(el("rect", { x: p.x + 3, y: p.y - 42, width: 5, height: 44, fill: C.prop, rx: 2 }));
        root.appendChild(el("rect", { x: p.x + 3, y: p.y, width: 5, height: G + 6 - p.y, fill: C.prop }));
        root.appendChild(el("rect", { x: p.x + p.w - 8, y: p.y, width: 5, height: G + 6 - p.y, fill: C.prop }));
        root.appendChild(el("rect", { x: p.x, y: p.y - 2, width: p.w, height: 8, fill: C.propHi, rx: 3 }));
      }
      if (p.k === "block") root.appendChild(el("rect", { x: p.x, y: G + 6 - p.h, width: p.w, height: p.h, fill: C.propHi, rx: 3 }));
    });
    const seg = (c, w) => el("line", { stroke: c, "stroke-width": w, "stroke-linecap": "round" });
    const limb = (cU, cL, wU, wL, cEnd, wEnd) => {
      const g = el("g", {}); const u = seg(cU, wU), l = seg(cL, wL), e = seg(cEnd, wEnd);
      g.appendChild(u); g.appendChild(l); g.appendChild(e); return { g, u, l, e };
    };
    const front = view === "f";
    const P = {
      shadow,
      l1: limb(C.pants, C.pants, W.th, W.sh, C.shoe, 7.5),
      l2: limb(front ? C.pants : C.pantsB, front ? C.pants : C.pantsB, W.th, W.sh, front ? C.shoe : C.shoeB, 7.5),
      a1: limb(C.top, C.top, W.ua, W.fa, C.skin, 9),
      a2: limb(front ? C.top : C.topB, front ? C.top : C.topB, W.ua, W.fa, front ? C.skin : C.skinB, 9),
      hips: el("path", { fill: C.pants, stroke: C.pants, "stroke-width": 4, "stroke-linejoin": "round" }),
      torso: el("path", { fill: C.top, stroke: C.top, "stroke-width": 4, "stroke-linejoin": "round" }),
      lapel: el("path", { fill: "none", stroke: C.topB, "stroke-width": 2, "stroke-linecap": "round", opacity: .8 }),
      belt: seg(C.belt, 5.5), tail: seg(C.belt, 3.5),
      neck: seg(C.skin, 8),
      hair: el("circle", { r: 11.6, fill: C.hair }),
      head: el("circle", { r: 10.6, fill: C.skin }),
      e1: el("circle", { r: 1.4, fill: C.hair }), e2: el("circle", { r: 1.4, fill: C.hair }),
      breath: el("circle", { fill: C.belt, opacity: .3, r: 0 })
    };
    const order = front
      ? ["l1", "l2", "hips", "torso", "lapel", "belt", "tail", "breath", "a1", "a2", "neck", "hair", "head", "e1", "e2"]
      : ["l2", "a2", "hips", "l1", "torso", "lapel", "belt", "tail", "breath", "neck", "hair", "head", "e1", "a1"];
    order.forEach(k => root.appendChild(P[k].g || P[k]));
    if (!front) P.e2.style.display = "none";
    return { root, parts: P, C };
  }

  const setL = (ln, a, b) => { ln.setAttribute("x1", a[0].toFixed(1)); ln.setAttribute("y1", a[1].toFixed(1)); ln.setAttribute("x2", b[0].toFixed(1)); ln.setAttribute("y2", b[1].toFixed(1)); };
  const add = (a, d, k) => [a[0] + d[0] * k, a[1] + d[1] * k];

  function draw(ctx, p) {
    const s = skeleton(p), P = ctx.parts, front = p.v === "f";
    const td = dir(p.t), pd = dir(p.t + 90);
    // membre
    const leg = (L, root, sol, side) => {
      setL(L.u, root, sol.j); setL(L.l, sol.j, sol.e);
      const fa = front ? sol.a[1] + (side < 0 ? 60 : -60) : sol.a[1] - 90;
      setL(L.e, add(sol.e, dir(fa), -1.5), add(sol.e, dir(fa), front ? 6 : 9));
    };
    leg(P.l1, s.H1, s.l1, -1); leg(P.l2, s.H2, s.l2, 1);
    const arm = (A, root, sol, fs) => {
      setL(A.u, root, sol.j); setL(A.l, sol.j, sol.e);
      const r = (fs || 4.5) * 2;
      A.e.setAttribute("stroke-width", r.toFixed(1));
      const ha = sol.a[1];
      if (p.hand === "p") setL(A.e, add(sol.e, dir(ha), 1), add(sol.e, dir(ha), 5));
      else setL(A.e, add(sol.e, dir(ha), 1.5), add(sol.e, dir(ha), 2));
    };
    arm(P.a1, s.S1, s.a1, p.fs1); arm(P.a2, s.S2, s.a2, p.fs2);
    // trunchi
    const ws = front ? 16 : 10, wh = front ? 13.5 : 9, wm = front ? 13 : 9.5;
    const Sa = add(s.S, pd, ws), Sb = add(s.S, pd, -ws), Ha = add(s.H, pd, wh), Hb = add(s.H, pd, -wh);
    const Ma = add(s.mid, pd, wm), Mb = add(s.mid, pd, -wm);
    const f = v => v[0].toFixed(1) + "," + v[1].toFixed(1);
    const Sa2 = add(Sa, td, -3), Sb2 = add(Sb, td, -3);
    P.torso.setAttribute("d", `M${f(Sa2)} Q${f(Ma)} ${f(Ha)} L${f(Hb)} Q${f(Mb)} ${f(Sb2)} Q${f(add(s.S, td, 4))} ${f(Sa2)}Z`);
    const Hl = add(add(s.H, pd, wh + 1), td, 3), Hr = add(add(s.H, pd, -wh - 1), td, 3);
    const Hd = add(s.H, td, -8);
    P.hips.setAttribute("d", `M${f(Hl)} L${f(Hr)} L${f(add(Hd, pd, -wh + 2))} L${f(add(Hd, pd, wh - 2))}Z`);
    if (front) P.lapel.setAttribute("d", `M${f(add(s.S, pd, -6))} L${f(add(s.mid, pd, 1))} M${f(add(s.S, pd, 6))} L${f(add(s.mid, pd, -1))}`);
    else P.lapel.setAttribute("d", `M${f(add(s.S, pd, ws - 3))} Q${f(add(s.mid, pd, wm - 2))} ${f(add(s.H, pd, wh - 2))}`);
    const B = add(s.H, td, 7);
    setL(P.belt, add(B, pd, wh + 1.5), add(B, pd, -wh - 1.5));
    if (front) setL(P.tail, add(B, pd, -5), add(add(B, pd, -8), td, -12));
    else setL(P.tail, add(B, pd, -wh), add(add(B, pd, -wh - 4), td, -12));
    // cap
    const hd = dir(p.t + (p.h || 0)), fw = dir(p.t + (p.h || 0) + 90);
    setL(P.neck, s.S, add(s.S, hd, 6));
    const hc = s.head;
    const hairC = front ? add(hc, hd, 2.6) : add(add(hc, hd, 1.6), fw, -2.6);
    P.hair.setAttribute("cx", hairC[0]); P.hair.setAttribute("cy", hairC[1]);
    const headC = front ? add(hc, hd, -0.6) : add(hc, fw, 0.8);
    P.head.setAttribute("cx", headC[0]); P.head.setAttribute("cy", headC[1]);
    if (front) {
      const e = add(headC, hd, 1);
      const a = add(e, fw, -3.6), b = add(e, fw, 3.6);
      P.e1.setAttribute("cx", a[0]); P.e1.setAttribute("cy", a[1]); P.e2.setAttribute("cx", b[0]); P.e2.setAttribute("cy", b[1]);
    } else {
      const e = add(add(headC, fw, 6), hd, 1.8);
      P.e1.setAttribute("cx", e[0]); P.e1.setAttribute("cy", e[1]);
    }
    // umbra + respirație
    P.shadow.setAttribute("cx", ((s.l1.e[0] + s.l2.e[0] + s.H[0]) / 3).toFixed(1));
    P.breath.setAttribute("r", p.br || 0);
    const bc = add(s.mid, td, -4);
    P.breath.setAttribute("cx", bc[0]); P.breath.setAttribute("cy", bc[1]);
  }

  /* ---------- motor de animație ---------- */
  const live = new Set();
  let raf = null;
  function loop(now) {
    live.forEach(a => {
      if (!a.svg.isConnected) { live.delete(a); return; }
      if (a.paused) return;
      const n = a.def.f.length;
      if (n < 2) { draw(a.ctx, a.def.f[0]); return; }
      const durs = Array.isArray(a.def.d) ? a.def.d : a.def.f.map(() => a.def.d || 900);
      const hold = a.def.hold == null ? 250 : a.def.hold;
      const seg = durs.map(d => d + hold), total = seg.reduce((x, y) => x + y, 0);
      let tt = ((now - a.t0) * a.speed) % total, i = 0;
      while (tt > seg[i]) { tt -= seg[i]; i++; }
      const k = tt < hold ? 0 : ease((tt - hold) / durs[i]);
      draw(a.ctx, mix(a.def.f[i], a.def.f[(i + 1) % n], k));
    });
    raf = live.size ? requestAnimationFrame(loop) : null;
  }

  function mount(svg, key, opt) {
    opt = opt || {};
    const def = A[key] || A.pauza;
    const ctx = build(svg, def.props, def.f[0].v);
    if (opt.mirror) ctx.root.setAttribute("transform", "translate(200,0) scale(-1,1)");
    const a = { svg, def, ctx, t0: performance.now(), speed: opt.speed || 1, paused: false };
    draw(ctx, def.f[0]);
    // oprește animațiile vechi din același SVG
    live.forEach(x => { if (x.svg === svg) live.delete(x); });
    live.add(a);
    if (!raf) raf = requestAnimationFrame(loop);
    return a;
  }

  window.KFAnim = { mount, has: k => !!A[k], list: () => Object.keys(A),
    pose: (svg, key, i) => { const d = A[key]; const c = build(svg, d.props, d.f[0].v); draw(c, d.f[i || 0]); } };
})();

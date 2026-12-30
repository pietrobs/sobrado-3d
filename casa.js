{
const F = 3.06, TOPO = 5.86, E = 5.94, K = .36; // piso superior, topo das paredes, beiral, inclinação do telhado
// ---------- terreno ----------
const chao = (m, X, Y, w, d, h = 0) => caixa('base', m, X, Y, h - .12, w, d, .12);
chao('grama', -45, -45, 100, 65, -.03); chao('calcada', -45, 20, 100, 1.6, 0); for (let x = -44; x < 55; x += 1.5) caixa('base', 'terraJ', x, 20, -.004, .015, 1.6, .006); caixa('base', 'calcada', -45, 21.55, -.1, 100, .14, .12); chao('asfalto', -45, 21.6, 100, 7, -.08); chao('grama', -45, 28.6, 100, 40, -.03);
chao('grama', 0, 0, 10, 20, .0); chao('deck', 0, 0, 8, 3, .1); caixa('base', 'lajota', 0, 3, -.05, 8, 3, .15); chao('lajota', 5, 11, 5, 5, .05);
for (let i = 0; i < 9; i++) chao('lajota', 8.6 + (i % 2) * .1, .4 + i * 1.15, .75, .85, .04);
for (let i = 0; i < 5; i++) chao('lajota', 3.5, 16.12 + i * .78, 1.35, .64, .05);
for (let i = 0; i < 7; i++) for (let j = 0; j < 6; j++) chao('calcada', 5.12 + i * .69, 16.05 + j * .66, .6, .57, .035);
// muros
const muro = (g, X, Y, w, d) => { caixa(g, 'reboco', X, Y, 0, w, d, 2); caixa(g, 'pedra', X - .02, Y - .02, 0, w + .04, d + .04, .5); caixa(g, 'barro', X - .06, Y - .06, 2, w + .12, d + .12, .06); };
muro('muroO', -.12, 0, .1, 3); muro('muroE', 10, 0, .12, 16); muro('muroN', -.12, -.12, 10.24, .12);

// ---------- térreo ----------
caixa('terreo', 'assoalho', 0, 6, -.02, 8, 5, .12); caixa('terreo', 'assoalho', 0, 11, -.02, 5, 5, .12);
const W = [.7, 2.7, .95, 2.15], P = [3.75, 4.65, 0, 2.15];
parede('terreo', 'reboco', 0, 3, 0, 16, 0, 3.06);
parede('terreo', 'interno', 0, 16, 5, 16, 0, 2.8, [W, P]);
parede('terreo', 'interno', 5, 11, 5, 16, 0, 2.8, [[12.2, 13, 0, 2.12]]);
parede('terreo', 'reboco', 5, 11, 8, 11, 0, 2.8);
parede('terreo', 'reboco', 8, 3, 8, 11, 0, 2.8, [[6.5, 9, 1.12, 2.2], [9.8, 10.6, 1.5, 2.2]]);
parede('terreo', 'interno', 6, 9.4, 8, 9.4, 0, 2.8, [[6.15, 6.85, 0, 2.12]]); parede('terreo', 'interno', 6, 9.4, 6, 11, 0, 2.8);
parede('terreo', 'interno', 0, 11.4, 3.4, 11.4, 0, 2.8); parede('terreo', 'interno', 3.4, 11.4, 3.4, 16, 0, 2.8, [[11.65, 12.4, 0, 2.12], [13.4, 14.2, 0, 2.12]]);
parede('terreo', 'interno', 1.7, 11.4, 1.7, 13.1, 0, 2.8); parede('terreo', 'interno', 1.7, 13.1, 3.4, 13.1, 0, 2.8);
// revestimento de pedra: frente, garagem e cunhais
parede('terreo', 'pedra', -.06, 16.1, 5.1, 16.1, 0, 2.72, [W, P], .1); parede('terreo', 'pedra', 5.1, 11.1, 5.1, 16.14, 0, 1, [[12.2, 13, 0, 1]], .08);
caixa('terreo', 'pedra', 8.06, 2.9, 0, .08, 8.1, .7); caixa('terreo', 'pedra', -.08, 2.86, 0, .34, .34, 2.8); caixa('terreo', 'pedra', 9.5, 15.62, 0, .45, .45, 2.5); caixa('terreo', 'pedra', 9.6, 11, 0, .36, .36, 2.5);
janela('terreo', 'x', 16.05, .7, 2.7, 0, .95, 2.15, { n: 3, fora: 1, larg: .5 }); janela('terreo', 'y', 8, 6.5, 9, 0, 1.12, 2.2, { n: 3 }); janela('terreo', 'y', 8, 9.8, 10.6, 0, 1.5, 2.2, { barra: false });
porta('terreo', 'x', 16.04, 3.75, 4.65, 0, 'madeira'); porta('terreo', 'y', 5, 12.2, 13, 0, 'madeira'); porta('terreo', 'x', 9.4, 6.15, 6.85, 0); porta('terreo', 'y', 3.4, 11.65, 12.4, 0); porta('terreo', 'y', 3.4, 13.4, 14.2, 0);
// verga de madeira sobre a porta, vigas da garagem e do gourmet
caixa('terreo', 'escura', 3.55, 16.13, 2.17, 1.3, .1, .2); caixa('terreo', 'escura', .55, 16.13, 2.17, 2.3, .08, .16);
caixa('sup', 'escura', 5, 15.72, 2.5, 5, .24, .3); caixa('sup', 'escura', 9.66, 11, 2.5, .24, 5, .24); for (const y of [12.3, 13.5, 14.7]) caixa('sup', 'escura', 5, y, 2.58, 5, .12, .2);
caixa('sup', 'escura', 0, 2.9, 2.5, 8, .24, .32); for (let x = .8; x < 8; x += 1.05) caixa('sup', 'escura', x, 3.1, 2.62, .11, 2.85, .18);
for (const [a, b] of [[.26, 1], [7.94, 7.2]]) viga('sup', 'escura', V(a, 3.02, 1.75), V(b, 3.02, 2.52), .14, .14);
// escada
for (let i = 0; i < 9; i++) caixa('terreo', 'clara', 1.08, 8.15 + i * .25, .1 + i * .165, .98, .29, .06), caixa('terreo', 'interno', 1.08, 8.17 + i * .25, .1, .98, .25, .02 + i * .165);
caixa('terreo', 'clara', .08, 10.4, 1.56, 1.98, .92, .06); caixa('terreo', 'interno', .08, 10.42, .1, 1.98, .9, 1.46);
for (let i = 0; i < 8; i++) caixa('terreo', 'clara', .08, 10.13 - i * .25, 1.74 + i * .165, .95, .29, .06), caixa('terreo', 'interno', .08, 10.15 - i * .25, .1, .95, .25, 1.64 + i * .165);
for (let i = 0; i < 9; i++) caixa('terreo', 'escura', 2.02, 8.25 + i * .25, .2 + i * .165, .035, .035, .9); viga('terreo', 'escura', V(2.04, 8.2, 1.12), V(2.04, 10.45, 2.6), .06, .07);

// ---------- laje e pavimento superior ----------
for (const [x, y, w, d] of [[0, 3, 8, 5.15], [2.1, 8.15, 5.9, 3.25], [0, 11.4, 8, 4.6]]) { caixa('sup', 'interno', x, y, 2.8, w, d, .2); caixa('sup', 'assoalho', x, y, 3, w, d, .06); }
caixa('sup', 'escura', -.02, 2.88, 2.84, 8.1, .06, .22); caixa('sup', 'escura', 8.07, 2.9, 2.84, .05, 8.1, .22);
const J1 = [.9, 3.1, .95, 2.25], J2 = [4.9, 7.1, .95, 2.25];
parede('sup', 'reboco', 0, 3, 0, 16, F, TOPO); parede('sup', 'reboco', 0, 16, 8, 16, F, TOPO, [J1, J2]);
parede('sup', 'reboco', 0, 3, 8, 3, F, TOPO, [[1.4, 2.6, 1.4, 2.25], [4.1, 6.7, .5, 2.25]]);
parede('sup', 'reboco', 8, 3, 8, 16, F, TOPO, [[7.3, 9, .95, 2.25], [9.9, 10.8, 1.4, 2.25], [12.3, 13.3, 1.2, 2.25]]);
for (const [x, y] of [[-.05, 15.93], [7.85, 15.93], [7.85, 2.88]]) caixa('sup', 'pedra', x, y, F - .2, .22, .22, TOPO - F + .2);
parede('sup', 'interno', 3.4, 3, 3.4, 7, F, TOPO, [[5.2, 5.9, 0, 2.12]]); parede('sup', 'interno', 0, 5, 3.4, 5, F, TOPO, [[2.4, 3.1, 0, 2.12]]); parede('sup', 'interno', 0, 7, 8, 7, F, TOPO, [[3.6, 4.4, 0, 2.12]]);
parede('sup', 'interno', 0, 11.4, 8, 11.4, F, TOPO, [[2.95, 3.75, 0, 2.12], [4.25, 5.05, 0, 2.12]]); parede('sup', 'interno', 4, 11.4, 4, 16, F, TOPO);
parede('sup', 'interno', 5.7, 9.3, 8, 9.3, F, TOPO, [[5.95, 6.65, 0, 2.12]]); parede('sup', 'interno', 5.7, 9.3, 5.7, 11.4, F, TOPO);
for (let y = 8.3; y < 11.35; y += .14) caixa('sup', 'escura', 2.1, y, F, .03, .03, .95); caixa('sup', 'escura', 2.07, 8.22, F + .95, .09, 3.15, .06); for (const y of [8.2, 11.27]) caixa('sup', 'escura', 2.06, y, F, .1, .1, 1.08);
janela('sup', 'x', 16.02, .9, 3.1, F, .95, 2.25, { n: 4, fora: 1, larg: .62 }); janela('sup', 'x', 16.02, 4.9, 7.1, F, .95, 2.25, { n: 4, fora: 1, larg: .62 });
janela('sup', 'x', 2.98, 1.4, 2.6, F, 1.4, 2.25, { barra: false }); janela('sup', 'x', 2.98, 4.1, 6.7, F, .5, 2.25, { n: 4, fora: -1, larg: .6 });
janela('sup', 'y', 8.02, 7.3, 9, F, .95, 2.25, { n: 3, fora: 1, larg: .5 }); janela('sup', 'y', 8.02, 9.9, 10.8, F, 1.4, 2.25, { barra: false }); janela('sup', 'y', 8.02, 12.3, 13.3, F, 1.2, 2.25, { fora: 1, larg: .45 });
for (const [e, c, a, b] of [['y', 3.4, 5.2, 5.9], ['x', 5, 2.4, 3.1], ['x', 7, 3.6, 4.4], ['x', 11.4, 2.95, 3.75], ['x', 11.4, 4.25, 5.05], ['x', 9.3, 5.95, 6.65]]) porta('sup', e, c, a, b, F);

// ---------- telhado cerâmico ----------
const telhas = { sup: [], telhado: [] };
// O = canto do beiral, U = direção do beiral, S = direção de subida
function agua(g, O, U, L, S, C, manter) {
  const u = U.clone().normalize(), v = S.clone().normalize(); let n = u.clone().cross(v); if (n.y < 0) n.negate(); const w = u.clone().cross(n);
  for (const [m, e, o] of [['forro', .05, -.09], ['barro', .05, -.03]]) { const b = uvMundo(new T3.BoxGeometry(L, e, C), m); b.applyMatrix4(new T3.Matrix4().makeBasis(u, n, w).setPosition(O.clone().addScaledVector(u, L / 2).addScaledVector(v, C / 2).addScaledVector(n, o))); por(g, m, b); }
  const x = v.clone().cross(n), nu = Math.round(L / .2), nv = Math.ceil((C - .1) / .37); for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = (i + .5) * L / nu, b = Math.min(j * .37 + .16, C - .16); const p = O.clone().addScaledVector(u, a).addScaledVector(v, b); if (manter && !manter(p.x + 5, p.z + 10)) continue; const vv = v.clone().addScaledVector(n, -.05).normalize(), nn = x.clone().cross(vv); telhas[g].push(new T3.Matrix4().makeBasis(x, vv, nn).setPosition(p.addScaledVector(n, .012))); }
}
const cumeeira = (g, A, B) => { const d = B.clone().sub(A), L = d.length(); d.normalize(); const n = new T3.Vector3(0, 1, 0), x = d.clone().cross(n); for (let t = .18; t < L; t += .36) telhas[g].push(new T3.Matrix4().makeBasis(x.clone().multiplyScalar(1.35), d, n.clone().multiplyScalar(1.35)).setPosition(A.clone().addScaledVector(d, Math.min(t, L - .18)))); };
const R = Math.hypot(1, K), bf = .5, alto = E + 6.5 * K, up = (d) => new T3.Vector3(0, K, d);
agua('telhado', V(0, 16 + bf, E - bf * K), new T3.Vector3(1, 0, 0), 4, up(-1), (6.5 + bf) * R);
agua('telhado', V(4, 16, E), new T3.Vector3(1, 0, 0), 4.35, up(-1), 6.5 * R, (X, Y) => X > 8.02 || (16 - Y) * K > .62 * (2 - Math.abs(X - 6)) - .1);
agua('telhado', V(0, 3 - bf, E - bf * K), new T3.Vector3(1, 0, 0), 8.35, up(1), (6.5 + bf) * R);
cumeeira('telhado', V(0, 9.5, alto + .03), V(8.35, 9.5, alto + .03));
// frontão sobre o Quarto 3
const KF = .62, HF = E + 2 * KF, RF = Math.hypot(1, KF);
for (const s of [-1, 1]) { const l = s < 0 ? 1.93 : 2.35; agua('telhado', V(6 + s * l, 16.5, E + (2 - l) * KF), new T3.Vector3(0, 0, -1), 3.9, new T3.Vector3(-s, KF, 0), l * RF); viga('telhado', 'escura', V(6 + s * 2.38, 16.5, E - .38 * KF - .1), V(6, 16.5, HF - .1), .06, .2); }
agua('telhado', V(3.65, 16.5, E - .35 * KF), new T3.Vector3(0, 0, -1), .42, new T3.Vector3(1, KF, 0), .44 * RF);
cumeeira('telhado', V(6, 16.5, HF + .03), V(6, 12.7, HF + .03));
prisma('telhado', 'reboco', [V(4, 16.07, E - .1), V(8.07, 16.07, E - .1), V(6, 16.07, HF - .06)], new T3.Vector3(0, 0, -.14));
viga('telhado', 'escura', V(4.7, 16.32, E + .28), V(7.3, 16.32, E + .28), .1, .13); viga('telhado', 'escura', V(6, 16.32, E + .28), V(6, 16.32, HF - .1), .1, .12); viga('telhado', 'escura', V(6, 16.32, E + .34), V(5.35, 16.32, E + .74), .08, .1); viga('telhado', 'escura', V(6, 16.32, E + .34), V(6.65, 16.32, E + .74), .08, .1);
for (const x of [0, 8]) prisma('telhado', 'reboco', [V(x + (x ? .075 : -.075), 3, E - .1), V(x + (x ? .075 : -.075), 16, E - .1), V(x + (x ? .075 : -.075), 9.5, alto - .08)], new T3.Vector3(x ? -.15 : .15, 0, 0));
for (const s of [1, -1]) viga('telhado', 'escura', V(8.36, 9.5 + s * 7, E - bf * K - .1), V(8.36, 9.5, alto - .1), .05, .18);
for (const [m, z] of [[6.5, .5]]) { caixa('telhado', 'escura', 8.06, 9.5 - .3, E + .75, .05, .6, .7); for (let i = 0; i < 6; i++) caixa('telhado', 'madeira', 8.09, 9.5 - .25, E + .82 + i * .1, .05, .5, .05); }
// caibros aparentes e tábua de beiral
const cab = (g, X, Y, s, h, k, L) => viga(g, 'escura', V(X, Y, h - .13), V(X, Y - s * L, h + L * k - .13), .07, .12);
for (let x = .15; x < 4; x += .48) cab('telhado', x, 16 + bf - .04, 1, E - bf * K, K, .42); for (let x = .15; x < 8.3; x += .48) cab('telhado', x, 3 - bf + .04, -1, E - bf * K, K, .42);
for (const x of [8.3, 8.18]) for (let y = 13; y < 16.4; y += .5) viga('telhado', 'escura', V(8.32, y, E - .35 * KF - .12), V(8.06, y, E - .06 * KF - .12), .07, .11);
caixa('telhado', 'forro', 0, 3, TOPO, 8, 13, .04);
// telhado baixo: garagem e beiral da entrada
const KB = .3, RB = Math.hypot(1, KB), hb = 2.84, ub = new T3.Vector3(0, KB, -1);
agua('sup', V(8.08, 16.5, hb), new T3.Vector3(1, 0, 0), 1.9, ub, 5.5 * RB); agua('sup', V(0, 16.5, hb), new T3.Vector3(1, 0, 0), 8.08, ub, .52 * RB);
prisma('sup', 'reboco', [V(9.98, 11, 2.7), V(9.98, 16, 2.7), V(9.98, 11, hb + 5.4 * KB)], new T3.Vector3(-.1, 0, 0)); caixa('sup', 'reboco', 8.08, 11, 2.7, 1.9, .1, hb + 5.45 * KB - 2.75);
for (let x = .15; x < 10; x += .52) cab('sup', x, 16.46, 1, hb, KB, .55); for (const x of [.25, 3.4, 5.02, 7.4]) { viga('sup', 'escura', V(x, 16.17, 2.2), V(x, 16.44, 2.66), .08, .09); caixa('sup', 'escura', x - .045, 16.12, 2.1, .09, .07, .62); }
// chaminé
caixa('sup', 'tijolo', 7.28, 3.12, 2.8, .62, .62, TOPO - 2.8); caixa('telhado', 'tijolo', 7.28, 3.12, TOPO, .62, .62, 2.35); caixa('telhado', 'pedra', 7.2, 3.04, 8.2, .78, .78, .12); for (const [x, y] of [[7.24, 3.08], [7.84, 3.08], [7.24, 3.68], [7.84, 3.68]]) caixa('telhado', 'tijolo', x, y, 8.32, .1, .1, .22); caixa('telhado', 'barro', 7.16, 3, 8.54, .86, .86, .07);
// instâncias das telhas
const tg = new T3.CylinderGeometry(.082, .1, .42, 7, 1, true, -Math.PI / 2, Math.PI), cs = ['#b9603a', '#a9512f', '#c56f45', '#9c4a2c', '#b5583a', '#cc7d52'];
for (const g in telhas) { const me = new T3.InstancedMesh(tg, M.telha, telhas[g].length), c = new T3.Color(); telhas[g].forEach((m, i) => { me.setMatrixAt(i, m); me.setColorAt(i, c.set(cs[Math.floor(rnd() * cs.length)]).multiplyScalar(.88 + rnd() * .2)); }); me.castShadow = me.receiveShadow = true; me.frustumCulled = false; G[g].add(me); }
}

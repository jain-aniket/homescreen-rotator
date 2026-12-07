// Illustrated stand-in "photos". Landscape canvas is 1600x1000.
const W = 1600, H = 1000;
function grad(id, stops, vertical = true) {
  return `<linearGradient id="${id}" x1="0" y1="0" x2="${vertical ? 0 : 1}" y2="${vertical ? 1 : 0}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient>`;
}
function hills(y, amp, color, seed, n = 6) {
  let d = `M0 ${H} L0 ${y}`;
  for (let i = 0; i <= n; i++) {
    const x = (i / n) * W, yy = y - amp * Math.abs(Math.sin(seed + i * 1.7)) ;
    d += ` Q${x - W / n / 2} ${yy - amp * 0.6} ${x} ${yy}`;
  }
  return `<path d="${d} L${W} ${H}Z" fill="${color}"/>`;
}
// Flat illustrated person. Returns svg + approximate pose keypoints.
function person(cx, feet, h, c) {
  const s = h / 100, head = cx, hy = feet - 88 * s;
  const kp = {nose:[cx, hy+2*s], lEye:[cx-2.2*s, hy-1*s], rEye:[cx+2.2*s, hy-1*s], lSh:[cx-9*s, feet-74*s], rSh:[cx+9*s, feet-74*s],
    lEl:[cx-13*s, feet-58*s], rEl:[cx+15*s, feet-60*s], lWr:[cx-14*s, feet-44*s], rWr:[cx+21*s, feet-48*s],
    lHip:[cx-6*s, feet-44*s], rHip:[cx+6*s, feet-44*s], lKn:[cx-7*s, feet-22*s], rKn:[cx+7*s, feet-22*s], lAn:[cx-8*s, feet-2*s], rAn:[cx+8*s, feet-2*s]};
  const L = (a, b, w, col) => `<line x1="${kp[a][0]}" y1="${kp[a][1]}" x2="${kp[b][0]}" y2="${kp[b][1]}" stroke="${col}" stroke-width="${w * s}" stroke-linecap="round"/>`;
  const svg = `
    ${L("lHip","lKn",6.5,c.pants)}${L("lKn","lAn",6,c.pants)}${L("rHip","rKn",6.5,c.pants)}${L("rKn","rAn",6,c.pants)}
    <ellipse cx="${cx-9*s}" cy="${feet}" rx="${5*s}" ry="${2*s}" fill="#2a2a2a"/><ellipse cx="${cx+9*s}" cy="${feet}" rx="${5*s}" ry="${2*s}" fill="#2a2a2a"/>
    <path d="M${cx-10*s} ${feet-76*s} Q${cx} ${feet-80*s} ${cx+10*s} ${feet-76*s} L${cx+8*s} ${feet-42*s} L${cx-8*s} ${feet-42*s}Z" fill="${c.shirt}"/>
    ${L("lSh","lEl",5,c.shirt)}${L("lEl","lWr",4.2,c.skin)}${L("rSh","rEl",5,c.shirt)}${L("rEl","rWr",4.2,c.skin)}
    <rect x="${cx-2.5*s}" y="${hy+6*s}" width="${5*s}" height="${6*s}" fill="${c.skin}"/>
    <ellipse cx="${cx}" cy="${hy}" rx="${7*s}" ry="${8.5*s}" fill="${c.skin}"/>
    <circle cx="${cx-2.6*s}" cy="${hy+0.5*s}" r="${0.75*s}" fill="#2b1d16"/><circle cx="${cx+2.6*s}" cy="${hy+0.5*s}" r="${0.75*s}" fill="#2b1d16"/>
    <path d="M${cx-2.2*s} ${hy+4*s} Q${cx} ${hy+5.8*s} ${cx+2.2*s} ${hy+4*s}" stroke="#7a3b2a" stroke-width="${0.6*s}" fill="none" stroke-linecap="round"/>
    <path d="M${cx-7.4*s} ${hy-1*s} Q${cx-8*s} ${hy-11*s} ${cx} ${hy-10*s} Q${cx+8*s} ${hy-11*s} ${cx+7.4*s} ${hy-1*s} Q${cx+4*s} ${hy-6*s} ${cx-7.4*s} ${hy-1*s}Z" fill="${c.hair}"/>`;
  return {svg, kp};
}
const SCENES = {
  alps: () => `<defs>${grad("a1", [[0,"#7fb3e6"],[1,"#d9ecf7"]])}</defs><rect width="${W}" height="${H}" fill="url(#a1)"/>
    <circle cx="1250" cy="230" r="70" fill="#fff6d8"/>
    <path d="M0 700 L380 260 L560 470 L820 180 L1120 560 L1300 380 L1600 640 L1600 1000 L0 1000Z" fill="#5e7a99"/>
    <path d="M380 260 L450 340 L410 330 L370 380 L330 320Z M820 180 L900 280 L850 270 L800 320 L760 260Z" fill="#fff"/>
    ${hills(760, 90, "#3f6b54", 1)}${hills(860, 70, "#2d5240", 3)}`,
  sunset: () => `<defs>${grad("s1", [[0,"#2b1d4e"],[0.45,"#c2547a"],[0.7,"#f39a5b"],[1,"#f6c77a"]])}</defs><rect width="${W}" height="${H}" fill="url(#s1)"/>
    <circle cx="800" cy="640" r="150" fill="#ffd9a0"/><rect y="640" width="${W}" height="360" fill="#3a2c5c"/>
    ${[0,1,2,3,4,5].map(i => `<rect x="${640+i*8}" y="${670+i*42}" width="${320-i*16}" height="8" rx="4" fill="#ffcf8f" opacity="${0.8-i*0.12}"/>`).join("")}`,
  city: () => `<defs>${grad("c1", [[0,"#0f1b3d"],[1,"#3b4f8a"]])}</defs><rect width="${W}" height="${H}" fill="url(#c1)"/>
    ${Array.from({length: 22}, (_, i) => { const w = 60 + (i*37)%60, h = 220 + (i*97)%420, x = i*75; return `<rect x="${x}" y="${H-h}" width="${w}" height="${h}" fill="${i%2?"#1b2850":"#22305c"}"/>` + Array.from({length: 8}, (_, k) => `<rect x="${x+10+(k%2)*24}" y="${H-h+20+Math.floor(k/2)*40}" width="12" height="18" fill="#ffd27a" opacity="${(i+k)%3?0.85:0.2}"/>`).join(""); }).join("")}
    <circle cx="1300" cy="180" r="50" fill="#f2f0e6"/>`,
  dunes: () => `<defs>${grad("d1", [[0,"#f7d7a8"],[1,"#f2b880"]])}</defs><rect width="${W}" height="${H}" fill="url(#d1)"/>
    <circle cx="400" cy="250" r="90" fill="#fff1d6"/>${hills(620, 120, "#e09a5b", 2, 4)}${hills(760, 90, "#c97a3f", 5, 3)}${hills(880, 60, "#a85f2c", 1, 4)}`,
  forest: () => `<defs>${grad("f1", [[0,"#cfe8d5"],[1,"#8cc2a0"]])}</defs><rect width="${W}" height="${H}" fill="url(#f1)"/>
    ${Array.from({length: 26}, (_, i) => { const x = (i*67)%1650, h = 260 + (i*53)%260, b = 760 + (i%3)*60; return `<path d="M${x} ${b-h} L${x+70} ${b} L${x-70} ${b}Z" fill="${["#2f6b4a","#3e7d57","#255a3d"][i%3]}"/>`; }).join("")}
    <rect y="820" width="${W}" height="180" fill="#3a5f43"/>`,
  // Off-center hiker on a ridge: the crop engine's FULL_BODY case.
  hiker: () => { const p = person(1180, 840, 520, {skin:"#c98d64", shirt:"#e2574c", pants:"#2f3b52", hair:"#2b1d16"});
    return {svg: SCENES.alps() + `<path d="M0 1000 L0 860 Q600 800 1600 860 L1600 1000Z" fill="#26442f"/>` + p.svg, kp: p.kp}; },
  beach: () => { const p = person(420, 900, 560, {skin:"#e2b48c", shirt:"#2f7fbf", pants:"#e8dcc4", hair:"#7a4b2a"});
    return {svg: SCENES.sunset() + `<rect y="860" width="${W}" height="140" fill="#e6b98a"/>` + p.svg, kp: p.kp}; },
};
function sceneSvg(name, vb = `0 0 ${W} ${H}`, extra = "") {
  const s = SCENES[name](); const body = typeof s === "string" ? s : s.svg;
  return `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">${body}${extra}</svg>`;
}
// Crop box at a 9:20 phone aspect ratio, centered on a subject x.
function cropAround(x, h = H) { const w = h * 9 / 20; return [Math.max(0, Math.min(W - w, x - w / 2)), 0, w, h]; }

// visuals.js — Enjin Rajah Visual Lengkap (Matematik Tahun 5: Tajuk 1 – 8)

function getVisualSVG(chId, mode, index) {
  if (typeof CHAPTERS === "undefined") return "";
  const ch = CHAPTERS.find(c => c.id === chId);
  if (!ch) return "";

  const list = mode === "guided" ? ch.guided : ch.quiz;
  const item = list && list[index];
  if (!item || !item.question) return "";

  const q = item.question;
  const qLower = q.toLowerCase();

  // ================= TAJUK 1: NILAI TEMPAT =================
  if (qLower.includes("nilai tempat") || qLower.includes("nilai digit") || qLower.includes("cerakin")) {
    const numMatch = q.match(/\b(\d{5,6})\b/);
    if (numMatch) {
      const digits = numMatch[1].padStart(6, " ").split("");
      const labels = ["Ratus Ribu", "Puluh Ribu", "Ribu", "Ratus", "Puluh", "Sa"];
      let boxes = "";
      digits.forEach((d, i) => {
        if (d !== " ") {
          const x = 12 + i * 54;
          boxes += `<rect x="${x}" y="28" width="48" height="36" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>`;
          boxes += `<text x="${x + 24}" y="51" fill="#fde047" font-size="15" font-weight="bold" text-anchor="middle">${d}</text>`;
          boxes += `<text x="${x + 24}" y="18" fill="#94a3b8" font-size="8.5" text-anchor="middle">${labels[i]}</text>`;
        }
      });
      return `<div class="visual-box"><svg width="340" height="75" viewBox="0 0 340 75">${boxes}</svg></div>`;
    }
  }

  // ================= TAJUK 2: PECAHAN & PERATUS =================
  const fracMatch = q.match(/\b(\d+)\s*\/\s*(\d+)\b/);
  if (fracMatch) {
    const num = parseInt(fracMatch[1], 10);
    const den = parseInt(fracMatch[2], 10);
    if (den >= 2 && den <= 12 && num <= den) {
      const cellW = 240 / den;
      let cells = "";
      for (let i = 0; i < den; i++) {
        const fill = i < num ? "#38bdf8" : "#1e293b";
        cells += `<rect x="${20 + i * cellW}" y="22" width="${cellW}" height="34" fill="${fill}" stroke="#0f172a" stroke-width="1.5"/>`;
      }
      return `
        <div class="visual-box">
          <svg width="280" height="75" viewBox="0 0 280 75">${cells}</svg>
          <div class="visual-caption">Pecahan ${num}/${den} (${num} daripada ${den} bahagian berlorek)</div>
        </div>`;
    }
  }

  const pctSingle = q.match(/\b(\d{1,3})\s*%/);
  if (pctSingle && !qLower.includes("carta pai")) {
    const pct = Math.min(parseInt(pctSingle[1], 10), 100);
    const fillW = (pct / 100) * 240;
    return `
      <div class="visual-box">
        <svg width="280" height="72" viewBox="0 0 280 72">
          <rect x="20" y="20" width="240" height="28" rx="6" fill="#1e293b" stroke="#475569" stroke-width="1.5"/>
          <rect x="20" y="20" width="${fillW}" height="28" rx="6" fill="#10b981"/>
          <text x="140" y="38" fill="#f8fafc" font-size="12" font-weight="bold" text-anchor="middle">${pct}% daripada 100%</text>
        </svg>
      </div>`;
  }
  // ================= TAJUK 3: WANG (UNTUNG, RUGI & DISKAUN) =================
  if (qLower.includes("untung") || qLower.includes("rugi") || qLower.includes("harga kos") || qLower.includes("diskaun")) {
    const isLoss = qLower.includes("rugi") || qLower.includes("diskaun");
    const labelA = isLoss ? "Harga Asal / Kos" : "Harga Kos (Modal)";
    const labelB = isLoss ? "Harga Selepas Tolak" : "Harga Jual";
    const diffTxt = isLoss ? "Rugi / Diskaun (-)" : "Untung (+)";
    const diffCol = isLoss ? "#f43f5e" : "#10b981";
    return `
      <div class="visual-box">
        <svg width="290" height="95" viewBox="0 0 290 95">
          <rect x="20" y="20" width="140" height="24" rx="4" fill="#38bdf8"/>
          <text x="90" y="36" fill="#0f172a" font-size="10.5" font-weight="bold" text-anchor="middle">${labelA}</text>
          <rect x="20" y="54" width="${isLoss ? 105 : 195}" height="24" rx="4" fill="#fbbf24"/>
          <text x="${isLoss ? 72 : 117}" y="70" fill="#0f172a" font-size="10.5" font-weight="bold" text-anchor="middle">${labelB}</text>
          <text x="225" y="52" fill="${diffCol}" font-size="11" font-weight="bold" text-anchor="middle">${diffTxt}</text>
        </svg>
      </div>`;
  }

  // ================= TAJUK 4: MASA & WAKTU (GARIS MASA) =================
  if (qLower.includes("tempoh") || qLower.includes("waktu mula") || qLower.includes("waktu tamat") || qLower.includes("pukul") || qLower.includes("jam")) {
    const timeMatches = [...q.matchAll(/(\d{1,2}[:.]\d{2}\s*(?:a\.m\.|p\.m\.|pagi|petang|malam)?|\b\d{4}\s*jam\b)/gi)];
    const tStart = timeMatches[0] ? timeMatches[0][1] : "Waktu Mula";
    const tEnd = timeMatches[1] ? timeMatches[1][1] : "Waktu Tamat";
    return `
      <div class="visual-box">
        <svg width="295" height="82" viewBox="0 0 295 82">
          <line x1="45" y1="42" x2="250" y2="42" stroke="#38bdf8" stroke-width="3"/>
          <circle cx="45" cy="42" r="6" fill="#10b981"/>
          <circle cx="250" cy="42" r="6" fill="#f43f5e"/>
          <text x="45" y="24" fill="#34d399" font-size="10.5" font-weight="bold" text-anchor="middle">${tStart}</text>
          <text x="250" y="24" fill="#fda4af" font-size="10.5" font-weight="bold" text-anchor="middle">${tEnd}</text>
          <text x="147" y="64" fill="#fde047" font-size="11" font-weight="bold" text-anchor="middle">← Tempoh Masa →</text>
        </svg>
      </div>`;
  }

  // ================= TAJUK 5: PENUKARAN UNIT & PENYUKAT CECAIR =================
  if (qLower.includes("isi padu") && (qLower.includes("ml") || qLower.includes("liter") || qLower.includes("ℓ"))) {
    return `
      <div class="visual-box">
        <svg width="260" height="90" viewBox="0 0 260 90">
          <rect x="35" y="18" width="44" height="58" rx="4" fill="none" stroke="#94a3b8" stroke-width="2"/>
          <rect x="37" y="42" width="40" height="32" fill="rgba(56,189,248,0.45)"/>
          <line x1="35" y1="32" x2="48" y2="32" stroke="#cbd5e1" stroke-width="1.2"/>
          <line x1="35" y1="46" x2="48" y2="46" stroke="#cbd5e1" stroke-width="1.2"/>
          <line x1="35" y1="60" x2="48" y2="60" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="165" y="38" fill="#fde047" font-size="12" font-weight="bold" text-anchor="middle">1 ℓ = 1 000 mℓ</text>
          <text x="165" y="58" fill="#94a3b8" font-size="10.5" text-anchor="middle">ℓ → mℓ (× 1000) | mℓ → ℓ (÷ 1000)</text>
        </svg>
      </div>`;
  }

  if ((qLower.includes("tukar") || qLower.includes("nyatakan dalam")) && (qLower.includes("km") || qLower.includes("kg") || qLower.includes("mm"))) {
    const isMass = qLower.includes("kg") || qLower.includes("g");
    const rule = isMass ? "1 kg = 1 000 g  (× 1000 / ÷ 1000)" : "1 km = 1 000 m | 1 m = 100 cm | 1 cm = 10 mm";
    return `
      <div class="visual-box">
        <svg width="310" height="62" viewBox="0 0 310 62">
          <rect x="10" y="12" width="290" height="38" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>
          <text x="155" y="35" fill="#fde047" font-size="11" font-weight="bold" text-anchor="middle">${rule}</text>
        </svg>
      </div>`;
  }
  // ================= TAJUK 6: POLIGON, SUDUT, PENJURU & 3D =================
  const polyMap = [
    { key: "segi tiga", sides: 3, name: "Segi Tiga" },
    { key: "segi empat sama", sides: 4, name: "Segi Empat" },
    { key: "pentagon", sides: 5, name: "Pentagon" },
    { key: "heksagon", sides: 6, name: "Heksagon" },
    { key: "heptagon", sides: 7, name: "Heptagon" },
    { key: "oktagon", sides: 8, name: "Oktagon" }
  ];

  for (const p of polyMap) {
    if (qLower.includes(p.key)) {
      const cx = 120, cy = 85, r = 56, pts = [], coords = [];
      for (let i = 0; i < p.sides; i++) {
        const ang = (Math.PI * 2 * i) / p.sides - Math.PI / 2;
        const x = +(cx + r * Math.cos(ang)).toFixed(1);
        const y = +(cy + r * Math.sin(ang)).toFixed(1);
        pts.push(`${x},${y}`);
        coords.push({ x, y });
      }

      let extra = "";
      let caption = `${p.name} Sekata (${p.sides} sisi)`;

      if (qLower.includes("sudut pedalaman")) {
        for (let j = 2; j < p.sides - 1; j++) {
          extra += `<line x1="${coords[0].x}" y1="${coords[0].y}" x2="${coords[j].x}" y2="${coords[j].y}" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="4,3"/>`;
        }
        for (let t = 0; t < p.sides - 2; t++) {
          const mx = ((coords[0].x + coords[t + 1].x + coords[t + 2].x) / 3).toFixed(1);
          const my = ((coords[0].y + coords[t + 1].y + coords[t + 2].y) / 3).toFixed(1);
          extra += `<text x="${mx}" y="${my}" fill="#fde047" font-size="9.5" font-weight="bold" text-anchor="middle">180°</text>`;
        }
        caption = `${p.sides - 2} segi tiga × 180° di dalam ${p.name}`;
      } else if (qLower.includes("penjuru")) {
        for (let i = 0; i < p.sides; i++) {
          for (let j = i + 2; j < p.sides; j++) {
            if (i === 0 && j === p.sides - 1) continue;
            extra += `<line x1="${coords[i].x}" y1="${coords[i].y}" x2="${coords[j].x}" y2="${coords[j].y}" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="4,3"/>`;
          }
        }
        coords.forEach(pt => {
          extra += `<circle cx="${pt.x}" cy="${pt.y}" r="4" fill="#f43f5e" stroke="#f8fafc" stroke-width="1"/>`;
        });
        caption = `Titik merah = ${p.sides} bucu | Garis kuning = penjuru`;
      } else if (qLower.includes("sudut")) {
        extra += `<circle cx="${coords[0].x}" cy="${coords[0].y}" r="14" fill="none" stroke="#fde047" stroke-width="2" stroke-dasharray="3,2"/>`;
        caption = `Sudut pada bucu ${p.name} Sekata`;
      }

      return `
        <div class="visual-box">
          <svg width="240" height="175" viewBox="0 0 240 175">
            <polygon points="${pts.join(" ")}" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2.5"/>
            ${extra}
            <text x="120" y="164" fill="#cbd5e1" font-size="11" text-anchor="middle">${caption}</text>
          </svg>
        </div>`;
    }
  }

  const cmMatches = [...q.matchAll(/(\d+(?:\.\d+)?)\s*(cm|m)\b/gi)];
  if ((qLower.includes("perimeter") || qLower.includes("luas") || qLower.includes("segi empat")) && cmMatches.length >= 2) {
    const v1 = cmMatches[0][1], u1 = cmMatches[0][2], v2 = cmMatches[1][1], u2 = cmMatches[1][2];
    return `
      <div class="visual-box">
        <svg width="250" height="150" viewBox="0 0 250 150">
          <rect x="45" y="30" width="145" height="80" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="2.5"/>
          <text x="117" y="21" fill="#fde047" font-size="12" font-weight="bold" text-anchor="middle">${v1} ${u1}</text>
          <text x="198" y="74" fill="#38bdf8" font-size="12" font-weight="bold">${v2} ${u2}</text>
          <text x="117" y="134" fill="#94a3b8" font-size="11" text-anchor="middle">Segi Empat (${v1} ${u1} × ${v2} ${u2})</text>
        </svg>
      </div>`;
  }

  if ((qLower.includes("isi padu") || qLower.includes("kuboid") || qLower.includes("kubus")) && cmMatches.length >= 1) {
    const p = cmMatches[0][1] + " " + cmMatches[0][2];
    const l = cmMatches[1] ? cmMatches[1][1] + " " + cmMatches[1][2] : p;
    const t = cmMatches[2] ? cmMatches[2][1] + " " + cmMatches[2][2] : p;
    return `
      <div class="visual-box">
        <svg width="250" height="170" viewBox="0 0 250 170">
          <rect x="50" y="55" width="90" height="70" fill="rgba(168,85,247,0.2)" stroke="#a855f7" stroke-width="2"/>
          <polygon points="50,55 85,30 175,30 140,55" fill="rgba(168,85,247,0.3)" stroke="#a855f7" stroke-width="2"/>
          <polygon points="140,55 175,30 175,100 140,125" fill="rgba(168,85,247,0.15)" stroke="#a855f7" stroke-width="2"/>
          <text x="95" y="142" fill="#fde047" font-size="11" font-weight="bold" text-anchor="middle">${p}</text>
          <text x="168" y="122" fill="#38bdf8" font-size="11" font-weight="bold">${l}</text>
          <text x="182" y="70" fill="#34d399" font-size="11" font-weight="bold">${t}</text>
        </svg>
      </div>`;
  }
  // ================= TAJUK 7: KOORDINAT & NISBAH =================
  const coordMatches = [...q.matchAll(/([A-Z])?\s*\(\s*(\d+)\s*,\s*(\d+)\s*\)/g)];
  if (coordMatches.length >= 2) {
    const label1 = coordMatches[0][1] || "A", x1 = +coordMatches[0][2], y1 = +coordMatches[0][3];
    const label2 = coordMatches[1][1] || "B", x2 = +coordMatches[1][2], y2 = +coordMatches[1][3];
    const maxGrid = Math.max(x1, y1, x2, y2, 5) + 1;
    const step = Math.floor(190 / maxGrid), ox = 42, oy = 25 + maxGrid * step;
    const width = ox + maxGrid * step + 55, height = oy + 38;

    let grid = "";
    for (let i = 0; i <= maxGrid; i++) {
      const gx = ox + i * step, gy = oy - i * step;
      grid += `<line x1="${gx}" y1="25" x2="${gx}" y2="${oy}" stroke="#334155" stroke-width="1"/>`;
      grid += `<line x1="${ox}" y1="${gy}" x2="${ox + maxGrid * step}" y2="${gy}" stroke="#334155" stroke-width="1"/>`;
      grid += `<text x="${gx}" y="${oy + 15}" fill="#94a3b8" font-size="10" text-anchor="middle">${i}</text>`;
      if (i > 0) grid += `<text x="${ox - 8}" y="${gy + 3}" fill="#94a3b8" font-size="10" text-anchor="end">${i}</text>`;
    }

    const px1 = ox + x1 * step, py1 = oy - y1 * step;
    const px2 = ox + x2 * step, py2 = oy - y2 * step;
    const dx = Math.abs(x2 - x1), dy = Math.abs(y2 - y1);

    return `
      <div class="visual-box">
        <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
          ${grid}
          <line x1="${ox}" y1="20" x2="${ox}" y2="${oy}" stroke="#f8fafc" stroke-width="2"/>
          <line x1="${ox}" y1="${oy}" x2="${ox + maxGrid * step + 8}" y2="${oy}" stroke="#f8fafc" stroke-width="2"/>
          <text x="${ox + maxGrid * step + 15}" y="${oy + 4}" fill="#38bdf8" font-size="12" font-weight="bold">x</text>
          <text x="${ox}" y="13" fill="#38bdf8" font-size="12" font-weight="bold" text-anchor="middle">y</text>
          <line x1="${px1}" y1="${py1}" x2="${px2}" y2="${py1}" stroke="#fbbf24" stroke-width="2.5" stroke-dasharray="5,3"/>
          <line x1="${px2}" y1="${py1}" x2="${px2}" y2="${py2}" stroke="#10b981" stroke-width="2.5" stroke-dasharray="5,3"/>
          ${dx > 0 ? `<text x="${(px1 + px2) / 2}" y="${py1 + 14}" fill="#fbbf24" font-size="11" font-weight="bold" text-anchor="middle">Mengufuk: ${dx}</text>` : ""}
          ${dy > 0 ? `<text x="${px2 + 7}" y="${(py1 + py2) / 2 + 4}" fill="#34d399" font-size="11" font-weight="bold">Mencancang: ${dy}</text>` : ""}
          <circle cx="${px1}" cy="${py1}" r="5" fill="#38bdf8"/>
          <text x="${px1 - 6}" y="${py1 - 8}" fill="#38bdf8" font-size="11" font-weight="bold" text-anchor="end">${label1}(${x1},${y1})</text>
          <circle cx="${px2}" cy="${py2}" r="5.5" fill="#f43f5e"/>
          <text x="${px2}" y="${py2 - 9}" fill="#fde047" font-size="11" font-weight="bold" text-anchor="middle">${label2}(${x2},${y2})</text>
        </svg>
        <div class="visual-caption">Dari ${label1}(${x1}, ${y1}) → ${dx} unit mengufuk, ${dy} unit mencancang ke ${label2}(${x2}, ${y2})</div>
      </div>`;
  }

  if (coordMatches.length === 1) {
    const label = coordMatches[0][1] || "P", tx = +coordMatches[0][2], ty = +coordMatches[0][3];
    const maxGrid = Math.max(tx, ty, 5) + 1;
    const step = Math.floor(175 / maxGrid), ox = 40, oy = 25 + maxGrid * step;
    const width = ox + maxGrid * step + 35, height = oy + 32;

    let grid = "";
    for (let i = 0; i <= maxGrid; i++) {
      const gx = ox + i * step, gy = oy - i * step;
      grid += `<line x1="${gx}" y1="25" x2="${gx}" y2="${oy}" stroke="#334155" stroke-width="1"/>`;
      grid += `<line x1="${ox}" y1="${gy}" x2="${ox + maxGrid * step}" y2="${gy}" stroke="#334155" stroke-width="1"/>`;
      grid += `<text x="${gx}" y="${oy + 14}" fill="#94a3b8" font-size="10" text-anchor="middle">${i}</text>`;
      if (i > 0) grid += `<text x="${ox - 8}" y="${gy + 3}" fill="#94a3b8" font-size="10" text-anchor="end">${i}</text>`;
    }

    const px = ox + tx * step, py = oy - ty * step;
    return `
      <div class="visual-box">
        <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
          ${grid}
          <line x1="${ox}" y1="20" x2="${ox}" y2="${oy}" stroke="#f8fafc" stroke-width="2"/>
          <line x1="${ox}" y1="${oy}" x2="${ox + maxGrid * step + 6}" y2="${oy}" stroke="#f8fafc" stroke-width="2"/>
          <line x1="${px}" y1="${py}" x2="${px}" y2="${oy}" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4,3"/>
          <line x1="${ox}" y1="${py}" x2="${px}" y2="${py}" stroke="#34d399" stroke-width="2" stroke-dasharray="4,3"/>
          <circle cx="${px}" cy="${py}" r="5.5" fill="#f43f5e"/>
          <text x="${px + 7}" y="${py - 7}" fill="#fde047" font-size="12" font-weight="bold">${label}(${tx}, ${ty})</text>
        </svg>
        <div class="visual-caption">Baca paksi-x (${tx}) dahulu, kemudian paksi-y (${ty})</div>
      </div>`;
  }

  const ratioMatch = q.match(/(\d+)\s*:\s*(\d+)/);
  if (qLower.includes("nisbah") && ratioMatch) {
    const a = +ratioMatch[1], b = +ratioMatch[2];
    if (a <= 10 && b <= 10) {
      let dotsA = "", dotsB = "";
      for (let i = 0; i < a; i++) dotsA += `<circle cx="${25 + (i % 5) * 24}" cy="${35 + Math.floor(i / 5) * 24}" r="9" fill="#38bdf8"/>`;
      for (let i = 0; i < b; i++) dotsB += `<circle cx="${175 + (i % 5) * 24}" cy="${35 + Math.floor(i / 5) * 24}" r="9" fill="#10b981"/>`;
      return `
        <div class="visual-box">
          <svg width="310" height="95" viewBox="0 0 310 95">
            ${dotsA}<text x="150" y="45" fill="#fde047" font-size="20" font-weight="bold" text-anchor="middle">:</text>${dotsB}
            <text x="75" y="84" fill="#cbd5e1" font-size="11" text-anchor="middle">${a} bahagian</text>
            <text x="225" y="84" fill="#cbd5e1" font-size="11" text-anchor="middle">${b} bahagian</text>
          </svg>
        </div>`;
    }
  }
  // ================= TAJUK 8: CARTA PAI, PALANG, DATA & GULI =================
  if (qLower.includes("carta pai")) {
    const pctMatches = [...q.matchAll(/([A-Za-z]+)\s*\(\s*(\d+)\s*%\s*\)/g)];
    if (pctMatches.length >= 2) {
      const colors = ["#38bdf8", "#10b981", "#f59e0b", "#f43f5e", "#a855f7"];
      let slices = [], totalPct = 0;
      pctMatches.forEach((m, idx) => {
        const val = +m[2];
        totalPct += val;
        slices.push({ label: m[1], pct: val, display: `${m[1]} (${val}%)`, color: colors[idx % colors.length] });
      });
      if (totalPct < 100) {
        const remMatch = q.match(/selebihnya\s+([A-Za-z]+)/i);
        const remLabel = remMatch ? remMatch[1] : "Lain";
        slices.push({ label: remLabel, pct: 100 - totalPct, display: `${remLabel} (?%)`, color: colors[slices.length % colors.length] });
      }
      const cx = 85, cy = 85, r = 64;
      let startAngle = -Math.PI / 2, paths = "", legend = "";
      slices.forEach((s, idx) => {
        const sliceAngle = (s.pct / 100) * Math.PI * 2, endAngle = startAngle + sliceAngle;
        const x1 = (cx + r * Math.cos(startAngle)).toFixed(1), y1 = (cy + r * Math.sin(startAngle)).toFixed(1);
        const x2 = (cx + r * Math.cos(endAngle)).toFixed(1), y2 = (cy + r * Math.sin(endAngle)).toFixed(1);
        paths += `<path d="M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${s.pct > 50 ? 1 : 0} 1 ${x2} ${y2} Z" fill="${s.color}" stroke="#0f172a" stroke-width="2"/>`;
        const midAng = startAngle + sliceAngle / 2;
        if (s.pct >= 10) paths += `<text x="${(cx + r * 0.6 * Math.cos(midAng)).toFixed(1)}" y="${(cy + r * 0.6 * Math.sin(midAng)).toFixed(1)}" fill="#0f172a" font-size="11" font-weight="bold" text-anchor="middle">${s.label}</text>`;
        const legY = 35 + idx * 26;
        legend += `<rect x="172" y="${legY - 10}" width="13" height="13" rx="3" fill="${s.color}"/><text x="192" y="${legY}" fill="#f8fafc" font-size="12" font-weight="600">${s.display}</text>`;
        startAngle = endAngle;
      });
      return `<div class="visual-box"><svg width="310" height="170" viewBox="0 0 310 170">${paths}${legend}</svg></div>`;
    }
  }

  const pairMatches = [...q.matchAll(/([A-Za-z]+)\s*[:=]\s*(\d+)/g)];
  if ((qLower.includes("carta palang") || qLower.includes("piktograf") || qLower.includes("jadual")) && pairMatches.length >= 2) {
    const items = pairMatches.slice(0, 5).map(m => ({ label: m[1], val: +m[2] }));
    const maxVal = Math.max(...items.map(i => i.val), 1), baseY = 135, width = 55 + items.length * 48;
    let bars = "";
    items.forEach((it, idx) => {
      const h = Math.max(8, (it.val / maxVal) * 95), x = 42 + idx * 48, y = baseY - h;
      bars += `<rect x="${x}" y="${y}" width="28" height="${h}" rx="4" fill="#38bdf8"/><text x="${x + 14}" y="${y - 5}" fill="#fde047" font-size="11" font-weight="bold" text-anchor="middle">${it.val}</text><text x="${x + 14}" y="${baseY + 15}" fill="#cbd5e1" font-size="10" text-anchor="middle">${it.label.slice(0, 6)}</text>`;
    });
    return `<div class="visual-box"><svg width="${width}" height="165" viewBox="0 0 ${width} 165"><line x1="32" y1="22" x2="32" y2="${baseY}" stroke="#94a3b8" stroke-width="1.5"/><line x1="32" y1="${baseY}" x2="${width - 15}" y2="${baseY}" stroke="#94a3b8" stroke-width="1.5"/>${bars}</svg></div>`;
  }

  if (qLower.includes("mod") || qLower.includes("median") || qLower.includes("min") || qLower.includes("julat")) {
    const listMatch = q.match(/(\d+(?:\s*,\s*\d+){2,})/);
    if (listMatch) {
      const nums = listMatch[1].split(",").map(n => n.trim());
      const width = Math.max(220, nums.length * 44 + 20);
      let cards = "";
      nums.forEach((n, idx) => {
        const x = 14 + idx * 44;
        cards += `<rect x="${x}" y="22" width="36" height="36" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/><text x="${x + 18}" y="45" fill="#fde047" font-size="14" font-weight="bold" text-anchor="middle">${n}</text>`;
      });
      return `<div class="visual-box"><svg width="${width}" height="78" viewBox="0 0 ${width} 78">${cards}</svg></div>`;
    }
  }

  if (qLower.includes("guli") || qLower.includes("bola") || qLower.includes("kebolehjadian")) {
    const colorMap = [
      { key: "merah", hex: "#ef4444" }, { key: "biru", hex: "#3b82f6" },
      { key: "hijau", hex: "#10b981" }, { key: "kuning", hex: "#facc15" }, { key: "putih", hex: "#f8fafc" }
    ];
    let balls = [];
    for (const c of colorMap) {
      const m = qLower.match(new RegExp(`(\\d+)\\s+(?:biji\\s+)?(?:guli|bola)\\s+${c.key}`));
      if (m) for (let i = 0; i < Math.min(+m[1], 12); i++) balls.push(c.hex);
    }
    if (balls.length > 0) {
      let circles = "";
      balls.forEach((hex, idx) => {
        circles += `<circle cx="${35 + (idx % 8) * 28}" cy="${30 + Math.floor(idx / 8) * 28}" r="10" fill="${hex}" stroke="#0f172a" stroke-width="1.5"/>`;
      });
      const h = 55 + Math.floor((balls.length - 1) / 8) * 28;
      return `<div class="visual-box"><svg width="265" height="${h}" viewBox="0 0 265 ${h}"><rect x="15" y="10" width="235" height="${h - 20}" rx="12" fill="rgba(30,41,59,0.6)" stroke="#475569" stroke-width="1.5"/>${circles}</svg></div>`;
    }
  }

  return "";
}

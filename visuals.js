// visuals.js — Penjana Rajah SVG Dinamik Mengikut Soalan Sebenar (Tahun 5)

function getVisualSVG(chId, mode, index) {
  if (typeof CHAPTERS === "undefined") return "";
  const ch = CHAPTERS.find(c => c.id === chId);
  if (!ch) return "";

  const list = mode === "guided" ? ch.guided : ch.quiz;
  const item = list && list[index];
  if (!item || !item.question) return "";

  const q = item.question;
  const qLower = q.toLowerCase();

  // 1. KES DUA TITIK KOORDINAT: cth. A(2, 3) ke titik B(7, 8)
  const coordMatches = [...q.matchAll(/([A-Z])?\s*\(\s*(\d+)\s*,\s*(\d+)\s*\)/g)];
  if (coordMatches.length >= 2) {
    const label1 = coordMatches[0][1] || "A";
    const x1 = parseInt(coordMatches[0][2], 10);
    const y1 = parseInt(coordMatches[0][3], 10);

    const label2 = coordMatches[1][1] || "B";
    const x2 = parseInt(coordMatches[1][2], 10);
    const y2 = parseInt(coordMatches[1][3], 10);

    const maxGrid = Math.max(x1, y1, x2, y2, 5) + 1;
    const step = Math.floor(190 / maxGrid);
    const ox = 42;
    const oy = 25 + maxGrid * step;
    const width = ox + maxGrid * step + 55;
    const height = oy + 38;

    let grid = "";
    for (let i = 0; i <= maxGrid; i++) {
      const gx = ox + i * step;
      const gy = oy - i * step;
      grid += `<line x1="${gx}" y1="25" x2="${gx}" y2="${oy}" stroke="#334155" stroke-width="1"/>`;
      grid += `<line x1="${ox}" y1="${gy}" x2="${ox + maxGrid * step}" y2="${gy}" stroke="#334155" stroke-width="1"/>`;
      grid += `<text x="${gx}" y="${oy + 15}" fill="#94a3b8" font-size="10" text-anchor="middle">${i}</text>`;
      if (i > 0) {
        grid += `<text x="${ox - 8}" y="${gy + 3}" fill="#94a3b8" font-size="10" text-anchor="end">${i}</text>`;
      }
    }

    const px1 = ox + x1 * step;
    const py1 = oy - y1 * step;
    const px2 = ox + x2 * step;
    const py2 = oy - y2 * step;
    const dx = Math.abs(x2 - x1);
    const dy = Math.abs(y2 - y1);
    const midX = (px1 + px2) / 2;
    const midY = (py1 + py2) / 2;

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
          ${dx > 0 ? `<text x="${midX}" y="${py1 + 14}" fill="#fbbf24" font-size="11" font-weight="bold" text-anchor="middle">Mengufuk: ${dx}</text>` : ""}
          ${dy > 0 ? `<text x="${px2 + 7}" y="${midY + 4}" fill="#34d399" font-size="11" font-weight="bold" text-anchor="start">Mencancang: ${dy}</text>` : ""}
          <circle cx="${px1}" cy="${py1}" r="5" fill="#38bdf8"/>
          <text x="${px1 - 6}" y="${py1 - 8}" fill="#38bdf8" font-size="11" font-weight="bold" text-anchor="end">${label1}(${x1},${y1})</text>
          <circle cx="${px2}" cy="${py2}" r="5.5" fill="#f43f5e"/>
          <text x="${px2}" y="${py2 - 9}" fill="#fde047" font-size="11" font-weight="bold" text-anchor="middle">${label2}(${x2},${y2})</text>
        </svg>
        <div class="visual-caption">Dari ${label1}(${x1}, ${y1}) → ${dx} unit mengufuk, ${dy} unit mencancang ke ${label2}(${x2}, ${y2})</div>
      </div>`;
  }
  // 2. KES SATU TITIK KOORDINAT: cth. P(3, 4)
  if (coordMatches.length === 1) {
    const label = coordMatches[0][1] || "P";
    const tx = parseInt(coordMatches[0][2], 10);
    const ty = parseInt(coordMatches[0][3], 10);
    const maxGrid = Math.max(tx, ty, 5) + 1;
    const step = Math.floor(175 / maxGrid);
    const ox = 40;
    const oy = 25 + maxGrid * step;
    const width = ox + maxGrid * step + 35;
    const height = oy + 32;

    let grid = "";
    for (let i = 0; i <= maxGrid; i++) {
      const gx = ox + i * step;
      const gy = oy - i * step;
      grid += `<line x1="${gx}" y1="25" x2="${gx}" y2="${oy}" stroke="#334155" stroke-width="1"/>`;
      grid += `<line x1="${ox}" y1="${gy}" x2="${ox + maxGrid * step}" y2="${gy}" stroke="#334155" stroke-width="1"/>`;
      grid += `<text x="${gx}" y="${oy + 14}" fill="#94a3b8" font-size="10" text-anchor="middle">${i}</text>`;
      if (i > 0) grid += `<text x="${ox - 8}" y="${gy + 3}" fill="#94a3b8" font-size="10" text-anchor="end">${i}</text>`;
    }

    const px = ox + tx * step;
    const py = oy - ty * step;

    return `
      <div class="visual-box">
        <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
          ${grid}
          <line x1="${ox}" y1="20" x2="${ox}" y2="${oy}" stroke="#f8fafc" stroke-width="2"/>
          <line x1="${ox}" y1="${oy}" x2="${ox + maxGrid * step + 6}" y2="${oy}" stroke="#f8fafc" stroke-width="2"/>
          <text x="${ox + maxGrid * step + 13}" y="${oy + 4}" fill="#38bdf8" font-size="12" font-weight="bold">x</text>
          <text x="${ox}" y="14" fill="#38bdf8" font-size="12" font-weight="bold" text-anchor="middle">y</text>
          <line x1="${px}" y1="${py}" x2="${px}" y2="${oy}" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4,3"/>
          <line x1="${ox}" y1="${py}" x2="${px}" y2="${py}" stroke="#34d399" stroke-width="2" stroke-dasharray="4,3"/>
          <circle cx="${px}" cy="${py}" r="5.5" fill="#f43f5e"/>
          <text x="${px + 7}" y="${py - 7}" fill="#fde047" font-size="12" font-weight="bold">${label}(${tx}, ${ty})</text>
        </svg>
        <div class="visual-caption">Baca paksi-x (${tx}) dahulu, kemudian paksi-y (${ty})</div>
      </div>`;
  }

  // 3. KES NISBAH: cth. 2 : 5
  const ratioMatch = q.match(/(\d+)\s*:\s*(\d+)/);
  if (qLower.includes("nisbah") && ratioMatch) {
    const a = parseInt(ratioMatch[1], 10);
    const b = parseInt(ratioMatch[2], 10);
    if (a <= 10 && b <= 10) {
      let dotsA = "", dotsB = "";
      for (let i = 0; i < a; i++) {
        dotsA += `<circle cx="${25 + (i % 5) * 24}" cy="${35 + Math.floor(i / 5) * 24}" r="9" fill="#38bdf8"/>`;
      }
      for (let i = 0; i < b; i++) {
        dotsB += `<circle cx="${175 + (i % 5) * 24}" cy="${35 + Math.floor(i / 5) * 24}" r="9" fill="#10b981"/>`;
      }
      return `
        <div class="visual-box">
          <svg width="310" height="95" viewBox="0 0 310 95">
            ${dotsA}
            <text x="150" y="45" fill="#fde047" font-size="20" font-weight="bold" text-anchor="middle">:</text>
            ${dotsB}
            <text x="75" y="84" fill="#cbd5e1" font-size="11" text-anchor="middle">${a} bahagian</text>
            <text x="225" y="84" fill="#cbd5e1" font-size="11" text-anchor="middle">${b} bahagian</text>
          </svg>
          <div class="visual-caption">Perwakilan Nisbah ${a} : ${b}</div>
        </div>`;
    }
  }

  // 4. KES POLIGON SEKATA (Tajuk 6)
  const polyMap = [
    { key: "segi tiga", sides: 3, name: "Segi Tiga Sama Sisi" },
    { key: "segi empat sama", sides: 4, name: "Segi Empat Sama" },
    { key: "pentagon", sides: 5, name: "Pentagon Sekata" },
    { key: "heksagon", sides: 6, name: "Heksagon Sekata" },
    { key: "heptagon", sides: 7, name: "Heptagon Sekata" },
    { key: "oktagon", sides: 8, name: "Oktagon Sekata" }
  ];
  for (const p of polyMap) {
    if (qLower.includes(p.key)) {
      const cx = 110, cy = 85, r = 58;
      const pts = [];
      for (let i = 0; i < p.sides; i++) {
        const ang = (Math.PI * 2 * i) / p.sides - Math.PI / 2;
        pts.push(`${(cx + r * Math.cos(ang)).toFixed(1)},${(cy + r * Math.sin(ang)).toFixed(1)}`);
      }
      return `
        <div class="visual-box">
          <svg width="220" height="175" viewBox="0 0 220 175">
            <polygon points="${pts.join(" ")}" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="2.5"/>
            <text x="110" y="162" fill="#cbd5e1" font-size="12" text-anchor="middle">${p.name} (${p.sides} sisi)</text>
          </svg>
        </div>`;
    }
  }

  // 5. KES SEGI EMPAT TEPAT / KUBOID
  const cmMatches = [...q.matchAll(/(\d+(?:\.\d+)?)\s*(cm|m)\b/gi)];
  if ((qLower.includes("perimeter") || qLower.includes("luas") || qLower.includes("segi empat")) && cmMatches.length >= 2) {
    const v1 = cmMatches[0][1], u1 = cmMatches[0][2];
    const v2 = cmMatches[1][1], u2 = cmMatches[1][2];
    return `
      <div class="visual-box">
        <svg width="250" height="150" viewBox="0 0 250 150">
          <rect x="45" y="30" width="145" height="80" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="2.5"/>
          <text x="117" y="21" fill="#fde047" font-size="12" font-weight="bold" text-anchor="middle">${v1} ${u1}</text>
          <text x="198" y="74" fill="#38bdf8" font-size="12" font-weight="bold" text-anchor="start">${v2} ${u2}</text>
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

  return "";
}

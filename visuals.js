// visuals.js — Penjana Rajah & Carta SVG Dinamik (Tahun 5: Tajuk 6, 7 & 8)

function getVisualSVG(chId, mode, index) {
  if (typeof CHAPTERS === "undefined") return "";
  const ch = CHAPTERS.find(c => c.id === chId);
  if (!ch) return "";

  const list = mode === "guided" ? ch.guided : ch.quiz;
  const item = list && list[index];
  if (!item || !item.question) return "";

  const q = item.question;
  const qLower = q.toLowerCase();

  // ================= TAJUK 7: KOORDINAT & NISBAH =================
  const coordMatches = [...q.matchAll(/([A-Z])?\s*\(\s*(\d+)\s*,\s*(\d+)\s*\)/g)];
  if (coordMatches.length >= 2) {
    const label1 = coordMatches[0][1] || "A";
    const x1 = parseInt(coordMatches[0][2], 10), y1 = parseInt(coordMatches[0][3], 10);
    const label2 = coordMatches[1][1] || "B";
    const x2 = parseInt(coordMatches[1][2], 10), y2 = parseInt(coordMatches[1][3], 10);

    const maxGrid = Math.max(x1, y1, x2, y2, 5) + 1;
    const step = Math.floor(190 / maxGrid);
    const ox = 42, oy = 25 + maxGrid * step;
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
    const label = coordMatches[0][1] || "P";
    const tx = parseInt(coordMatches[0][2], 10), ty = parseInt(coordMatches[0][3], 10);
    const maxGrid = Math.max(tx, ty, 5) + 1;
    const step = Math.floor(175 / maxGrid);
    const ox = 40, oy = 25 + maxGrid * step;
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

  const ratioMatch = q.match(/(\d+)\s*:\s*(\d+)/);
  if (qLower.includes("nisbah") && ratioMatch) {
    const a = parseInt(ratioMatch[1], 10), b = parseInt(ratioMatch[2], 10);
    if (a <= 10 && b <= 10) {
      let dotsA = "", dotsB = "";
      for (let i = 0; i < a; i++) dotsA += `<circle cx="${25 + (i % 5) * 24}" cy="${35 + Math.floor(i / 5) * 24}" r="9" fill="#38bdf8"/>`;
      for (let i = 0; i < b; i++) dotsB += `<circle cx="${175 + (i % 5) * 24}" cy="${35 + Math.floor(i / 5) * 24}" r="9" fill="#10b981"/>`;
      return `
        <div class="visual-box">
          <svg width="310" height="95" viewBox="0 0 310 95">
            ${dotsA}
            <text x="150" y="45" fill="#fde047" font-size="20" font-weight="bold" text-anchor="middle">:</text>
            ${dotsB}
            <text x="75" y="84" fill="#cbd5e1" font-size="11" text-anchor="middle">${a} bahagian</text>
            <text x="225" y="84" fill="#cbd5e1" font-size="11" text-anchor="middle">${b} bahagian</text>
          </svg>
        </div>`;
    }
  }

  // ================= TAJUK 6: POLIGON & BENTUK 2D/3D =================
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
      const cx = 110, cy = 85, r = 56, pts = [], coords = [];
      for (let i = 0; i < p.sides; i++) {
        const ang = (Math.PI * 2 * i) / p.sides - Math.PI / 2;
        const x = +(cx + r * Math.cos(ang)).toFixed(1);
        const y = +(cy + r * Math.sin(ang)).toFixed(1);
        pts.push(`${x},${y}`);
        coords.push({ x, y });
      }

      let diagLines = "", vertexDots = "", caption = `${p.name} (${p.sides} sisi)`;
      if (qLower.includes("penjuru")) {
        for (let i = 0; i < p.sides; i++) {
          for (let j = i + 2; j < p.sides; j++) {
            if (i === 0 && j === p.sides - 1) continue;
            diagLines += `<line x1="${coords[i].x}" y1="${coords[i].y}" x2="${coords[j].x}" y2="${coords[j].y}" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="4,3"/>`;
          }
        }
        coords.forEach(pt => {
          vertexDots += `<circle cx="${pt.x}" cy="${pt.y}" r="4" fill="#f43f5e" stroke="#f8fafc" stroke-width="1"/>`;
        });
        caption = `Titik merah = ${p.sides} bucu | Garis kuning = penjuru di dalam`;
      }

      return `
        <div class="visual-box">
          <svg width="230" height="175" viewBox="0 0 230 175">
            <polygon points="${pts.join(" ")}" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2.5"/>
            ${diagLines}
            ${vertexDots}
            <text x="115" y="164" fill="#cbd5e1" font-size="11" text-anchor="middle">${caption}</text>
          </svg>
        </div>`;
    }
  }

    if (qLower.includes(p.key)) {
      const cx = 110, cy = 85, r = 58, pts = [];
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

  // ================= TAJUK 8: CARTA PAI, CARTA PALANG, DATA & GULI =================
  if (qLower.includes("carta pai")) {
    const pctMatches = [...q.matchAll(/([A-Za-z]+)\s*\(\s*(\d+)\s*%\s*\)/g)];
    if (pctMatches.length >= 2) {
      const colors = ["#38bdf8", "#10b981", "#f59e0b", "#f43f5e", "#a855f7"];
      let slices = [];
      let totalPct = 0;

      pctMatches.forEach((m, idx) => {
        const val = parseInt(m[2], 10);
        totalPct += val;
        slices.push({ label: m[1], pct: val, display: `${m[1]} (${val}%)`, color: colors[idx % colors.length] });
      });

      if (totalPct < 100) {
        const remMatch = q.match(/selebihnya\s+([A-Za-z]+)/i);
        const remLabel = remMatch ? remMatch[1] : "Lain";
        const remVal = 100 - totalPct;
        slices.push({ label: remLabel, pct: remVal, display: `${remLabel} (?%)`, color: colors[slices.length % colors.length] });
      }

      const cx = 85, cy = 85, r = 64;
      let startAngle = -Math.PI / 2;
      let paths = "", legend = "";

      slices.forEach((s, idx) => {
        const sliceAngle = (s.pct / 100) * Math.PI * 2;
        const endAngle = startAngle + sliceAngle;
        const x1 = (cx + r * Math.cos(startAngle)).toFixed(1);
        const y1 = (cy + r * Math.sin(startAngle)).toFixed(1);
        const x2 = (cx + r * Math.cos(endAngle)).toFixed(1);
        const y2 = (cy + r * Math.sin(endAngle)).toFixed(1);
        const largeArc = s.pct > 50 ? 1 : 0;

        paths += `<path d="M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z" fill="${s.color}" stroke="#0f172a" stroke-width="2"/>`;

        const midAng = startAngle + sliceAngle / 2;
        const lx = (cx + r * 0.6 * Math.cos(midAng)).toFixed(1);
        const ly = (cy + r * 0.6 * Math.sin(midAng)).toFixed(1);
        if (s.pct >= 10) {
          paths += `<text x="${lx}" y="${ly}" fill="#0f172a" font-size="11" font-weight="bold" text-anchor="middle" dominant-baseline="middle">${s.label}</text>`;
        }

        const legY = 35 + idx * 26;
        legend += `<rect x="172" y="${legY - 10}" width="13" height="13" rx="3" fill="${s.color}"/>`;
        legend += `<text x="192" y="${legY}" fill="#f8fafc" font-size="12" font-weight="600">${s.display}</text>`;
        startAngle = endAngle;
      });

      const totalMatch = q.match(/(\d+)\s*(?:orang|murid|buah|biji|ekor|item)/i);
      const caption = totalMatch ? `Jumlah Keseluruhan = ${totalMatch[1]} (100%)` : "Carta Pai (Jumlah = 100%)";

      return `
        <div class="visual-box">
          <svg width="310" height="170" viewBox="0 0 310 170">${paths}${legend}</svg>
          <div class="visual-caption">${caption}</div>
        </div>`;
    }
  }
  // 8B. CARTA PALANG / PIKTOGRAF / JADUAL (cth. Isnin: 20, Selasa: 35)
  const pairMatches = [...q.matchAll(/([A-Za-z]+)\s*[:=]\s*(\d+)/g)];
  if ((qLower.includes("carta palang") || qLower.includes("piktograf") || qLower.includes("jadual")) && pairMatches.length >= 2) {
    const items = pairMatches.slice(0, 5).map(m => ({ label: m[1], val: parseInt(m[2], 10) }));
    const maxVal = Math.max(...items.map(i => i.val), 1);
    const baseY = 135, chartH = 95, colW = 48;
    const width = 55 + items.length * colW;
    let bars = "";

    items.forEach((it, idx) => {
      const h = Math.max(8, (it.val / maxVal) * chartH);
      const x = 42 + idx * colW;
      const y = baseY - h;
      bars += `<rect x="${x}" y="${y}" width="28" height="${h}" rx="4" fill="#38bdf8"/>`;
      bars += `<text x="${x + 14}" y="${y - 5}" fill="#fde047" font-size="11" font-weight="bold" text-anchor="middle">${it.val}</text>`;
      bars += `<text x="${x + 14}" y="${baseY + 15}" fill="#cbd5e1" font-size="10" text-anchor="middle">${it.label.slice(0, 6)}</text>`;
    });

    return `
      <div class="visual-box">
        <svg width="${width}" height="165" viewBox="0 0 ${width} 165">
          <line x1="32" y1="22" x2="32" y2="${baseY}" stroke="#94a3b8" stroke-width="1.5"/>
          <line x1="32" y1="${baseY}" x2="${width - 15}" y2="${baseY}" stroke="#94a3b8" stroke-width="1.5"/>
          ${bars}
        </svg>
      </div>`;
  }

  // 8C. KAD DATA UNTUK MOD, MEDIAN, MIN & JULAT
  if (qLower.includes("mod") || qLower.includes("median") || qLower.includes("min") || qLower.includes("julat")) {
    const listMatch = q.match(/(\d+(?:\s*,\s*\d+){2,})/);
    if (listMatch) {
      const nums = listMatch[1].split(",").map(n => n.trim());
      const boxW = 36, gap = 8;
      const width = Math.max(220, nums.length * (boxW + gap) + 20);
      let cards = "";
      nums.forEach((n, idx) => {
        const x = 14 + idx * (boxW + gap);
        cards += `<rect x="${x}" y="22" width="${boxW}" height="36" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>`;
        cards += `<text x="${x + boxW / 2}" y="45" fill="#fde047" font-size="14" font-weight="bold" text-anchor="middle">${n}</text>`;
      });
      return `
        <div class="visual-box">
          <svg width="${width}" height="78" viewBox="0 0 ${width} 78">${cards}</svg>
          <div class="visual-caption">Set Data (${nums.length} nombor)</div>
        </div>`;
    }
  }

  // 8D. KEBOLEHJADIAN (cth. 5 guli merah dan 3 guli biru)
  if (qLower.includes("guli") || qLower.includes("bola") || qLower.includes("kebolehjadian")) {
    const colorMap = [
      { key: "merah", hex: "#ef4444" }, { key: "biru", hex: "#3b82f6" },
      { key: "hijau", hex: "#10b981" }, { key: "kuning", hex: "#facc15" },
      { key: "putih", hex: "#f8fafc" }
    ];
    let balls = [];
    for (const c of colorMap) {
      const m = qLower.match(new RegExp(`(\\d+)\\s+(?:biji\\s+)?(?:guli|bola)\\s+${c.key}`));
      if (m) {
        const count = Math.min(parseInt(m[1], 10), 12);
        for (let i = 0; i < count; i++) balls.push(c.hex);
      }
    }
    if (balls.length > 0) {
      let circles = "";
      balls.forEach((hex, idx) => {
        const col = idx % 8, row = Math.floor(idx / 8);
        circles += `<circle cx="${35 + col * 28}" cy="${30 + row * 28}" r="10" fill="${hex}" stroke="#0f172a" stroke-width="1.5"/>`;
      });
      const h = 55 + Math.floor((balls.length - 1) / 8) * 28;
      return `
        <div class="visual-box">
          <svg width="265" height="${h}" viewBox="0 0 265 ${h}">
            <rect x="15" y="10" width="235" height="${h - 20}" rx="12" fill="rgba(30,41,59,0.6)" stroke="#475569" stroke-width="1.5"/>
            ${circles}
          </svg>
          <div class="visual-caption">Bilangan Objek dalam Bekas (${balls.length} biji)</div>
        </div>`;
    }
  }

  return "";
}

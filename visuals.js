// visuals.js — Penjana Rajah SVG untuk Tajuk 6, 7 & 8 (Matematik Tahun 5)

function renderVisualSVG(type, params = {}) {
  switch (type) {
    // TAJUK 6: RUANG (Poligon Sekata, Sudut, Perimeter & Luas)
    case 'poligon': {
      const sisi = params.sisi || 5;
      const nama = params.nama || 'Pentagon Sekata';
      const cx = 110, cy = 95, r = 65;
      let points = [];
      for (let i = 0; i < sisi; i++) {
        const angle = (Math.PI * 2 * i) / sisi - Math.PI / 2;
        const x = (cx + r * Math.cos(angle)).toFixed(1);
        const y = (cy + r * Math.sin(angle)).toFixed(1);
        points.push(`${x},${y}`);
      }
      return `
        <div class="visual-box">
          <svg width="220" height="190" viewBox="0 0 220 190">
            <polygon points="${points.join(' ')}" fill="rgba(56, 189, 248, 0.2)" stroke="#38bdf8" stroke-width="2.5"/>
          </svg>
          <div class="visual-caption">${nama} (${sisi} sisi sama panjang)</div>
        </div>`;
    }

    case 'segiempat': {
      const p = params.panjang || 8;
      const l = params.lebar || 5;
      return `
        <div class="visual-box">
          <svg width="260" height="160" viewBox="0 0 260 160">
            <rect x="45" y="30" width="160" height="90" fill="rgba(16, 185, 129, 0.2)" stroke="#10b981" stroke-width="2.5"/>
            <text x="125" y="22" fill="#f8fafc" font-size="13" text-anchor="middle">${p} cm</text>
            <text x="215" y="80" fill="#f8fafc" font-size="13" text-anchor="start">${l} cm</text>
          </svg>
          <div class="visual-caption">Panjang = ${p} cm, Lebar = ${l} cm</div>
        </div>`;
    }

    // TAJUK 7: KOORDINAT, NISBAH & KADARAN (Satah Cartes)
    case 'koordinat': {
      const tx = params.x ?? 3;
      const ty = params.y ?? 4;
      const label = params.label || `P(${tx}, ${ty})`;
      const originX = 40, originY = 180, step = 28;
      let gridLines = '';
      for (let i = 0; i <= 5; i++) {
        const gx = originX + i * step;
        const gy = originY - i * step;
        gridLines += `<line x1="${gx}" y1="30" x2="${gx}" y2="${originY}" stroke="#334155" stroke-width="1"/>`;
        gridLines += `<line x1="${originX}" y1="${gy}" x2="190" y2="${gy}" stroke="#334155" stroke-width="1"/>`;
        gridLines += `<text x="${gx}" y="${originY + 15}" fill="#94a3b8" font-size="11" text-anchor="middle">${i}</text>`;
        if (i > 0) {
          gridLines += `<text x="${originX - 10}" y="${gy + 4}" fill="#94a3b8" font-size="11" text-anchor="end">${i}</text>`;
        }
      }
      const px = originX + tx * step;
      const py = originY - ty * step;
      return `
        <div class="visual-box">
          <svg width="230" height="210" viewBox="0 0 230 210">
            ${gridLines}
            <line x1="${originX}" y1="25" x2="${originX}" y2="${originY}" stroke="#f8fafc" stroke-width="2"/>
            <line x1="${originX}" y1="${originY}" x2="195" y2="${originY}" stroke="#f8fafc" stroke-width="2"/>
            <text x="202" y="${originY + 4}" fill="#38bdf8" font-size="12" font-weight="bold">x</text>
            <text x="${originX}" y="18" fill="#38bdf8" font-size="12" font-weight="bold" text-anchor="middle">y</text>
            <circle cx="${px}" cy="${py}" r="5.5" fill="#f43f5e"/>
            <text x="${px + 8}" y="${py - 6}" fill="#fde047" font-size="12" font-weight="bold">${label}</text>
          </svg>
          <div class="visual-caption">Satah Cartes: Titik ${label}</div>
        </div>`;
    }

    // TAJUK 8: PENGURUSAN DATA (Carta Palang)
    case 'carta_palang': {
      const data = params.data || [
        { label: 'Merah', nilai: 8 },
        { label: 'Biru', nilai: 12 },
        { label: 'Hijau', nilai: 6 },
        { label: 'Kuning', nilai: 10 }
      ];
      const maxVal = Math.max(...data.map(d => d.nilai), 10);
      const chartH = 120, baseY = 150;
      let bars = '';
      data.forEach((item, idx) => {
        const barH = (item.nilai / maxVal) * chartH;
        const x = 45 + idx * 52;
        const y = baseY - barH;
        bars += `
          <rect x="${x}" y="${y}" width="32" height="${barH}" fill="#38bdf8" rx="4"/>
          <text x="${x + 16}" y="${y - 5}" fill="#fde047" font-size="11" text-anchor="middle">${item.nilai}</text>
          <text x="${x + 16}" y="${baseY + 15}" fill="#cbd5e1" font-size="11" text-anchor="middle">${item.label}</text>
        `;
      });
      return `
        <div class="visual-box">
          <svg width="270" height="180" viewBox="0 0 270 180">
            <line x1="35" y1="20" x2="35" y2="${baseY}" stroke="#94a3b8" stroke-width="1.5"/>
            <line x1="35" y1="${baseY}" x2="255" y2="${baseY}" stroke="#94a3b8" stroke-width="1.5"/>
            ${bars}
          </svg>
          <div class="visual-caption">${params.tajuk || 'Carta Palang Data'}</div>
        </div>`;
    }

    default:
      return '';
  }
}

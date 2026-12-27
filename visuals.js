// visuals.js — Rajah SVG Automatik untuk Tajuk 6, 7 & 8 (Serasi dengan game.js)

function getVisualSVG(chId, mode, index) {
  const idStr = String(chId).toLowerCase();

  // TAJUK 6: RUANG (Poligon, Sudut, Perimeter & Luas)
  if (idStr.includes("6")) {
    const shapes = [
      // Langkah 1 / Soalan 1: Pentagon Sekata
      `<svg width="220" height="180" viewBox="0 0 220 180">
        <polygon points="110,20 175,68 150,145 70,145 45,68" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="2.5"/>
        <text x="110" y="170" fill="#cbd5e1" font-size="12" text-anchor="middle">Pentagon Sekata (5 sisi)</text>
      </svg>`,
      // Langkah 2 / Soalan 2: Heksagon Sekata
      `<svg width="220" height="180" viewBox="0 0 220 180">
        <polygon points="110,20 168,53 168,118 110,150 52,118 52,53" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="2.5"/>
        <text x="110" y="172" fill="#cbd5e1" font-size="12" text-anchor="middle">Heksagon Sekata (6 sisi)</text>
      </svg>`,
      // Langkah 3 / Soalan 3: Sudut Pedalaman
      `<svg width="230" height="170" viewBox="0 0 230 170">
        <polygon points="50,130 180,130 115,35" fill="rgba(245,158,11,0.2)" stroke="#f59e0b" stroke-width="2.5"/>
        <path d="M 75 130 A 25 25 0 0 0 64 109" fill="none" stroke="#fde047" stroke-width="2"/>
        <text x="92" y="118" fill="#fde047" font-size="12" font-weight="bold">60°</text>
        <text x="115" y="155" fill="#cbd5e1" font-size="12" text-anchor="middle">Sudut Pedalaman Poligon</text>
      </svg>`,
      // Langkah 4 / Soalan 4: Segi Empat (Perimeter & Luas)
      `<svg width="250" height="160" viewBox="0 0 250 160">
        <rect x="45" y="32" width="150" height="85" fill="rgba(59,130,246,0.2)" stroke="#3b82f6" stroke-width="2.5"/>
        <text x="120" y="23" fill="#f8fafc" font-size="12" text-anchor="middle">Panjang (p)</text>
        <text x="205" y="78" fill="#f8fafc" font-size="12" text-anchor="start">Lebar (l)</text>
        <text x="120" y="142" fill="#94a3b8" font-size="11" text-anchor="middle">Perimeter = Jumlah semua sisi luar</text>
      </svg>`,
      // Langkah 5 / Soalan 5: Kubus & Kuboid (Isi Padu)
      `<svg width="240" height="170" viewBox="0 0 240 170">
        <rect x="55" y="55" width="90" height="75" fill="rgba(168,85,247,0.2)" stroke="#a855f7" stroke-width="2"/>
        <polygon points="55,55 90,30 180,30 145,55" fill="rgba(168,85,247,0.3)" stroke="#a855f7" stroke-width="2"/>
        <polygon points="145,55 180,30 180,105 145,130" fill="rgba(168,85,247,0.15)" stroke="#a855f7" stroke-width="2"/>
        <text x="118" y="154" fill="#cbd5e1" font-size="12" text-anchor="middle">Isi Padu = Panjang × Lebar × Tinggi</text>
      </svg>`
    ];
    const svg = shapes[index % shapes.length];
    return `<div class="visual-box">${svg}</div>`;
  }

  // TAJUK 7: KOORDINAT, NISBAH & KADARAN
  if (idStr.includes("7")) {
    const visuals7 = [
      // Satah Cartes Asalan & Titik (3, 4)
      `<svg width="230" height="205" viewBox="0 0 230 205">
        <g stroke="#334155" stroke-width="1">
          <line x1="40" y1="30" x2="40" y2="170"/><line x1="68" y1="30" x2="68" y2="170"/>
          <line x1="96" y1="30" x2="96" y2="170"/><line x1="124" y1="30" x2="124" y2="170"/>
          <line x1="152" y1="30" x2="152" y2="170"/><line x1="180" y1="30" x2="180" y2="170"/>
          <line x1="40" y1="30" x2="180" y2="30"/><line x1="40" y1="58" x2="180" y2="58"/>
          <line x1="40" y1="86" x2="180" y2="86"/><line x1="40" y1="114" x2="180" y2="114"/>
          <line x1="40" y1="142" x2="180" y2="142"/><line x1="40" y1="170" x2="180" y2="170"/>
        </g>
        <line x1="40" y1="22" x2="40" y2="170" stroke="#f8fafc" stroke-width="2"/>
        <line x1="40" y1="170" x2="188" y2="170" stroke="#f8fafc" stroke-width="2"/>
        <text x="195" y="174" fill="#38bdf8" font-size="12" font-weight="bold">x</text>
        <text x="40" y="15" fill="#38bdf8" font-size="12" font-weight="bold" text-anchor="middle">y</text>
        <text x="28" y="182" fill="#94a3b8" font-size="11">O</text>
        <text x="124" y="185" fill="#94a3b8" font-size="11" text-anchor="middle">3</text>
        <text x="28" y="62" fill="#94a3b8" font-size="11" text-anchor="end">4</text>
        <circle cx="124" cy="58" r="5" fill="#f43f5e"/>
        <text x="132" y="53" fill="#fde047" font-size="12" font-weight="bold">P(3, 4)</text>
      </svg>`,
      // Perwakilan Nisbah (1 : 3)
      `<svg width="240" height="130" viewBox="0 0 240 130">
        <circle cx="55" cy="50" r="16" fill="#38bdf8"/>
        <text x="55" y="88" fill="#cbd5e1" font-size="12" text-anchor="middle">1 Bahagian</text>
        <text x="105" y="55" fill="#fde047" font-size="18" font-weight="bold">:</text>
        <circle cx="145" cy="50" r="16" fill="#10b981"/>
        <circle cx="182" cy="50" r="16" fill="#10b981"/>
        <circle cx="219" cy="50" r="16" fill="#10b981"/>
        <text x="182" y="88" fill="#cbd5e1" font-size="12" text-anchor="middle">3 Bahagian</text>
        <text x="120" y="116" fill="#94a3b8" font-size="12" text-anchor="middle">Nisbah 1 : 3</text>
      </svg>`
    ];
    const svg = visuals7[index % visuals7.length];
    return `<div class="visual-box">${svg}</div>`;
  }

  // TAJUK 8: PENGURUSAN DATA (Carta Pai & Carta Palang)
  if (idStr.includes("8")) {
    const visuals8 = [
      // Carta Palang
      `<svg width="260" height="175" viewBox="0 0 260 175">
        <line x1="35" y1="20" x2="35" y2="140" stroke="#94a3b8" stroke-width="1.5"/>
        <line x1="35" y1="140" x2="245" y2="140" stroke="#94a3b8" stroke-width="1.5"/>
        <rect x="50" y="75" width="30" height="65" fill="#38bdf8" rx="3"/>
        <rect x="98" y="40" width="30" height="100" fill="#10b981" rx="3"/>
        <rect x="146" y="90" width="30" height="50" fill="#f59e0b" rx="3"/>
        <rect x="194" y="55" width="30" height="85" fill="#f43f5e" rx="3"/>
        <text x="65" y="156" fill="#cbd5e1" font-size="11" text-anchor="middle">A</text>
        <text x="113" y="156" fill="#cbd5e1" font-size="11" text-anchor="middle">B</text>
        <text x="161" y="156" fill="#cbd5e1" font-size="11" text-anchor="middle">C</text>
        <text x="209" y="156" fill="#cbd5e1" font-size="11" text-anchor="middle">D</text>
      </svg>`,
      // Carta Pai
      `<svg width="230" height="175" viewBox="0 0 230 175">
        <circle cx="115" cy="80" r="55" fill="#38bdf8"/>
        <path d="M 115 80 L 115 25 A 55 55 0 0 1 170 80 Z" fill="#10b981"/>
        <path d="M 115 80 L 170 80 A 55 55 0 0 1 115 135 Z" fill="#f59e0b"/>
        <text x="115" y="160" fill="#cbd5e1" font-size="12" text-anchor="middle">Perwakilan Data (Carta Pai)</text>
      </svg>`
    ];
    const svg = visuals8[index % visuals8.length];
    return `<div class="visual-box">${svg}</div>`;
  }

  return "";
}

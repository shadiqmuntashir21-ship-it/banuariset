import { E } from './utils.mjs';

export function brandEmblem(size = 44) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <rect x="2" y="2" width="44" height="44" rx="2" stroke="#C9A654" stroke-width="1.5"/>
    <rect x="7" y="7" width="34" height="34" rx="1" stroke="#C9A654" stroke-opacity="0.45" stroke-width="1"/>
    <path d="M14 33V15h7.5c3.2 0 5.1 1.6 5.1 4.2 0 1.9-1 3.3-2.6 3.9 2.1.5 3.4 2.1 3.4 4.3 0 3.4-2.3 5.6-6.2 5.6H14zm3.2-10.7h3.8c1.6 0 2.6-.8 2.6-2.2 0-1.4-1-2.2-2.6-2.2h-3.8v4.4zm0 7.8h4.2c1.9 0 3-.9 3-2.5 0-1.6-1.1-2.5-3-2.5h-4.2v5z" fill="#E6C97D"/>
    <path d="M30.5 33V15h4.2v18h-4.2z" fill="#C9A654" opacity="0.25"/>
    <path d="M29 33h6.5M32.2 15v18" stroke="#C9A654" stroke-width="1.5" stroke-linecap="square"/>
    <circle cx="32.2" cy="15" r="2.2" fill="#E6C97D"/>
  </svg>`;
}

export function sultengMapSvg(regions = [], activeCode = '', valuesByCode = null) {
  const pts = regions.filter(r => r.code !== '7200' && r.svg_x != null && r.svg_y != null);
  const nodes = pts.map(r => {
    const val = valuesByCode && valuesByCode.has(r.code) ? valuesByCode.get(r.code) : null;
    const isAct = activeCode === r.code;
    const isCity = r.kind === 'kota';
    const fill = isAct ? '#E6C97D' : (val !== null ? '#2E7D6A' : (isCity ? '#C9A654' : '#3C6A7B'));
    const short = r.name.replace(/^Kabupaten\s+|^Kota\s+/, '');
    const rad = isAct ? 10 : (isCity ? 8 : 6.5);
    return `<g class="map-node" data-code="${E(r.code)}" data-name="${E(r.name)}" data-capital="${E(r.capital || '')}" data-area="${E(r.area_km2 || '')}" data-val="${val !== null ? E(val) : ''}" transform="translate(${r.svg_x},${r.svg_y})" tabindex="0" role="button" aria-label="${E(r.name)}">
      <circle r="${rad + 5}" fill="${fill}" opacity="0.2"/>
      <circle r="${rad}" fill="${fill}" stroke="#FFFFFF" stroke-width="1.6"/>
      <text x="${r.svg_x > 540 ? -12 : 12}" y="4" text-anchor="${r.svg_x > 540 ? 'end' : 'start'}" class="map-label${isAct ? ' active' : ''}">${E(short)}</text>
    </g>`;
  }).join('');

  return `<svg viewBox="0 0 740 370" class="sulteng-map" role="img" aria-label="Peta Skematik 13 Kabupaten dan Kota di Provinsi Sulawesi Tengah">
    <defs>
      <linearGradient id="seaGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0B1F33"/>
        <stop offset="100%" stop-color="#13334E"/>
      </linearGradient>
    </defs>
    <rect width="740" height="370" rx="4" fill="url(#seaGrad)"/>
    <path d="M120 140 L185 65 L235 48 L315 38 L375 56 L360 95 L295 100 L252 135 L315 152 L390 155 L465 142 L545 112 L615 130 L645 162 L585 202 L505 208 L455 215 L505 268 L525 322 L460 340 L415 300 L355 292 L295 270 L215 290 L165 260 L155 205 Z" fill="#17453B" fill-opacity="0.72" stroke="#C9A654" stroke-opacity="0.55" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M585 225 L645 222 L662 252 L610 272 Z" fill="#17453B" fill-opacity="0.72" stroke="#C9A654" stroke-opacity="0.55" stroke-width="1.2"/>
    <path d="M625 282 L675 280 L682 308 L636 314 Z" fill="#17453B" fill-opacity="0.72" stroke="#C9A654" stroke-opacity="0.55" stroke-width="1.2"/>
    <path d="M210 175 L270 152 L355 208 L440 185 M355 208 L415 245 L465 295 M270 152 L215 88 L320 68" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="1" stroke-dasharray="3 4" fill="none"/>
    <text x="24" y="34" fill="#C9A654" font-size="11" font-weight="700" letter-spacing="1.6">SULAWESI TENGAH · 13 KABUPATEN / KOTA</text>
    <text x="24" y="52" fill="#9BB3C4" font-size="10.5">Skema wilayah spasial Kemendagri (Kode 72) — klik titik wilayah untuk rincian metadata</text>
    <text x="360" y="130" fill="#7FA1B5" font-size="10" letter-spacing="2" opacity="0.55">TELUK TOMINI</text>
    <text x="530" y="298" fill="#7FA1B5" font-size="10" letter-spacing="2" opacity="0.55">TELUK TOLO</text>
    <text x="58" y="205" fill="#7FA1B5" font-size="10" letter-spacing="2" opacity="0.55" transform="rotate(-65 58 205)">SELAT MAKASSAR</text>
    ${nodes}
  </svg>`;
}

export function barChartSvg(items = [], { unit = '', color = '#17453B', height = 220 } = {}) {
  if (!items.length) return '';
  const max = Math.max(...items.map(x => Number(x.value) || 0), 1);
  const w = 680;
  const padL = 175;
  const padR = 72;
  const barH = 22;
  const gap = 10;
  const totalH = Math.max(height, items.length * (barH + gap) + 24);
  const chartW = w - padL - padR;
  const bars = items.map((x, idx) => {
    const y = 12 + idx * (barH + gap);
    const val = Number(x.value) || 0;
    const bw = Math.max(3, Math.round((val / max) * chartW));
    const label = String(x.label || '').length > 26 ? String(x.label).slice(0, 25) + '…' : String(x.label || '');
    return `<g>
      <text x="${padL - 10}" y="${y + 15}" text-anchor="end" fill="#2A3F4D" font-size="12">${E(label)}</text>
      <rect x="${padL}" y="${y}" width="${chartW}" height="${barH}" rx="2" fill="#ECEEEB"/>
      <rect x="${padL}" y="${y}" width="${bw}" height="${barH}" rx="2" fill="${color}"/>
      <text x="${padL + bw + 8}" y="${y + 15}" fill="#0B1F33" font-size="12" font-weight="600">${E(val)}${unit ? ' ' + E(unit) : ''}</text>
    </g>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${totalH}" class="bar-chart" role="img" aria-label="Grafik batang data">${bars}</svg>`;
}

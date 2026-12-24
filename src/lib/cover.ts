// Original, generated cover art for articles: no third-party images, no licensing issues.
// Each cover is an SVG built from the article's category (motif), region (colour) and id (seed),
// so every article gets a distinct but on-brand picture.

import site from '../site.config';

// Colours come from site.config: brand (background), accent (highlights), one colour per region.
const REGION_COLOR: Record<string, string> = Object.fromEntries(site.regions.map((r) => [r.id, r.coverColor ?? r.color]));
const FALLBACK = site.regions.find((r) => r.global)?.coverColor ?? site.regions.find((r) => r.global)?.color ?? site.theme.brand2;
const BRAND = site.theme.brand;
const LIME = site.theme.accent;
const DEEP = site.theme.heroFrom;
// Which drawing each news category gets (news.categories[].motif); default: the category id itself.
const MOTIF: Record<string, string> = Object.fromEntries(site.news.categories.map((c) => [c.id, c.motif ?? c.id]));

// Motifs available to news.categories[].motif
export const MOTIFS = ['models', 'policy', 'research', 'compute', 'robotics', 'industry', 'funding', 'solar', 'vehicle', 'battery', 'products', 'cleaning', 'mower'] as const;

function seeded(seedText: string) {
  let h = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    h ^= seedText.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const W = 1200;
const H = 630;

function motif(category: string, rnd: () => number, accent: string) {
  const out: string[] = [];
  switch (category) {
    case 'models': {
      // neural network: nodes and connections
      const nodes = Array.from({ length: 22 }, () => [520 + rnd() * 640, 60 + rnd() * 510, 4 + rnd() * 9]);
      nodes.forEach(([x1, y1], i) =>
        nodes.slice(i + 1).forEach(([x2, y2]) => {
          if (Math.hypot(x1 - x2, y1 - y2) < 190)
            out.push(`<line x1="${x1.toFixed(0)}" y1="${y1.toFixed(0)}" x2="${x2.toFixed(0)}" y2="${y2.toFixed(0)}" stroke="#fff" stroke-opacity=".22" stroke-width="1.5"/>`);
        }),
      );
      nodes.forEach(([x, y, r], i) =>
        out.push(`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="${i % 5 === 0 ? LIME : i % 3 === 0 ? accent : '#fff'}" fill-opacity="${i % 5 === 0 ? 1 : 0.85}"/>`),
      );
      break;
    }
    case 'policy': {
      // document with ruled lines and a seal
      const x = 640 + rnd() * 80, y = 90 + rnd() * 30;
      out.push(`<rect x="${x}" y="${y}" width="380" height="460" rx="22" fill="#fff" fill-opacity=".1" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>`);
      for (let i = 0; i < 9; i++) {
        const w = 220 + rnd() * 110;
        out.push(`<rect x="${x + 36}" y="${y + 50 + i * 38}" width="${w.toFixed(0)}" height="10" rx="5" fill="#fff" fill-opacity="${i === 0 ? 0.7 : 0.28}"/>`);
      }
      out.push(`<circle cx="${x + 330}" cy="${y + 400}" r="62" fill="${accent}" fill-opacity=".9"/><circle cx="${x + 330}" cy="${y + 400}" r="44" fill="none" stroke="${LIME}" stroke-width="4" stroke-dasharray="6 7"/>`);
      break;
    }
    case 'research': {
      // layered waves and an orbit
      for (let i = 0; i < 7; i++) {
        const amp = 30 + rnd() * 60, yy = 150 + i * 60, ph = rnd() * 6;
        let d = `M 420 ${yy}`;
        for (let xx = 420; xx <= W; xx += 20) d += ` L ${xx} ${(yy + Math.sin(xx / 70 + ph) * amp).toFixed(1)}`;
        out.push(`<path d="${d}" fill="none" stroke="${i === 3 ? LIME : i % 2 ? accent : '#fff'}" stroke-opacity="${i === 3 ? 1 : 0.4}" stroke-width="${i === 3 ? 4 : 2}"/>`);
      }
      out.push(`<ellipse cx="900" cy="315" rx="210" ry="90" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2" transform="rotate(${(-20 + rnd() * 40).toFixed(0)} 900 315)"/>`);
      break;
    }
    case 'compute': {
      // chip: die with pins and a grid of cores
      const cx = 820 + rnd() * 60, cy = 315, half = 170;
      for (let i = 0; i < 9; i++) {
        const o = -half + 30 + i * ((half * 2 - 60) / 8);
        out.push(`<line x1="${cx + o}" y1="${cy - half - 40}" x2="${cx + o}" y2="${cy - half}" stroke="#fff" stroke-opacity=".45" stroke-width="5"/>`);
        out.push(`<line x1="${cx + o}" y1="${cy + half}" x2="${cx + o}" y2="${cy + half + 40}" stroke="#fff" stroke-opacity=".45" stroke-width="5"/>`);
        out.push(`<line x1="${cx - half - 40}" y1="${cy + o}" x2="${cx - half}" y2="${cy + o}" stroke="#fff" stroke-opacity=".45" stroke-width="5"/>`);
        out.push(`<line x1="${cx + half}" y1="${cy + o}" x2="${cx + half + 40}" y2="${cy + o}" stroke="#fff" stroke-opacity=".45" stroke-width="5"/>`);
      }
      out.push(`<rect x="${cx - half}" y="${cy - half}" width="${half * 2}" height="${half * 2}" rx="26" fill="#fff" fill-opacity=".1" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>`);
      for (let r = 0; r < 4; r++)
        for (let c = 0; c < 4; c++) {
          const lit = rnd() > 0.7;
          out.push(`<rect x="${cx - 120 + c * 62}" y="${cy - 120 + r * 62}" width="46" height="46" rx="8" fill="${lit ? LIME : accent}" fill-opacity="${lit ? 0.95 : 0.45}"/>`);
        }
      break;
    }
    case 'robotics': {
      // jointed robot arm
      const bx = 700 + rnd() * 60, by = 560;
      const a1 = -1.2 - rnd() * 0.3, a2 = a1 + 1.1 + rnd() * 0.4, a3 = a2 + 0.7;
      const j1 = [bx + Math.cos(a1) * 230, by + Math.sin(a1) * 230];
      const j2 = [j1[0]! + Math.cos(a2) * 190, j1[1]! + Math.sin(a2) * 190];
      const j3 = [j2[0]! + Math.cos(a3) * 90, j2[1]! + Math.sin(a3) * 90];
      out.push(`<rect x="${bx - 90}" y="${by - 10}" width="180" height="40" rx="14" fill="#fff" fill-opacity=".25"/>`);
      out.push(`<path d="M ${bx} ${by} L ${j1[0]!.toFixed(0)} ${j1[1]!.toFixed(0)} L ${j2[0]!.toFixed(0)} ${j2[1]!.toFixed(0)} L ${j3[0]!.toFixed(0)} ${j3[1]!.toFixed(0)}" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/>`);
      [[bx, by], j1, j2].forEach(([x, y], i) => out.push(`<circle cx="${x!.toFixed(0)}" cy="${y!.toFixed(0)}" r="${26 - i * 4}" fill="${i === 1 ? LIME : accent}"/>`));
      out.push(`<circle cx="${j3[0]!.toFixed(0)}" cy="${j3[1]!.toFixed(0)}" r="16" fill="none" stroke="${LIME}" stroke-width="6"/>`);
      break;
    }
    case 'industry': {
      // interlocking gears
      const gear = (x: number, y: number, r: number, teeth: number, fill: string, op: number) => {
        let d = '';
        for (let i = 0; i < teeth * 2; i++) {
          const ang = (i / (teeth * 2)) * Math.PI * 2;
          const rr = i % 2 ? r : r + r * 0.16;
          d += `${i ? 'L' : 'M'} ${(x + Math.cos(ang) * rr).toFixed(1)} ${(y + Math.sin(ang) * rr).toFixed(1)} `;
        }
        out.push(`<path d="${d}Z" fill="${fill}" fill-opacity="${op}"/><circle cx="${x}" cy="${y}" r="${(r * 0.35).toFixed(0)}" fill="${BRAND}"/>`);
      };
      gear(760 + rnd() * 30, 300, 150, 12, '#fff', 0.22);
      gear(990, 430, 95, 9, accent, 0.9);
      gear(985, 180, 70, 8, LIME, 0.9);
      break;
    }
    case 'funding': {
      // rising bars
      const n = 8;
      for (let i = 0; i < n; i++) {
        const h = 80 + (i / (n - 1)) * 330 + rnd() * 50;
        out.push(`<rect x="${560 + i * 72}" y="${(560 - h).toFixed(0)}" width="48" height="${h.toFixed(0)}" rx="10" fill="${i === n - 1 ? LIME : i % 2 ? accent : '#fff'}" fill-opacity="${i === n - 1 ? 1 : 0.55}"/>`);
      }
      break;
    }
    case 'solar': {
      // sun above a tilted field of solar panels
      const sx = 1010 + rnd() * 40, sy = 150;
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        out.push(`<line x1="${(sx + Math.cos(a) * 78).toFixed(0)}" y1="${(sy + Math.sin(a) * 78).toFixed(0)}" x2="${(sx + Math.cos(a) * 108).toFixed(0)}" y2="${(sy + Math.sin(a) * 108).toFixed(0)}" stroke="${LIME}" stroke-width="7" stroke-linecap="round"/>`);
      }
      out.push(`<circle cx="${sx.toFixed(0)}" cy="${sy}" r="58" fill="${LIME}"/>`);
      for (let p = 0; p < 3; p++) {
        const x0 = 540 + p * 190, y0 = 330 + p * 36;
        for (let r = 0; r < 3; r++)
          for (let c = 0; c < 3; c++) {
            const lit = rnd() > 0.78;
            out.push(`<path d="M ${x0 + c * 52 + r * 22} ${y0 + r * 56} l 46 0 l 22 50 l -46 0 Z" fill="${lit ? LIME : accent}" fill-opacity="${lit ? 0.9 : 0.5 + p * 0.12}" stroke="#fff" stroke-opacity=".35"/>`);
          }
        out.push(`<line x1="${x0 + 110}" y1="${y0 + 168}" x2="${x0 + 110}" y2="${y0 + 220}" stroke="#fff" stroke-opacity=".4" stroke-width="8"/>`);
      }
      break;
    }
    case 'vehicle': {
      // car silhouette on a road with speed lines
      const x = 600 + rnd() * 50, y = 380;
      out.push(`<path d="M ${x} ${y} l 40 -70 q 20 -34 60 -34 l 190 0 q 34 0 60 30 l 56 74 l 70 14 q 24 6 24 30 l 0 36 l -500 0 q -20 0 -20 -20 l 0 -40 q 0 -20 20 -20 Z" fill="#fff" fill-opacity=".16" stroke="#fff" stroke-opacity=".6" stroke-width="3"/>`);
      out.push(`<path d="M ${x + 70} ${y - 6} l 30 -52 q 10 -16 30 -16 l 70 0 l 0 68 Z M ${x + 220} ${y - 6} l 0 -68 l 70 0 q 18 0 32 18 l 38 50 Z" fill="${accent}" fill-opacity=".55"/>`);
      [x + 110, x + 420].forEach((wx) => out.push(`<circle cx="${wx.toFixed(0)}" cy="${y + 90}" r="52" fill="${BRAND}" stroke="#fff" stroke-opacity=".75" stroke-width="14"/><circle cx="${wx.toFixed(0)}" cy="${y + 90}" r="16" fill="${LIME}"/>`));
      for (let i = 0; i < 4; i++) out.push(`<line x1="${(x - 200 + rnd() * 40).toFixed(0)}" y1="${y - 40 + i * 36}" x2="${x - 40}" y2="${y - 40 + i * 36}" stroke="${i === 1 ? LIME : '#fff'}" stroke-opacity="${i === 1 ? 0.9 : 0.35}" stroke-width="6" stroke-linecap="round"/>`);
      out.push(`<rect x="${x - 220}" y="${y + 150}" width="900" height="8" rx="4" fill="#fff" fill-opacity=".25"/>`);
      break;
    }
    case 'cleaning': {
      // round robot vacuum with lidar turret, seen from above, and the path it has cleaned
      const cx = 860 + rnd() * 60, cy = 330;
      for (let i = 0; i < 5; i++) {
        const y = 150 + i * 70;
        out.push(`<path d="M ${520} ${y} H ${1150}" stroke="#fff" stroke-opacity="${0.08 + i * 0.03}" stroke-width="44" stroke-linecap="round"/>`);
      }
      out.push(`<path d="M 560 220 H 1100 a 35 35 0 0 1 0 70 H 620 a 35 35 0 0 0 0 70 H ${cx}" fill="none" stroke="${LIME}" stroke-opacity=".7" stroke-width="6" stroke-dasharray="14 12"/>`);
      out.push(`<circle cx="${cx.toFixed(0)}" cy="${cy}" r="150" fill="${BRAND}" stroke="#fff" stroke-opacity=".7" stroke-width="6"/>`);
      out.push(`<circle cx="${cx.toFixed(0)}" cy="${cy}" r="118" fill="none" stroke="${accent}" stroke-opacity=".8" stroke-width="10"/>`);
      out.push(`<circle cx="${cx.toFixed(0)}" cy="${cy - 30}" r="38" fill="${LIME}"/><circle cx="${cx.toFixed(0)}" cy="${cy - 30}" r="16" fill="${BRAND}"/>`);
      out.push(`<rect x="${(cx - 60).toFixed(0)}" y="${cy + 50}" width="120" height="14" rx="7" fill="#fff" fill-opacity=".6"/>`);
      break;
    }
    case 'mower': {
      // robotic mower on a striped lawn, with a positioning mast
      for (let i = 0; i < 8; i++) {
        out.push(`<polygon points="${480 + i * 90},630 ${570 + i * 90},630 ${700 + i * 60},300 ${650 + i * 60},300" fill="${i % 2 ? LIME : accent}" fill-opacity="${i % 2 ? 0.28 : 0.4}"/>`);
      }
      const x = 760 + rnd() * 80, y = 360;
      out.push(`<path d="M ${x} ${y + 120} l 30 -90 q 10 -26 40 -26 h 170 q 30 0 40 26 l 30 90 z" fill="#fff" fill-opacity=".9"/>`);
      out.push(`<path d="M ${x + 70} ${y + 4} h 170 l 16 46 h -202 z" fill="${BRAND}" fill-opacity=".85"/>`);
      [x + 50, x + 260].forEach((wx) => out.push(`<circle cx="${wx.toFixed(0)}" cy="${y + 130}" r="34" fill="${BRAND}" stroke="#fff" stroke-opacity=".7" stroke-width="8"/>`));
      out.push(`<line x1="${x + 155}" y1="${y + 4}" x2="${x + 155}" y2="${y - 70}" stroke="#fff" stroke-width="8"/><circle cx="${x + 155}" cy="${y - 80}" r="16" fill="${LIME}"/>`);
      [0, 1, 2].forEach((k) => out.push(`<path d="M ${x + 115 - k * 22} ${y - 115 - k * 20} a ${40 + k * 22} ${40 + k * 22} 0 0 1 ${80 + k * 44} 0" fill="none" stroke="${LIME}" stroke-opacity="${0.7 - k * 0.2}" stroke-width="6"/>`));
      break;
    }
    case 'battery': {
      // battery cells with charge level and a bolt
      for (let i = 0; i < 4; i++) {
        const bx = 560 + i * 140, by = 150 + (i % 2) * 40, level = 0.35 + rnd() * 0.6;
        out.push(`<rect x="${bx + 32}" y="${by - 18}" width="40" height="22" rx="6" fill="#fff" fill-opacity=".5"/>`);
        out.push(`<rect x="${bx}" y="${by}" width="104" height="300" rx="18" fill="#fff" fill-opacity=".1" stroke="#fff" stroke-opacity=".55" stroke-width="4"/>`);
        out.push(`<rect x="${bx + 12}" y="${(by + 12 + 276 * (1 - level)).toFixed(0)}" width="80" height="${(276 * level).toFixed(0)}" rx="10" fill="${i === 3 ? LIME : accent}" fill-opacity="${i === 3 ? 0.95 : 0.6}"/>`);
      }
      out.push(`<path d="M 1130 120 l -60 120 l 46 0 l -30 110 l 90 -140 l -50 0 l 34 -90 Z" fill="${LIME}"/>`);
      break;
    }
    default: {
      // products: stacked interface cards
      for (let i = 0; i < 4; i++) {
        const x = 600 + i * 70 + rnd() * 20, y = 110 + i * 70;
        out.push(`<rect x="${x.toFixed(0)}" y="${y}" width="360" height="230" rx="24" fill="${i === 3 ? accent : '#fff'}" fill-opacity="${i === 3 ? 0.95 : 0.12 + i * 0.05}" stroke="#fff" stroke-opacity=".3"/>`);
      }
      out.push(`<circle cx="1050" cy="470" r="22" fill="${LIME}"/>`);
      break;
    }
  }
  return out.join('');
}

export function coverSvg(id: string, category: string, region: string) {
  const rnd = seeded(id);
  const accent = REGION_COLOR[region] ?? FALLBACK;
  const gid = `g-${id.replace(/[^a-z0-9]/gi, '')}`;
  const glowX = (700 + rnd() * 400).toFixed(0);
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="${gid}-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${BRAND}"/><stop offset="1" stop-color="${DEEP}"/></linearGradient>
<radialGradient id="${gid}-glow" cx="${glowX}" cy="260" r="520" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${accent}" stop-opacity=".75"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></radialGradient>
</defs>
<rect width="${W}" height="${H}" fill="url(#${gid}-bg)"/>
<rect width="${W}" height="${H}" fill="url(#${gid}-glow)"/>
<g transform="translate(-190 0)">${motif(MOTIF[category] ?? category, rnd, accent)}</g>
</svg>`;
}

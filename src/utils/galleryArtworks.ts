import * as THREE from 'three';
import type { GalleryCategoryId } from '../data/galleryAndArtifacts';

const dataUrlCache = new Map<GalleryCategoryId, string>();

function renderArtworkCanvas(id: GalleryCategoryId): HTMLCanvasElement {
  const w = 768;
  const h = 1080;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Latar belakang ivory-champagne mewah sebagai dasar setiap karya
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#fffcf5');
  bg.addColorStop(0.5, '#f6ebd2');
  bg.addColorStop(1, '#e7d19f');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Halo matahari / proyeksi emas lembut
  const halo = ctx.createRadialGradient(w * 0.5, h * 0.42, 20, w * 0.5, h * 0.42, 380);
  halo.addColorStop(0, 'rgba(255, 240, 190, 0.95)');
  halo.addColorStop(0.6, 'rgba(229, 179, 72, 0.25)');
  halo.addColorStop(1, 'rgba(229, 179, 72, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, w, h);

  switch (id) {
    case 'borobudur':
      drawBorobudur(ctx, w, h);
      break;
    case 'rumah-gadang':
      drawRumahGadang(ctx, w, h);
      break;
    case 'traditional-dance':
      drawTariSaman(ctx, w, h);
      break;
    case 'tongkonan':
      drawTongkonan(ctx, w, h);
      break;
    case 'batik':
      drawBatik(ctx, w, h);
      break;
    case 'raja-ampat':
      drawRajaAmpat(ctx, w, h);
      break;
    case 'wayang':
      drawWayang(ctx, w, h);
      break;
    case 'traditional-attire':
      drawAttire(ctx, w, h);
      break;
  }

  // Bingkai dalam tipis champagne gold pada karya
  ctx.strokeStyle = 'rgba(179, 128, 22, 0.55)';
  ctx.lineWidth = 4;
  ctx.strokeRect(24, 24, w - 48, h - 48);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
  ctx.lineWidth = 2;
  ctx.strokeRect(34, 34, w - 68, h - 68);

  return canvas;
}

function drawBorobudur(ctx: CanvasRenderingContext2D, w: number, h: number) {
  // Langit fajar keemasan & gunung Merapi-Merbabu
  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.68);
  sky.addColorStop(0, '#fdf6e4');
  sky.addColorStop(0.6, '#f4d48c');
  sky.addColorStop(1, '#d89f3c');
  ctx.fillStyle = sky;
  ctx.fillRect(24, 24, w - 48, h * 0.65);

  ctx.fillStyle = 'rgba(143, 98, 28, 0.25)';
  ctx.beginPath();
  ctx.moveTo(24, 620);
  ctx.lineTo(220, 420);
  ctx.lineTo(420, 560);
  ctx.lineTo(610, 390);
  ctx.lineTo(w - 24, 610);
  ctx.lineTo(w - 24, 700);
  ctx.lineTo(24, 700);
  ctx.closePath();
  ctx.fill();

  // Matahari terbit
  ctx.fillStyle = 'rgba(255, 250, 224, 0.9)';
  ctx.beginPath();
  ctx.arc(w * 0.5, 420, 95, 0, Math.PI * 2);
  ctx.fill();

  // Undakan teras Candi Borobudur
  const stoneColors = ['#6b563b', '#5a4730', '#4a3a26', '#3d2f1e'];
  const tiers = [
    { y: 780, w: 620, h: 90 },
    { y: 700, w: 500, h: 80 },
    { y: 630, w: 380, h: 70 },
    { y: 570, w: 260, h: 60 }
  ];
  tiers.forEach((t, idx) => {
    ctx.fillStyle = stoneColors[idx];
    ctx.fillRect(w / 2 - t.w / 2, t.y, t.w, t.h);
    ctx.strokeStyle = '#d4a343';
    ctx.lineWidth = 2;
    ctx.strokeRect(w / 2 - t.w / 2, t.y, t.w, t.h);
  });

  // Stupa-stupa kecil di teras
  const drawStupa = (cx: number, by: number, scale: number) => {
    ctx.fillStyle = '#3d2f1e';
    ctx.beginPath();
    ctx.moveTo(cx - 28 * scale, by);
    ctx.quadraticCurveTo(cx - 26 * scale, by - 46 * scale, cx - 6 * scale, by - 58 * scale);
    ctx.lineTo(cx, by - 84 * scale);
    ctx.lineTo(cx + 6 * scale, by - 58 * scale);
    ctx.quadraticCurveTo(cx + 26 * scale, by - 46 * scale, cx + 28 * scale, by);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#f2c864';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  };

  [-190, -100, 100, 190].forEach((dx) => drawStupa(w / 2 + dx, 630, 0.85));
  [-110, 110].forEach((dx) => drawStupa(w / 2 + dx, 570, 0.95));
  // Stupa Induk
  drawStupa(w / 2, 570, 2.25);

  // Lantai batu berrefleksi emas
  ctx.fillStyle = '#2d2215';
  ctx.fillRect(24, 870, w - 48, 186);
}

function drawRumahGadang(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.72);
  sky.addColorStop(0, '#fcf4df');
  sky.addColorStop(1, '#e8bc66');
  ctx.fillStyle = sky;
  ctx.fillRect(24, 24, w - 48, h * 0.72);

  // Latar perbukitan Minangkabau
  ctx.fillStyle = '#8b6e3c';
  ctx.beginPath();
  ctx.moveTo(24, 720);
  ctx.quadraticCurveTo(220, 580, 420, 680);
  ctx.quadraticCurveTo(600, 560, w - 24, 700);
  ctx.lineTo(w - 24, 880);
  ctx.lineTo(24, 880);
  ctx.closePath();
  ctx.fill();

  // Tiang panggung
  ctx.fillStyle = '#3b2816';
  for (let i = 0; i < 6; i++) {
    ctx.fillRect(150 + i * 90, 740, 20, 150);
  }

  // Badan rumah kayu berukir emas
  ctx.fillStyle = '#5c2c18';
  ctx.fillRect(120, 590, w - 240, 160);
  ctx.strokeStyle = '#e5b84b';
  ctx.lineWidth = 4;
  ctx.strokeRect(120, 590, w - 240, 160);

  // Panel ukiran motif Minang
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = '#d9a438';
    ctx.fillRect(148 + i * 102, 620, 70, 95);
    ctx.fillStyle = '#4a2212';
    ctx.fillRect(160 + i * 102, 634, 46, 66);
  }

  // Atap Gonjong bertingkat melengkung khas tanduk kerbau
  const drawGonjong = (cx: number, baseY: number, span: number, tipH: number) => {
    ctx.fillStyle = '#261e1a';
    ctx.beginPath();
    ctx.moveTo(cx - span / 2, baseY - tipH);
    ctx.quadraticCurveTo(cx, baseY + 45, cx + span / 2, baseY - tipH);
    ctx.quadraticCurveTo(cx + span * 0.25, baseY + 12, cx, baseY - 25);
    ctx.quadraticCurveTo(cx - span * 0.25, baseY + 12, cx - span / 2, baseY - tipH);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#f2c864';
    ctx.lineWidth = 3;
    ctx.stroke();
  };

  drawGonjong(w / 2, 570, 610, 230);
  drawGonjong(w / 2, 470, 410, 195);
  drawGonjong(w / 2, 390, 220, 150);

  ctx.fillStyle = '#2d2316';
  ctx.fillRect(24, 880, w - 48, 176);
}

function drawTariSaman(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#362312');
  bg.addColorStop(0.55, '#593b1a');
  bg.addColorStop(1, '#291a0d');
  ctx.fillStyle = bg;
  ctx.fillRect(24, 24, w - 48, h - 48);

  // Cahaya panggung emas dari atas
  const spot = ctx.createRadialGradient(w / 2, 260, 20, w / 2, 520, 420);
  spot.addColorStop(0, 'rgba(255, 226, 138, 0.5)');
  spot.addColorStop(1, 'rgba(255, 226, 138, 0)');
  ctx.fillStyle = spot;
  ctx.fillRect(24, 24, w - 48, h - 48);

  // Motif border geometris Kerawang Gayo di atas & bawah
  ctx.strokeStyle = '#eab844';
  ctx.lineWidth = 3;
  for (let x = 60; x < w - 60; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 120);
    ctx.lineTo(x + 32, 85);
    ctx.lineTo(x + 64, 120);
    ctx.lineTo(x + 32, 155);
    ctx.closePath();
    ctx.stroke();
  }

  // 7 Penari Saman berjajar serempak dengan pose tangan dinamis
  const count = 7;
  const startX = 114;
  const gap = 90;
  for (let i = 0; i < count; i++) {
    const cx = startX + i * gap;
    const armOffset = i % 2 === 0 ? -36 : 14;
    const baseY = 670;

    // Tubuh & busana sulam emas
    ctx.fillStyle = '#1b1410';
    ctx.beginPath();
    ctx.roundRect(cx - 32, baseY - 120, 64, 140, 14);
    ctx.fill();
    ctx.strokeStyle = '#f2c864';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Hiasan dada kerawang emas
    ctx.fillStyle = '#e5b23c';
    ctx.beginPath();
    ctx.moveTo(cx - 22, baseY - 105);
    ctx.lineTo(cx + 22, baseY - 105);
    ctx.lineTo(cx, baseY - 50);
    ctx.closePath();
    ctx.fill();

    // Kepala & ikat kepala (bulang teleng)
    ctx.fillStyle = '#f5dfb8';
    ctx.beginPath();
    ctx.arc(cx, baseY - 155, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d99e26';
    ctx.fillRect(cx - 26, baseY - 184, 52, 18);

    // Lengan terangkat sinkron
    ctx.strokeStyle = '#f5dfb8';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 28, baseY - 95);
    ctx.lineTo(cx - 48, baseY - 145 + armOffset);
    ctx.moveTo(cx + 28, baseY - 95);
    ctx.lineTo(cx + 48, baseY - 145 - armOffset);
    ctx.stroke();
  }

  // Lantai panggung refleksi emas
  ctx.fillStyle = 'rgba(235, 184, 72, 0.25)';
  ctx.fillRect(48, 700, w - 96, 12);
}

function drawTongkonan(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.7);
  sky.addColorStop(0, '#f5efe2');
  sky.addColorStop(1, '#e8cb8e');
  ctx.fillStyle = sky;
  ctx.fillRect(24, 24, w - 48, h * 0.7);

  // Bukit kabut Tana Toraja
  ctx.fillStyle = 'rgba(92, 74, 48, 0.25)';
  ctx.beginPath();
  ctx.arc(200, 740, 260, Math.PI, 0);
  ctx.arc(580, 760, 260, Math.PI, 0);
  ctx.fill();

  // Tiang Tongkonan & tulak somba depan
  ctx.fillStyle = '#332215';
  ctx.fillRect(220, 620, 24, 250);
  ctx.fillRect(524, 620, 24, 250);
  ctx.fillRect(372, 470, 24, 400);

  // Badan rumah berukir Pa'ssura merah-hitam-emas
  ctx.fillStyle = '#732119';
  ctx.fillRect(235, 570, 298, 175);
  ctx.strokeStyle = '#f2c864';
  ctx.lineWidth = 4;
  ctx.strokeRect(235, 570, 298, 175);

  // Tanduk kerbau (Tedong) di tiang depan
  ctx.strokeStyle = '#f2e8d5';
  ctx.lineWidth = 10;
  for (let i = 0; i < 4; i++) {
    const ty = 640 + i * 38;
    ctx.beginPath();
    ctx.moveTo(384, ty);
    ctx.quadraticCurveTo(340, ty - 8, 330, ty - 28);
    ctx.moveTo(384, ty);
    ctx.quadraticCurveTo(428, ty - 8, 438, ty - 28);
    ctx.stroke();
  }

  // Atap melengkung dramatis menyerupai haluan perahu
  ctx.fillStyle = '#241c17';
  ctx.beginPath();
  ctx.moveTo(100, 260);
  ctx.quadraticCurveTo(384, 530, 668, 260);
  ctx.lineTo(575, 575);
  ctx.lineTo(193, 575);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#eab844';
  ctx.lineWidth = 5;
  ctx.stroke();

  ctx.fillStyle = '#2d2316';
  ctx.fillRect(24, 870, w - 48, 186);
}

function drawBatik(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = '#3b2410';
  ctx.fillRect(24, 24, w - 48, h - 48);

  // Pola Batik Kawung simetris + garis Parang emas prada
  const step = 110;
  for (let y = 90; y < h - 90; y += step) {
    for (let x = 80; x < w - 80; x += step) {
      // 4 kelopak Kawung
      ctx.save();
      ctx.translate(x, y);
      for (let k = 0; k < 4; k++) {
        ctx.rotate(Math.PI / 2);
        ctx.fillStyle = '#f5e6c4';
        ctx.beginPath();
        ctx.ellipse(0, 26, 16, 28, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#e2a92e';
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.fillStyle = '#b37517';
        ctx.beginPath();
        ctx.arc(0, 26, 5, 0, Math.PI * 2);
        ctx.fill();
      }
      // Titik pusat
      ctx.fillStyle = '#ffd970';
      ctx.beginPath();
      ctx.arc(0, 0, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // Medali Tengah Parang Emas
  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.fillStyle = 'rgba(42, 24, 8, 0.9)';
  ctx.beginPath();
  ctx.arc(0, 0, 175, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ffd873';
  ctx.lineWidth = 6;
  ctx.stroke();

  ctx.strokeStyle = '#f2c14e';
  ctx.lineWidth = 5;
  for (let r = -120; r <= 120; r += 40) {
    ctx.beginPath();
    ctx.moveTo(-110, r);
    ctx.bezierCurveTo(-40, r - 35, 40, r + 35, 110, r);
    ctx.stroke();
  }
  ctx.restore();
}

function drawRajaAmpat(ctx: CanvasRenderingContext2D, w: number, h: number) {
  // Langit senja tropis keemasan
  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.45);
  sky.addColorStop(0, '#fff7e2');
  sky.addColorStop(1, '#f3c56b');
  ctx.fillStyle = sky;
  ctx.fillRect(24, 24, w - 48, h * 0.44);

  // Laguna biru-zamrud jernih
  const sea = ctx.createLinearGradient(0, h * 0.44, 0, h);
  sea.addColorStop(0, '#1e8a8a');
  sea.addColorStop(0.5, '#13686f');
  sea.addColorStop(1, '#0b444c');
  ctx.fillStyle = sea;
  ctx.fillRect(24, h * 0.44, w - 48, h * 0.54);

  // Refleksi matahari emas di laguna
  const refl = ctx.createRadialGradient(w * 0.5, h * 0.52, 10, w * 0.5, h * 0.52, 260);
  refl.addColorStop(0, 'rgba(255, 224, 130, 0.55)');
  refl.addColorStop(1, 'rgba(255, 224, 130, 0)');
  ctx.fillStyle = refl;
  ctx.fillRect(24, h * 0.44, w - 48, h * 0.54);

  // Gugusan pulau karst hijau zamrud khas Piaynemo / Wayag
  const drawKarst = (cx: number, cy: number, rx: number, ry: number) => {
    // Cincin karang dangkal di sekitar pulau
    ctx.fillStyle = 'rgba(130, 232, 212, 0.35)';
    ctx.beginPath();
    ctx.ellipse(cx, cy + ry * 0.35, rx * 1.35, ry * 0.65, 0, 0, Math.PI * 2);
    ctx.fill();

    // Batu karst hijau zamrud
    const g = ctx.createLinearGradient(cx, cy - ry, cx, cy + ry);
    g.addColorStop(0, '#3d7c47');
    g.addColorStop(1, '#1d4428');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(cx - rx, cy + ry * 0.3);
    ctx.quadraticCurveTo(cx - rx * 0.7, cy - ry, cx, cy - ry * 0.9);
    ctx.quadraticCurveTo(cx + rx * 0.75, cy - ry * 0.95, cx + rx, cy + ry * 0.3);
    ctx.quadraticCurveTo(cx, cy + ry * 0.55, cx - rx, cy + ry * 0.3);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(245, 206, 108, 0.6)';
    ctx.lineWidth = 2;
    ctx.stroke();
  };

  drawKarst(220, 560, 80, 70);
  drawKarst(560, 550, 95, 75);
  drawKarst(390, 620, 65, 55);
  drawKarst(250, 760, 120, 90);
  drawKarst(530, 790, 110, 85);
}

function drawWayang(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = '#24180c';
  ctx.fillRect(24, 24, w - 48, h - 48);

  // Layar kelir diterangi lampu blencong hangat
  const kelir = ctx.createRadialGradient(w / 2, h * 0.45, 30, w / 2, h * 0.48, 360);
  kelir.addColorStop(0, '#fff4cf');
  kelir.addColorStop(0.55, '#e8b654');
  kelir.addColorStop(1, '#3b240d');
  ctx.fillStyle = kelir;
  ctx.fillRect(48, 48, w - 96, h - 96);

  // Siluet Gunungan (Kayon) bercahaya emas
  ctx.save();
  ctx.translate(w / 2, 540);
  ctx.fillStyle = '#1b1107';
  ctx.beginPath();
  ctx.moveTo(0, -340);
  ctx.bezierCurveTo(180, -140, 230, 100, 175, 290);
  ctx.lineTo(-175, 290);
  ctx.bezierCurveTo(-230, 100, -180, -140, 0, -340);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#ffd873';
  ctx.lineWidth = 5;
  ctx.stroke();

  // Pohon hayat emas di dalam Gunungan
  ctx.strokeStyle = '#f2c14e';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 250);
  ctx.lineTo(0, -210);
  ctx.stroke();
  for (let y = -120; y <= 140; y += 65) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.quadraticCurveTo(95, y - 45, 115, y - 15);
    ctx.moveTo(0, y);
    ctx.quadraticCurveTo(-95, y - 45, -115, y - 15);
    ctx.stroke();
  }
  // Tuding gagang bawah
  ctx.fillStyle = '#e5b84b';
  ctx.fillRect(-10, 290, 20, 140);
  ctx.restore();
}

function drawAttire(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#fdf8ec');
  bg.addColorStop(1, '#e7cea0');
  ctx.fillStyle = bg;
  ctx.fillRect(24, 24, w - 48, h - 48);

  const cx = w / 2;
  // Busana Agung Songket & Kebaya Emas
  ctx.fillStyle = '#6c1e18';
  ctx.beginPath();
  ctx.moveTo(cx - 80, 420);
  ctx.lineTo(cx + 80, 420);
  ctx.lineTo(cx + 180, 940);
  ctx.lineTo(cx - 180, 940);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#e5b84b';
  ctx.lineWidth = 5;
  ctx.stroke();

  // Selendang songket benang emas menyilang
  ctx.fillStyle = '#d9a432';
  ctx.beginPath();
  ctx.moveTo(cx - 75, 420);
  ctx.lineTo(cx - 20, 420);
  ctx.lineTo(cx + 125, 920);
  ctx.lineTo(cx + 55, 920);
  ctx.closePath();
  ctx.fill();

  // Motif tenun pada kain
  ctx.strokeStyle = '#fff0c2';
  ctx.lineWidth = 2;
  for (let y = 620; y < 910; y += 45) {
    ctx.beginPath();
    ctx.moveTo(cx - 130, y);
    ctx.lineTo(cx + 130, y);
    ctx.stroke();
  }

  // Mahkota / Siger Keemasan Nusantara
  ctx.fillStyle = '#eab844';
  ctx.beginPath();
  ctx.moveTo(cx - 110, 310);
  ctx.lineTo(cx - 75, 210);
  ctx.lineTo(cx - 35, 260);
  ctx.lineTo(cx, 165);
  ctx.lineTo(cx + 35, 260);
  ctx.lineTo(cx + 75, 210);
  ctx.lineTo(cx + 110, 310);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#8f6200';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Siluet wajah anggun & kalung keemasan
  ctx.fillStyle = '#e8c49a';
  ctx.beginPath();
  ctx.ellipse(cx, 330, 52, 65, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#ffd873';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(cx, 430, 72, 0.2, Math.PI - 0.2);
  ctx.stroke();
}

export function createGalleryArtworkTexture(id: GalleryCategoryId): THREE.CanvasTexture {
  const canvas = renderArtworkCanvas(id);
  dataUrlCache.set(id, canvas.toDataURL('image/png'));
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function getGalleryArtworkDataUrl(id: GalleryCategoryId): string {
  if (!dataUrlCache.has(id)) {
    const canvas = renderArtworkCanvas(id);
    dataUrlCache.set(id, canvas.toDataURL('image/png'));
  }
  return dataUrlCache.get(id)!;
}

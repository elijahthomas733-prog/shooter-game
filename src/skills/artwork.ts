import { rankColors, type Skill } from './catalog';
import manifest from './artwork-manifest.json' with { type: 'json' };
import { glyphs } from './glyphs';

const slots: Readonly<Record<string, { file: string; installed: boolean; fallback: string }>> = manifest;

export function drawPlaceholder(context: CanvasRenderingContext2D, skill: Skill, x: number, y: number, size: number) {
  const color = rankColors[skill.baseRank];
  let seed = 0;
  for (const letter of skill.id) seed = (seed * 31 + letter.charCodeAt(0)) >>> 0;
  context.save();
  context.translate(x + size / 2, y + size / 2);
  context.scale(size / 128, size / 128);
  const aura = context.createRadialGradient(0, 0, 4, 0, 0, 65);
  aura.addColorStop(0, color + '75');
  aura.addColorStop(.65, color + '22');
  aura.addColorStop(1, color + '00');
  context.fillStyle = aura;
  context.fillRect(-64, -64, 128, 128);
  context.strokeStyle = color + '77';
  context.lineWidth = 1;
  for (const radius of [43, 49]) {
    context.beginPath();
    context.arc(0, 0, radius, 0, 2 * Math.PI);
    context.stroke();
  }
  context.save();
  context.rotate((seed % 8) * Math.PI / 16);
  for (let i = 0; i < 8; i++) {
    context.rotate(Math.PI / 4);
    context.fillStyle = color + (i % 2 ? '80' : 'ce');
    context.fillRect(-1.15, -54, 2.3, 2.3);
  }
  context.restore();
  context.scale(3, 3);
  context.translate(-12, -12);
  context.shadowColor = color;
  context.shadowBlur = 13;
  context.strokeStyle = color;
  context.lineWidth = 1.18;
  context.lineCap = 'round';
  context.lineJoin = 'round';
  context.stroke(new Path2D(glyphs[slots[skill.id]?.fallback ?? skill.icon] ?? glyphs.spark));
  context.restore();
}

export function loadIllustration(skill: Skill, render: (image: HTMLImageElement) => void) {
  const entry = slots[skill.id];
  if (!entry?.installed) return;
  const image = new Image();
  image.onload = () => render(image);
  image.src = `${import.meta.env.BASE_URL}assets/skills/${entry.file}`;
}
